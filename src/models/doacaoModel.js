const Doacao = {
    insertDoacao: async (client, doador_id, pontos_coleta_id) => {
        const query = `INSERT INTO doacoes (doador_id, pontos_coleta_id) VALUES ($1, $2) RETURNING id;`;
        const res = await client.query(query, [doador_id, pontos_coleta_id]);
        return res.rows[0].id;
    },

    insertItem: async (client, doacao_id, item_id, quantidade) => {
        const query = `INSERT INTO doacao_itens (doacao_id, item_id, quantidade) VALUES ($1, $2, $3);`;
        await client.query(query, [doacao_id, item_id, quantidade]);
    },

    updateNecessidade: async (client, pontos_coleta_id, item_id, quantidade) => {
        const query = `
            UPDATE necessidades 
            SET quantidade_recebida = quantidade_recebida + $1
            WHERE pontos_coleta_id = $2 AND item_id = $3;
        `;
        await client.query(query, [quantidade, pontos_coleta_id, item_id]);
    }
};

module.exports = Doacao;