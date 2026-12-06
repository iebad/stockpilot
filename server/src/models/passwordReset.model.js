const mongoose = require("mongoose");

const passwordResetSchema = mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    },
    otpHash : {
        type : String,
        required : true
    },
    expiresAt : {
        type : Date,
        required : true
    },
    attempts : {
        type : Number,
        default : 0
    },
    resetTokenHash : {
        type : String
    },
    resetTokenExpiresAt : {
        type : Date
    }
}, {timestamps : true});

const passwordReset = mongoose.model("PasswordReset", passwordResetSchema);

module.exports = passwordReset;