const Pedido = require('../models/Pedido');
const Produto = require('../models/Produto');
const Usuario = require('../models/Usuario');
const logger = require('../logger');

module.exports = {
  async create(req, res) {
    try {
      const { usuarioId, produtos, valorTotal } = req.body;
      if (!usuarioId || !Array.isArray(produtos) || produtos.length === 0 || valorTotal === undefined) {
        return res.status(400).json({ error: 'Campos obrigatórios faltando' });
      }
      // validate user
      const user = await Usuario.findById(usuarioId);
      if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
      // validate products
      for (const item of produtos) {
        const p = await Produto.findById(item.produtoId);
        if (!p) return res.status(404).json({ error: 'Produto não encontrado: ' + item.produtoId });
      }
      const ped = await Pedido.create({ usuarioId, produtos, valorTotal });
      logger.info('Pedido criado: ' + ped._id);
      res.status(201).json(ped);
    } catch (err) {
      logger.error('Erro criar pedido: ' + err.message);
      res.status(500).json({ error: 'Erro ao criar pedido' });
    }
  },

  async list(req, res) {
    try {
      const items = await Pedido.find().populate('usuarioId').populate('produtos.produtoId');
      res.json(items);
    } catch (err) {
      logger.error('Erro listar pedidos: ' + err.message);
      res.status(500).json({ error: 'Erro ao listar pedidos' });
    }
  },

  async update(req, res) {
    try {
      const id = req.params.id;
      const { status } = req.body;
      const updated = await Pedido.findByIdAndUpdate(id, { $set: { status } }, { new: true });
      if (!updated) return res.status(404).json({ error: 'Pedido não encontrado' });
      logger.info('Pedido atualizado: ' + id);
      res.json(updated);
    } catch (err) {
      logger.error('Erro atualizar pedido: ' + err.message);
      res.status(500).json({ error: 'Erro ao atualizar pedido' });
    }
  },

  async remove(req, res) {
    try {
      const id = req.params.id;
      const deleted = await Pedido.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ error: 'Pedido não encontrado' });
      logger.info('Pedido deletado: ' + id);
      res.json({ msg: 'Pedido deletado' });
    } catch (err) {
      logger.error('Erro deletar pedido: ' + err.message);
      res.status(500).json({ error: 'Erro ao deletar pedido' });
    }
  }
};
