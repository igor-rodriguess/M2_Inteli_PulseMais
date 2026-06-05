import pool from '../config/databaseTeste';
import { AlunoDetalhadoGestor, AlunoGestor, Gestor } from '../database/models/gestor.model';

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
        NULL::text AS cep,
        NULL::text AS endereco,
        NULL::text AS renda_familiar,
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
}
