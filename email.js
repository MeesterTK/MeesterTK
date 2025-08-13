const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendTicket(email, eventName, qrCode) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: `${eventName} - Your Ticket`,
    html: `<h1>${eventName} Ticket</h1><p>Here is your ticket QR:</p><img src="${qrCode}" />`
  });
}

module.exports = { sendTicket };