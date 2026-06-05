import pool from '../config/databaseTeste';
import { Psicologo } from '../database/models/psicologo.model';

export class PsicologoRepository {
  async buscarRmPsi(rm: number): Promise<Psicologo | null> {
    const result = await pool.query<Psicologo>(
      'SELECT rm, nome, cargo, email FROM psicologo WHERE rm = $1',
      [rm],
    );

    return result.rows[0] ?? null;
  }
}
