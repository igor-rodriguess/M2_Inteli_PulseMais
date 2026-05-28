import request from 'supertest';
import pool from '../../config/databaseTeste';
import { AlunoGestor } from '../../database/models/gestor.model';
import app from '../../../app';

jest.mock('../../config/databaseTeste', () => ({
  __esModule: true,
  default: {
    query: jest.fn(),
  },
}));

describe('GestorRoutes', () => {
  const queryMock = pool.query as jest.Mock;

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

  it('GET /gestor/:rm/alunos deve retornar alunos do gestor', async () => {
    queryMock.mockResolvedValueOnce({ rows: alunos });

    const response = await request(app).get('/gestor/1010/alunos');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(alunos);
    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('WHERE g.rm = $1'),
      [1010],
    );
  });

  it('GET /gestor/:rm/alunos deve retornar 404 quando nenhum aluno for encontrado', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });

    const response = await request(app).get('/gestor/1010/alunos');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Nenhum aluno encontrado.' });
  });

  it('GET /gestor/:rm/alunos deve retornar 400 quando RM for invalido', async () => {
    const response = await request(app).get('/gestor/abc/alunos');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'RM invalido.' });
    expect(queryMock).not.toHaveBeenCalled();
  });

  it('GET /gestor/:rm/alunos deve retornar 500 quando ocorrer erro inesperado', async () => {
    queryMock.mockRejectedValueOnce(new Error('Erro no banco'));

    const response = await request(app).get('/gestor/1010/alunos');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Erro interno ao buscar dados dos alunos.' });
  });
});
