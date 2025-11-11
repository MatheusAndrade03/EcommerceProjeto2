const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const auth = require('../middlewares/authMiddleware');

router.post('/', auth.ensureAuthenticated, usuarioController.create);
router.get('/', auth.ensureAuthenticated, usuarioController.list);
router.put('/:id', auth.ensureAuthenticated, usuarioController.update);
router.delete('/:id', auth.ensureAuthenticated, usuarioController.remove);

module.exports = router;
