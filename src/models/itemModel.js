const pool = require('../config/db');

const Item = {
    findAll: async () => {
        const result = await pool.query('SELECT * FROM itens ORDER BY nome ASC');
        return result.rows;
    },

    create: async (dados) => {
        const { nome, categoria } = dados;
        const query = `
            INSERT INTO itens (nome, categoria)
            VALUES ($1, $2)
            RETURNING *;
        `;
        const result = await pool.query(query, [nome, categoria]);
        return result.rows[0];
    }
};

module.exports = Item;