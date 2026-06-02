import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { DashboardService } from '../services/dashboard.service';

const router = Router();
const service = new DashboardService();
const controller = new DashboardController(service);

// GET /dashboard - RF010
router.get('/dashboard', (req, res, next) => {
  console.log('[ROUTE] GET /dashboard - Requisicao recebida', { query: req.query });
  controller.obterDashboard(req, res).catch(next);
});

export default router;
