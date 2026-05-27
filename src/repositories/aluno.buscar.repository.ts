import pool from '../config/databaseTeste';
import { Aluno } from '../database/models/aluno.buscar.model';

export class AlunoRepository {
  async buscarPorRA(ra: number): Promise<Aluno | null> {
    const result = await pool.query<Aluno>(
      'SELECT ra, nome FROM aluno WHERE ra = $1',
      [ra],
    );

    return result.rows[0] ?? null;
  }
}
