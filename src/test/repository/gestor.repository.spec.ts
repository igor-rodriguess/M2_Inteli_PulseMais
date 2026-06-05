import pool from '../../config/databaseTeste';
import { AlunoDetalhadoGestor, AlunoGestor, ComunicadoGestor, Gestor } from '../../database/models/gestor.model';
import { GestorRepository } from '../../repositories/gestor.repository';

jest.mock('../../config/databaseTeste', () => ({
  __esModule: true,
  default: {
    query: jest.fn(),
  },
}));

describe('GestorRepository', () => {
  const queryMock = pool.query as jest.Mock;

  const gestor: Gestor = {
    rm: 1010,
    nome: 'Eduardo Freitas',
    email: 'eduardo.freitaspulsemais@gmail.com',
  };

  const alunos: AlunoGestor[] = [
    {
      ra: 1,
      nome: 'Carlos Sales',
      status: 'Capacitado',
      nivel_formacao: 'Ensino Medio',
      idTurma: 1,
      frequencia: true,
      empregabilidade: {
        empresa: 'Tech Corp',
        cargo: 'Desenvolvedor',
        faixa_salarial: 'R$: 3000,00',
      },
    },
    {
      ra: 2,
      nome: 'Ana Lima',
      status: 'Em andamento',
      nivel_formacao: 'Ensino Medio',
      idTurma: 1,
      frequencia: false,
      empregabilidade: null,
    },
  ];

  const alunoDetalhado: AlunoDetalhadoGestor = {
    ra: 1,
    nome: 'Carlos Sales',
    foto: 'assets/fotoPerfilCarlosSales.png',
    idTurma: 1,
    status: 'Capacitado',
    genero: 'Masculino',
    email_primario: 'Carlos.sales@gmail.com',
    email_secundario: 'sales.carlos@gmail.com',
    tel_primario: '9494-9494',
    tel_secundario: '9272-4002',
    cep: '00893-000',
    endereco: 'Rua Eusebio Mattoso, 1',
    renda_familiar: 'R$: 1610,00',
    empregabilidade: {
      empresa: 'Tech Corp',
      cargo: 'Desenvolvedor',
      faixa_salarial: 'R$: 3000,00',
      nivel_formacao: 'Ensino Superior',
    },
  };

  beforeEach(() => {
    queryMock.mockReset();
  });

  it('deve buscar gestor por RM usando query parametrizada', async () => {
    queryMock.mockResolvedValueOnce({ rows: [gestor] });
    const repository = new GestorRepository();

    const resultado = await repository.buscarPorRm(1010);

    expect(queryMock).toHaveBeenCalledWith(
      'SELECT rm, nome, email FROM gestor WHERE rm = $1',
      [1010],
    );
    expect(resultado).toEqual(gestor);
  });

  it('deve retornar null quando nenhum gestor for encontrado', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });
    const repository = new GestorRepository();

    const resultado = await repository.buscarPorRm(9999);

    expect(queryMock).toHaveBeenCalledWith(
      'SELECT rm, nome, email FROM gestor WHERE rm = $1',
      [9999],
    );
    expect(resultado).toBeNull();
  });

  it('deve listar alunos do gestor usando RM como parametro', async () => {
    queryMock.mockResolvedValueOnce({ rows: alunos });
    const repository = new GestorRepository();

    const resultado = await repository.listarAlunos(1010);

    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('WHERE g.rm = $1'),
      [1010],
    );
    expect(resultado).toEqual(alunos);
  });

  it('deve retornar lista vazia quando nenhum aluno for encontrado', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });
    const repository = new GestorRepository();

    const resultado = await repository.listarAlunos(1010);

    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('WHERE g.rm = $1'),
      [1010],
    );
    expect(resultado).toEqual([]);
  });

  it('deve buscar aluno especifico do gestor usando RM e RA como parametros', async () => {
    queryMock.mockResolvedValueOnce({ rows: [alunoDetalhado] });
    const repository = new GestorRepository();

    const resultado = await repository.buscarAlunoPorRa(1010, 1);

    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('WHERE a.ra = $2'),
      [1010, 1],
    );
    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('WHERE g.rm = $1'),
      [1010, 1],
    );
    expect(resultado).toEqual(alunoDetalhado);
  });

  it('deve retornar null quando aluno especifico nao for encontrado', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });
    const repository = new GestorRepository();

    const resultado = await repository.buscarAlunoPorRa(1010, 99);

    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('WHERE a.ra = $2'),
      [1010, 99],
    );
    expect(resultado).toBeNull();
  });

  // POST /gestor/comunicados - RF016

  it('deve buscar alunos ativos com email e registrar comunicado no historico', async () => {
    const comunicado: ComunicadoGestor = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presenca ate 20/06.',
      destinatarios: 'ativos',
    };
    queryMock
      .mockResolvedValueOnce({ rows: [{ ra: 1, email: 'carlos@email.com' }] })
      .mockResolvedValueOnce({ rows: [] });
    const repository = new GestorRepository();

    await repository.enviarComunicado(comunicado);

    expect(queryMock).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('a.status = true AND a.ex_aluno = false'),
    );
    expect(queryMock).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('INSERT INTO alerta'),
      ['Hackathon Pulse Mais 2026\n\nConfirme sua presenca ate 20/06.', [1]],
    );
  });

  it('deve buscar ex-alunos com email e registrar comunicado no historico', async () => {
    const comunicado: ComunicadoGestor = {
      titulo: 'Convite para mentoria',
      conteudo: 'Participe do encontro com a turma atual.',
      destinatarios: 'ex-alunos',
    };
    queryMock
      .mockResolvedValueOnce({
        rows: [
          { ra: 2, email: 'ana@email.com' },
          { ra: 3, email: 'joao@email.com' },
        ],
      })
      .mockResolvedValueOnce({ rows: [] });
    const repository = new GestorRepository();

    await repository.enviarComunicado(comunicado);

    expect(queryMock).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('(a.ex_aluno = true OR a.status = false)'),
    );
    expect(queryMock).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('INSERT INTO alerta'),
      ['Convite para mentoria\n\nParticipe do encontro com a turma atual.', [2, 3]],
    );
  });

  it('deve buscar todos os alunos com email quando destinatarios for todos', async () => {
    const comunicado: ComunicadoGestor = {
      titulo: 'Evento Pulse Mais',
      conteudo: 'Confira a programacao do evento institucional.',
      destinatarios: 'todos',
    };
    queryMock
      .mockResolvedValueOnce({ rows: [{ ra: 4, email: 'maria@email.com' }] })
      .mockResolvedValueOnce({ rows: [] });
    const repository = new GestorRepository();

    await repository.enviarComunicado(comunicado);

    expect(queryMock).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('WHERE true'),
    );
    expect(queryMock).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('INSERT INTO alerta'),
      ['Evento Pulse Mais\n\nConfira a programacao do evento institucional.', [4]],
    );
  });

  it('nao deve registrar historico quando nenhum aluno com email for encontrado', async () => {
    const comunicado: ComunicadoGestor = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presenca ate 20/06.',
      destinatarios: 'ativos',
    };
    queryMock.mockResolvedValueOnce({ rows: [] });
    const repository = new GestorRepository();

    await repository.enviarComunicado(comunicado);

    expect(queryMock).toHaveBeenCalledTimes(1);
    expect(queryMock).toHaveBeenCalledWith(expect.stringContaining('FROM aluno a'));
  });

  // POST /gestor/importacao - RF017

  it('deve importar registros novos e sinalizar conflitos por CPF sem sobrescrever', async () => {
    const registros = [
      {
        ra: 101,
        nome: 'Ana Silva',
        cpf: '12345678900',
        email_primario: 'ana@email.com',
        tel_primario: '11999999999',
        genero: 'Feminino',
        data_nasc: '2000-01-01',
        data_ingresso: '2021-02-01',
        status: true,
        categoria: 'migrado',
      },
      {
        ra: 102,
        nome: 'Carlos Souza',
        cpf: '98765432100',
        email_primario: 'carlos@email.com',
        tel_primario: '11888888888',
        genero: 'Masculino',
        data_nasc: '1999-05-10',
        data_ingresso: '2020-03-01',
        status: false,
        categoria: 'migrado',
      },
    ];
    queryMock
      .mockResolvedValueOnce({ rows: [{ ra: 999, cpf: '12345678900' }] })
      .mockResolvedValueOnce({ rowCount: 1 });
    const repository = new GestorRepository();

    const resultado = await (repository as any).importarCsv(registros);

    expect(queryMock).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('FROM aluno'),
      [[101, 102], ['12345678900', '98765432100']],
    );
    expect(queryMock).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('INSERT INTO aluno'),
      expect.any(Array),
    );
    expect(resultado).toEqual({
      importados: 1,
      conflitos: [{ ra: 101, motivo: 'CPF já cadastrado' }],
      ignorados: 0,
    });
  });

  it('deve sinalizar conflitos por RA sem inserir o registro conflitante', async () => {
    const registros = [
      {
        ra: 101,
        nome: 'Ana Silva',
        cpf: '12345678900',
        email_primario: 'ana@email.com',
        tel_primario: '11999999999',
        genero: 'Feminino',
        data_nasc: '2000-01-01',
        data_ingresso: '2021-02-01',
        status: true,
        categoria: 'migrado',
      },
    ];
    queryMock.mockResolvedValueOnce({ rows: [{ ra: 101, cpf: '00000000000' }] });
    const repository = new GestorRepository();

    const resultado = await (repository as any).importarCsv(registros);

    expect(queryMock).toHaveBeenCalledTimes(1);
    expect(resultado).toEqual({
      importados: 0,
      conflitos: [{ ra: 101, motivo: 'RA já cadastrado' }],
      ignorados: 0,
    });
  });

  it('deve contabilizar registros ignorados quando dados minimos estiverem ausentes', async () => {
    const registros = [
      {
        ra: 0,
        nome: '',
        cpf: '',
        email_primario: '',
        tel_primario: '',
        genero: '',
        data_nasc: '',
        data_ingresso: '',
        status: true,
        categoria: 'migrado',
      },
    ];
    const repository = new GestorRepository();

    const resultado = await (repository as any).importarCsv(registros);

    expect(queryMock).not.toHaveBeenCalled();
    expect(resultado).toEqual({
      importados: 0,
      conflitos: [],
      ignorados: 1,
    });
  });
});
