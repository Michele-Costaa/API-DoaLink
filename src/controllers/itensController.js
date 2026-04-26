const Itens = require('../models/itemModel');

exports.listar = async (req, res) => {
    try {
        const itens = await Itens.findAll();
        res.json(itens);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.criar = async (req, res) => {
    try {
        const novoItem = await Itens.create(req.body);
        res.status(201).json(novoItem);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};