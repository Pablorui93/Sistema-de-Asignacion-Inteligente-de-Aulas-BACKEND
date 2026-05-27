import express from 'express';
import { getComisiones, createComision, updateComision, deleteComision } from '../controllers/comisionController.js';

const router = express.Router();

router.route('/')
    .get(getComisiones)
    .post(createComision);

router.route('/:id')
    .put(updateComision)
    .delete(deleteComision);

export default router;