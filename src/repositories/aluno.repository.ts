import pool from '../config/databaseTeste';
import { Aluno } from '../database/models/aluno.model';

export class AlunoRepository {
  async buscarPorRA(ra: number): Promise<Aluno | null> {
    const result = await pool.query<Aluno>(
      `SELECT
        ra,
        nome,
        cpf,
        fotos AS foto,
        data_nasc,
        id_turma,
        status,
        genero,
        data_ingresso,
        nivel_formacao,
        email_primario,
        email_secundario,
        tel_primario,
        tel_secundario,
        NULL::text AS cep,
        NULL::text AS endereco,
        NULL::text AS renda_familiar
       FROM aluno
       WHERE ra = $1`,
      [ra],
    );

    return result.rows[0] ?? null;
  }

  async atualizar(ra: number, dados: Partial<Aluno>): Promise<void> {
    const campos = Object.keys(dados) as (keyof Aluno)[];

    if (campos.length === 0) return;

    const camposBanco = campos
      .map(campo => (campo === 'foto' ? 'fotos' : campo))
      .filter(campo => !['cep', 'endereco', 'renda_familiar'].includes(String(campo)));

    if (camposBanco.length === 0) return;

    const sets = camposBanco.map((campo, i) => `${String(campo)} = $${i + 1}`).join(', ');
    const valores = camposBanco.map(campo => {
      const campoModelo = campo === 'fotos' ? 'foto' : campo;
      return dados[campoModelo as keyof Aluno];
    });
    valores.push(ra as any);

    await pool.query(
      `UPDATE aluno SET ${sets} WHERE ra = $${valores.length}`,
      valores,
    );
  }
} 
