// controllers/usuario.controller.js
import { Usuario } from '../models/index.js';
import bcrypt from 'bcrypt';

// Listar todos los usuarios
export async function obtenerUsuarios(req, res) {
  try {
    const usuarios = await Usuario.findAll({
      attributes: ['id', 'nombre', 'correo']
    });
    res.json(usuarios);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
}

// Obtener un usuario por ID
export async function obtenerUsuarioPorId(req, res) {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

  try {
    const usuario = await Usuario.findByPk(id, {
      attributes: ['id', 'nombre', 'correo']
    });
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(usuario);
  } catch (err) {
    res.status(500).json({ error: 'Error al buscar el usuario' });
  }
}

// Actualizar un usuario (nombre, correo, password)
export async function actualizarUsuario(req, res) {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

  const { nombre, correo, password } = req.body;

  try {
    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    // Actualización segura y normalizada
    if (nombre) usuario.nombre = nombre.trim();
    if (correo) usuario.correo = correo.trim().toLowerCase();
    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      usuario.password = hashed;
    }

    await usuario.save();
    res.json({ mensaje: 'Usuario actualizado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
}

// Eliminar usuario
export async function eliminarUsuario(req, res) {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

  try {
    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    await usuario.destroy();
    res.json({ mensaje: 'Usuario eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar usuario' });
  }
}