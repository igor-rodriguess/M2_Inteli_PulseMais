import { Request, Response } from 'express';
import { GestorController } from '../../controllers/gestor.controller';
import { GestorService } from '../../services/gestor.service';

describe('GestorController', () => {
  const makeService = () =>
    ({ buscarPorRm: jest.fn() } as unknown as jest.Mocked<GestorService>);

  const makeRes = () => {
    const res = {} as Response;
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  const makeReq = (params: object) =>
    ({ params } as unknown as Request);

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
});
