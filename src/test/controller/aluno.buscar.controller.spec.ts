import { Request, Response } from 'express';
import { AlunoController } from '../../controllers/aluno.buscar.controller';
import { AlunoService } from '../../services/aluno.buscar.service';

describe('AlunoController', () => {
  const makeService = () =>
    ({ buscarPorRA: jest.fn() } as unknown as jest.Mocked<AlunoService>);

  const makeRes = () => {
    const res = {} as Response;
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  const makeReq = (params: object) =>
    ({ params } as unknown as Request);

  it('deve retornar 200 com os dados do aluno', async () => {
    const service = makeService();
    const aluno = { ra: 1, nome: 'Carlos Sales' };
    service.buscarPorRA.mockResolvedValueOnce(aluno);

    const controller = new AlunoController(service);
    const res = makeRes();

    await controller.buscarPorRa(makeReq({ ra: '1' }), res);

    expect(service.buscarPorRA).toHaveBeenCalledWith(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(aluno);
  });

  it('deve retornar 404 quando aluno nao for encontrado', async () => {
    const service = makeService();
    service.buscarPorRA.mockResolvedValueOnce(null);

    const controller = new AlunoController(service);
    const res = makeRes();

    await controller.buscarPorRa(makeReq({ ra: '99' }), res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Aluno nao encontrado.' });
  });

  it('deve retornar 500 quando ocorrer erro inesperado', async () => {
    const service = makeService();
    service.buscarPorRA.mockRejectedValueOnce(new Error('Erro no banco'));

    const controller = new AlunoController(service);
    const res = makeRes();

    await controller.buscarPorRa(makeReq({ ra: '1' }), res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Erro interno ao buscar aluno.' });
  });
});
