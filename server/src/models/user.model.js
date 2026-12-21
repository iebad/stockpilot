const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        maxLength : 16
    },
    email :{
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role : {
        type : String,
        enum : ["admin" ,"owner", "staff"],
        default : "owner"
    },
    ownerId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        default : null
    },
    lowStockThreshold : {
        type : Number,
        enum : [5, 10, 20],
        default : 10
    },
    theme : {
        type : String,
        enum : ["light", "dark"],
        default : "light"
    },
    permissions : {
        type : [{
            type : String,
            enum : ["sales", "products", "analytics"],
        }],
        default : []
    },
        profilePicture : {
        type : String,
        default : ""
    },
    businessName : {
        type : String,
        trim : true,
        default : ""
    },
    businessEmail : {
        type : String,
        trim : true,
        default : ""
    },
    businessPhone : {
        type : String,
        trim : true,
        default : ""
    },
    businessAddress : {
        type : String,
        trim : true,
        default : ""
    }
}, {timestamps: true} );

userSchema.pre("save", async function() {
    if(!this.isModified('password')) return;

    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);

module.exports = User;