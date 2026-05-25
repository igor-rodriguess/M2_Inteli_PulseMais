import express from 'express';
import ExemploController from '../controllers/exemploController';

const router = express.Router();

router.get('/exemplo', ExemploController.listar);

export default router;
