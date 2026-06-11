import pool from '../config/databaseTeste';

type ColunaSchema = {
  table_name: string;
  column_name: string;
};

class JornadaRepository {
  private async obterColunas(tabelas: string[]) {
    const result = await pool.query<ColunaSchema>(
      `SELECT table_name, column_name
       FROM information_schema.columns
       WHERE table_schema = 'public'
         AND table_name = ANY($1::text[])`,
      [tabelas]
    );

    const colunas = new Set(
      result.rows.map(coluna => `${coluna.table_name}.${coluna.column_name}`)
    );

    return {
      has: (tabela: string, coluna: string) => colunas.has(`${tabela}.${coluna}`),
    };
  }

  private async findEventos(ra: number) {
    const colunas = await this.obterColunas(['participa', 'comunicado', 'evento']);

    if (colunas.has('participa', 'id_comunicado') && colunas.has('comunicado', 'id_comunicado')) {
      const result = await pool.query(
        `SELECT p.id_comunicado AS id_evento,
                c.tema,
                COALESCE(p.data, c.data) AS data,
                c.tipo AS categoria,
                p.frequencia
         FROM participa p
         JOIN comunicado c ON c.id_comunicado = p.id_comunicado
         WHERE p.id_aluno = $1
         ORDER BY COALESCE(p.data, c.data)`,
        [ra]
      );

      return result.rows;
    }

    if (colunas.has('participa', 'id_evento') && colunas.has('evento', 'id_evento')) {
      const result = await pool.query(
        `SELECT p.id_evento,
                e.tema,
                COALESCE(p.data, e.data) AS data,
                e.categoria,
                p.frequencia
         FROM participa p
         JOIN evento e ON e.id_evento = p.id_evento
         WHERE p.id_aluno = $1
         ORDER BY COALESCE(p.data, e.data)`,
        [ra]
      );

      return result.rows;
    }

    return [];
  }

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

    const eventos = await this.findEventos(ra);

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
      eventos,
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

  async findAlertas(ra: number) {
    const frequenciaRes = await pool.query(
      `SELECT
         COUNT(id_aula)::int AS total_aulas,
         COUNT(CASE WHEN frequencia THEN 1 END)::int AS presencas
       FROM frequenta
       WHERE id_aluno = $1`,
      [ra]
    );

    const { total_aulas, presencas } = frequenciaRes.rows[0];
    const frequenciaPercentual = total_aulas > 0
      ? parseFloat(((presencas / total_aulas) * 100).toFixed(1))
      : 0;

    const alertasRes = await pool.query(
      `SELECT
         id_alerta,
         'frequencia' AS tipo,
         CASE
           WHEN LOWER(status::text) IN ('true', 'ativo', '1') THEN 'ativo'
           ELSE 'resolvido'
         END AS status,
         COALESCE(motivo, 'Frequencia abaixo do limite exigido.') AS descricao,
         data_inicio::text AS data_alerta
       FROM alerta
       WHERE id_aluno = $1
         AND (
           tipo::text = '1'
           OR LOWER(COALESCE(tipo::text, '')) LIKE '%freq%'
           OR LOWER(COALESCE(motivo, '')) LIKE '%frequ%'
         )
       ORDER BY data_inicio DESC, id_alerta DESC`,
      [ra]
    );

    return {
      frequencia_percentual: frequenciaPercentual,
      alertas: alertasRes.rows,
    };
  }
}

export default new JornadaRepository();
