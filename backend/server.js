const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Store server instance
let serverInstance = null;

// Routes
app.get('/', (req, res) => {
  const port = serverInstance ? serverInstance.address().port : PORT;
  res.json({ 
    message: '🏥 MediConnect Backend Server is Running!',
    status: 'OK',
    port: port,
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    service: 'MediConnect API',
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
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
});