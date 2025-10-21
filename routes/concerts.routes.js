const express = require('express');
const router = express.Router();
const c = require('../controllers/concerts.controller.js');

router.get('/concerts',        c.getAll);
router.get('/concerts/random', c.getRandom);
router.get('/concerts/:id',    c.getById);
router.post('/concerts',       c.postNew);
router.put('/concerts/:id',    c.putById);
router.delete('/concerts/:id', c.deleteById);

module.exports = router;
