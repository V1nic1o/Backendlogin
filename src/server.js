// server.js
import app from './app.js';
import dotenv from 'dotenv';
import sequelize from './config/db.js';
import './models/index.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
});