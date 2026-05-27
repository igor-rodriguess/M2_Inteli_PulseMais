import { Request, Response } from 'express';
import { AlunoService } from '../services/aluno.buscar.service';

export class AlunoController {
  constructor(private readonly alunoService: AlunoService) {}

  async buscarPorRa(req: Request, res: Response): Promise<Response> {
    try {
      const ra = Number(req.params.ra);
      const aluno = await this.alunoService.buscarPorRA(ra);

      if (!aluno) {
        return res.status(404).json({ error: 'Aluno nao encontrado.' });
      }

      return res.status(200).json(aluno);
    } catch {
      return res.status(500).json({ error: 'Erro interno ao buscar aluno.' });
    }
  }

  async atualizar(req: Request, res: Response): Promise<Response> {
    try {
      const ra = Number(req.params.ra);
      const dados = req.body;

      await this.alunoService.atualizar(ra, dados);

      return res.status(200).json({ message: 'Dados atualizados com sucesso.' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro inesperado';

      if (message === 'Aluno não encontrado.') {
        return res.status(404).json({ error: message });
      }

      return res.status(500).json({ error: 'Erro interno ao tentar alterar dados.' });
    }
  }
}