const express = require('express');
const router = express.Router();
const Juegos = require('../modelos/Juegos');

// 📄 Obtener todos los juegos
router.get('/', async (req, res) => {
  try {
    const juegos = await Juego.find();
    res.json(juegos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los juegos' });
  }
});

// 📥 Crear un nuevo juego
router.post('/', async (req, res) => {
  const { titulo, descripcion, plataforma, genero } = req.body;

  if (!titulo || !plataforma) {
    return res.status(400).json({ error: 'Título y plataforma son obligatorios' });
  }

  try {
    const nuevoJuego = new Juego({ titulo, descripcion, plataforma, genero });
    await nuevoJuego.save();
    res.status(201).json(nuevoJuego);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el juego' });
  }
});

// 🗑️ Eliminar un juego por ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const juegoEliminado = await Juego.findByIdAndDelete(id);
    if (!juegoEliminado) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }
    res.json({ message: 'Juego eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el juego' });
  }
});

module.exports = router;
