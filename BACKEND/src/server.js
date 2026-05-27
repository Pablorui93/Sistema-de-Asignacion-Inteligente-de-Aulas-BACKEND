import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';

// Importar rutas
import aulaRoutes from './routes/aulaRoutes.js';
import materiaRoutes from './routes/materiaRoutes.js';
import docenteRoutes from './routes/docenteRoutes.js';
import comisionRoutes from './routes/comisionRoutes.js';
// Añadir en la zona de importaciones:
import asignacionRoutes from './routes/asignacionRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Montar rutas
app.use('/api/aulas', aulaRoutes);
app.use('/api/materias', materiaRoutes);
app.use('/api/docentes', docenteRoutes);
app.use('/api/comisiones', comisionRoutes);
// Añadir en la zona de montaje de rutas:
app.use('/api/asignaciones', asignacionRoutes);
app.use('/api/dashboard', dashboardRoutes);

const PORT = process.env.PORT || 5000;

// Modificá el listen para que solo corra en local
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Servidor corriendo localmente en el puerto ${PORT}`);
    });
}

// LÍNEA CRUCIAL: Exportar la app para que Vercel Serverless la consuma
export default app;

