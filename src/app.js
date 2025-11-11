const express = require('express');
const session = require('express-session');
const connectDB = require('./database');
const logger = require('./logger');
const produtoRoutes = require('./routes/produtoRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const authRoutes = require('./routes/authRoutes');
const MongoStore = require('connect-mongo');

const app = express();
app.use(express.json());

// Sessions (stored in Mongo)
app.use(session({
  secret: 'sua_chave_secreta_local',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: 'mongodb://127.0.0.1:27017/ecommerce-sessions' }),
  cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
}));

// routes
app.use('/login', authRoutes);
app.use('/usuarios', usuarioRoutes);
app.use('/produtos', produtoRoutes);
app.use('/pedidos', pedidoRoutes);

const PORT = process.env.PORT || 3000;
(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      console.log('Server running on port', PORT);
    });
  } catch (err) {
    logger.error('Failed to start server: ' + err.message);
    console.error(err);
    process.exit(1);
  }
})();
