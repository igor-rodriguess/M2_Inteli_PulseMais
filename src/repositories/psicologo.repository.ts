import pool from '../config/databaseTeste';
import { AlunoAtendido, Psicologo } from '../database/models/psicologo.model';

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
}
