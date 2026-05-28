import { Router } from 'express';
import { GestorController } from '../controllers/gestor.controller';
import { GestorRepository } from '../repositories/gestor.repository';
import { GestorService } from '../services/gestor.service';

const repository = new GestorRepository();
const service = new GestorService(repository);
const controller = new GestorController(service);

const router = Router();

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

export default router;
