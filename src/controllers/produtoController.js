const Produto = require('../models/Produto');
const logger = require('../logger');

module.exports = {
  async create(req, res) {
    try {
      const { nome, preco, estoque, descricao } = req.body;
      if (!nome || preco === undefined || estoque === undefined) return res.status(400).json({ error: 'Campos obrigatórios faltando' });
      const p = await Produto.create({ nome, preco, estoque, descricao });
      logger.info('Produto criado: ' + p._id);
      res.status(201).json(p);
    } catch (err) {
      logger.error('Erro criar produto: ' + err.message);
      res.status(500).json({ error: 'Erro ao criar produto' });
    }
  },

  async list(req, res) {
    try {
      const items = await Produto.find();
      res.json(items);
    } catch (err) {
      logger.error('Erro listar produtos: ' + err.message);
      res.status(500).json({ error: 'Erro ao listar produtos' });
    }
  },

  async update(req, res) {
    try {
      const id = req.params.id;
      const { nome, preco, estoque, descricao } = req.body;
      const updated = await Produto.findByIdAndUpdate(id, { $set: { nome, preco, estoque, descricao } }, { new: true });
      if (!updated) return res.status(404).json({ error: 'Produto não encontrado' });
      logger.info('Produto atualizado: ' + id);
      res.json(updated);
    } catch (err) {
      logger.error('Erro atualizar produto: ' + err.message);
      res.status(500).json({ error: 'Erro ao atualizar produto' });
    }
  },

  async remove(req, res) {
    try {
      const id = req.params.id;
      const deleted = await Produto.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ error: 'Produto não encontrado' });
      logger.info('Produto deletado: ' + id);
      res.json({ msg: 'Produto deletado' });
    } catch (err) {
      logger.error('Erro deletar produto: ' + err.message);
      res.status(500).json({ error: 'Erro ao deletar produto' });
    }
  }
};
