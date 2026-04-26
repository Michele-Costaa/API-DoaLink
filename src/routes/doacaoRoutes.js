const express = require('express');
const router = express.Router();
const doacaoController = require('../controllers/doacaoController');

router.post('/', doacaoController.criar);

module.exports = router;