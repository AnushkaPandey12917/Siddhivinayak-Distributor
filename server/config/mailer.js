const nodemailer = require('nodemailer');

const createTransporter = () => {
  if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_PASS !== 'your_app_password') {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  
  // Console fallback transporter if SMTP credentials are missing
  return {
    sendMail: async (options) => {
      console.log(`[Mail Sent Simulated] To: ${options.to} | Subject: ${options.subject}`);
      return { messageId: 'simulated-msg-id-12345' };
    }
  };
};

const sendEmail = async (options) => {
  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_FROM || '"Siddhivinayak Distributors" <siddhivinayak77d@gmail.com>',
      to: options.to,
      subject: options.subject,
      html: options.html || options.text,
    };
    const info = await transporter.sendMail(mailOptions);
    console.log(`[Email Dispatched]: ${info.messageId || 'Success'}`);
    return info;
  } catch (error) {
    console.error(`[Email Dispatch Error]: ${error.message}`);
    return null;
  }
};

module.exports = { sendEmail };
