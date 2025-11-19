// Importar módulos necesarios
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Importar el modelo de usuario
const Usuario = require('../modelos/User');

// Clave secreta para firmar el token (puedes moverla a .env)
const JWT_SECRET = process.env.JWT_SECRET || 'clave_super_segura';


// REGISTRO DE USUARIO
router.post('/register', async (req, res) => {
  const { username, password, email } = req.body;

  // Validar campos obligatorios
  if (!username || !password) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  try {
    // Verificar si el usuario ya existe
    const existingUser = await Usuario.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'El usuario ya existe' });
    }

    // Cifrar la contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Crear nuevo usuario
      const newUser = new Usuario({ username, passwordHash, email });
     await newUser.save();


    // Respuesta exitosa
    res.status(201).json({ message: 'Usuario registrado con éxito' });
  } catch (error) {
    // Error interno del servidor
    res.status(500).json({ error: error.message });
  }
});


// 🔐 LOGIN DE USUARIO
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    // Buscar usuario por nombre
    const user = await Usuario.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Crear token de sesión
    const token = jwt.sign(
      { id: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: '7d' } // Token válido por 7 días
    );

    // Respuesta exitosa con token
    res.json({
      message: 'Inicio de sesión exitoso',
      token,
      username: user.username,
    });
  } catch (error) {
    // Error interno del servidor
    res.status(500).json({ error: error.message });
  }
});

// Middleware para verificar el token JWT
function verificarToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'Token no proporcionado' });

  const token = authHeader.split(' ')[1];
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.user = decoded;
    next();
  });
}

// 📄 RUTA PARA VER PERFIL DEL USUARIO
router.get('/perfil', verificarToken, async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.user.id).populate('played', 'titulo categoria');
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    res.json({
      username: usuario.username,
      email: usuario.email,
      juegosJugados: usuario.played,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



// Exportar el router para usarlo en server.js
module.exports = router;
