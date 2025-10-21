
// server.js
require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const pingRoutes = require('./routes/ping.routes.js');

// TRASY — UWAGA: końcówki .js są obowiązkowe
const testimonialsRoutes = require('./routes/testimonials.routes.js');
const concertsRoutes     = require('./routes/concerts.routes.js');
const seatsRoutes        = require('./routes/seats.routes.js');

const app = express();
const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/NewWaveDB';

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger
app.use((req, _res, next) => {
  console.log('> ', req.method, req.url);
  next();
});

// MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to database'))
  .catch(err => console.error('❌ Mongo error:', err));

// Rejestracja tras (UŻYWAMY stałych z require powyżej)
app.use('/api', testimonialsRoutes);
app.use('/api', concertsRoutes);
app.use('/api', seatsRoutes);
app.use('/api', pingRoutes);
// 404
app.use((_req, res) => res.status(404).json({ message: 'Not found' }));

// Start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
