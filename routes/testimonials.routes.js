const express = require('express');
const router = express.Router();
const c = require('../controllers/testimonials.controller.js');

router.get('/testimonials',        c.getAll);
router.get('/testimonials/random', c.getRandom);
router.get('/testimonials/:id',    c.getById);
router.post('/testimonials',       c.postNew);
router.put('/testimonials/:id',    c.putById);
router.delete('/testimonials/:id', c.deleteById);

module.exports = router;
