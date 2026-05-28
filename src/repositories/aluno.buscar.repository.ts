import pool from '../config/databaseTeste';
import { Aluno } from '../database/models/aluno.buscar.model';

export class AlunoRepository {
  async buscarPorRA(ra: number): Promise<Aluno | null> {
    const result = await pool.query<Aluno>(
      'SELECT ra, nome, cpf, foto, data_nasc, id_turma, status, genero, email_primario, email_secundario, tel_primario, tel_secundario, cep, endereco, renda_familiar FROM aluno WHERE ra = $1',
      [ra],
    );

    return result.rows[0] ?? null;
  }

  async atualizar(ra: number, dados: Partial<Aluno>): Promise<void> {
    const campos = Object.keys(dados) as (keyof Aluno)[];

    if (campos.length === 0) return;

    const sets = campos.map((campo, i) => `${campo} = $${i + 1}`).join(', ');
    const valores = campos.map(campo => dados[campo]);
    valores.push(ra as any);

    await pool.query(
      `UPDATE aluno SET ${sets} WHERE ra = $${valores.length}`,
      valores,
    );
  }
} 