const Seat = require('../models/seat.model.js');

exports.getAll = async (_req, res) => {
  const items = await Seat.find();
  res.json(items);
};

exports.getRandom = async (_req, res) => {
  const count = await Seat.countDocuments();
  const rand = Math.floor(Math.random() * count);
  const item = await Seat.findOne().skip(rand);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
};

exports.getById = async (req, res) => {
  const item = await Seat.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
};

exports.postNew = async (req, res) => {
  const { day, seat, client, email } = req.body;

  // sprawdź czy miejsce wolne
  const taken = await Seat.findOne({ day, seat });
  if (taken) return res.status(409).json({ message: 'Seat is already taken for this day' });

  const created = await Seat.create({ day, seat, client, email });
  res.status(201).json(created);
};

exports.putById = async (req, res) => {
  const { day, seat } = req.body;

  // jeśli zmieniasz day/seat, sprawdź kolizję
  if (day || seat) {
    const current = await Seat.findById(req.params.id);
    if (!current) return res.status(404).json({ message: 'Not found' });

    const newDay  = day  ?? current.day;
    const newSeat = seat ?? current.seat;

    const collision = await Seat.findOne({ _id: { $ne: current._id }, day: newDay, seat: newSeat });
    if (collision) return res.status(409).json({ message: 'Seat is already taken for this day' });
  }

  const updated = await Seat.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
};

exports.deleteById = async (req, res) => {
  const deleted = await Seat.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'OK' });
};
