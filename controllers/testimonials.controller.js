const Testimonial = require('../models/testimonial.model.js');

exports.getAll = async (_req, res) => {
  const items = await Testimonial.find();
  res.json(items);
};

exports.getRandom = async (_req, res) => {
  const count = await Testimonial.countDocuments();
  const rand = Math.floor(Math.random() * count);
  const item = await Testimonial.findOne().skip(rand);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
};

exports.getById = async (req, res) => {
  try {
    const item = await Testimonial.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch {
    res.status(400).json({ message: 'Invalid ID' });
  }
};

exports.postNew = async (req, res) => {
  const { author, text } = req.body;
  const created = await Testimonial.create({ author, text });
  res.status(201).json(created);
};

exports.putById = async (req, res) => {
  try {
    const updated = await Testimonial.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (e) {
    const msg = e.name === 'ValidationError' ? e.message : 'Invalid ID';
    res.status(400).json({ message: msg });
  }
};

exports.deleteById = async (req, res) => {
  try {
    const deleted = await Testimonial.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'OK' });
  } catch {
    res.status(400).json({ message: 'Invalid ID' });
  }
};