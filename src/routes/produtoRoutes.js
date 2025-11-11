const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');
const auth = require('../middlewares/authMiddleware');

router.post('/', auth.ensureAuthenticated, produtoController.create);
router.get('/', produtoController.list); // products list open
router.put('/:id', auth.ensureAuthenticated, produtoController.update);
router.delete('/:id', auth.ensureAuthenticated, produtoController.remove);

module.exports = router;
