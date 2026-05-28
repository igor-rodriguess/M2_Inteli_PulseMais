import { Router } from "express";
import {GestorController} from '../controllers/gestor.controller'; 
import {GestorService} from '../services/gestor.service'; 
import {GestorRepository} from '../repositories/gestor.repository'; 

const repository = new GestorRepository(); 
const service = new GestorService(repository); 
const controller = new GestorController(service); 

const router = Router(); 

// GET/gestor/:rm -RF002 
router.get('/gestor/:rm', (req, res, next) => {
    console.log('[ROUTE] GET /gestor/:rm - Requisição recebida', {rm: req.params.rm}); 
    controller.buscarPorRm(req, res).catch(next); 
}); 

export default router; 
