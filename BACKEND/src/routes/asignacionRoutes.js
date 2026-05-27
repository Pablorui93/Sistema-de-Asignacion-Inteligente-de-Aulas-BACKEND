import express from 'express';
import { getAsignaciones, createAsignacionManual, sugerirAulas, liberarAulasCuatrimestrales, deleteAsignacion } from '../controllers/asignacionController.js';

const router = express.Router();

router.post('/sugerir', sugerirAulas);
router.post('/liberar-cuatrimestre', liberarAulasCuatrimestrales);

router.route('/')
    .get(getAsignaciones)
    .post(createAsignacionManual);

// Nueva ruta para eliminar:
router.route('/:id')
    .delete(deleteAsignacion);

export default router;