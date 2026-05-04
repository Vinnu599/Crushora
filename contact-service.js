const express = require('express');
const nodemailer = require('nodemailer');
const twilio = require('twilio');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Email setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password'
  }
});

// Twilio setup
const client = twilio('TWILIO_ACCOUNT_SID', 'TWILIO_AUTH_TOKEN');

app.post('/send-message', (req, res) => {
  const { name, email, phone, message } = req.body;

  // Send Email
  transporter.sendMail({
    from: email,
    to: 'your-email@gmail.com',
    subject: `New message from ${name}`,
    text: message
  });

  // Send SMS
  client.messages.create({
    body: `New message from ${name}: ${message}`,
    from: '+1XXXXXXXXXX', // your Twilio number
    to: '+91XXXXXXXXXX'   // your phone number
  });

  res.send({ success: true });
});

app.listen(3000, () => console.log('Server running on port 3000'));