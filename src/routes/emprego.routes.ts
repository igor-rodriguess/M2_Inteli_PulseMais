import { Router } from 'express';
import { EmpregoController } from '../controllers/emprego.controller';

const router = Router();

router.post('/alunos/:ra/emprego', EmpregoController.registrarEmprego);
router.get('/alunos/:ra/emprego', EmpregoController.listarEmpregos);
router.patch('/alunos/:ra/emprego/:id_emprego', EmpregoController.encerrarEmprego);

export default router;
