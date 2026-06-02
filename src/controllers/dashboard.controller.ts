import { Request, Response } from 'express';

export class DashboardController {
  async obterDashboard(req: Request, res: Response): Promise<Response> {
    try {
      const { periodo_inicio, periodo_fim, id_turma } = req.query;

      if (!this.dataValida(periodo_inicio) || !this.dataValida(periodo_fim)) {
        return res.status(400).json({
          error: 'Formato de data invalido. Use YYYY-MM-DD.',
        });
      }

      if (!this.idTurmaValido(id_turma)) {
        return res.status(400).json({
          error: 'id_turma invalido.',
        });
      }

      return res.status(501).json({
        error: 'Camada service do dashboard ainda nao implementada.',
      });
    } catch {
      return res.status(500).json({
        error: 'Erro interno ao gerar dados do dashboard.',
      });
    }
  }

  private dataValida(valor: unknown): boolean {
    if (valor === undefined) {
      return true;
    }

    if (typeof valor !== 'string') {
      return false;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
      return false;
    }

    const data = new Date(`${valor}T00:00:00.000Z`);

    return !Number.isNaN(data.getTime()) && data.toISOString().startsWith(valor);
  }

  private idTurmaValido(valor: unknown): boolean {
    if (valor === undefined) {
      return true;
    }

    if (typeof valor !== 'string') {
      return false;
    }

    const idTurma = Number(valor);

    return Number.isInteger(idTurma) && idTurma > 0;
  }
}
