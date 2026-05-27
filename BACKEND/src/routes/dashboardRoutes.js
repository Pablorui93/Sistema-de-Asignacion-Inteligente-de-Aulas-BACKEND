import express from 'express';
import { getResumenDashboard } from '../controllers/dashboardController.js';

const router = express.Router();

router.route('/').get(getResumenDashboard);

export default router;