const express = require('express');
const router = express.Router();
const c = require('../controllers/seats.controller.js');

router.get('/seats',        c.getAll);
router.get('/seats/random', c.getRandom);
router.get('/seats/:id',    c.getById);
router.post('/seats',       c.postNew);
router.put('/seats/:id',    c.putById);
router.delete('/seats/:id', c.deleteById);

module.exports = router;
