const express = require('express');
const router = express.Router();
const Testimonial = require('../models/testimonial.model');

// GET all testimonials
router.get('/testimonials', async (req, res) => {
  try {
    const testimonials = await Testimonial.find();
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
