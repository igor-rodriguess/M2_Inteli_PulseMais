import pool from '../config/databaseTeste';
import { AlunoAtendido, Psicologo, Prontuario, RegistrarProntuario } from '../database/models/psicologo.model';

export class PsicologoRepository {
  async buscarRmPsi(rm: number): Promise<Psicologo | null> {
    const result = await pool.query<Psicologo>(
      'SELECT rm, nome, cargo, email FROM psicologo WHERE rm = $1',
      [rm],
    );

    return result.rows[0] ?? null;
  }

  async buscarAlunosPorRm(rm: number): Promise<AlunoAtendido[]> {
    const result = await pool.query<AlunoAtendido>(
      `SELECT DISTINCT aluno.ra, aluno.nome, aluno.status, aluno.id_turma
       FROM aluno
       INNER JOIN relatorio ON relatorio.id_aluno = aluno.ra
       WHERE relatorio.id_psicologo = $1
       ORDER BY aluno.ra`,
      [rm],
    );

    return result.rows;
  }

  async registrarProntuario(rm: number, ra: number, dados: RegistrarProntuario): Promise<void> {
    await pool.query(
      `INSERT INTO relatorio (
        info_simplificada,
        observacoes,
        data,
        id_aluno,
        id_psicologo
      ) VALUES ($1, $2, $3, $4, $5)`,
      [
        dados.info_simplificada,
        dados.observacoes ?? '',
        dados.data,
        ra,
        rm,
      ],
    )
  }

  async buscarProntuarios(rm: number, ra: number): Promise<Prontuario[]> {
    const result = await pool.query<Prontuario>(
      `SELECT id_relatorio, info_simplificada, observacoes, data
       FROM relatorio
       WHERE id_psicologo = $1 AND id_aluno = $2
       ORDER BY data ASC, id_relatorio ASC`,
      [rm, ra],
    );

    return result.rows;
  }
}
