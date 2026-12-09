const Notification = require("../models/notification.model");

const getNotifications = async (req, res) => {
    try {
        const ownerId = req.currentUser.role === "staff" ? req.currentUser.ownerId : req.user.userId;

        const notifications = await Notification.find({ ownerId }).sort({ createdAt : -1 });

        return res.status(200).json({notifications});
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

module.exports = {
    getNotifications
}