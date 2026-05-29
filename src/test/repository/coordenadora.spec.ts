import pool from '../../config/databaseTeste';
import { Coordenadora } from '../../database/models/coordenadora.model';
import { CoordenadoraRepository } from '../../repositories/coordenadora.repository';

jest.mock('../../config/databaseTeste', () => ({
  __esModule: true,
  default: {
    query: jest.fn(),
  },
}));

describe('CoordenadoraRepository', () => {
  const queryMock = pool.query as jest.Mock;

  const coordenadora: Coordenadora = {
    rm: 1011,
    nome: 'Denise Soares',
    cargo: 'Coordenadora Pedagogica',
    setor: 'Gestao de pessoas',
    email: 'denise.soarespulsemais@gmail.com',
  };

  beforeEach(() => {
    queryMock.mockReset();
  });

  it('deve buscar coordenadora por RM usando query parametrizada', async () => {
    queryMock.mockResolvedValueOnce({ rows: [coordenadora] });
    const repository = new CoordenadoraRepository();

    const resultado = await repository.buscarPorRm(1011);

    expect(queryMock).toHaveBeenCalledWith(
      'SELECT rm, nome, cargo, setor, email FROM coordenadora WHERE rm = $1',
      [1011],
    );
    expect(resultado).toEqual(coordenadora);
  });

  it('deve retornar null quando nenhuma coordenadora for encontrada', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });
    const repository = new CoordenadoraRepository();

    const resultado = await repository.buscarPorRm(9999);

    expect(queryMock).toHaveBeenCalledWith(
      'SELECT rm, nome, cargo, setor, email FROM coordenadora WHERE rm = $1',
      [9999],
    );
    expect(resultado).toBeNull();
  });
});
