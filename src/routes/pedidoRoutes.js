const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');
const auth = require('../middlewares/authMiddleware');

router.post('/', auth.ensureAuthenticated, pedidoController.create);
router.get('/', auth.ensureAuthenticated, pedidoController.list);
router.put('/:id', auth.ensureAuthenticated, pedidoController.update);
router.delete('/:id', auth.ensureAuthenticated, pedidoController.remove);

module.exports = router;
