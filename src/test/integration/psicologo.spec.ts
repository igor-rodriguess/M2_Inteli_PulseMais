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

  it('POST /psicologa/:rm/alunos/:ra/relatorios deve registrar prontuario com sucesso', async () => {
    const body = {
      info_simplificada: 'Aluno apresenta sinais de ansiedade.',
      observacoes: 'Recomendado acompanhamento semanal.',
      data: '2026-05-25',
    };
    queryMock.mockResolvedValueOnce({ rowCount: 1 });

    const response = await request(app)
      .post('/psicologa/1/alunos/1/relatorios')
      .send(body);

    expect(response.status).toBe(201);
    expect(response.body).toEqual({ message: 'Prontuário registrado com sucesso.' });
    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO relatorio'),
      [
        'Aluno apresenta sinais de ansiedade.',
        'Recomendado acompanhamento semanal.',
        '2026-05-25',
        1,
        1,
      ],
    );
  });

  it('POST /psicologa/:rm/alunos/:ra/relatorios deve retornar 400 quando campos obrigatorios estiverem ausentes', async () => {
    const response = await request(app)
      .post('/psicologa/1/alunos/1/relatorios')
      .send({ observacoes: 'Recomendado acompanhamento semanal.' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Campos obrigatórios ausentes.' });
    expect(queryMock).not.toHaveBeenCalled();
  });

  it('POST /psicologa/:rm/alunos/:ra/relatorios deve retornar 500 quando ocorrer erro inesperado', async () => {
    const body = {
      info_simplificada: 'Aluno apresenta sinais de ansiedade.',
      observacoes: 'Recomendado acompanhamento semanal.',
      data: '2026-05-25',
    };
    queryMock.mockRejectedValueOnce(new Error('Erro no banco'));

    const response = await request(app)
      .post('/psicologa/1/alunos/1/relatorios')
      .send(body);

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Erro interno ao registrar prontuário.' });
  });
  it('GET /psicologa/:rm/alunos/:ra/relatorios deve retornar prontuarios do aluno', async () => {
    const prontuarios = [
      {
        id_relatorio: 1,
        info_simplificada: 'Aluno apresenta sinais de ansiedade.',
        observacoes: 'Recomendado acompanhamento semanal.',
        data: '2026-05-25',
      },
      {
        id_relatorio: 2,
        info_simplificada: 'Melhora observada após duas semanas.',
        observacoes: 'Continuar acompanhamento.',
        data: '2026-06-01',
      },
    ];
    queryMock.mockResolvedValueOnce({ rows: prontuarios });

    const response = await request(app).get('/psicologa/1/alunos/1/relatorios');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(prontuarios);
    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('FROM relatorio'),
      [1, 1],
    );
  });

  it('GET /psicologa/:rm/alunos/:ra/relatorios deve retornar 404 quando nenhum prontuario existir', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });

    const response = await request(app).get('/psicologa/1/alunos/99/relatorios');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Nenhum prontuário encontrado.' });
  });

  it('GET /psicologa/:rm/alunos/:ra/relatorios deve retornar 500 quando ocorrer erro inesperado', async () => {
    queryMock.mockRejectedValueOnce(new Error('Erro no banco'));

    const response = await request(app).get('/psicologa/1/alunos/1/relatorios');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Erro interno ao buscar prontuários.' });
  });
  it('PATCH /psicologa/:rm/alunos/:ra/relatorios/:id_relatorio deve atualizar prontuario com sucesso', async () => {
    const body = {
      info_simplificada: 'Aluno apresenta melhora significativa.',
      observacoes: 'Reduzir frequencia de sessoes.',
    };
    queryMock.mockResolvedValueOnce({ rowCount: 1 });

    const response = await request(app)
      .patch('/psicologa/1/alunos/1/relatorios/1')
      .send(body);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Prontuário atualizado com sucesso.' });
    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE relatorio SET info_simplificada = $1, observacoes = $2'),
      [
        'Aluno apresenta melhora significativa.',
        'Reduzir frequencia de sessoes.',
        1,
        1,
        1,
      ],
    );
  });

  it('PATCH /psicologa/:rm/alunos/:ra/relatorios/:id_relatorio deve retornar 404 quando prontuario nao existir', async () => {
    const body = {
      info_simplificada: 'Aluno apresenta melhora significativa.',
    };
    queryMock.mockResolvedValueOnce({ rowCount: 0 });

    const response = await request(app)
      .patch('/psicologa/1/alunos/1/relatorios/99')
      .send(body);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Prontuário não encontrado.' });
  });

  it('PATCH /psicologa/:rm/alunos/:ra/relatorios/:id_relatorio deve retornar 500 quando ocorrer erro inesperado', async () => {
    const body = {
      observacoes: 'Reduzir frequencia de sessoes.',
    };
    queryMock.mockRejectedValueOnce(new Error('Erro no banco'));

    const response = await request(app)
      .patch('/psicologa/1/alunos/1/relatorios/1')
      .send(body);

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Erro interno ao atualizar prontuário.' });
  });
});
