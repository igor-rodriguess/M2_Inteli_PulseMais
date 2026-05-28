import pool from '../../config/databaseTeste';
import { Psicologo } from '../../database/models/psicologo.model';
import { PsicologoRepository } from '../../repositories/psicologo.repository';

jest.mock('../../config/databaseTeste', () => ({
  __esModule: true,
  default: {
    query: jest.fn(),
  },
}));

describe('PsicologoRepository', () => {
  const queryMock = pool.query as jest.Mock;

  const psicologo: Psicologo = {
    rm: 1,
    nome: 'Mariana Rodrigues',
    cargo: 'Psicologa',
    email: 'mariana.rodriguespulsemais@gmail.com',
  };

  beforeEach(() => {
    queryMock.mockReset();
  });

  it('deve buscar psicologa por RM usando query parametrizada', async () => {
    queryMock.mockResolvedValueOnce({ rows: [psicologo] });
    const repository = new PsicologoRepository();

    const resultado = await repository.buscarRmPsi(1);

    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('FROM psicologo WHERE rm = $1'),
      [1],
    );
    expect(resultado).toEqual(psicologo);
  });

  it('deve retornar null quando nenhuma psicologa for encontrada', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });
    const repository = new PsicologoRepository();

    const resultado = await repository.buscarRmPsi(99);

    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('FROM psicologo WHERE rm = $1'),
      [99],
    );
    expect(resultado).toBeNull();
  });
});
