const Contact = require("../models/contact.model");

const createContact = async (req, res) => {
    try {
        const {contactName, email, subject, message } = req.body;
        
        const result = await Contact.create({
            contactName,
            email,
            subject,
            message
        });

        res.status(201).json({ Message : "Contact info Send"});
    } catch (error) {
        res.status(500).json("Internal Server Error");
    }

}

module.exports = createContact;