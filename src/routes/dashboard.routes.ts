import { Router } from 'express';

const router = Router();

// GET /dashboard - RF010
router.get('/dashboard', (req, res) => {
  console.log('[ROUTE] GET /dashboard - Requisicao recebida', { query: req.query });

  return res.status(501).json({
    error: 'Camada controller do dashboard ainda nao implementada.',
  });
});

export default router;
