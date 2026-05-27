import express from 'express';
import { getDocentes, createDocente, updateDocente, deleteDocente } from '../controllers/docenteController.js';

const router = express.Router();

router.route('/')
    .get(getDocentes)
    .post(createDocente);

router.route('/:id')
    .put(updateDocente)
    .delete(deleteDocente);

export default router;