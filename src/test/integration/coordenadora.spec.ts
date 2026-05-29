import request from 'supertest';
import pool from '../../config/databaseTeste';
import app from '../../../app';
import { Coordenadora } from '../../database/models/coordenadora.model';

jest.mock('../../config/databaseTeste', () => ({
  __esModule: true,
  default: {
    query: jest.fn(),
  },
}));

describe('CoordenadoraRoutes', () => {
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

  it('GET /coordenadora/:rm deve retornar coordenadora encontrada', async () => {
    queryMock.mockResolvedValueOnce({ rows: [coordenadora] });

    const response = await request(app).get('/coordenadora/1011');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(coordenadora);
    expect(queryMock).toHaveBeenCalledWith(
      'SELECT rm, nome, cargo, setor, email FROM coordenadora WHERE rm = $1',
      [1011],
    );
  });

  it('GET /coordenadora/:rm deve retornar 404 quando coordenadora nao existir', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });

    const response = await request(app).get('/coordenadora/9999');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Coordenadora não encontrado.' });
  });

  it('GET /coordenadora/:rm deve retornar 500 quando ocorrer erro inesperado', async () => {
    queryMock.mockRejectedValueOnce(new Error('Erro no banco'));

    const response = await request(app).get('/coordenadora/1011');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Erro interno ao buscar Coodenadora.' });
  });
});
