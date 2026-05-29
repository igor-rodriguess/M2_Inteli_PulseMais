import { Request, Response } from 'express';
import { CoordenadoraController } from '../../controllers/coordenadora.controller';
import { CoordenadoraService } from '../../services/coordenadora.service';

describe('CoordenadoraController', () => {
  const makeService = () =>
    ({
      buscarPorRm: jest.fn(),
      listarAlunos: jest.fn(),
    } as unknown as jest.Mocked<CoordenadoraService>);

  const makeRes = () => {
    const res = {} as Response;
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  const makeReq = (params: object) =>
    ({ params } as unknown as Request);

  // GET /coordenadora/:rm

  it('deve retornar 200 com os dados da coordenadora', async () => {
    const service = makeService();
    const coordenadora = {
      rm: 1011,
      nome: 'Denise Soares',
      cargo: 'Coordenadora Pedagógica',
      setor: 'Gestão de pessoas',
      email: 'denise.soarespulsemais@gmail.com',
    };
    service.buscarPorRm.mockResolvedValueOnce(coordenadora);

    const controller = new CoordenadoraController(service);
    const res = makeRes();

    await controller.buscarPorRm(makeReq({ rm: '1011' }), res);

    expect(service.buscarPorRm).toHaveBeenCalledWith(1011);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(coordenadora);
  });

  it('deve retornar 404 quando coordenadora nao for encontrada', async () => {
    const service = makeService();
    service.buscarPorRm.mockResolvedValueOnce(null);

    const controller = new CoordenadoraController(service);
    const res = makeRes();

    await controller.buscarPorRm(makeReq({ rm: '9999' }), res);

    expect(service.buscarPorRm).toHaveBeenCalledWith(9999);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Coordenadora não encontrado.',
    });
  });

  it('deve retornar 500 quando ocorrer erro inesperado', async () => {
    const service = makeService();
    service.buscarPorRm.mockRejectedValueOnce(new Error('Erro no banco'));

    const controller = new CoordenadoraController(service);
    const res = makeRes();

    await controller.buscarPorRm(makeReq({ rm: '1011' }), res);

    expect(service.buscarPorRm).toHaveBeenCalledWith(1011);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      error: 'Erro interno ao buscar Coodenadora.',
    });
  });

  // GET /coordenadora/:rm/alunos

  it('deve retornar 200 com os alunos vinculados a turma da coordenadora', async () => {
    const service = makeService();
    const alunos = [
      {
        ra: 1,
        nome: 'Carlos Sales',
        status: 'Capacitado',
        nivel_formacao: 'Ensino Medio',
        id_turma: 1,
        frequencia: true,
      },
      {
        ra: 2,
        nome: 'Ana Lima',
        status: 'Em andamento',
        nivel_formacao: 'Ensino Medio',
        id_turma: 1,
        frequencia: false,
      },
    ];
    service.listarAlunos.mockResolvedValueOnce(alunos);

    const controller = new CoordenadoraController(service);
    const res = makeRes();

    await controller.listarAlunos(makeReq({ rm: '1011' }), res);

    expect(service.listarAlunos).toHaveBeenCalledWith(1011);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(alunos);
  });

  it('deve retornar 404 quando nenhum aluno for encontrado para a coordenadora', async () => {
    const service = makeService();
    service.listarAlunos.mockResolvedValueOnce([]);

    const controller = new CoordenadoraController(service);
    const res = makeRes();

    await controller.listarAlunos(makeReq({ rm: '1011' }), res);

    expect(service.listarAlunos).toHaveBeenCalledWith(1011);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Nenhum aluno encontrado.' });
  });

  it('deve retornar 500 quando ocorrer erro inesperado ao buscar alunos da coordenadora', async () => {
    const service = makeService();
    service.listarAlunos.mockRejectedValueOnce(new Error('Erro no banco'));

    const controller = new CoordenadoraController(service);
    const res = makeRes();

    await controller.listarAlunos(makeReq({ rm: '1011' }), res);

    expect(service.listarAlunos).toHaveBeenCalledWith(1011);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Erro interno ao buscar alunos.' });
  });
});
