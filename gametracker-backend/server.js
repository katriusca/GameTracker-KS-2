const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Rutas
const rutasJuegos = require('./rutas/juegos');
const rutasReviews = require('./rutas/reviews');
const rutasAuth = require('./rutas/auth');

// URI directa sin .env
const MONGO_URI = 'mongodb+srv://jacobogarcesoquendo:aFJzVMGN3o7fA38A@cluster0.mqwbn.mongodb.net/katriusca?retryWrites=true&w=majority';

// Conexión a MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch((err) => console.error('❌ Error de conexión:', err));

// Configuración de Express
const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/juegos', rutasJuegos);
app.use('/api/reviews', rutasReviews);
app.use('/api/auth', rutasAuth);

// Puerto
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
