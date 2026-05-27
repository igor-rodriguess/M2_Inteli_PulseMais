import { Router } from 'express';
import { EmpregoController } from '../controllers/emprego.controller';

const router = Router();

router.post('/alunos/:ra/emprego', EmpregoController.registrarEmprego);
router.patch('/alunos/:ra/emprego/:id_emprego', EmpregoController.encerrarEmprego);

export default router;
