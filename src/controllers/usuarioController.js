const Usuario = require('../models/Usuario');
const logger = require('../logger');

module.exports = {
  async create(req, res) {
    try {
      const { nome, email, senha } = req.body;
      if (!nome || !email || !senha) return res.status(400).json({ error: 'Campos obrigatórios faltando' });
      const exists = await Usuario.findOne({ email });
      if (exists) return res.status(409).json({ error: 'Email já cadastrado' });
      const user = await Usuario.create({ nome, email, senha });
      logger.info('Usuário criado: ' + user._id);
      res.status(201).json(user);
    } catch (err) {
      logger.error('Erro criar usuário: ' + err.message);
      res.status(500).json({ error: 'Erro ao criar usuário' });
    }
  },

  async list(req, res) {
    try {
      const users = await Usuario.find().select('-senha');
      res.json(users);
    } catch (err) {
      logger.error('Erro listar usuários: ' + err.message);
      res.status(500).json({ error: 'Erro ao listar usuários' });
    }
  },

  async update(req, res) {
    try {
      const id = req.params.id;
      const { nome, email } = req.body;
      if (!nome && !email) return res.status(400).json({ error: 'Nada para atualizar' });
      const updated = await Usuario.findByIdAndUpdate(id, { $set: { nome, email } }, { new: true }).select('-senha');
      if (!updated) return res.status(404).json({ error: 'Usuário não encontrado' });
      logger.info('Usuário atualizado: ' + id);
      res.json(updated);
    } catch (err) {
      logger.error('Erro atualizar usuário: ' + err.message);
      res.status(500).json({ error: 'Erro ao atualizar usuário' });
    }
  },

  async remove(req, res) {
    try {
      const id = req.params.id;
      const deleted = await Usuario.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ error: 'Usuário não encontrado' });
      logger.info('Usuário deletado: ' + id);
      res.json({ msg: 'Usuário deletado' });
    } catch (err) {
      logger.error('Erro deletar usuário: ' + err.message);
      res.status(500).json({ error: 'Erro ao deletar usuário' });
    }
  }
};
