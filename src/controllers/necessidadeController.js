const Necessidade = require('../models/necessidadeModel');

exports.criar = async (req, res) => {
    try {
        const novaNecessidade = await Necessidade.create(req.body);
        res.status(201).json(novaNecessidade);
    } catch (error) {
        res.status(400).json({ error: "Erro ao cadastrar necessidade: " + error.message });
    }
};

exports.listarPonto = async (req, res) => {
    try {
        const { id } = req.params;
        const necessidades = await Necessidade.findByPonto(id);
        res.json(necessidades);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};