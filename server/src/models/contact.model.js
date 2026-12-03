const mongoose = require("mongoose");

const contactSchema = mongoose.Schema({
    contactName : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        lowercase : true,
        trim : true
    },
    subject : {
        type : String,
        required : true
    },
    message : {
        type : String
    }
})
 
const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;