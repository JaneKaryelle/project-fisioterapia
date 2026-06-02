const express = require('express');
const router = express.Router();

// Importa cada ação isolada
const cadastrarFicha = require('../controllers/ficha/Cadastrar');
const listarFichas = require('../controllers/ficha/Listar');
const atualizarFicha = require('../controllers/ficha/Atualizar');
const deletarFicha = require('../controllers/ficha/Delete');

// Define as rotas usando as funções importadas
router.post('/cadastrar', cadastrarFicha);
router.get('/listar', listarFichas);
router.put('/editar/:id', atualizarFicha);
router.delete('/deletar/:id', deletarFicha);

module.exports = router; // Exporta o pacote de rotas completo