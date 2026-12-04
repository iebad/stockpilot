const express = require("express");
const User = require("../models/user.model.js");
const bcrypt = require("bcrypt");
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

const uploadProfilePicture = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({ Error : "User Not Found"});
        };

        user.profilePicture = `/uploads/profiles/${req.file.filename}`;

        await user.save();

        res.status(200).json({ Message : "Profile Picture Updated Successfully" });
    } catch (error) {
        console.error(error.message);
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
    const { email, password} = req.body;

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
            process.env.JWT_SECRET
        )

        res.cookie("token", token, {
            httpOnly : true,
            sameSite : "none",
            secure : true,
            maxAge : 1 * 24 * 60 * 60 * 1000
        });
    

    return res.status(200).json({ Message : "Login Successfully"});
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
    uploadProfilePicture
};
