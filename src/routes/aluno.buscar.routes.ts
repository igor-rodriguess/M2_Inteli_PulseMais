import {Router} from 'express'; 
import {AlunoController} from '../controllers/aluno.buscar.controller'; 
import {AlunoService} from '../services/aluno.buscar.service'; 
import {AlunoRepository} from '../repositories/aluno.buscar.repository'; 

const repositories = new AlunoRepository (); 
const service = new AlunoService(repositories); 
const controller = new AlunoController(service); 

const router = Router(); 

router.get('/alunos/:ra', (req, res, next) => {
    console.log('[ROUTE] GET /alunos/:ra - Requisição recebida', { ra: req.params.ra}); 
    controller.buscarPorRa(req, res).catch(next); 
});

router.patch('/alunos/:ra', (req, res, next) =>{
    console.log('[ROUTE] PATCH /alunos/:ra - Requisição recebida', { ra: req.params.ra, body: req.body}); 
    controller.atualizar(req, res).catch(next);
}); 

export default router; 
