const express = require('express');
const cors = require('cors');
const articleRoutes = require('./routes/articleroutes');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(express.static('upload'));

// Rutas
app.get('/', (req, res) => {
  res.json({ message: 'Servidor OK - Sesión 2' });
});

app.use('/articles', articleRoutes);

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, error: 'Error en servidor' });
});

module.exports = app;