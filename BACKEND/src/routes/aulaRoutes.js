import express from 'express';
import { getAulas, createAula, updateAula, deleteAula } from '../controllers/aulaController.js';

const router = express.Router();

// Rutas para la colección general
router.route('/')
    .get(getAulas)
    .post(createAula);

// Rutas para un elemento específico por su ID
router.route('/:id')
    .put(updateAula)
    .delete(deleteAula);

export default router;