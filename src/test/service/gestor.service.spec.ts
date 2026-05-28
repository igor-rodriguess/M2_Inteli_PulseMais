import { AlunoGestor, Gestor } from '../../database/models/gestor.model';
import { GestorRepository } from '../../repositories/gestor.repository';
import { GestorService } from '../../services/gestor.service';

describe('GestorService', () => {
  const gestor: Gestor = {
    rm: 1010,
    nome: 'Eduardo Freitas',
    email: 'eduardo.freitaspulsemais@gmail.com',
  };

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
  ];

  const makeRepository = () =>
    ({
      buscarPorRm: jest.fn(),
      listarAlunos: jest.fn(),
    } as unknown as jest.Mocked<GestorRepository>);

  it('deve buscar gestor por RM', async () => {
    const repository = makeRepository();
    repository.buscarPorRm.mockResolvedValueOnce(gestor);
    const service = new GestorService(repository);

    const resultado = await service.buscarPorRm(1010);

    expect(repository.buscarPorRm).toHaveBeenCalledWith(1010);
    expect(resultado).toEqual(gestor);
  });

  it('deve retornar null quando gestor nao for encontrado', async () => {
    const repository = makeRepository();
    repository.buscarPorRm.mockResolvedValueOnce(null);
    const service = new GestorService(repository);

    const resultado = await service.buscarPorRm(9999);

    expect(repository.buscarPorRm).toHaveBeenCalledWith(9999);
    expect(resultado).toBeNull();
  });

  it('deve listar alunos vinculados ao gestor', async () => {
    const repository = makeRepository();
    repository.listarAlunos.mockResolvedValueOnce(alunos);
    const service = new GestorService(repository);

    const resultado = await service.listarAlunos(1010);

    expect(repository.listarAlunos).toHaveBeenCalledWith(1010);
    expect(resultado).toEqual(alunos);
  });

  it('deve retornar lista vazia quando nenhum aluno for encontrado', async () => {
    const repository = makeRepository();
    repository.listarAlunos.mockResolvedValueOnce([]);
    const service = new GestorService(repository);

    const resultado = await service.listarAlunos(1010);

    expect(repository.listarAlunos).toHaveBeenCalledWith(1010);
    expect(resultado).toEqual([]);
  });
});
