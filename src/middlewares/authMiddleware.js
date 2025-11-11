const logger = require('../logger');

module.exports = {
  ensureAuthenticated(req, res, next) {
    if (req.session && req.session.userId) return next();
    logger.warn('Acesso não autorizado');
    return res.status(401).json({ error: 'Não autorizado' });
  }
};
