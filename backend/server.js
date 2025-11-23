const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mediconnect';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => console.log('❌ MongoDB connection error:', err.message));

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected');
});

app.use(cors());
app.use(express.json());

// Email transporter configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Verify email connection
transporter.verify(function(error, success) {
  if (error) {
    console.log('❌ Email service error:', error.message);
  } else {
    console.log('✅ Email service is ready');
  }
});

// Store server instance
let serverInstance = null;

// Routes
app.get('/', (req, res) => {
  const port = serverInstance ? serverInstance.address().port : PORT;
  res.json({ 
    message: '🏥 MediConnect Backend Server is Running!',
    status: 'OK',
    port: port,
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    service: 'MediConnect API',
    database: {
      connected: mongoose.connection.readyState === 1,
      state: mongoose.connection.readyState
    },
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API endpoints
app.get('/api/doctors', (req, res) => {
  res.json({
    message: 'Doctors API endpoint',
    data: []
  });
});

app.get('/api/patients', (req, res) => {
  res.json({
    message: 'Patients API endpoint',
    data: []
  });
});

app.get('/api/pharmacy', (req, res) => {
  res.json({
    message: 'Pharmacy API endpoint',
    data: []
  });
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Save to file as backup
  const contactData = {
    name,
    email,
    subject,
    message,
    timestamp: new Date().toISOString()
  };

  const contactsFile = path.join(__dirname, 'contacts.json');
  let contacts = [];
  
  // Read existing contacts
  if (fs.existsSync(contactsFile)) {
    const fileContent = fs.readFileSync(contactsFile, 'utf8');
    contacts = JSON.parse(fileContent);
  }
  
  // Add new contact
  contacts.push(contactData);
  
  // Save to file
  fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));
  console.log('✅ Contact form saved:', contactData);

  // Email content
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_TO || 'srisaigutha96@gmail.com',
    subject: `MediConnect Contact Form: ${subject}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
      <hr>
      <p><small>This email was sent from the MediConnect contact form.</small></p>
    `,
    replyTo: email
  };

  try {
    // Try to send email if credentials are configured
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.EMAIL_PASS !== 'your_app_password_here') {
      await transporter.sendMail(mailOptions);
      console.log('✅ Email sent successfully');
    }
    
    res.status(200).json({ 
      success: true, 
      message: 'Message received successfully! We will contact you soon.' 
    });
  } catch (error) {
    console.error('Email error:', error.message);
    // Still return success since we saved to file
    res.status(200).json({ 
      success: true, 
      message: 'Message received successfully! We will contact you soon.' 
    });
  }
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something went wrong!'
  });
});

// Function to start server with port retry
function startServer(port) {
  serverInstance = app.listen(port, () => {
    console.log(`
🚀 MEDICONNECT BACKEND SERVER STARTED
📍 Port: ${port}
🌍 URL: http://localhost:${port}
🕐 Time: ${new Date().toLocaleString()}

Available Endpoints:
✅ GET  /           - Server status
✅ GET  /health     - Health check
✅ GET  /api/doctors - Doctors API
✅ GET  /api/patients - Patients API
✅ GET  /api/pharmacy - Pharmacy API
✅ POST /api/contact - Contact form
    `);
  });

  serverInstance.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is busy, trying port ${port + 1}...`);
      serverInstance.close();
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

// Start the server
startServer(PORT);

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  if (serverInstance) {
    serverInstance.close(() => {
      console.log('Server closed');
      mongoose.connection.close().then(() => {
        console.log('MongoDB connection closed');
        process.exit(0);
      });
    });
  } else {
    mongoose.connection.close().then(() => {
      process.exit(0);
    });
  }
});