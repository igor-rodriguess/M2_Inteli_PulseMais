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

  it('POST /gestor/comunicados deve enviar comunicado e registrar historico', async () => {
    const body = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presenca ate 20/06.',
      destinatarios: 'ativos',
    };
    queryMock
      .mockResolvedValueOnce({ rows: [{ ra: 1, email: 'carlos@email.com' }] })
      .mockResolvedValueOnce({ rows: [] });

    const response = await request(app)
      .post('/gestor/comunicados')
      .set('perfil', 'gestor')
      .send(body);

    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      message: 'Comunicado enviado e registrado com sucesso.',
    });
    expect(queryMock).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('FROM aluno a'),
    );
    expect(queryMock).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('INSERT INTO alerta'),
      ['Hackathon Pulse Mais 2026\n\nConfirme sua presenca ate 20/06.', [1]],
    );
  });

  it('POST /gestor/comunicados deve retornar 400 quando campos obrigatorios estiverem ausentes', async () => {
    const response = await request(app)
      .post('/gestor/comunicados')
      .set('perfil', 'gestor')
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

  it('POST /gestor/comunicados deve retornar 403 quando perfil nao tiver permissao', async () => {
    const response = await request(app)
      .post('/gestor/comunicados')
      .set('perfil', 'aluno')
      .send({
        titulo: 'Hackathon Pulse Mais 2026',
        conteudo: 'Confirme sua presenca ate 20/06.',
        destinatarios: 'ativos',
      });

    expect(response.status).toBe(403);
    expect(response.body).toEqual({
      error: 'Perfil sem permissão para enviar comunicados.',
    });
    expect(queryMock).not.toHaveBeenCalled();
  });

  it('POST /gestor/comunicados deve retornar 500 quando ocorrer erro ao enviar ou registrar', async () => {
    queryMock.mockRejectedValueOnce(new Error('Erro no banco'));

    const response = await request(app)
      .post('/gestor/comunicados')
      .set('perfil', 'gestor')
      .send({
        titulo: 'Hackathon Pulse Mais 2026',
        conteudo: 'Confirme sua presenca ate 20/06.',
        destinatarios: 'ativos',
      });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: 'Erro interno ao enviar ou registrar comunicado.',
    });
  });

  it('POST /gestor/importacao deve importar CSV e retornar resumo do processamento', async () => {
    const csv = [
      'ra,nome,cpf,email_primario,tel_primario,genero,data_nasc,data_ingresso,status,categoria',
      '101,Ana Silva,12345678900,ana@email.com,11999999999,Feminino,2000-01-01,2021-02-01,true,migrado',
      '102,Carlos Souza,98765432100,carlos@email.com,11888888888,Masculino,1999-05-10,2020-03-01,false,migrado',
    ].join('\n');
    queryMock
      .mockResolvedValueOnce({ rows: [{ ra: 999, cpf: '12345678900' }] })
      .mockResolvedValueOnce({ rowCount: 1 });

    const response = await request(app)
      .post('/gestor/importacao')
      .set('perfil', 'gestor')
      .set('Cookie', 'session_id=token')
      .attach('file', Buffer.from(csv), {
        filename: 'historico_alunos.csv',
        contentType: 'text/csv',
      });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      importados: 1,
      conflitos: [{ ra: 101, motivo: 'CPF já cadastrado' }],
      ignorados: 0,
    });
  });

  it('POST /gestor/importacao deve retornar 400 quando arquivo estiver ausente', async () => {
    const response = await request(app)
      .post('/gestor/importacao')
      .set('perfil', 'gestor')
      .set('Cookie', 'session_id=token');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'Arquivo ausente ou formato inválido.',
    });
    expect(queryMock).not.toHaveBeenCalled();
  });

  it('POST /gestor/importacao deve retornar 400 quando arquivo nao for CSV', async () => {
    const response = await request(app)
      .post('/gestor/importacao')
      .set('perfil', 'gestor')
      .set('Cookie', 'session_id=token')
      .attach('file', Buffer.from('conteudo invalido'), {
        filename: 'historico_alunos.txt',
        contentType: 'text/plain',
      });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'Arquivo ausente ou formato inválido.',
    });
    expect(queryMock).not.toHaveBeenCalled();
  });

  it('POST /gestor/importacao deve retornar 403 quando perfil nao tiver permissao', async () => {
    const csv = [
      'ra,nome,cpf,email_primario,tel_primario,genero,data_nasc,data_ingresso,status,categoria',
      '101,Ana Silva,12345678900,ana@email.com,11999999999,Feminino,2000-01-01,2021-02-01,true,migrado',
    ].join('\n');

    const response = await request(app)
      .post('/gestor/importacao')
      .set('perfil', 'aluno')
      .set('Cookie', 'session_id=token')
      .attach('file', Buffer.from(csv), {
        filename: 'historico_alunos.csv',
        contentType: 'text/csv',
      });

    expect(response.status).toBe(403);
    expect(response.body).toEqual({
      error: 'Perfil sem permissão para realizar importações.',
    });
    expect(queryMock).not.toHaveBeenCalled();
  });

  it('POST /gestor/importacao deve retornar 422 quando estrutura do CSV for invalida', async () => {
    const response = await request(app)
      .post('/gestor/importacao')
      .set('perfil', 'gestor')
      .set('Cookie', 'session_id=token')
      .attach('file', Buffer.from('nome,email\nAna Silva,ana@email.com'), {
        filename: 'historico_alunos.csv',
        contentType: 'text/csv',
      });

    expect(response.status).toBe(422);
    expect(response.body).toEqual({
      error: 'Estrutura do CSV não corresponde ao modelo esperado.',
    });
    expect(queryMock).not.toHaveBeenCalled();
  });

  it('POST /gestor/importacao deve retornar 500 quando ocorrer erro interno no processamento', async () => {
    const csv = [
      'ra,nome,cpf,email_primario,tel_primario,genero,data_nasc,data_ingresso,status,categoria',
      '101,Ana Silva,12345678900,ana@email.com,11999999999,Feminino,2000-01-01,2021-02-01,true,migrado',
    ].join('\n');
    queryMock.mockRejectedValueOnce(new Error('Erro no banco'));

    const response = await request(app)
      .post('/gestor/importacao')
      .set('perfil', 'gestor')
      .set('Cookie', 'session_id=token')
      .attach('file', Buffer.from(csv), {
        filename: 'historico_alunos.csv',
        contentType: 'text/csv',
      });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: 'Erro interno ao processar o arquivo de importação.',
    });
  });
});
