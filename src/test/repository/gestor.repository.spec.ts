import pool from '../../config/databaseTeste';
import { AlunoDetalhadoGestor, AlunoGestor, Gestor } from '../../database/models/gestor.model';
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

  describe('POST /gestor/comunicados', () => {
    const comunicado = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presenca ate 20/06.',
      destinatarios: 'ativos',
    };

    const alunosComEmail = [
      {
        ra: 1,
        nome: 'Carlos Sales',
        email_primario: 'carlos.sales@gmail.com',
      },
      {
        ra: 2,
        nome: 'Ana Lima',
        email_primario: 'ana.lima@gmail.com',
      },
    ];

    it('deve buscar alunos ativos com email cadastrado e registrar comunicado no historico', async () => {
      queryMock
        .mockResolvedValueOnce({ rows: alunosComEmail })
        .mockResolvedValueOnce({ rowCount: 1 });
      const repository = new GestorRepository();

      await (repository as any).enviarComunicado(comunicado);

      expect(queryMock).toHaveBeenCalledTimes(2);

      const sqlBuscaDestinatarios = queryMock.mock.calls[0][0] as string;
      expect(sqlBuscaDestinatarios).toEqual(expect.stringContaining('FROM aluno'));
      expect(sqlBuscaDestinatarios).toEqual(expect.stringContaining('email_primario'));
      expect(sqlBuscaDestinatarios).toEqual(expect.stringContaining('status'));

      expect(queryMock).toHaveBeenNthCalledWith(
        2,
        expect.stringMatching(/INSERT INTO comunicad/i),
        expect.arrayContaining([
          'Hackathon Pulse Mais 2026',
          'Confirme sua presenca ate 20/06.',
          'ativos',
        ]),
      );
    });

    it('deve filtrar ex-alunos quando destinatarios for ex-alunos', async () => {
      queryMock
        .mockResolvedValueOnce({ rows: alunosComEmail })
        .mockResolvedValueOnce({ rowCount: 1 });
      const repository = new GestorRepository();

      await (repository as any).enviarComunicado({
        ...comunicado,
        destinatarios: 'ex-alunos',
      });

      const sqlBuscaDestinatarios = queryMock.mock.calls[0][0] as string;
      expect(sqlBuscaDestinatarios).toEqual(expect.stringContaining('FROM aluno'));
      expect(sqlBuscaDestinatarios).toEqual(expect.stringContaining('email_primario'));
      expect(sqlBuscaDestinatarios).toEqual(expect.stringContaining('ex_aluno'));
      expect(queryMock).toHaveBeenNthCalledWith(
        2,
        expect.stringMatching(/INSERT INTO comunicad/i),
        expect.arrayContaining([
          'Hackathon Pulse Mais 2026',
          'Confirme sua presenca ate 20/06.',
          'ex-alunos',
        ]),
      );
    });

    it('deve buscar todos os alunos com email quando destinatarios for todos', async () => {
      queryMock
        .mockResolvedValueOnce({ rows: alunosComEmail })
        .mockResolvedValueOnce({ rowCount: 1 });
      const repository = new GestorRepository();

      await (repository as any).enviarComunicado({
        ...comunicado,
        destinatarios: 'todos',
      });

      const sqlBuscaDestinatarios = queryMock.mock.calls[0][0] as string;
      expect(sqlBuscaDestinatarios).toEqual(expect.stringContaining('FROM aluno'));
      expect(sqlBuscaDestinatarios).toEqual(expect.stringContaining('email_primario'));
      expect(queryMock).toHaveBeenNthCalledWith(
        2,
        expect.stringMatching(/INSERT INTO comunicad/i),
        expect.arrayContaining([
          'Hackathon Pulse Mais 2026',
          'Confirme sua presenca ate 20/06.',
          'todos',
        ]),
      );
    });

    it('deve propagar erro quando falhar ao buscar destinatarios ou registrar comunicado', async () => {
      queryMock.mockRejectedValueOnce(new Error('Erro no banco'));
      const repository = new GestorRepository();

      await expect((repository as any).enviarComunicado(comunicado)).rejects.toThrow(
        'Erro no banco',
      );
    });
  });
});
