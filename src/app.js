const cors = require('cors');
const express = require('express')
const pontosColetaRoutes = require('./routes/pontosColetaRoutes');
const itensRoutes = require('./routes/itensRoutes');
const doadoresRoutes = require('./routes/doadoresRoutes');
const necessidadeRoutes = require('./routes/necessidadeRoutes');
const doacaoRoutes = require('./routes/doacaoRoutes');

const app = express()

app.use(express.json())
app.use(cors());

app.get('/', (req, res) => {
  res.send('API DoaLink rodando 🚀')
})
app.use('/pontos-coleta', pontosColetaRoutes);
app.use('/itens', itensRoutes);
app.use('/doadores', doadoresRoutes);
app.use('/necessidades', necessidadeRoutes);
app.use('/doacoes', doacaoRoutes);

module.exports = app