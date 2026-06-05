import { Router } from 'express';
import { GestorController } from '../controllers/gestor.controller';
import { GestorRepository } from '../repositories/gestor.repository';
import { GestorService } from '../services/gestor.service';

const repository = new GestorRepository();
const service = new GestorService(repository);
const controller = new GestorController(service);

const router = Router();

// POST /gestor/comunicados - RF016
router.post('/gestor/comunicados', (req, res, next) => {
  console.log('[ROUTE] POST /gestor/comunicados - Requisicao recebida');
  (controller as any).enviarComunicado(req, res).catch(next);
});

// GET /gestor/:rm - RF002
router.get('/gestor/:rm', (req, res, next) => {
  console.log('[ROUTE] GET /gestor/:rm - Requisicao recebida', { rm: req.params.rm });
  controller.buscarPorRm(req, res).catch(next);
});

// GET /gestor/:rm/alunos - RF002
router.get('/gestor/:rm/alunos', (req, res, next) => {
  console.log('[ROUTE] GET /gestor/:rm/alunos - Requisicao recebida', { rm: req.params.rm });
  controller.listarAlunos(req, res).catch(next);
});

// GET /gestor/:rm/alunos/:ra - RF002
router.get('/gestor/:rm/alunos/:ra', (req, res, next) => {
  console.log('[ROUTE] GET /gestor/:rm/alunos/:ra - Requisicao recebida', {
    rm: req.params.rm,
    ra: req.params.ra,
  });
  controller.buscarAlunoPorRa(req, res).catch(next);
});

export default router;
