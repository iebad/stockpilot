const mongoose = require("mongoose");

const notificationSchema = mongoose.Schema({
    ownerId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    productId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Product",
        required : true
    },
    type : {
        type : String,
        enum : ["Low Stock", "Out of Stock"],
        required : true
    },
    message : {
        type : String,
        required : true
    },
    isRead : {
        type : Boolean,
        default : false
    }
}, {timestamps : true});

const Notification = mongoose.model("Notification", notificationSchema);

module.exports = Notification;