import { Request, Response } from 'express';
import { GestorController } from '../../controllers/gestor.controller';
import { GestorService } from '../../services/gestor.service';

describe('GestorController', () => {
  const makeService = () =>
    ({
      buscarPorRm: jest.fn(),
      listarAlunos: jest.fn(),
      buscarAlunoPorRa: jest.fn(),
      enviarComunicado: jest.fn(),
      importarCsv: jest.fn(),
    } as unknown as jest.Mocked<GestorService> & {
      enviarComunicado: jest.Mock;
      importarCsv: jest.Mock;
    });

  const makeRes = () => {
    const res = {} as Response;
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  const makeReq = (params: object, body: object = {}, perfil?: string, file?: object) =>
    ({
      params,
      body,
      file,
      headers: perfil ? { perfil } : {},
      user: perfil ? { perfil } : undefined,
    } as unknown as Request);

  it('deve retornar 200 com os dados do gestor', async () => {
    const service = makeService();
    const gestor = {
      rm: 1010,
      nome: 'Eduardo Freitas',
      cargo: 'Gestor',
      setor: 'Administrativo',
      email: 'eduardo.freitaspulsemais@gmail.com'
    };
    service.buscarPorRm.mockResolvedValueOnce(gestor);

    const controller = new GestorController(service);
    const res = makeRes();

    await controller.buscarPorRm(makeReq({ rm: '1010' }), res);

    expect(service.buscarPorRm).toHaveBeenCalledWith(1010);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(gestor);
  });

  it('deve retornar 404 quando gestor não for encontrado', async () => {
    const service = makeService();
    service.buscarPorRm.mockResolvedValueOnce(null);

    const controller = new GestorController(service);
    const res = makeRes();

    await controller.buscarPorRm(makeReq({ rm: '99' }), res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Gestor não encontrado.' });
  });

  it('deve retornar 500 quando ocorrer erro inesperado', async () => {
    const service = makeService();
    service.buscarPorRm.mockRejectedValueOnce(new Error('Erro no banco'));

    const controller = new GestorController(service);
    const res = makeRes();

    await controller.buscarPorRm(makeReq({ rm: '1010' }), res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Erro interno ao buscar gestor.' });
  });

  it('deve retornar 400 quando RM for invalido', async () => {
    const service = makeService();
    const controller = new GestorController(service);
    const res = makeRes();

    await controller.buscarPorRm(makeReq({ rm: 'abc' }), res);

    expect(service.buscarPorRm).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'RM invalido.' });
  });

  it('deve retornar 200 com a lista de alunos do gestor', async () => {
    const service = makeService();
    const alunos = [
      {
        ra: 1,
        nome: 'Carlos Sales',
        status: 'Capacitado',
        nivel_formacao: 'Ensino Médio',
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
        nivel_formacao: 'Ensino Médio',
        idTurma: 1,
        frequencia: false,
        empregabilidade: null,
      },
    ];
    service.listarAlunos.mockResolvedValueOnce(alunos);

    const controller = new GestorController(service);
    const res = makeRes();

    await controller.listarAlunos(makeReq({ rm: '1010' }), res);

    expect(service.listarAlunos).toHaveBeenCalledWith(1010);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(alunos);
  });

  it('deve retornar 404 quando nenhum aluno for encontrado para o gestor', async () => {
    const service = makeService();
    service.listarAlunos.mockResolvedValueOnce([]);

    const controller = new GestorController(service);
    const res = makeRes();

    await controller.listarAlunos(makeReq({ rm: '1010' }), res);

    expect(service.listarAlunos).toHaveBeenCalledWith(1010);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Nenhum aluno encontrado.' });
  });

  it('deve retornar 500 quando ocorrer erro ao buscar alunos do gestor', async () => {
    const service = makeService();
    service.listarAlunos.mockRejectedValueOnce(new Error('Erro no banco'));

    const controller = new GestorController(service);
    const res = makeRes();

    await controller.listarAlunos(makeReq({ rm: '1010' }), res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Erro interno ao buscar dados dos alunos.' });
  });

  it('deve retornar 400 quando RM for invalido ao listar alunos', async () => {
    const service = makeService();
    const controller = new GestorController(service);
    const res = makeRes();

    await controller.listarAlunos(makeReq({ rm: 'abc' }), res);

    expect(service.listarAlunos).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'RM invalido.' });
  });

  it('deve retornar 200 com os dados de um aluno especifico do gestor', async () => {
    const service = makeService();
    const aluno = {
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
    service.buscarAlunoPorRa.mockResolvedValueOnce(aluno);

    const controller = new GestorController(service);
    const res = makeRes();

    await controller.buscarAlunoPorRa(makeReq({ rm: '1010', ra: '1' }), res);

    expect(service.buscarAlunoPorRa).toHaveBeenCalledWith(1010, 1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(aluno);
  });

  it('deve retornar 404 quando aluno especifico nao for encontrado', async () => {
    const service = makeService();
    service.buscarAlunoPorRa.mockResolvedValueOnce(null);

    const controller = new GestorController(service);
    const res = makeRes();

    await controller.buscarAlunoPorRa(makeReq({ rm: '1010', ra: '99' }), res);

    expect(service.buscarAlunoPorRa).toHaveBeenCalledWith(1010, 99);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Nenhum aluno encontrado.' });
  });

  it('deve retornar 500 quando ocorrer erro ao buscar aluno especifico', async () => {
    const service = makeService();
    service.buscarAlunoPorRa.mockRejectedValueOnce(new Error('Erro no banco'));

    const controller = new GestorController(service);
    const res = makeRes();

    await controller.buscarAlunoPorRa(makeReq({ rm: '1010', ra: '1' }), res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Erro interno ao buscar dados dos alunos.' });
  });

  it('deve retornar 400 quando RM for invalido ao buscar aluno especifico', async () => {
    const service = makeService();
    const controller = new GestorController(service);
    const res = makeRes();

    await controller.buscarAlunoPorRa(makeReq({ rm: 'abc', ra: '1' }), res);

    expect(service.buscarAlunoPorRa).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'RM invalido.' });
  });

  it('deve retornar 400 quando RA for invalido ao buscar aluno especifico', async () => {
    const service = makeService();
    const controller = new GestorController(service);
    const res = makeRes();

    await controller.buscarAlunoPorRa(makeReq({ rm: '1010', ra: 'abc' }), res);

    expect(service.buscarAlunoPorRa).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'RA invalido.' });
  });

  // POST /gestor/comunicados - RF016

  it('deve retornar 201 quando gestor enviar comunicado com sucesso', async () => {
    const service = makeService();
    const body = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presença até 20/06.',
      destinatarios: 'ativos',
    };
    service.enviarComunicado.mockResolvedValueOnce(undefined);

    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).enviarComunicado(makeReq({}, body, 'gestor'), res);

    expect(service.enviarComunicado).toHaveBeenCalledWith(body);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Comunicado enviado e registrado com sucesso.',
    });
  });

  it('deve retornar 201 quando professor enviar comunicado com sucesso', async () => {
    const service = makeService();
    const body = {
      titulo: 'Encontro de Carreiras',
      conteudo: 'Participe do evento de empregabilidade.',
      destinatarios: 'todos',
    };
    service.enviarComunicado.mockResolvedValueOnce(undefined);

    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).enviarComunicado(makeReq({}, body, 'professor'), res);

    expect(service.enviarComunicado).toHaveBeenCalledWith(body);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Comunicado enviado e registrado com sucesso.',
    });
  });

  it('deve retornar 400 quando campos obrigatorios do comunicado estiverem ausentes', async () => {
    const service = makeService();
    const body = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presença até 20/06.',
    };

    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).enviarComunicado(makeReq({}, body, 'gestor'), res);

    expect(service.enviarComunicado).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Campos obrigatórios ausentes: titulo, conteudo, destinatarios.',
    });
  });

  it('deve retornar 403 quando perfil nao tiver permissao para enviar comunicado', async () => {
    const service = makeService();
    const body = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presença até 20/06.',
      destinatarios: 'ativos',
    };

    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).enviarComunicado(makeReq({}, body, 'aluno'), res);

    expect(service.enviarComunicado).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Perfil sem permissão para enviar comunicados.',
    });
  });

  it('deve retornar 500 quando ocorrer erro inesperado ao enviar comunicado', async () => {
    const service = makeService();
    const body = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presença até 20/06.',
      destinatarios: 'ativos',
    };
    service.enviarComunicado.mockRejectedValueOnce(new Error('Erro no banco'));

    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).enviarComunicado(makeReq({}, body, 'gestor'), res);

    expect(service.enviarComunicado).toHaveBeenCalledWith(body);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Erro interno ao enviar ou registrar comunicado.',
    });
  });

  // POST /gestor/importacao - RF017

  it('deve retornar 200 quando gestor importar CSV com sucesso', async () => {
    const service = makeService();
    const file = {
      originalname: 'historico_alunos.csv',
      mimetype: 'text/csv',
      buffer: Buffer.from('ra,nome,cpf\n101,Ana,12345678900'),
    };
    const resultado = {
      importados: 45,
      conflitos: [
        {
          ra: 101,
          motivo: 'CPF já cadastrado',
        },
      ],
      ignorados: 1,
    };
    service.importarCsv.mockResolvedValueOnce(resultado);

    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).importarCsv(makeReq({}, {}, 'gestor', file), res);

    expect(service.importarCsv).toHaveBeenCalledWith(file);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(resultado);
  });

  it('deve retornar 400 quando arquivo CSV estiver ausente', async () => {
    const service = makeService();
    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).importarCsv(makeReq({}, {}, 'gestor'), res);

    expect(service.importarCsv).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Arquivo ausente ou formato inválido.',
    });
  });

  it('deve retornar 400 quando arquivo enviado nao for CSV', async () => {
    const service = makeService();
    const file = {
      originalname: 'historico_alunos.txt',
      mimetype: 'text/plain',
      buffer: Buffer.from('conteudo invalido'),
    };
    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).importarCsv(makeReq({}, {}, 'gestor', file), res);

    expect(service.importarCsv).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Arquivo ausente ou formato inválido.',
    });
  });

  it('deve retornar 403 quando perfil nao tiver permissao para importar CSV', async () => {
    const service = makeService();
    const file = {
      originalname: 'historico_alunos.csv',
      mimetype: 'text/csv',
      buffer: Buffer.from('ra,nome,cpf\n101,Ana,12345678900'),
    };
    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).importarCsv(makeReq({}, {}, 'aluno', file), res);

    expect(service.importarCsv).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Perfil sem permissão para realizar importações.',
    });
  });

  it('deve retornar 422 quando estrutura do CSV for invalida', async () => {
    const service = makeService();
    const file = {
      originalname: 'historico_alunos.csv',
      mimetype: 'text/csv',
      buffer: Buffer.from('coluna_invalida\nvalor'),
    };
    service.importarCsv.mockRejectedValueOnce(
      new Error('Estrutura do CSV não corresponde ao modelo esperado.'),
    );

    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).importarCsv(makeReq({}, {}, 'gestor', file), res);

    expect(service.importarCsv).toHaveBeenCalledWith(file);
    expect(res.status).toHaveBeenCalledWith(422);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Estrutura do CSV não corresponde ao modelo esperado.',
    });
  });

  it('deve retornar 500 quando ocorrer erro inesperado ao processar importacao', async () => {
    const service = makeService();
    const file = {
      originalname: 'historico_alunos.csv',
      mimetype: 'text/csv',
      buffer: Buffer.from('ra,nome,cpf\n101,Ana,12345678900'),
    };
    service.importarCsv.mockRejectedValueOnce(new Error('Erro no banco'));

    const controller = new GestorController(service);
    const res = makeRes();

    await (controller as any).importarCsv(makeReq({}, {}, 'gestor', file), res);

    expect(service.importarCsv).toHaveBeenCalledWith(file);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Erro interno ao processar o arquivo de importação.',
    });
  });
});
