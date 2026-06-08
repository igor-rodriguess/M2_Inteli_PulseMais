import { Request, Response } from 'express';
import { CoordenadoraService } from '../services/coordenadora.service';

export class CoordenadoraController {
  constructor(private readonly coordenadoraService: CoordenadoraService) { }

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

  async registrarFrequencia(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);
      const ra = Number(req.params.ra);
      const { id_aula, data, frequencia } = req.body ?? {};

      if (!id_aula || !data || frequencia === undefined) {
        return res.status(400).json({ error: 'Campos obrigatórios ausentes.' });
      }

      await this.coordenadoraService.registrarFrequencia(rm, ra, {
        id_aula,
        data,
        frequencia,
      });

      return res.status(201).json({
        message: 'Frequência registrada com sucesso.',
      });
    } catch {
      return res.status(500).json({
        error: 'Erro interno ao registrar frequência.',
      });
    }
  }

  async atualizarFrequencia(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);
      const ra = Number(req.params.ra);
      const idAula = Number(req.params.id_aula);
      const { frequencia } = req.body ?? {};

      const atualizado = await this.coordenadoraService.atualizarFrequencia(rm, ra, idAula, {
        frequencia,
      });

      if (!atualizado) {
        return res.status(404).json({ error: 'Frequência não encontrada.' });
      }

      return res.status(200).json({
        message: 'Frequência atualizada com sucesso.',
      });
    } catch {
      return res.status(500).json({
        error: 'Erro interno ao atualizar frequência.',
      });
    }
  }

  async registrarObservacao(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);
      const ra = Number(req.params.ra);

      const {
        info_simplificada,
        observacoes,
        data,
      } = req.body ?? {};

      if (!info_simplificada || !data) {
        return res.status(400).json({
          error: 'Campos obrigatórios ausentes.',
        });
      }

      await this.coordenadoraService.registrarObservacao(rm, ra, {
        info_simplificada,
        observacoes,
        data,
      });

      return res.status(201).json({
        message: 'Observação registrada com sucesso.',
      });
    } catch {
      return res.status(500).json({
        error: 'Erro interno ao registrar observação.',
      });
    }
  }

  async registrarEvento(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);
      const {
        tema,
        sede,
        data,
        categoria,
      } = req.body ?? {};

      if (!tema || !sede || !data || !categoria) {
        return res.status(400).json({
          error: 'Campos obrigatórios ausentes.',
        });
      }

      await this.coordenadoraService.registrarEvento(rm, {
        tema,
        sede,
        data,
        categoria,
      });

      return res.status(201).json({
        message: 'Evento registrado com sucesso.',
      });
    } catch {
      return res.status(500).json({
        error: 'Erro interno ao registrar evento.',
      });
    }
  }

  async listarRelatorios(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);
      const ra = Number(req.params.ra);

      if (isNaN(rm) || isNaN(ra)) {
        return res.status(400).json({ error: 'Parâmetros inválidos.' });
      }

      const relatorios = await this.coordenadoraService.listarRelatorios(rm, ra);

      if (relatorios.length === 0) {
        return res.status(404).json({ error: 'Nenhum relatório encontrado.' });
      }

      return res.status(200).json(relatorios);
    } catch {
      return res.status(500).json({ error: 'Erro interno ao listar relatórios.' });
    }
  }

  async filtrarAlunos(req: Request, res: Response): Promise<Response> {
    try {
      const rm = Number(req.params.rm);

      if (!Number.isInteger(rm) || rm <= 0) {
        return res.status(400).json({ error: 'RM invalido.' });
      }

      const filtros: Record<string, string | number> = {};

      const obterTexto = (valor: unknown): string | undefined => {
        if (Array.isArray(valor)) {
          return obterTexto(valor[0]);
        }

        if (typeof valor !== 'string') {
          return undefined;
        }

        const texto = valor.trim();
        return texto.length > 0 ? texto : undefined;
      };

      const obterNumero = (valor: unknown): number | undefined => {
        const texto = obterTexto(valor);

        if (texto === undefined) {
          return undefined;
        }

        const numero = Number(texto);
        return Number.isInteger(numero) && numero >= 0 ? numero : undefined;
      };

      const idadeMin = obterNumero(req.query.idade_min);
      const idadeMax = obterNumero(req.query.idade_max);
      const idTurma = obterNumero(req.query.id_turma);
      const eventosMin = obterNumero(req.query.eventos_min);
      const eventosMax = obterNumero(req.query.eventos_max);
      const empregabilidade = obterTexto(req.query.empregabilidade);
      const localizacao = obterTexto(req.query.localizacao);
      const genero = obterTexto(req.query.genero);
      const status = obterTexto(req.query.status);

      if (idadeMin !== undefined) filtros.idade_min = idadeMin;
      if (idadeMax !== undefined) filtros.idade_max = idadeMax;
      if (idTurma !== undefined) filtros.id_turma = idTurma;
      if (eventosMin !== undefined) filtros.eventos_min = eventosMin;
      if (eventosMax !== undefined) filtros.eventos_max = eventosMax;
      if (empregabilidade !== undefined) filtros.empregabilidade = empregabilidade;
      if (localizacao !== undefined) filtros.localizacao = localizacao;
      if (genero !== undefined) filtros.genero = genero;
      if (status !== undefined) filtros.status = status;

      const alunos = await this.coordenadoraService.filtrarAlunos(rm, filtros);

      if (alunos.length === 0) {
        return res.status(404).json({ error: 'Nenhum aluno encontrado.' });
      }

      return res.status(200).json(alunos);
    } catch {
      return res.status(500).json({ error: 'Erro interno ao filtrar alunos.' });
    }
  }
}
