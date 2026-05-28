import { Request, Response } from 'express';
import { GestorService } from '../services/gestor.service';

export class GestorController {
  constructor(private readonly gestorService: GestorService) {}

  async buscarPorRm(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);

      if (!Number.isInteger(rm) || rm <= 0) {
        return res.status(400).json({ error: 'RM invalido.' });
      }

      const gestor = await this.gestorService.buscarPorRm(rm);

      if (!gestor) {
        return res.status(404).json({ error: 'Gestor não encontrado.' });
      }

      return res.status(200).json(gestor);
    } catch {
      return res.status(500).json({ error: 'Erro interno ao buscar gestor.' });
    }
  }

  async listarAlunos(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);

      if (!Number.isInteger(rm) || rm <= 0) {
        return res.status(400).json({ error: 'RM invalido.' });
      }

      const alunos = await this.gestorService.listarAlunos(rm);

      if (alunos.length === 0) {
        return res.status(404).json({ error: 'Nenhum aluno encontrado.' });
      }

      return res.status(200).json(alunos);
    } catch {
      return res.status(500).json({ error: 'Erro interno ao buscar dados dos alunos.' });
    }
  }

  async buscarAlunoPorRa(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);
      const ra = Number(req.params.ra);

      if (!Number.isInteger(rm) || rm <= 0) {
        return res.status(400).json({ error: 'RM invalido.' });
      }

      if (!Number.isInteger(ra) || ra <= 0) {
        return res.status(400).json({ error: 'RA invalido.' });
      }

      const aluno = await this.gestorService.buscarAlunoPorRa(rm, ra);

      if (!aluno) {
        return res.status(404).json({ error: 'Nenhum aluno encontrado.' });
      }

      return res.status(200).json(aluno);
    } catch {
      return res.status(500).json({ error: 'Erro interno ao buscar dados dos alunos.' });
    }
  }
};
