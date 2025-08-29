// app.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import authRoutes from './routes/auth.routes.js';
import usuarioRoutes from './routes/usuario.routes.js';
import sequelize from './config/db.js';

dotenv.config();

const app = express();

// 🛡️ Seguridad: Headers seguros
app.use(helmet());

// 🌐 CORS: Permite llamadas desde frontend
app.use(cors({
  origin: '*', // En producción, restringe a tu frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 📦 JSON body parser con límite
app.use(express.json({ limit: '2mb' }));

// 🔐 Rutas
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);

// 🧪 Probar conexión
sequelize
  .authenticate()
  .then(() => console.log('✅ Base de datos conectada'))
  .catch(err => console.error('❌ Error al conectar BD:', err));

export default app;