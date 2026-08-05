const ContactMessage = require('../models/ContactMessage');
const { sendEmail } = require('../config/mailer');

exports.createContactMessage = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    const contactMsg = await ContactMessage.create({ name, email, phone, subject, message });

    try {
      await sendEmail({
        to: process.env.ADMIN_NOTIFICATION_EMAIL || 'siddhivinayak77d@gmail.com',
        subject: `New Contact Form Message from ${name}`,
        html: `<h3>Contact Message Received</h3><p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong> ${message}</p>`,
      });
    } catch (_) {}

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been sent.',
      contactMsg,
    });
  } catch (error) {
    next(error);
  }
};

exports.getContactMessages = async (req, res, next) => {
  try {
    const allMessages = await ContactMessage.find({});
    allMessages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ success: true, count: allMessages.length, messages: allMessages });
  } catch (error) {
    next(error);
  }
};

exports.updateContactStatus = async (req, res, next) => {
  try {
    const msg = await ContactMessage.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json({ success: true, message: msg });
  } catch (error) {
    next(error);
  }
};

exports.deleteContactMessage = async (req, res, next) => {
  try {
    await ContactMessage.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Message removed' });
  } catch (error) {
    next(error);
  }
};
