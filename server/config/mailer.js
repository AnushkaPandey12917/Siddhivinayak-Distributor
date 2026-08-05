const nodemailer = require('nodemailer');

let transporter = null;

const getTransporter = () => {
  if (!transporter) {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return null; // Email not configured
    }
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
};

const sendEmail = async ({ to, subject, html, text }) => {
  const t = getTransporter();
  if (!t) {
    console.log(`[Email]: Skipped (SMTP not configured). To: ${to} | Subject: ${subject}`);
    return { skipped: true };
  }

  const mailOptions = {
    from: process.env.EMAIL_FROM || `"Siddhivinayak Distributors" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html: html || text,
  };

  try {
    const info = await t.sendMail(mailOptions);
    console.log(`[Email]: Sent to ${to} | MessageId: ${info.messageId}`);
    return info;
  } catch (err) {
    console.warn(`[Email Error]: ${err.message}`);
    return { error: err.message };
  }
};

module.exports = { sendEmail };
