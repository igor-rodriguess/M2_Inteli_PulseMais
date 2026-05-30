import { Request, Response } from 'express';
import JornadaService from '../services/jornadaServices';

class JornadaController {
  async getJornada(req: Request, res: Response): Promise<void> {
    try {
      const ra = parseInt(req.params.ra);
      const aluno = await JornadaService.getAluno(ra);
      if (!aluno) {
        res.status(404).json({ error: 'Aluno não encontrado.' });
        return;
      }
      const jornada = await JornadaService.getJornada(ra);
      res.status(200).json({ ra: aluno.ra, nome: aluno.nome, ...jornada });
    } catch {
      res.status(500).json({ error: 'Erro interno ao buscar jornada do aluno.' });
    }
  }

  async getCertificados(req: Request, res: Response): Promise<void> {
    try {
      const ra = parseInt(req.params.ra);
      const aluno = await JornadaService.getAluno(ra);
      if (!aluno) {
        res.status(404).json({ error: 'Aluno não encontrado.' });
        return;
      }
      const certificados = await JornadaService.getCertificados(ra);
      res.status(200).json({ ra, certificados });
    } catch {
      res.status(500).json({ error: 'Erro interno ao buscar certificados.' });
    }
  }
}

export default new JornadaController();
