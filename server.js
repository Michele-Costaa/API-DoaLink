require('dotenv').config();

const app = require('./src/app');
const pool = require('./src/config/db');

const PORT = process.env.PORT || 3000;

// Teste de conexão com o banco
async function testarConexao() {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('Conectado ao banco!');
    console.log(result.rows);
  } catch (error) {
    console.error('Erro ao conectar no banco:', error.message);
  }
}

testarConexao();

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});