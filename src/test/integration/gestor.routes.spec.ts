import request from 'supertest';
import pool from '../../config/databaseTeste';
import { AlunoDetalhadoGestor, AlunoGestor } from '../../database/models/gestor.model';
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

  it('GET /gestor/:rm/alunos/:ra deve retornar aluno especifico do gestor', async () => {
    queryMock.mockResolvedValueOnce({ rows: [alunoDetalhado] });

    const response = await request(app).get('/gestor/1010/alunos/1');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(alunoDetalhado);
    expect(queryMock).toHaveBeenCalledWith(
      expect.stringContaining('WHERE a.ra = $2'),
      [1010, 1],
    );
  });

  it('GET /gestor/:rm/alunos/:ra deve retornar 404 quando aluno nao for encontrado', async () => {
    queryMock.mockResolvedValueOnce({ rows: [] });

    const response = await request(app).get('/gestor/1010/alunos/99');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Nenhum aluno encontrado.' });
  });

  it('GET /gestor/:rm/alunos/:ra deve retornar 400 quando RM for invalido', async () => {
    const response = await request(app).get('/gestor/abc/alunos/1');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'RM invalido.' });
    expect(queryMock).not.toHaveBeenCalled();
  });

  it('GET /gestor/:rm/alunos/:ra deve retornar 400 quando RA for invalido', async () => {
    const response = await request(app).get('/gestor/1010/alunos/abc');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'RA invalido.' });
    expect(queryMock).not.toHaveBeenCalled();
  });

  it('GET /gestor/:rm/alunos/:ra deve retornar 500 quando ocorrer erro inesperado', async () => {
    queryMock.mockRejectedValueOnce(new Error('Erro no banco'));

    const response = await request(app).get('/gestor/1010/alunos/1');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Erro interno ao buscar dados dos alunos.' });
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

    it('POST /gestor/comunicados deve retornar 201 quando comunicado for enviado e registrado', async () => {
      queryMock
        .mockResolvedValueOnce({ rows: alunosComEmail })
        .mockResolvedValueOnce({ rowCount: 1 });

      const response = await request(app)
        .post('/gestor/comunicados')
        .set('Content-Type', 'application/json')
        .set('x-perfil', 'gestor')
        .send(comunicado);

      expect(response.status).toBe(201);
      expect(response.body).toEqual({
        message: 'Comunicado enviado e registrado com sucesso.',
      });
      expect(queryMock).toHaveBeenCalled();
    });

    it('POST /gestor/comunicados deve retornar 400 quando campos obrigatorios estiverem ausentes', async () => {
      const response = await request(app)
        .post('/gestor/comunicados')
        .set('Content-Type', 'application/json')
        .set('x-perfil', 'gestor')
        .send({
          titulo: 'Hackathon Pulse Mais 2026',
          conteudo: 'Confirme sua presenca ate 20/06.',
        });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Campos obrigatórios ausentes: titulo, conteudo, destinatarios.',
      });
      expect(queryMock).not.toHaveBeenCalled();
    });

    it('POST /gestor/comunicados deve retornar 400 quando destinatarios tiver valor nao permitido', async () => {
      const response = await request(app)
        .post('/gestor/comunicados')
        .set('Content-Type', 'application/json')
        .set('x-perfil', 'gestor')
        .send({
          ...comunicado,
          destinatarios: 'mentores',
        });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Destinatarios invalido. Valores permitidos: ativos, ex-alunos, todos.',
      });
      expect(queryMock).not.toHaveBeenCalled();
    });

    it('POST /gestor/comunicados deve retornar 400 quando titulo ultrapassar 100 caracteres', async () => {
      const response = await request(app)
        .post('/gestor/comunicados')
        .set('Content-Type', 'application/json')
        .set('x-perfil', 'gestor')
        .send({
          ...comunicado,
          titulo: 'a'.repeat(101),
        });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Titulo deve ter no maximo 100 caracteres.',
      });
      expect(queryMock).not.toHaveBeenCalled();
    });

    it('POST /gestor/comunicados deve retornar 403 quando perfil nao tiver permissao', async () => {
      const response = await request(app)
        .post('/gestor/comunicados')
        .set('Content-Type', 'application/json')
        .set('x-perfil', 'aluno')
        .send(comunicado);

      expect(response.status).toBe(403);
      expect(response.body).toEqual({
        error: 'Perfil sem permissão para enviar comunicados.',
      });
      expect(queryMock).not.toHaveBeenCalled();
    });

    it('POST /gestor/comunicados deve retornar 500 quando ocorrer erro inesperado', async () => {
      queryMock.mockRejectedValueOnce(new Error('Erro no banco'));

      const response = await request(app)
        .post('/gestor/comunicados')
        .set('Content-Type', 'application/json')
        .set('x-perfil', 'gestor')
        .send(comunicado);

      expect(response.status).toBe(500);
      expect(response.body).toEqual({
        error: 'Erro interno ao enviar ou registrar comunicado.',
      });
    });
  });
});
