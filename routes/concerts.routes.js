const express = require('express');
const router = express.Router();
const Concert = require('../models/concert.model'); // model Mongo

// GET all concerts
router.get('/concerts', async (req, res) => {
  try {
    const concerts = await Concert.find(); // pobiera wszystko z kolekcji
    res.json(concerts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
