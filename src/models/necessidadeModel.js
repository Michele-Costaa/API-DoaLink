const pool = require('../config/db');

const Necessidade = {
    
    create: async (dados) => {
        const { pontos_coleta_id, item_id, quantidade_necessaria, prioridade } = dados;
        const query = `
            INSERT INTO necessidades (pontos_coleta_id, item_id, quantidade_necessaria, prioridade)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;
        const values = [pontos_coleta_id, item_id, quantidade_necessaria, prioridade];
        const result = await pool.query(query, values);
        return result.rows[0];
    },

   
    findByPonto: async (pontos_coleta_id) => {
        const query = `
            SELECT n.*, i.nome as item_nome 
            FROM necessidades n
            JOIN itens i ON n.item_id = i.id
            WHERE n.pontos_coleta_id = $1
        `;
        const result = await pool.query(query, [pontos_coleta_id]);
        return result.rows;
    }
};

module.exports = Necessidade;