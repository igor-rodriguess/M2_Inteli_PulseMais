import { Request, Response } from 'express';
import { CoordenadoraController } from '../../controllers/coordenadora.controller';
import { CoordenadoraService } from '../../services/coordenadora.service';

describe('CoordenadoraController', () => {
  const makeService = () =>
    ({
      buscarPorRm: jest.fn(),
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
});
