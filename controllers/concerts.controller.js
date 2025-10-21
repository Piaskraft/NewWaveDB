// controllers/concerts.controller.js
const Concert = require('../models/concert.model.js');

const isHex24 = (s) => typeof s === 'string' && /^[a-f0-9]{24}$/i.test(s);

exports.getAll = async (_req, res) => {
  try {
    const items = await Concert.find();
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.getRandom = async (_req, res) => {
  try {
    const count = await Concert.countDocuments();
    const rand = Math.floor(Math.random() * count);
    const item = await Concert.findOne().skip(rand);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const key = req.params.id;
    const item = isHex24(key)
      ? await Concert.findById(key)
      : await Concert.findOne({ id: Number(key) });

    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (e) {
    res.status(400).json({ message: 'Invalid ID' });
  }
};

exports.postNew = async (req, res) => {
  try {
    // jeśli chcesz przyjmować id z body, możesz go podać
    const created = await Concert.create(req.body);
    res.status(201).json(created);
  } catch (e) {
    if (e.name === 'ValidationError') return res.status(400).json({ message: e.message });
    if (e.code === 11000) return res.status(409).json({ message: 'Duplicate key' });
    res.status(500).json({ message: e.message });
  }
};

exports.putById = async (req, res) => {
  try {
    const key = req.params.id;
    const filter = isHex24(key) ? { _id: key } : { id: Number(key) };

    const updated = await Concert.findOneAndUpdate(
      filter,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'OK', concert: updated });
  } catch (e) {
    const msg = e.name === 'ValidationError' ? e.message : 'Invalid ID';
    res.status(400).json({ message: msg });
  }
};

exports.deleteById = async (req, res) => {
  try {
    const key = req.params.id;
    const filter = isHex24(key) ? { _id: key } : { id: Number(key) };

    const deleted = await Concert.findOneAndDelete(filter);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'OK' });
  } catch (e) {
    res.status(400).json({ message: 'Invalid ID' });
  }
};
