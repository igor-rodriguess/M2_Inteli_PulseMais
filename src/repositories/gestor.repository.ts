import pool from '../config/databaseTeste';
import { AlunoComunicado, AlunoDetalhadoGestor, AlunoGestor, ComunicadoGestor, DestinatariosComunicado, Gestor } from '../database/models/gestor.model';

interface RegistroCsvImportacao {
  ra: number;
  nome: string;
  cpf: string;
  email_primario: string;
  tel_primario: string;
  genero: string;
  data_nasc: string;
  data_ingresso: string;
  status: boolean;
  categoria: string;
}

interface ConflitoImportacao {
  ra: number;
  motivo: string;
}

interface ResultadoImportacaoCsv {
  importados: number;
  conflitos: ConflitoImportacao[];
  ignorados: number;
}

interface AlunoConflitoImportacao {
  ra: number;
  cpf: string;
}

export class GestorRepository {
  async buscarPorRm(rm: number): Promise<Gestor | null> {
    const result = await pool.query<Gestor>(
      'SELECT rm, nome, email FROM gestor WHERE rm = $1',
      [rm],
    );

    return result.rows[0] ?? null;
  }

  async listarAlunos(rm: number): Promise<AlunoGestor[]> {
    const result = await pool.query<AlunoGestor>(
      `SELECT
        a.ra,
        a.nome,
        a.status,
        a.nivel_formacao,
        a.id_turma AS "idTurma",
        COALESCE(f.frequencia, false) AS frequencia,
        CASE
          WHEN e.id_emprego IS NULL THEN NULL
          ELSE json_build_object(
            'empresa', e.empresa,
            'cargo', e.cargo,
            'faixa_salarial', e.faixa_salarial
          )
        END AS empregabilidade
      FROM aluno a
      LEFT JOIN frequenta f ON f.id_aluno = a.ra
      LEFT JOIN empregabilidade e ON e.id_aluno = a.ra
      WHERE EXISTS (
        SELECT 1
        FROM gestor g
        WHERE g.rm = $1
      )`,
      [rm],
    );

    return result.rows;
  }

  async buscarAlunoPorRa(rm: number, ra: number): Promise<AlunoDetalhadoGestor | null> {
    const result = await pool.query<AlunoDetalhadoGestor>(
      `SELECT
        a.ra,
        a.nome,
        a.fotos AS foto,
        a.id_turma AS "idTurma",
        a.status,
        a.genero,
        a.email_primario,
        a.email_secundario,
        a.tel_primario,
        a.tel_secundario,
        a.cep,
        a.endereco,
        a.renda_familiar,
        CASE
          WHEN e.id_emprego IS NULL THEN NULL
          ELSE json_build_object(
            'empresa', e.empresa,
            'cargo', e.cargo,
            'faixa_salarial', e.faixa_salarial,
            'nivel_formacao', a.nivel_formacao
          )
        END AS empregabilidade
      FROM aluno a
      LEFT JOIN empregabilidade e ON e.id_aluno = a.ra
      WHERE a.ra = $2
        AND EXISTS (
          SELECT 1
          FROM gestor g
          WHERE g.rm = $1
        )`,
      [rm, ra],
    );

    return result.rows[0] ?? null;
  }

  async enviarComunicado(comunicado: ComunicadoGestor): Promise<void> {
    const filtrosPorDestinatario: Record<DestinatariosComunicado, string> = {
      ativos: 'a.status = true AND a.ex_aluno = false',
      'ex-alunos': '(a.ex_aluno = true OR a.status = false)',
      todos: 'true',
    };

    const result = await pool.query<AlunoComunicado>(
      `SELECT
        a.ra,
        COALESCE(
          NULLIF(TRIM(a.email_primario), ''),
          NULLIF(TRIM(a.email_secundario), '')
        ) AS email
      FROM aluno a
      WHERE ${filtrosPorDestinatario[comunicado.destinatarios]}
        AND COALESCE(
          NULLIF(TRIM(a.email_primario), ''),
          NULLIF(TRIM(a.email_secundario), '')
        ) IS NOT NULL`,
    );

    const alunos = result.rows;

    if (alunos.length === 0) {
      return;
    }

    await pool.query(
      `INSERT INTO alerta (
        tipo,
        data_inicio,
        motivo,
        status,
        id_aluno,
        id_gestor
      )
      SELECT
        1,
        CURRENT_DATE,
        $1,
        'enviado',
        unnest($2::int[]),
        NULL`,
      [
        `${comunicado.titulo}\n\n${comunicado.conteudo}`,
        alunos.map(aluno => aluno.ra),
      ],
    );
  }

  async importarCsv(registros: RegistroCsvImportacao[]): Promise<ResultadoImportacaoCsv> {
    const registrosValidos = registros.filter(registro =>
      Number.isInteger(registro.ra)
      && registro.ra > 0
      && Boolean(registro.nome)
      && Boolean(registro.cpf)
      && Boolean(registro.email_primario)
      && Boolean(registro.tel_primario)
      && Boolean(registro.genero)
      && Boolean(registro.data_nasc)
      && Boolean(registro.data_ingresso)
      && typeof registro.status === 'boolean'
      && Boolean(registro.categoria),
    );
    const ignorados = registros.length - registrosValidos.length;

    if (registrosValidos.length === 0) {
      return {
        importados: 0,
        conflitos: [],
        ignorados,
      };
    }

    const ras = registrosValidos.map(registro => registro.ra);
    const cpfs = registrosValidos.map(registro => registro.cpf);
    const existentes = await pool.query<AlunoConflitoImportacao>(
      `SELECT ra, cpf
       FROM aluno
       WHERE ra = ANY($1::int[])
          OR cpf = ANY($2::text[])`,
      [ras, cpfs],
    );

    const conflitos: ConflitoImportacao[] = [];
    const registrosParaInserir = registrosValidos.filter(registro => {
      const conflitoRa = existentes.rows.some(aluno => aluno.ra === registro.ra);
      const conflitoCpf = existentes.rows.some(aluno => aluno.cpf === registro.cpf);

      if (conflitoRa) {
        conflitos.push({
          ra: registro.ra,
          motivo: 'RA já cadastrado',
        });
        return false;
      }

      if (conflitoCpf) {
        conflitos.push({
          ra: registro.ra,
          motivo: 'CPF já cadastrado',
        });
        return false;
      }

      return true;
    });

    if (registrosParaInserir.length === 0) {
      return {
        importados: 0,
        conflitos,
        ignorados,
      };
    }

    const valores = registrosParaInserir.flatMap(registro => [
      registro.ra,
      registro.nome,
      registro.cpf,
      registro.email_primario,
      registro.tel_primario,
      registro.genero,
      registro.data_nasc,
      registro.data_ingresso,
      registro.status,
      registro.categoria,
    ]);
    const colunasPorRegistro = 10;
    const placeholders = registrosParaInserir
      .map((_, registroIndex) => {
        const inicio = registroIndex * colunasPorRegistro;

        return `(${Array.from(
          { length: colunasPorRegistro },
          (_valor, colunaIndex) => `$${inicio + colunaIndex + 1}`,
        ).join(', ')})`;
      })
      .join(', ');

    const insercao = await pool.query(
      `INSERT INTO aluno (
        ra,
        nome,
        cpf,
        email_primario,
        tel_primario,
        genero,
        data_nasc,
        data_ingresso,
        status,
        categoria
      ) VALUES ${placeholders}`,
      valores,
    );

    return {
      importados: insercao.rowCount ?? registrosParaInserir.length,
      conflitos,
      ignorados,
    };
  }
}
