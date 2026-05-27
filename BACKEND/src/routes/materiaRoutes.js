import express from 'express';
import { getMaterias, createMateria, updateMateria, deleteMateria } from '../controllers/materiaController.js';

const router = express.Router();

router.route('/')
    .get(getMaterias)
    .post(createMateria);

router.route('/:id')
    .put(updateMateria)
    .delete(deleteMateria);

export default router;

