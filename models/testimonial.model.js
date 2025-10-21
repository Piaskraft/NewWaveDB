const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  author: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
  text:   { type: String, required: true, trim: true, minlength: 2, maxlength: 2000 },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
