const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const logger = require('../logger');

// login
router.post('/', async (req, res) => {
  try {
    const { email, senha } = req.body;
    if (!email || !senha) return res.status(400).json({ error: 'Email e senha são obrigatórios' });
    const user = await Usuario.findOne({ email, senha }); // plain validation as requested
    if (!user) return res.status(401).json({ error: 'Credenciais inválidas' });
    req.session.userId = user._id.toString();
    logger.info('Usuário logado: ' + user._id);
    res.json({ msg: 'Login realizado com sucesso' });
  } catch (err) {
    logger.error('Erro no login: ' + err.message);
    res.status(500).json({ error: 'Erro no login' });
  }
});

// logout
router.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ error: 'Erro ao encerrar sessão' });
    res.json({ msg: 'Logout realizado' });
  });
});

module.exports = router;
