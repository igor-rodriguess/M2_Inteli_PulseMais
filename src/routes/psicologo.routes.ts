import {Router} from 'express'; 
import {PsicologoController} from '../controllers/psicologo.controller'; 
import {PsicologoService} from '../services/psicologo.service'; 
import {PsicologoRepository} from '../repositories/psicologo.repository'; 

const repositories = new PsicologoRepository (); 
const service = new PsicologoService(repositories); 
const controller = new PsicologoController(service); 

const router = Router(); 

router.get('/psicologo/:rm', (req, res, next) => {
    console.log('[ROUTE] GET /psicologa/:rm - Requisição recebida', { rm: req.params.rm}); 
    controller.buscarRmPsi(req, res).catch(next); 
});

export default router; 
