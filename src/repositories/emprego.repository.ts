import pool from '../config/databaseTeste';
import { EmpregoAtivo, NovoEmprego } from '../database/models/emprego.model';

export class EmpregoRepository {
  static async buscarAlunoPorRa(ra: number): Promise<{ ra: number } | null> {
    const resultado = await pool.query<{ ra: number }>(
      'SELECT ra FROM aluno WHERE ra = $1',
      [ra],
    );

    return resultado.rows[0] || null;
  }

  static async buscarEmpregoAtivo(ra: number): Promise<EmpregoAtivo | null> {
    const resultado = await pool.query<EmpregoAtivo>(
      `SELECT id_emprego, empresa, cargo, data_inicio
       FROM empregabilidade
       WHERE id_aluno = $1
       LIMIT 1`,
      [ra],
    );

    return resultado.rows[0] || null;
  }

  static async inserirEmprego(ra: number, dados: NovoEmprego): Promise<{ id_emprego: number }> {
    const resultado = await pool.query<{ id_emprego: number }>(
      `INSERT INTO empregabilidade (id_aluno, empresa, cargo, data_inicio, faixa_salarial)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id_emprego`,
      [ra, dados.empresa, dados.cargo, dados.data_inicio, dados.faixa_salarial],
    );

    return resultado.rows[0];
  }

  static async atualizarStatusAluno(ra: number, status: string): Promise<void> {
    await pool.query(
      'UPDATE aluno SET status = $1 WHERE ra = $2',
      [status, ra],
    );
  }
}
