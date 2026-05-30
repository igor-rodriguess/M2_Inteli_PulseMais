import pool from '../config/databaseTeste';

class JornadaRepository {
  async findAluno(ra: number) {
    const result = await pool.query('SELECT ra, nome FROM aluno WHERE ra = $1', [ra]);
    return result.rows[0] ?? null;
  }

  async findJornada(ra: number) {
    const turmasRes = await pool.query(
      `SELECT t.id_turma, t.nome_turma, t.data_inicio, t.data_fim,
              CASE WHEN NOW() BETWEEN t.data_inicio AND t.data_fim THEN 'Em andamento'
                   WHEN NOW() > t.data_fim THEN 'Concluída'
                   ELSE 'Não iniciada' END AS status
       FROM turma t
       WHERE t.id_turma = (SELECT id_turma FROM aluno WHERE ra = $1)`,
      [ra]
    );

    const aulasRes = await pool.query(
      `SELECT f.id_aula, a.tema, f.data, f.frequencia
       FROM frequenta f
       JOIN aula a ON a.id_aula = f.id_aula
       WHERE f.id_aluno = $1
       ORDER BY f.data`,
      [ra]
    );

    const eventosRes = await pool.query(
      `SELECT p.id_evento, e.tema, p.data, e.categoria, p.frequencia
       FROM participa p
       JOIN evento e ON e.id_evento = p.id_evento
       WHERE p.id_aluno = $1
       ORDER BY p.data`,
      [ra]
    );

    const certRes = await pool.query(
      `SELECT id_certificado, nome, data FROM certificado WHERE id_aluno = $1 ORDER BY data`,
      [ra]
    );

    const empreRes = await pool.query(
      `SELECT empresa, cargo, data_inicio, faixa_salarial
       FROM empregabilidade WHERE id_aluno = $1
       ORDER BY data_inicio DESC LIMIT 1`,
      [ra]
    );

    const emprego = empreRes.rows[0]
      ? { status: 'Empregado', ...empreRes.rows[0] }
      : { status: 'Não empregado' };

    return {
      turmas: turmasRes.rows,
      aulas: aulasRes.rows,
      eventos: eventosRes.rows,
      certificados: certRes.rows,
      empregabilidade: emprego,
    };
  }

  async findCertificados(ra: number) {
    const result = await pool.query(
      `SELECT id_certificado, nome, data FROM certificado WHERE id_aluno = $1 ORDER BY data`,
      [ra]
    );
    return result.rows;
  }
}

export default new JornadaRepository();
