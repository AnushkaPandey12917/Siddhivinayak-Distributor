const Enquiry = require('../models/Enquiry');
const { sendEmail } = require('../config/mailer');
const { logActivity } = require('../utils/logger');

exports.createEnquiry = async (req, res, next) => {
  try {
    const { name, email, phone, company, address, subject, message, items } = req.body;
    const count = await Enquiry.countDocuments();
    const enquiryNumber = `SVD-ENQ-${1000 + count + 1}`;

    const enquiry = await Enquiry.create({
      enquiryNumber,
      name,
      email,
      phone,
      company,
      address,
      subject: subject || 'Product Bulk Quotation Request',
      message,
      items: items || [],
      status: 'Pending',
    });

    // Best-effort email notifications
    try {
      await sendEmail({
        to: email,
        subject: `Enquiry Received - ${enquiryNumber} | Siddhivinayak Distributors`,
        html: `<h3>Thank you for reaching out, ${name}!</h3><p>Ref: <strong>${enquiryNumber}</strong></p><p>We will contact you shortly.</p>`,
      });
      await sendEmail({
        to: process.env.ADMIN_NOTIFICATION_EMAIL || 'siddhivinayak77d@gmail.com',
        subject: `🔥 New Customer Enquiry Received [${enquiryNumber}]`,
        html: `<h2>New Enquiry Submitted</h2><p><strong>Ref No:</strong> ${enquiryNumber}</p><p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Phone:</strong> ${phone}</p><p><strong>Message:</strong> ${message}</p>`,
      });
    } catch (_) {}

    res.status(201).json({
      success: true,
      message: 'Your enquiry has been submitted successfully! Ref: ' + enquiryNumber,
      enquiry,
    });
  } catch (error) {
    next(error);
  }
};

exports.getEnquiries = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 50 } = req.query;
    let allEnquiries = await Enquiry.find({});

    if (status && status !== 'All') {
      allEnquiries = allEnquiries.filter(e => e.status === status);
    }

    // Sort by newest first
    allEnquiries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const total = allEnquiries.length;
    const skip = (Number(page) - 1) * Number(limit);
    const enquiries = allEnquiries.slice(skip, skip + Number(limit));

    res.json({ success: true, count: enquiries.length, total, enquiries });
  } catch (error) {
    next(error);
  }
};

exports.updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, { status, notes }, { new: true });
    if (req.user) {
      await logActivity('Update Enquiry Status', req.user._id, req.user.name, req.ip, `Enquiry status set to ${status}`);
    }
    res.json({ success: true, enquiry });
  } catch (error) {
    next(error);
  }
};

exports.deleteEnquiry = async (req, res, next) => {
  try {
    await Enquiry.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Enquiry record removed' });
  } catch (error) {
    next(error);
  }
};
