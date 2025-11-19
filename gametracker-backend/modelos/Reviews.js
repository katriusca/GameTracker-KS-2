const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  juego: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Juego',
    required: true,
  },
  autorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  autorNombre: {
    type: String,
    required: true,
    trim: true,
  },
  estrellas: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comentario: {
    type: String,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Review', reviewSchema);

      