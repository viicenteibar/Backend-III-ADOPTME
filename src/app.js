import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

// Routers
import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';

// --- Imports de Swagger (Modular) ---
import swaggerUiExpress from 'swagger-ui-express';
// Esta es la configuración modular que creamos en el paso anterior
import { specs } from './config/swagger.config.js'; 

const app = express();
const PORT = process.env.PORT || 8080;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/adoptme';

// Conectar a MongoDB (sin await, para no bloquear el inicio)
mongoose.connect(MONGO_URL)
    .then(() => console.log('✅ Conectado a MongoDB'))
    .catch(err => console.log('⚠️  Error conectando a MongoDB:', err.message));

app.use(express.json());
app.use(cookieParser());

// --- Rutas de API ---
app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/sessions', sessionsRouter);

// --- Ruta de Documentación de Swagger ---
app.use('/api/docs', swaggerUiExpress.serve, swaggerUiExpress.setup(specs));

app.listen(PORT, () => {
    console.log(`🚀 Servidor escuchando en puerto ${PORT}`);
    // Agregamos el link a la documentación en el log de inicio
    console.log(`📚 Documentación en http://localhost:${PORT}/api/docs`);
});