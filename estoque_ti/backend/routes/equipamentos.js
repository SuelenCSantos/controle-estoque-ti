const express = require('express');
const router = express.Router();
const equipamentoController = require('../controllers/equipamentoController');

router.get('/', equipamentoController.listarEquipamentos);
router.post('/', equipamentoController.adicionarEquipamento);
router.delete('/:id', equipamentoController.excluirEquipamento);

module.exports = router;