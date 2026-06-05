import { Request, Response } from 'express';
import { ComunicadoGestor } from '../database/models/gestor.model';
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

  async enviarComunicado(req: Request, res: Response): Promise<Response> {
    try {
      const perfilHeader = req.headers.perfil;
      const perfil = (req as any).user?.perfil
        ?? (Array.isArray(perfilHeader) ? perfilHeader[0] : perfilHeader);

      if (!['gestor', 'professor'].includes(perfil)) {
        return res.status(403).json({
          error: 'Perfil sem permissão para enviar comunicados.',
        });
      }

      const { titulo, conteudo, destinatarios } = req.body ?? {};

      if (!titulo || !conteudo || !destinatarios) {
        return res.status(400).json({
          error: 'Campos obrigatórios ausentes: titulo, conteudo, destinatarios.',
        });
      }

      const comunicado: ComunicadoGestor = {
        titulo,
        conteudo,
        destinatarios,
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

  async importarCsv(req: Request, res: Response): Promise<Response> {
    try {
      const perfilHeader = req.headers.perfil;
      const perfil = (req as any).user?.perfil
        ?? (Array.isArray(perfilHeader) ? perfilHeader[0] : perfilHeader);

      if (perfil !== 'gestor') {
        return res.status(403).json({
          error: 'Perfil sem permissão para realizar importações.',
        });
      }

      const file = (req as any).file;
      const nomeArquivo = String(file?.originalname ?? '').toLowerCase();
      const tipoArquivo = String(file?.mimetype ?? '').toLowerCase();
      const arquivoCsv = nomeArquivo.endsWith('.csv') || tipoArquivo.includes('csv');

      if (!file || !arquivoCsv) {
        return res.status(400).json({
          error: 'Arquivo ausente ou formato inválido.',
        });
      }

      const resultado = await (this.gestorService as any).importarCsv(file);

      return res.status(200).json(resultado);
    } catch (error) {
      if (
        error instanceof Error
        && error.message === 'Estrutura do CSV não corresponde ao modelo esperado.'
      ) {
        return res.status(422).json({
          error: 'Estrutura do CSV não corresponde ao modelo esperado.',
        });
      }

      return res.status(500).json({
        error: 'Erro interno ao processar o arquivo de importação.',
      });
    }
  }
};
