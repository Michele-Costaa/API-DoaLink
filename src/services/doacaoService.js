const pool = require('../config/db');
const DoacaoModel = require('../models/doacaoModel');

const registrarDoacao = async (doador_id, pontos_coleta_id, itens) => {
    const client = await pool.connect();
    
    try {
        await client.query('BEGIN');

        const doacaoId = await DoacaoModel.insertDoacao(client, doador_id, pontos_coleta_id);

        for (const item of itens) {
            await DoacaoModel.insertItem(client, doacaoId, item.item_id, item.quantidade);
            await DoacaoModel.updateNecessidade(client, pontos_coleta_id, item.item_id, item.quantidade);
        }

        await client.query('COMMIT'); 
        return { doacaoId, message: "Doação registrada com sucesso!" };

    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

module.exports = { registrarDoacao };