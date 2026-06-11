import { NextFunction, Request, Response, Router } from 'express';
import { AlunoController } from '../controllers/aluno.controller';
import { AlunoService } from '../services/aluno.service';
import { AlunoRepository } from '../repositories/aluno.repository';

const repositories = new AlunoRepository();
const service = new AlunoService(repositories);
const controller = new AlunoController(service);

const router = Router();

const buscarAlunoPorRa = (req: Request, res: Response, next: NextFunction): void => {
  console.log(`[ROUTE] GET ${req.route.path} - Requisicao recebida`, { ra: req.params.ra });
  controller.buscarPorRa(req, res).catch(next);
};

const atualizarAlunoPorRa = (req: Request, res: Response, next: NextFunction): void => {
  console.log(`[ROUTE] PATCH ${req.route.path} - Requisicao recebida`, {
    ra: req.params.ra,
    body: req.body,
  });
  controller.atualizar(req, res).catch(next);
};

router.get('/alunos/:ra', buscarAlunoPorRa);

router.patch('/alunos/:ra', atualizarAlunoPorRa);

export default router;
