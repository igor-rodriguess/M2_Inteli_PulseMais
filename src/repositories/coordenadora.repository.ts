import pool from '../config/databaseTeste';
import { AlunoCoordenadora, AtualizarFrequencia, Coordenadora, RegistrarEvento, RegistrarFrequencia, RegistrarObservacao, Relatorio } from '../database/models/coordenadora.model';

interface FiltrosAlunoCoordenadora {
  status?: string;
  id_turma?: number;
}

export class CoordenadoraRepository {
  async buscarPorRm(rm: number): Promise<Coordenadora | null> {
    const result = await pool.query<Coordenadora>(
      `SELECT
        rm,
        nome,
        NULL::text AS cargo,
        NULL::text AS setor,
        email
       FROM coordenador
       WHERE rm = $1`,
      [rm],
    );

    return result.rows[0] ?? null;
  }

  async listarAlunos(rm: number): Promise<AlunoCoordenadora[]> {
    const result = await pool.query<AlunoCoordenadora>(
      `SELECT
        aluno.ra,
        aluno.nome,
        aluno.status,
        aluno.nivel_formacao,
        aluno.id_turma,
        COALESCE(frequenta.frequencia, false) AS frequencia
       FROM aluno
       LEFT JOIN frequenta ON frequenta.id_aluno = aluno.ra
       WHERE EXISTS (
        SELECT 1
        FROM coordenador
        WHERE coordenador.rm = $1
       )
       ORDER BY aluno.ra`,
      [rm],
    );

    return result.rows;
  }

  async listarAlunosComFiltros(
    rm: number,
    filtros: FiltrosAlunoCoordenadora,
  ): Promise<AlunoCoordenadora[]> {
    const condicoes: string[] = [
      `EXISTS (
        SELECT 1
        FROM coordenador
        WHERE coordenador.rm = $1
      )`,
    ];
    const params: unknown[] = [rm];
    let indice = 2;

    if (filtros.status !== undefined) {
      condicoes.push(`aluno.status = $${indice}`);
      params.push(filtros.status);
      indice += 1;
    }

    if (filtros.id_turma !== undefined) {
      condicoes.push(`aluno.id_turma = $${indice}`);
      params.push(filtros.id_turma);
    }

    const result = await pool.query<AlunoCoordenadora>(
      `SELECT
        aluno.ra,
        aluno.nome,
        aluno.status,
        aluno.nivel_formacao,
        aluno.id_turma,
        COALESCE(frequenta.frequencia, false) AS frequencia
       FROM aluno
       LEFT JOIN frequenta ON frequenta.id_aluno = aluno.ra
       WHERE ${condicoes.join(' AND ')}
       ORDER BY aluno.ra`,
      params,
    );

    return result.rows;
  }

  async filtrarAlunos(
    rm: number,
    filtros: FiltrosAlunoCoordenadora,
  ): Promise<AlunoCoordenadora[]> {
    return this.listarAlunosComFiltros(rm, filtros);
  }

  async registrarFrequencia(
    rm: number,
    ra: number,
    dados: RegistrarFrequencia,
  ): Promise<void> {
    await pool.query(
      `INSERT INTO frequenta (
        id_aluno,
        id_aula,
        data,
        frequencia
      ) VALUES ($1, $2, $3, $4)`,
      [
        ra,
        dados.id_aula,
        dados.data,
        dados.frequencia,
      ],
    );
  }

  async atualizarFrequencia(
    rm: number,
    ra: number,
    idAula: number,
    dados: AtualizarFrequencia,
  ): Promise<boolean> {
    const result = await pool.query(
      `UPDATE frequenta
       SET frequencia = $1
       WHERE id_aluno = $2
       AND id_aula = $3
       AND EXISTS (
        SELECT 1
        FROM coordenador
        WHERE coordenador.rm = $4
       )`,
      [
        dados.frequencia,
        ra,
        idAula,
        rm,
      ],
    );

    return (result.rowCount ?? 0) > 0;
  }

  async registrarObservacao(
    rm: number,
    ra: number,
    dados: RegistrarObservacao,
  ): Promise<void> {
    await pool.query(
      `INSERT INTO relatorio (
      id_aluno,
      info_simplificada,
      observacoes,
      data,
      id_psicologo
    )
    SELECT $1, $2, COALESCE($3, ''), $4, NULL
    WHERE EXISTS (
      SELECT 1
      FROM coordenador
      WHERE coordenador.rm = $5
    )`,
      [
        ra,
        dados.info_simplificada,
        dados.observacoes,
        dados.data,
        rm,
      ],
    );
  }

  async registrarEvento(
    rm: number,
    dados: RegistrarEvento,
  ): Promise<void> {
    await pool.query(
      `INSERT INTO comunicado (
      tema,
      sede,
      data_acontecer,
      categoria,
      descricao,
      enviado_por,
      data_envio
    )
    SELECT $1, $2, $3, $4, $5, $6, NOW()
    WHERE EXISTS (
      SELECT 1
      FROM coordenador
      WHERE coordenador.rm = $6
    )`,
      [
        dados.tema,
        dados.sede,
        dados.data,
        dados.categoria,
        dados.descricao ?? null,
        rm,
      ],
    );
  }

  async listarRelatorios(rm: number, ra: number): Promise<Relatorio[]> {
    const result = await pool.query<Relatorio>(
      `SELECT
        relatorio.id_relatorio,
        relatorio.info_simplificada,
        relatorio.observacoes,
        relatorio.data,
        relatorio.id_aluno,
        relatorio.id_psicologo
       FROM relatorio
       JOIN aluno ON aluno.ra = relatorio.id_aluno
       WHERE aluno.ra = $2
       AND EXISTS (
         SELECT 1
         FROM coordenador
         WHERE coordenador.rm = $1
         AND coordenador.id_turma = aluno.id_turma
       )
       ORDER BY relatorio.data DESC`,
      [rm, ra],
    );

    return result.rows;
  }
}
