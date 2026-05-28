import pool from '../../config/databaseTeste';
import { AlunoGestor, Gestor } from '../../database/models/gestor.model';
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
});
