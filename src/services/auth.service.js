// services/auth.service.js
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Usuario } from '../models/index.js';

export async function registrarUsuario({ nombre, correo, password }) {
  // Normalizar correo para evitar duplicados por mayúsculas o espacios
  const correoNormalizado = correo.trim().toLowerCase();

  const existe = await Usuario.findOne({ where: { correo: correoNormalizado } });
  if (existe) throw new Error('El correo ya está en uso');

  const hash = await bcrypt.hash(password, 10);

  const usuario = await Usuario.create({
    nombre: nombre.trim(),
    correo: correoNormalizado,
    password: hash,
  });

  return {
    id: usuario.id,
    nombre: usuario.nombre,
    correo: usuario.correo,
  };
}

export async function loginUsuario({ correo, password }) {
  const correoNormalizado = correo.trim().toLowerCase();

  const usuario = await Usuario.findOne({ where: { correo: correoNormalizado } });

  // 🔐 Mensaje genérico para evitar ataques por enumeración de usuarios
  if (!usuario) throw new Error('Correo o contraseña incorrectos');

  const valido = await bcrypt.compare(password, usuario.password);
  if (!valido) throw new Error('Correo o contraseña incorrectos');

  const token = jwt.sign(
    { id: usuario.id, correo: usuario.correo },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return {
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      correo: usuario.correo,
    },
  };
}