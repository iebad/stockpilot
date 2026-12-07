const User = require("../models/user.model");


const createStaff = async (req, res) => {
    try {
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
        return res.status(500).json({ Message : "Internal Server Error"});
    }
}

module.exports = {
    createStaff
}