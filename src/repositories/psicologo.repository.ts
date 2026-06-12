import pool from '../config/databaseTeste';
import { AlunoAtendido, Psicologo, Prontuario, RegistrarProntuario, AtualizarProntuario, FiltrosAlunosAtendidos } from '../database/models/psicologo.model';

export class PsicologoRepository {
  async buscarRmPsi(rm: number): Promise<Psicologo | null> {
    const result = await pool.query<Psicologo>(
      'SELECT rm, nome, cargo, email FROM psicologo WHERE rm = $1',
      [rm],
    );

    return result.rows[0] ?? null;
  }

  async buscarAlunosPorRm(rm: number, filtros: FiltrosAlunosAtendidos = {}): Promise<AlunoAtendido[]> {
    const valores: (number | string)[] = [rm];
    const condicoes = ['relatorio.id_psicologo = $1'];

    if (filtros.busca?.trim()) {
      valores.push(`%${filtros.busca.trim()}%`);
      condicoes.push(`(aluno.nome ILIKE $${valores.length} OR CAST(aluno.ra AS TEXT) ILIKE $${valores.length})`);
    }

    if (filtros.status?.trim()) {
      valores.push(`%${filtros.status.trim()}%`);
      condicoes.push(`aluno.status ILIKE $${valores.length}`);
    }

    const result = await pool.query<AlunoAtendido>(
      `SELECT DISTINCT aluno.ra, aluno.nome, aluno.status, aluno.id_turma
       FROM aluno
       INNER JOIN relatorio ON relatorio.id_aluno = aluno.ra
       WHERE ${condicoes.join(' AND ')}
       ORDER BY aluno.ra`,
      valores,
    );

    return result.rows;
  }

  async registrarProntuario(rm: number, ra: number, dados: RegistrarProntuario): Promise<void> {
    await pool.query(
      `INSERT INTO relatorio (
        info_simplificada,
        observacoes,
        data,
        id_aluno,
        id_psicologo
      ) VALUES ($1, $2, $3, $4, $5)`,
      [
        dados.info_simplificada,
        dados.observacoes ?? '',
        dados.data,
        ra,
        rm,
      ],
    )
  }

  async buscarProntuarios(rm: number, ra: number): Promise<Prontuario[]> {
    const result = await pool.query<Prontuario>(
      `SELECT id_relatorio, info_simplificada, observacoes, data
       FROM relatorio
       WHERE id_psicologo = $1 AND id_aluno = $2
       ORDER BY data ASC, id_relatorio ASC`,
      [rm, ra],
    );

    return result.rows;
  }

  async atualizarProntuario(
    rm: number,
    ra: number,
    idRelatorio: number,
    dados: AtualizarProntuario,
  ): Promise<boolean> {
    const camposPermitidos: (keyof AtualizarProntuario)[] = ['info_simplificada', 'observacoes'];
    const campos = camposPermitidos.filter(campo => dados[campo] !== undefined);

    if (campos.length === 0) {
      return false;
    }

    const sets = campos.map((campo, index) => `${String(campo)} = $${index + 1}`).join(', ');
    const valores = campos.map(campo => dados[campo]);

    valores.push(rm as any, ra as any, idRelatorio as any);

    const result = await pool.query(
      `UPDATE relatorio SET ${sets}
       WHERE id_psicologo = $${valores.length - 2}
       AND id_aluno = $${valores.length - 1}
       AND id_relatorio = $${valores.length}`,
      valores,
    );

    return (result.rowCount ?? 0) > 0;
  }

  async atualizarStatusAtendimento(rm: number, ra: number, status: string): Promise<AlunoAtendido | null> {
    const result = await pool.query<AlunoAtendido>(
      `UPDATE aluno
       SET status = $3
       WHERE ra = $2
       AND EXISTS (
         SELECT 1
         FROM relatorio
         WHERE relatorio.id_psicologo = $1
         AND relatorio.id_aluno = aluno.ra
       )
       RETURNING ra, nome, status, id_turma`,
      [rm, ra, status],
    );

    return result.rows[0] ?? null;
  }
}
