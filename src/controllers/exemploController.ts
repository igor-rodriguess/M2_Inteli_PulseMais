import { Request, Response } from 'express';
import ExemploService from '../services/exemploServices';

class ExemploController {
  async listar(req: Request, res: Response): Promise<void> {
    try {
      const dados = await ExemploService.listar();
      res.status(200).json(dados);
    } catch (error) {
      res.status(500).json({ erro: 'Erro no controller de exemplo' });
    }
  }
}

export default new ExemploController();