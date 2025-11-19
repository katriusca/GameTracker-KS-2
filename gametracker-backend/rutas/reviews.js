const express = require('express');
const router = express.Router();
const Review = require('../modelos/Reviews');

// 📄 Obtener reseñas de un juego específico
router.get('/:juegoId', async (req, res) => {
  const { juegoId } = req.params;

  try {
    const reviews = await Review.find({ juegoId });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las reseñas' });
  }
});

// 📥 Crear una nueva reseña
router.post('/', async (req, res) => {
  const { juegoId, usuario, comentario, calificacion } = req.body;

  if (!juegoId || !usuario || !comentario || !calificacion) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  try {
    const nuevaReview = new Review({ juegoId, usuario, comentario, calificacion });
    await nuevaReview.save();
    res.status(201).json(nuevaReview);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la reseña' });
  }
});

// 🗑️ Eliminar una reseña por ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const reviewEliminada = await Review.findByIdAndDelete(id);
    if (!reviewEliminada) {
      return res.status(404).json({ error: 'Reseña no encontrada' });
    }
    res.json({ message: 'Reseña eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la reseña' });
  }
});

module.exports = router;
