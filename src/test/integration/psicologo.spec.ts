import request from 'supertest';
import pool from '../../config/databaseTeste';
import app from '../../../app';
import { Psicologo } from '../../database/models/psicologo.model';

jest.mock('../../config/databaseTeste', () => ({
  __esModule: true,
  default: {
    query: jest.fn(),
  },
}));

describe('PsicologoRoutes', () => {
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

  it('GET /psicologa/:rm deve retornar psicologa encontrada', async () => {
    queryMock.mockResolvedValueOnce({ rows: [psicologo] });

    const response = await request(app).get('/psicologa/1');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(psicologo);
    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('FROM psicologo WHERE rm = $1'),
      [1],
    );
  });

  it('GET /psicologa/:rm deve retornar 404 quando psicologa nao existir', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });

    const response = await request(app).get('/psicologa/99');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Psicóloga não encontrada.' });
  });

  it('GET /psicologa/:rm deve retornar 400 quando RM for invalido', async () => {
    const response = await request(app).get('/psicologa/abc');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'RM invalido.' });
    expect(queryMock).not.toHaveBeenCalled();
  });
});
