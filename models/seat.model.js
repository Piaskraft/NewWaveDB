const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  day:    { type: Number, required: true, min: 1, max: 2, index: true },
  seat:   { type: Number, required: true, min: 1, max: 50, index: true },
  client: { type: String, required: true, trim: true },
  email:  { type: String, required: true, trim: true },
}, { timestamps: true });

// Unikalne miejsce w danym dniu:
seatSchema.index({ day: 1, seat: 1 }, { unique: true });

module.exports = mongoose.model('Seat', seatSchema);
