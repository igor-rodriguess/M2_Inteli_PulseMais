import { Request, Response } from 'express';
import { EmpregoService } from '../services/emprego.service';

export class EmpregoController {
  static readonly endpointPath = '/gestao/alunos/:ra/emprego';

  static async registrarEmprego(req: Request, res: Response): Promise<void> {
    const ra = Number(req.params.ra);
    const data_inicio = req.body.data_inicio ?? req.body.dataInicio;
    const faixa_salarial = req.body.faixa_salarial ?? req.body.faixaSalarial;
    const { empresa, cargo } = req.body;

    const camposFaltando = [];

    if (!empresa) camposFaltando.push('empresa');
    if (!cargo) camposFaltando.push('cargo');
    if (!data_inicio) camposFaltando.push('data_inicio');
    if (!faixa_salarial) camposFaltando.push('faixa_salarial');

    if (camposFaltando.length > 0) {
      res.status(400).json({
        error: `Campos obrigatorios ausentes: ${camposFaltando.join(', ')}.`,
      });
      return;
    }

    try {
      const resultado = await EmpregoService.registrarEmprego(ra, {
        empresa,
        cargo,
        data_inicio,
        faixa_salarial,
      });

      res.status(201).json(resultado);
    } catch (error: any) {
      EmpregoController.responderErro(res, error, 'Erro interno ao registrar emprego.');
    }
  }

  static async listarEmpregos(req: Request, res: Response): Promise<void> {
    const ra = Number(req.params.ra);

    try {
      const service = EmpregoService as unknown as {
        listarEmpregos: (ra: number) => Promise<unknown>;
      };
      const resultado = await service.listarEmpregos(ra);

      res.status(200).json(resultado);
    } catch (error: any) {
      EmpregoController.responderErro(res, error, 'Erro interno ao listar empregos.');
    }
  }

  private static responderErro(res: Response, error: any, erroInterno: string): void {
    if (error.status) {
      res.status(error.status).json({
        error: error.message,
        ...(error.empregoAtivo ? { empregoAtivo: error.empregoAtivo } : {}),
      });
      return;
    }

    res.status(500).json({ error: erroInterno });
  }
}
