const mongoose = require('mongoose');

const concertSchema = new mongoose.Schema({
 id: { type: Number, index: true, unique: true, sparse: true },
  performer: { type: String, required: true, trim: true },
  genre:     { type: String, required: true, trim: true },
  price:     { type: Number, required: true, min: 0 },
  day:       { type: Number, required: true, min: 1, max: 2 },
  image:     { type: String, required: true, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Concert', concertSchema);
