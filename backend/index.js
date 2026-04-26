const express = require('express');
const cors = require('cors');
require('dotenv').config();

const cricketRoutes = require('./routes/cricket');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Cricket App Backend API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      cricket: '/api/cricket'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Cricket API routes
app.use('/api/cricket', cricketRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📡 Cricket API: ${process.env.CRICKET_API_BASE_URL}`);
});

module.exports = app;
