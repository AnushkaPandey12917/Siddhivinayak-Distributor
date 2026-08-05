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
    });

    // Send confirmation email to customer
    await sendEmail({
      to: email,
      subject: `Enquiry Received - ${enquiryNumber} | Siddhivinayak Distributors`,
      html: `
        <h3>Thank you for reaching out, ${name}!</h3>
        <p>We have received your quotation enquiry (<strong>Ref: ${enquiryNumber}</strong>).</p>
        <p>Our sales & distribution team is reviewing your requirements and will contact you shortly.</p>
        <br/>
        <p><strong>Siddhivinayak Distributors</strong><br/>Ghatkopar (West), Mumbai | Phone: +91 98337 54551</p>
      `,
    });

    // Send notification to admin
    await sendEmail({
      to: process.env.ADMIN_NOTIFICATION_EMAIL || 'siddhivinayak77d@gmail.com',
      subject: `🔥 New Customer Enquiry Received [${enquiryNumber}]`,
      html: `
        <h2>New Enquiry Submitted</h2>
        <p><strong>Ref No:</strong> ${enquiryNumber}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Company:</strong> ${company || 'N/A'}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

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
    let query = {};
    if (status && status !== 'All') query.status = status;

    const total = await Enquiry.countDocuments(query);
    const enquiries = await Enquiry.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, count: enquiries.length, total, enquiries });
  } catch (error) {
    next(error);
  }
};

exports.updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true }
    );
    if (req.user) {
      await logActivity('Update Enquiry Status', req.user._id, req.user.name, req.ip, `Enquiry ${enquiry.enquiryNumber} status set to ${status}`);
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
