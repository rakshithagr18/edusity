const Contact = require('../models/Contact');

exports.addContact = async (req, res) => {
    const newContact = new Contact(req.body);
    await newContact.save();
    res.json({ message: "Message sent successfully!" });
};