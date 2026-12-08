//Importar o Express para criar as rotas da API
const express = require('express');

// Criar um roteador separado para os endpoints de produto
const router = express.Router()

//Importar o controller que executara cada operação
const ProdutoController = require('../controllers/produtoController')

//GET, GET, POST,PUT,DELETE
router.get('/', ProdutoController.listar);
router.get('/:id', ProdutoController.buscarPorID);
router.post('/', ProdutoController.criar);
router.put('/:id', ProdutoController.atualizar);
router.delete('/:id', ProdutoController.excluir);

//Exportar as rotas para o server principal
module.exports = router