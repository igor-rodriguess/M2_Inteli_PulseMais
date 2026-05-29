import { db } from '../database/connection'; // ajuste para o caminho do seu banco

export class EmpregoRepository {

  // Busca aluno pelo RA
  static async buscarAlunoPorRa(ra: number) {
    const resultado = await db.query(
      `SELECT ra FROM alunos WHERE ra = $1`,
      [ra]
    );
    return resultado.rows[0] || null;
  }

  // Busca emprego ativo do aluno (sem data_encerramento)
  static async buscarEmpregoAtivo(ra: number) {
    const resultado = await db.query(
      `SELECT id_emprego, empresa, cargo, data_inicio
       FROM empregos
       WHERE ra = $1
       AND data_encerramento IS NULL`,
      [ra]
    );
    return resultado.rows[0] || null;
  }

  // Busca emprego específico pelo id e RA
  static async buscarEmpregoPorId(ra: number, id_emprego: number) {
    const resultado = await db.query(
      `SELECT id_emprego, empresa, cargo, data_inicio
       FROM empregos
       WHERE ra = $1
       AND id_emprego = $2`,
      [ra, id_emprego]
    );
    return resultado.rows[0] || null;
  }

  // Insere novo emprego
  static async inserirEmprego(
    ra: number,
    dados: {
      empresa: string;
      cargo: string;
      data_inicio: string;
      faixa_salarial: string;
    }
  ) {
    const resultado = await db.query(
      `INSERT INTO empregos (ra, empresa, cargo, data_inicio, faixa_salarial)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id_emprego`,
      [ra, dados.empresa, dados.cargo, dados.data_inicio, dados.faixa_salarial]
    );
    return resultado.rows[0];
  }

  // Atualiza status do aluno
  static async atualizarStatusAluno(ra: number, status: string) {
    await db.query(
      `UPDATE alunos SET status = $1 WHERE ra = $2`,
      [status, ra]
    );
  }

  // Encerra emprego (seta data_encerramento — mantém no histórico RN017)
  static async encerrarEmprego(id_emprego: number, data_encerramento: string) {
    await db.query(
      `UPDATE empregos
       SET data_encerramento = $1
       WHERE id_emprego = $2`,
      [data_encerramento, id_emprego]
    );
  }

  // Lista todos os empregos do aluno (ativo + histórico)
  static async listarEmpregosPorRa(ra: number) {
    const resultado = await db.query(
      `SELECT
         id_emprego,
         empresa,
         cargo,
         data_inicio,
         data_encerramento,
         faixa_salarial,
         (data_encerramento IS NULL) AS ativo
       FROM empregos
       WHERE ra = $1
       ORDER BY data_inicio DESC`,
      [ra]
    );
    return resultado.rows;
  }
}
