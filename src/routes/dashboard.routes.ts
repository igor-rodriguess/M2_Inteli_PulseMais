import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { DashboardRepository } from '../repositories/dashboard.repository';
import { DashboardService } from '../services/dashboard.service';

const router = Router();
const repository = new DashboardRepository();
const service = new DashboardService(repository);
const controller = new DashboardController(service);

// GET /dashboard - RF010
router.get('/dashboard', (req, res, next) => {
  console.log('[ROUTE] GET /dashboard - Requisicao recebida', { query: req.query });
  controller.obterDashboard(req, res).catch(next);
});

// GET /dashboard/frequencia - RF010
router.get('/dashboard/frequencia', (req, res, next) => {
  console.log('[ROUTE] GET /dashboard/frequencia - Requisicao recebida', { query: req.query });
  controller.obterFrequenciasDashboard(req, res).catch(next);
});

// GET /dashboard/empregabilidade - RF010
router.get('/dashboard/empregabilidade', (req, res) => {
  console.log('[ROUTE] GET /dashboard/empregabilidade - Requisicao recebida');

  return res.status(501).json({
    error: 'Camada controller de empregabilidade do dashboard ainda nao implementada.',
  });
});

export default router;
