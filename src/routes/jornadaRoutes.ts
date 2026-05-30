import express from 'express';
import JornadaController from '../controllers/jornadaController';

const router = express.Router();

// RF007 — Jornada do Aluno
router.get('/aluno/:ra/jornada', JornadaController.getJornada.bind(JornadaController));
router.get('/aluno/:ra/certificados', JornadaController.getCertificados.bind(JornadaController));

export default router;
