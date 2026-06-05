import { Request, Response } from 'express';
import { ComunicadoGestor, DestinatariosComunicado } from '../database/models/gestor.model';
import { GestorService } from '../services/gestor.service';

interface ComunicadoRequestBody {
  titulo?: unknown;
  conteudo?: unknown;
  destinatarios?: unknown;
}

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

  async enviarComunicado(req: Request, res: Response): Promise<Response> {
    try {
      const perfil = String(req.get('x-perfil') ?? '').toLowerCase();
      const perfisPermitidos = ['gestor', 'coordenador', 'coordenadora'];

      if (!perfisPermitidos.includes(perfil)) {
        return res.status(403).json({
          error: 'Perfil sem permissão para enviar comunicados.',
        });
      }

      const { titulo, conteudo, destinatarios } = (req.body ?? {}) as ComunicadoRequestBody;

      const camposObrigatoriosAusentes =
        typeof titulo !== 'string' ||
        titulo.trim().length === 0 ||
        typeof conteudo !== 'string' ||
        conteudo.trim().length === 0 ||
        typeof destinatarios !== 'string' ||
        destinatarios.trim().length === 0;

      if (camposObrigatoriosAusentes) {
        return res.status(400).json({
          error: 'Campos obrigatórios ausentes: titulo, conteudo, destinatarios.',
        });
      }

      if (titulo.length > 100) {
        return res.status(400).json({
          error: 'Titulo deve ter no maximo 100 caracteres.',
        });
      }

      const destinatariosPermitidos: DestinatariosComunicado[] = [
        'ativos',
        'ex-alunos',
        'todos',
      ];

      if (!destinatariosPermitidos.includes(destinatarios as DestinatariosComunicado)) {
        return res.status(400).json({
          error: 'Destinatarios invalido. Valores permitidos: ativos, ex-alunos, todos.',
        });
      }

      const comunicado: ComunicadoGestor = {
        titulo,
        conteudo,
        destinatarios: destinatarios as DestinatariosComunicado,
      };

      await this.gestorService.enviarComunicado(comunicado);

      return res.status(201).json({
        message: 'Comunicado enviado e registrado com sucesso.',
      });
    } catch {
      return res.status(500).json({
        error: 'Erro interno ao enviar ou registrar comunicado.',
      });
    }
  }
};
