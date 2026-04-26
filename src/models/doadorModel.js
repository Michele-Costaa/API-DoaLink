const pool = require('../config/db');

const Doador = {
    findAll: async () => {
        const result = await pool.query('SELECT * FROM doadores ORDER BY nome ASC');
        return result.rows;
    },

    create: async (dados) => {
        const { nome, email, telefone } = dados;
        const query = `
            INSERT INTO doadores (nome, email, telefone)
            VALUES ($1, $2, $3)
            RETURNING *;
        `;
        const result = await pool.query(query, [nome, email, telefone]);
        return result.rows[0];
    }
};

module.exports = Doador;