const pool = require('../config/db');

const runMigrations = async () => {
    try {
        console.log("Iniciando migrações");

        //Tabelas sem FK (Independentes)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS pontos_coleta (
                id SERIAL PRIMARY KEY,
                nome VARCHAR(255) NOT NULL,
                email VARCHAR(255),
                endereco TEXT NOT NULL,
                cidade VARCHAR(255) NOT NULL,
                estado VARCHAR(2) NOT NULL,
                telefone VARCHAR(20),
                status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'lotado', 'inativo')),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS itens (
               id SERIAL PRIMARY KEY,
               nome VARCHAR(255) NOT NULL,
               categoria VARCHAR(50) NOT NULL,
               created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
            );

            CREATE TABLE IF NOT EXISTS doadores (
                id SERIAL PRIMARY KEY,
                nome VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                telefone VARCHAR(20) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        //Tabelas com FK (Dependentes)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS necessidades (
                id SERIAL PRIMARY KEY,
                pontos_coleta_id INTEGER REFERENCES pontos_coleta(id),
                item_id INTEGER REFERENCES itens(id),
                quantidade_necessaria INT NOT NULL CHECK (quantidade_necessaria > 0),
                quantidade_recebida INT DEFAULT 0 CHECK (quantidade_recebida >= 0),
                prioridade VARCHAR(20) DEFAULT 'media' CHECK (prioridade IN ('baixa', 'media', 'alta', 'emergencial')),
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(pontos_coleta_id, item_id)
            );

            CREATE TABLE IF NOT EXISTS doacoes (
                id SERIAL PRIMARY KEY,
                doador_id INTEGER REFERENCES doadores(id),
                pontos_coleta_id INTEGER REFERENCES pontos_coleta(id),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS doacao_itens (
                id SERIAL PRIMARY KEY,
                doacao_id INTEGER REFERENCES doacoes(id),
                item_id INTEGER REFERENCES itens(id),
                quantidade INTEGER NOT NULL
            );
        `);

        console.log("Tabelas criadas com sucesso!");
    } catch (error) {
        console.error("Erro ao criar tabelas:", error.message);
    }
};

module.exports = runMigrations;

runMigrations()