// controllers/auth.controller.js
import * as authService from '../services/auth.service.js';

export async function registrar(req, res, next) {
  try {
    const { nombre, correo, password } = req.body;

    // Validación básica
    if (!nombre || !correo || !password) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const nuevoUsuario = await authService.registrarUsuario({
      nombre: nombre.trim(),
      correo: correo.trim().toLowerCase(),
      password: password.trim()
    });

    res.status(201).json(nuevoUsuario);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function login(req, res, next) {
  try {
    const { correo, password } = req.body;

    // Validación básica
    if (!correo || !password) {
      return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
    }

    const datos = await authService.loginUsuario({
      correo: correo.trim().toLowerCase(),
      password: password.trim()
    });

    res.json(datos);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}