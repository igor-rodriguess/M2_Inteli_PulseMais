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
};
