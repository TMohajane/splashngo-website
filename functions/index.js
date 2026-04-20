const { setGlobalOptions } = require("firebase-functions/v2");
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const logger = require("firebase-functions/logger");
const nodemailer = require("nodemailer");

// Set global options
setGlobalOptions({ maxInstances: 10 });

// Configure nodemailer transporter with Gmail and App Password
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "palminn180@gmail.com", // <-- Your Gmail address used to send emails
    pass: "fodumnxuduyqywgk",  // <-- Your Gmail App Password (keep secret!)
  },
});

// Firestore trigger for new registration
exports.notifyOnRegistration = onDocumentCreated("registrations/{docId}", async (event) => {
  const data = event.data.data();

  // Compose email
  const mailOptions = {
    from: '"Splash N Go" <palminn180@gmail.com>', // Sender (must match auth.user)
    to: "palminn180@gmail.com",                   // Recipient (where you want to receive notifications)
    subject: "New Splasher Registration",
    text: `
New registration received:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Location: ${data.location}
At least 18: ${data.criteria_age}
ID: ${data.criteria_id}
Smartphone: ${data.criteria_smartphone}
Bakkie/Utility Vehicle: ${data.criteria_vehicle}
Generator: ${data.criteria_generator}
Water Source: ${data.criteria_water}
Background Check: ${data.criteria_background}
Reliable: ${data.criteria_reliable}
Independent: ${data.criteria_independent}
Experience: ${data.criteria_experience}
Time: ${data.createdAt ? data.createdAt.toDate ? data.createdAt.toDate().toLocaleString() : data.createdAt : "N/A"}
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    logger.info("Notification email sent for new registration", mailOptions);
  } catch (error) {
    logger.error("Error sending notification email", error);
  }
});