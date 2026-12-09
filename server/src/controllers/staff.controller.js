const User = require("../models/user.model");


const createStaff = async (req, res) => {
    try {

        const owner = await User.findById( req.user.userId );

        if(!owner || owner.role !== "owner"){
            return res.status(403).json({ Message : "Only Owners can create staff accounts"});
        }

        const { name, email, password, permissions } = req.body;

        const existingUser = await User.findOne({ email });

        if(existingUser){
            return res.status(409).json({ Message : "Email Already registered"});
        }

        const staff = await User.create({
            name,
            email,
            password,
            role : "staff",
            ownerId : req.user.userId,
            permissions
        });

        return res.status(201).json({ Message : "Staff Created Successfully"});
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Message : "Internal Server Error"});
    }
}

const getStaff = async (req, res) => {
    try {

        if(req.currentUser.role !== "owner"){
            return res.status(403).json({Message : "Only owners can view staff"});
        }
        
        const staff = await User.find({
            role : "staff",
            ownerId : req.user.userId
        }).select("-password");

        return res.status(200).json({staff});
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({Error : "Internal Server Error"});
    }
}

const updateStaff = async (req, res) => {
    try {
        if(req.currentUser.role != "owner") {
            return res.status(403).json({Message : "Only owners can update staff"});
        }

        const staff = await User.findById(req.params.id);

        if(!staff || staff.role !== "staff" || !staff.ownerId.equals(req.currentUser._id)){
            return res.status(404).json({ Message : "Staff not found"});
        }

        const { name, permissions } = req.body;

        const updateStaff = await User.findByIdAndUpdate(
            req.params.id,
            {
                name,
                permissions
            },
            {
                new : true,
                runValidators : true
            }
        ).select("-password");

        return res.status(200).json({ Message : "Staff Updated Successfully"});

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({Error : "Internal Server Error"});
    }
}

const deleteStaff = async (req, res) => {
    try {
        if(req.currentUser.role !== "owner") {
            return res.status(403).json({ Message : "Only owners can delete staff"});
        }

        const staff = await User.findById(req.params.id);

        if(!staff || staff.role != "staff" || !staff.ownerId.equals(req.currentUser._id)) {
            return res.status(404).json({ Message : "Staff not found"});
        }
        
        await User.findByIdAndDelete(req.params.id);

        return res.status(200).json({ Message : "Staff Deleted Successfully"});
        
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

module.exports = {
    createStaff,
    getStaff,
    updateStaff,
    deleteStaff
}