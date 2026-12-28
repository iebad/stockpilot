const express = require("express");
const User = require("../models/user.model.js");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const passwordReset = require("../models/passwordReset.model.js");
const sendEmail = require("../services/email.service.js");
const jwt = require("jsonwebtoken");

const authCheck = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");

        if(!user) {
            return res.status(404).json({ Error : "User Not Found" });
        }

        req.currentUser = user;
        next();
        
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
        success: false,
        message: "Server Error"
    });
    }
}

const getCurrentUser = (req, res) => {
    return res.status(200).json({ user: req.currentUser });
}

// Update User Info

const uploadProfilePicture = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({ Error : "User Not Found"});
        };

        if(req.file){
            user.profilePicture = req.file.path;
        } else if (req.body?.profilePicture === "") {
            user.profilePicture = "";
        }


        await user.save();

        res.status(200).json({ Message : "Profile Picture Updated Successfully" });
    } catch (error) {
        console.error(error.message);
    }
}

const updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;

        if( !name && !email ) {
            return res.status(400).json({ Message : "Name and email are required"});
        }

        const existingUser = await User.findOne({ email : email, _id : {$ne: req.user.userId} });

        if(existingUser){
            return res.status(409).json({ Message : "Email already in use"})
        }

        const user = await User.findByIdAndUpdate(
            req.user.userId,
            {
                name,
                email
            },
            {
                new : true,
                runValidators : true
            }
        ).select("-password");

        if(!user){
            return res.status(404).json({ Message : "User not found"});
        }

        res.status(200).json({ Message : "Profile Updated Successfully", user});
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword} = req.body;

        if(!currentPassword || !newPassword){
            return res.status(400).json({ Message : "Please fill all fields"});
        }

        const user = await User.findById(req.user.userId);

        if(!user){
            return res.status(400).json({ Message : "User not found"});
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);

        if(!isMatch){
            return res.status(400).json({ Message : "Correct password is incorrect"});
        }

        if(currentPassword === newPassword) {
            return res.status(400).json({ Message : "New password must be different"});
        }

        user.password = newPassword;
        await user.save();

        res.status(200).json({ Message : "Password changed successfully"});
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

const userRegister = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        if(!name || !email || !password) {
            return res.status(404).json({ Error : "fill all the given fields"});
        }

        const emailExist = await User.findOne({ email });

        if(emailExist) {
            return res.status(404).json({ Message : "Email Already Exist"});
        }
    
        const registerUser = await User.create({
            name,
            email,
            password
        });

        const token = jwt.sign(
            {userId : registerUser._id},
            process.env.JWT_SECRET
        )

        res.cookie("token", token, {
            httpOnly : true,
            sameSite : "none",
            secure : true,
            maxAge : 1 * 24 * 60 * 60 * 1000
        });
    
        return res.status(201).json({ Message : "User Created Successfully"});
    } catch (error) {
        console.error("Error", error.message);
    }
};

const userLogin = async (req, res) => { 
    const { email, password, rememberMe} = req.body;

    const user = await User.findOne({ email });

    if(!user) {
        return res.status(404).json({ Message : "Invalid Credential"});
    }

    const comparePass = await bcrypt.compare(password, user.password);

    if(!comparePass){
        return res.status(404).json({ Message : "Invalid Credential"});
    }

        const token = jwt.sign(
            {userId : user._id},
            process.env.JWT_SECRET,
            {
                expiresIn: rememberMe ? "30d" : "1d"
            }
        )

        res.cookie("token", token, {
            httpOnly : true,
            sameSite : "none",
            secure : true,
            maxAge : rememberMe ?
            30 * 24 * 60 * 60 * 1000 :
            1 * 24 * 60 * 60 * 1000
        });
    

    return res.status(200).json({ Message : "Login Successfully"});
}

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });

        if(!user){
           return res.status(200).json({ Message : "If the account exists, an OTP has been sent."});
        }

        const otp = crypto.randomInt(100000, 1000000).toString();

        const otpHash = crypto
        .createHash("sha256")
        .update(otp)
        .digest("hex");

        await passwordReset.deleteMany({ userId : user._id });

        await passwordReset.create({
            userId : user._id,
            otpHash,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000)
        });

        await sendEmail(
            user.email,
            "StockPilot Password Reset",
            `<h2>Password Reset</h2>
             <p>Your OTP is: <strong>${otp}</strong></p>
             <p>This OTP expires in 5 minutes.</p>`
        )
        
        return res.status(200).json({ Message : "If the account exists, an OTP has been sent."});

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

const verifyResetOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({ email });

        if(!user) {
            return res.status(400).json({ Message : "Invalid or expired OTP"});
        }

        const resetRequest = await passwordReset.findOne({
            userId : user._id
        });

        if(!resetRequest) {
            return res.status(400).json({ Message : "Invalid or expired OTP"});
        }

        if(resetRequest.expiresAt < new Date()) {
            await passwordReset.deleteMany({ _id : resetRequest._id });

            return res.status(400).json({ Message : "OTP has expired"});
        }

        if(resetRequest.attempts >= 5) {
            await passwordReset.deleteOne({ _id : resetRequest._id});

            return res.status(429).json({ Message : "Too many attempts. Request a new OTP."});
        }

        const otpHash = crypto
        .createHash("sha256")
        .update(otp)
        .digest("hex");

        if(otpHash !== resetRequest.otpHash){
            resetRequest.attempts += 1;
            await resetRequest.save();

            return res.status(400).json({ Message : "Invalid OTP"});
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        const resetTokenHash = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

        resetRequest.resetTokenHash = resetTokenHash;
        resetRequest.resetTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

        await resetRequest.save();
        
        return res.status(200).json({
            Message : "OTP verified successfully",
            resetToken
        });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});   
    }
}

const resetPassword = async (req, res) => {
    try {
        const { resetToken, newPassword } = req.body;
        
        if(!resetToken || !newPassword){
            return res.status(400).json({ Message : "Reset Token and new password are required" });
        }

        const resetTokenHash = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

        const resetRequest = await passwordReset.findOne({
            resetTokenHash
        });

        if(!resetRequest){
            return res.status(400).json({ Message : "Invalid or expired reset token"});
        }

        if(resetRequest.resetTokenExpiresAt < new Date()){
            await passwordReset.deleteOne({
                _id : resetRequest._id
            });
            return res.status(400).json({ Message : "Reset Token has expired"});
        }

        const user = await User.findById(resetRequest.userId);

        if(!user) {
            return res.status(404).json({ Message : "User not found" })
        }

        user.password = newPassword;

        await user.save();

        await passwordReset.deleteOne({
            _id : resetRequest._id
        })

        return res.status(200).json({ Message : "Password Reset Successfully"});

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

const userLogout = async (req, res) => {
    res.clearCookie("token", {
        httpOnly : true,
        secure : true,
        sameSite : "none"
    });
    return res.status(200).json({ Message : "Logout Successfully" })
}

module.exports = {
    userRegister,
    userLogin,
    userLogout,
    authCheck,
    getCurrentUser,
    uploadProfilePicture,
    forgotPassword,
    verifyResetOTP,
    resetPassword,
    updateProfile,
    changePassword
};
