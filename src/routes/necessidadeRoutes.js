const express = require('express');
const router = express.Router();
const controller = require('../controllers/necessidadeController');

router.post('/', controller.criar);
router.get('/ponto/:id', controller.listarPonto);

module.exports = router;