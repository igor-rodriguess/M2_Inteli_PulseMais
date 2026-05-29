import pool from '../config/databaseTeste';
import { Coordenadora } from '../database/models/coordenadora.model';

export class CoordenadoraRepository {
  async buscarPorRm(rm: number): Promise<Coordenadora | null> {
    const result = await pool.query<Coordenadora>(
      'SELECT rm, nome, cargo, setor, email FROM coordenadora WHERE rm = $1',
      [rm],
    );

    return result.rows[0] ?? null;
  }
}
