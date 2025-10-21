// server.js
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// --- ROUTES (końcówki .js obowiązkowe) ---
const pingRoutes = require('./routes/ping.routes.js');
const testimonialsRoutes = require('./routes/testimonials.routes.js');
const concertsRoutes = require('./routes/concerts.routes.js');
const seatsRoutes = require('./routes/seats.routes.js');

const app = express();
const PORT = process.env.PORT || 8000;

// UŻYWAMY TYLKO MONGODB_URI (z .env). Fallback na lokalną bazę dla dev.
const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/NewWaveDB';

// --- MONGO (TYLKO RAZ) ---
mongoose.connect(URI)
  .then(() => console.log('✅ Połączono z MongoDB Atlas / lokalnie'))
  .catch(err => console.error('❌ Błąd połączenia z MongoDB:', err));

// --- MIDDLEWARES ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, _res, next) => {
  console.log('> ', req.method, req.url);
  next();
});

// --- ROUTES ---
app.use('/api', pingRoutes);
app.use('/api', testimonialsRoutes);
app.use('/api', concertsRoutes);
app.use('/api', seatsRoutes);

// --- 404 ---
app.use((_req, res) => res.status(404).json({ message: 'Not found' }));

// --- START ---
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
