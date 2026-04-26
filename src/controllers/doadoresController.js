const Doadores = require('../models/doadorModel');

exports.listar = async (req, res) => {
    try {
        const pontos = await Doadores.findAll();
        res.json(pontos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.criar = async (req, res) => {
    try {
        const novoDoador = await Doadores.create(req.body);
        res.status(201).json(novoDoador);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};