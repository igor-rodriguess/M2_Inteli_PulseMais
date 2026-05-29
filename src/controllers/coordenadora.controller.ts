import { Request, Response } from 'express';
import { CoordenadoraService } from '../services/coordenadora.service';

export class CoordenadoraController {
  constructor(private readonly coordenadoraService: CoordenadoraService) {}

  async buscarPorRm(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);
      const coordenadora = await this.coordenadoraService.buscarPorRm(rm);

      if (!coordenadora) {
        return res.status(404).json({ error: 'Coordenadora não encontrado.' });
      }

      return res.status(200).json(coordenadora);
    } catch {
      return res.status(500).json({ error: 'Erro interno ao buscar Coodenadora.' });
    }
  }

  async listarAlunos(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);
      const alunos = await this.coordenadoraService.listarAlunos(rm);

      if (alunos.length === 0) {
        return res.status(404).json({ error: 'Nenhum aluno encontrado.' });
      }

      return res.status(200).json(alunos);
    } catch {
      return res.status(500).json({ error: 'Erro interno ao buscar alunos.' });
    }
  }
}
