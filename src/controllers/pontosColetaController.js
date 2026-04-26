const PontoColeta = require('../models/pontoColetaModel');

exports.listar = async (req, res) => {
    try {
        const pontos = await PontoColeta.findAll();
        res.json(pontos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.criar = async (req, res) => {
    try {
        const novoPonto = await PontoColeta.create(req.body);
        res.status(201).json(novoPonto);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};