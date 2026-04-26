const pool = require('../config/db');

const PontoColeta = {
    findAll: async () => {
        const result = await pool.query('SELECT * FROM pontos_coleta ORDER BY nome ASC');
        return result.rows;
    },

    create: async (dados) => {
        const { nome, email, endereco, cidade, estado, telefone } = dados;
        const query = `
            INSERT INTO pontos_coleta (nome, email, endereco, cidade, estado, telefone)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *;
        `;
        const result = await pool.query(query, [nome, email, endereco, cidade, estado, telefone]);
        return result.rows[0];
    }
};

module.exports = PontoColeta;