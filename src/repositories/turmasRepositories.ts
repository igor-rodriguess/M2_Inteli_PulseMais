import pool from '../config/databaseTeste';

class TurmasRepository {
  async findAll(page: number, limit: number) {
    const offset = (page - 1) * limit;

    const dataResult = await pool.query(
      `SELECT t.id_turma, t.nome_turma, t.data_inicio, t.data_fim,
              c.rm AS id_coordenador,
              COUNT(a.ra)::int AS total_alunos
       FROM turma t
       LEFT JOIN coordenador c ON c.rm = t.id_coordenador
       LEFT JOIN aluno a ON a.id_turma = t.id_turma
       GROUP BY t.id_turma, t.nome_turma, t.data_inicio, t.data_fim, c.rm
       ORDER BY t.id_turma
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    const countResult = await pool.query('SELECT COUNT(*)::int AS total FROM turma');
    return { data: dataResult.rows, total: countResult.rows[0].total };
  }

  async findById(id: number) {
    const turmaResult = await pool.query(
      `SELECT t.id_turma, t.nome_turma, t.data_inicio, t.data_fim,
              c.rm AS id_coordenador
       FROM turma t
       LEFT JOIN coordenador c ON c.rm = t.id_coordenador
       WHERE t.id_turma = $1`,
      [id]
    );
    if (turmaResult.rows.length === 0) return null;

    const alunosResult = await pool.query(
      `SELECT ra, nome, status FROM aluno WHERE id_turma = $1`,
      [id]
    );

    return { ...turmaResult.rows[0], alunos: alunosResult.rows };
  }

  async create(nome_turma: string, data_inicio: string, data_fim: string, id_coordenador: number) {
    // Verifica se coordenador existe
    const coord = await pool.query('SELECT rm FROM coordenador WHERE rm = $1', [id_coordenador]);
    if (coord.rows.length === 0) return { error: 'coordenador_not_found' };

    const result = await pool.query(
      `INSERT INTO turma (nome_turma, data_inicio, data_fim, id_coordenador)
       VALUES ($1, $2, $3, $4) RETURNING id_turma`,
      [nome_turma, data_inicio, data_fim, id_coordenador]
    );
    return { id_turma: result.rows[0].id_turma };
  }

  async update(id: number, nome_turma: string, data_inicio: string, data_fim: string, id_coordenador: number) {
    const turma = await pool.query('SELECT id_turma FROM turma WHERE id_turma = $1', [id]);
    if (turma.rows.length === 0) return { error: 'not_found' };

    await pool.query(
      `UPDATE turma
       SET nome_turma = $1, data_inicio = $2, data_fim = $3, id_coordenador = $4
       WHERE id_turma = $5`,
      [nome_turma, data_inicio, data_fim, id_coordenador, id]
    );
    return { success: true };
  }

  async associarAluno(id_turma: number, ra: number) {
    const turma = await pool.query('SELECT id_turma FROM turma WHERE id_turma = $1', [id_turma]);
    if (turma.rows.length === 0) return { error: 'turma_not_found' };

    const aluno = await pool.query('SELECT ra FROM aluno WHERE ra = $1', [ra]);
    if (aluno.rows.length === 0) return { error: 'aluno_not_found' };

    const already = await pool.query('SELECT ra FROM aluno WHERE ra = $1 AND id_turma = $2', [ra, id_turma]);
    if (already.rows.length > 0) return { error: 'already_associated' };

    await pool.query('UPDATE aluno SET id_turma = $1 WHERE ra = $2', [id_turma, ra]);
    return { success: true };
  }
}

export default new TurmasRepository();
