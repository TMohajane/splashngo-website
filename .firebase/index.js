const functions = require('firebase-functions');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');
admin.initializeApp();

// Configure your email transport
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-admin-email@gmail.com',
    pass: 'your-email-password-or-app-password'
  }
});

exports.notifyAdminOnRegistration = functions.firestore
  .document('registrations/{regId}')
  .onCreate((snap, context) => {
    const data = snap.data();
    const mailOptions = {
      from: 'Splash N Go <your-admin-email@gmail.com>',
      to: 'your-admin-email@gmail.com',
      subject: 'New Splasher Registration',
      text: `A new registration has been submitted by ${data.name}.\n\nApprove in your admin panel or Firestore.`
    };
    return transporter.sendMail(mailOptions);
  });