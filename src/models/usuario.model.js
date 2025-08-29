// models/usuario.model.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Usuario = sequelize.define(
  'Usuario',
  {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El nombre es obligatorio' },
        len: {
          args: [3, 50],
          msg: 'El nombre debe tener entre 3 y 50 caracteres',
        },
      },
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: 'El correo ya está registrado',
      },
      validate: {
        isEmail: { msg: 'Correo inválido' },
        notEmpty: { msg: 'El correo es obligatorio' },
        len: {
          args: [5, 100],
          msg: 'El correo debe tener entre 5 y 100 caracteres',
        },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'La contraseña es obligatoria' },
        len: {
          args: [6, 100],
          msg: 'La contraseña debe tener mínimo 6 caracteres',
        },
      },
    },
  },
  {
    tableName: 'usuarios',
    timestamps: true,
    hooks: {
      beforeCreate: (usuario) => {
        usuario.correo = usuario.correo.toLowerCase().trim();
        usuario.nombre = usuario.nombre.trim();
      },
      beforeUpdate: (usuario) => {
        if (usuario.correo) usuario.correo = usuario.correo.toLowerCase().trim();
        if (usuario.nombre) usuario.nombre = usuario.nombre.trim();
      },
    },
  }
);

export default Usuario;