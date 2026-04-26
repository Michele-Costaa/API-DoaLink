const doacaoService = require('../services/doacaoService');

exports.criar = async (req, res) => {
    try {
        
        const { doador_id, pontos_coleta_id, itens } = req.body;

        if (!doador_id || !pontos_coleta_id || !itens || itens.length === 0) {
            return res.status(400).json({ error: "Dados incompletos para registrar a doação." });
        }

        const resultado = await doacaoService.registrarDoacao(doador_id, pontos_coleta_id, itens);

        res.status(201).json(resultado);

    } catch (error) {
        
        res.status(500).json({ error: "Erro ao processar doação: " + error.message });
    }
};