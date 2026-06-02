import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';

const router = Router();
const controller = new DashboardController();

// GET /dashboard - RF010
router.get('/dashboard', (req, res, next) => {
  console.log('[ROUTE] GET /dashboard - Requisicao recebida', { query: req.query });
  controller.obterDashboard(req, res).catch(next);
});

export default router;
