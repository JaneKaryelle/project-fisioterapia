// 1. ADIÇÃO CRÍTICA: Carrega as variáveis do arquivo .env (DEVE ser a primeira linha)
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const fichaRoutes = require('./routes/FichaRoute'); // Importa o pacote de rotas

// 2. Importa a conexão do banco para garantir que ele seja iniciado junto com o servidor
const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

app.use(fichaRoutes);

// Usa a porta do .env ou a 3000 como padrão caso o .env não seja lido
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});