import { Router } from 'express';
import { EmpregoController } from '../controllers/empregoController';

const router = Router();

router.post('/alunos/:ra/emprego', EmpregoController.registrarEmprego);
router.patch('/alunos/:ra/emprego', EmpregoController.encerrarEmprego);
router.get('/alunos/:ra/emprego', EmpregoController.listarEmpregos);

export default router;
