import { Request, Response } from 'express';
import { PsicologoController } from '../../controllers/psicologo.controller';
import { PsicologoService } from '../../services/psicologo.service';

describe('PsicologoController', () => {

    // GET/psicologa/:rm

    const makeService = () =>
        ({ buscarRmPsi: jest.fn() } as unknown as jest.Mocked<PsicologoService>);

    const makeRes = () => {
        const res = {} as Response;
        res.status = jest.fn().mockReturnValue(res)
        res.json = jest.fn().mockReturnValue(res)
        return res
    }

    const makeReq = (params: object) =>
        ({ params } as unknown as Request)

    it('Deve retornar 200 com os dados da psicologa', async () => {
        const service = makeService()
        const psicologo = { rm: 1, nome: 'Mariana Rodrigues', cargo: 'Psicóloga', email: 'mariana.rodriguespulsemais@gmail.com' }
        service.buscarRmPsi.mockResolvedValueOnce(psicologo)

        const controller = new PsicologoController(service)
        const res = makeRes()

        await controller.buscarRmPsi(makeReq({ rm: '1' }), res)

        expect(service.buscarRmPsi).toHaveBeenCalledWith(1)
        expect(res.status).toHaveBeenCalledWith(200)
        expect(res.json).toHaveBeenCalledWith(psicologo)
    })
    // erro
    it('Deve retornar 404 quando psicólogo não for encontrado', async () => {
        const service = makeService();
        service.buscarRmPsi.mockResolvedValueOnce(null);

        const controller = new PsicologoController(service);
        const res = makeRes();

        await controller.buscarRmPsi(makeReq({ rm: '100' }), res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ error: 'Psicóloga não encontrada.' });
    });

    // erro servidor
    it('deve retornar 500 quando ocorrer erro inesperado', async () => {
        const service = makeService();
        service.buscarRmPsi.mockRejectedValueOnce(new Error('Erro no banco'));

        const controller = new PsicologoController(service);
        const res = makeRes();

        await controller.buscarRmPsi(makeReq({ rm: '1' }), res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({ error: 'Erro interno ao buscar psicólogo.' });
    })

    it('deve retornar 400 quando RM for invalido', async () => {
        const service = makeService();
        const controller = new PsicologoController(service);
        const res = makeRes();

        await controller.buscarRmPsi(makeReq({ rm: 'abc' }), res);

        expect(service.buscarRmPsi).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: 'RM invalido.' });
    })

    // 

})
