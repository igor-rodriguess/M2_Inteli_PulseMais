import pool from '../config/databaseTeste';
import { AlunoDetalhadoGestor, AlunoGestor, Gestor } from '../database/models/gestor.model';

type DestinatariosComunicado = 'ativos' | 'ex-alunos' | 'todos';

interface ComunicadoGestor {
  titulo: string;
  conteudo: string;
  destinatarios: DestinatariosComunicado;
}

interface AlunoComunicado {
  ra: number;
  email: string;
}

export class GestorRepository {
  async buscarPorRm(rm: number): Promise<Gestor | null> {
    const result = await pool.query<Gestor>(
      'SELECT rm, nome, email FROM gestor WHERE rm = $1',
      [rm],
    );

    return result.rows[0] ?? null;
  }

  async listarAlunos(rm: number): Promise<AlunoGestor[]> {
    const result = await pool.query<AlunoGestor>(
      `SELECT
        a.ra,
        a.nome,
        a.status,
        a.nivel_formacao,
        a.id_turma AS "idTurma",
        COALESCE(f.frequencia, false) AS frequencia,
        CASE
          WHEN e.id_emprego IS NULL THEN NULL
          ELSE json_build_object(
            'empresa', e.empresa,
            'cargo', e.cargo,
            'faixa_salarial', e.faixa_salarial
          )
        END AS empregabilidade
      FROM aluno a
      LEFT JOIN frequenta f ON f.id_aluno = a.ra
      LEFT JOIN empregabilidade e ON e.id_aluno = a.ra
      WHERE EXISTS (
        SELECT 1
        FROM gestor g
        WHERE g.rm = $1
      )`,
      [rm],
    );

    return result.rows;
  }

  async buscarAlunoPorRa(rm: number, ra: number): Promise<AlunoDetalhadoGestor | null> {
    const result = await pool.query<AlunoDetalhadoGestor>(
      `SELECT
        a.ra,
        a.nome,
        a.fotos AS foto,
        a.id_turma AS "idTurma",
        a.status,
        a.genero,
        a.email_primario,
        a.email_secundario,
        a.tel_primario,
        a.tel_secundario,
        a.cep,
        a.endereco,
        a.renda_familiar,
        CASE
          WHEN e.id_emprego IS NULL THEN NULL
          ELSE json_build_object(
            'empresa', e.empresa,
            'cargo', e.cargo,
            'faixa_salarial', e.faixa_salarial,
            'nivel_formacao', a.nivel_formacao
          )
        END AS empregabilidade
      FROM aluno a
      LEFT JOIN empregabilidade e ON e.id_aluno = a.ra
      WHERE a.ra = $2
        AND EXISTS (
          SELECT 1
          FROM gestor g
          WHERE g.rm = $1
        )`,
      [rm, ra],
    );

    return result.rows[0] ?? null;
  }

  async enviarComunicado(comunicado: ComunicadoGestor): Promise<void> {
    const filtrosPorDestinatario: Record<DestinatariosComunicado, string> = {
      ativos: 'a.status = true AND a.ex_aluno = false',
      'ex-alunos': '(a.ex_aluno = true OR a.status = false)',
      todos: 'true',
    };

    const result = await pool.query<AlunoComunicado>(
      `SELECT
        a.ra,
        COALESCE(
          NULLIF(TRIM(a.email_primario), ''),
          NULLIF(TRIM(a.email_secundario), '')
        ) AS email
      FROM aluno a
      WHERE ${filtrosPorDestinatario[comunicado.destinatarios]}
        AND COALESCE(
          NULLIF(TRIM(a.email_primario), ''),
          NULLIF(TRIM(a.email_secundario), '')
        ) IS NOT NULL`,
    );

    const alunos = result.rows;

    if (alunos.length === 0) {
      return;
    }

    await pool.query(
      `INSERT INTO alerta (
        tipo,
        data_inicio,
        motivo,
        status,
        id_aluno,
        id_gestor
      )
      SELECT
        1,
        CURRENT_DATE,
        $1,
        'enviado',
        unnest($2::int[]),
        NULL`,
      [
        `${comunicado.titulo}\n\n${comunicado.conteudo}`,
        alunos.map(aluno => aluno.ra),
      ],
    );
  }
}
