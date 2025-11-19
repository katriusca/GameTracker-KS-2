const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  plataforma: {
    type: String,
    required: true,
    trim: true,
  },
  genero: {
    type: String,
    required: true,
    trim: true,
  },
  añoLanzamiento: {
    type: String,
    required: true,
    trim: true,
  },
  thumb: {
    type: String,
    trim: true, // URL de la imagen o portada del juego
  },
  gameUrl: {
    type: String,
    trim: true, // enlace al juego o página de detalle
  },
  url: {
    type: String,
    trim: true, // imagen adicional o página del juego
  },
  completado: {
    type: Boolean,
    default: false,
  },
  horasJugadas: {
    type: Number,
    default: 0,
  },
  puntuacionMedia: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  reseñas: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Review',
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Juego', gameSchema);

