import { CoordenadoraRepository } from '../../repositories/coordenadora.repository';
import { CoordenadoraService } from '../../services/coordenadora.service';

describe('CoordenadoraService', () => {
  const makeRepository = () =>
    ({
      buscarPorRm: jest.fn(),
      listarAlunos: jest.fn(),
      registrarFrequencia: jest.fn(),
      atualizarFrequencia: jest.fn(),
      registrarObservacao: jest.fn(),
      registrarEvento: jest.fn(),
      listarRelatorios: jest.fn(),
    } as unknown as jest.Mocked<CoordenadoraRepository>);

  // GET /coordenadora/:rm/alunos/:ra/relatorios

  describe('GET /coordenadora/:rm/alunos/:ra/relatorios', () => {
    const relatorios = [
      {
        id_relatorio: 1,
        info_simplificada: 'Aluno demonstrou evolução significativa.',
        observacoes: 'Participou ativamente das atividades em grupo.',
        data: '2026-05-25',
        id_aluno: 101,
        id_psicologo: 2,
      },
    ];

    it('deve listar relatorios do aluno vinculado a coordenadora', async () => {
      const repository = makeRepository();
      (repository as any).listarRelatorios.mockResolvedValueOnce(relatorios);
      const service = new CoordenadoraService(repository);

      const resultado = await (service as any).listarRelatorios(1011, 101);

      expect((repository as any).listarRelatorios).toHaveBeenCalledWith(1011, 101);
      expect(resultado).toEqual(relatorios);
    });

    it('deve retornar lista vazia quando nenhum relatorio for encontrado', async () => {
      const repository = makeRepository();
      (repository as any).listarRelatorios.mockResolvedValueOnce([]);
      const service = new CoordenadoraService(repository);

      const resultado = await (service as any).listarRelatorios(1011, 101);

      expect((repository as any).listarRelatorios).toHaveBeenCalledWith(1011, 101);
      expect(resultado).toEqual([]);
    });

    it('deve propagar erro quando repository falhar ao listar relatorios', async () => {
      const repository = makeRepository();
      (repository as any).listarRelatorios.mockRejectedValueOnce(new Error('Erro no banco'));
      const service = new CoordenadoraService(repository);

      await expect((service as any).listarRelatorios(1011, 101)).rejects.toThrow('Erro no banco');
      expect((repository as any).listarRelatorios).toHaveBeenCalledWith(1011, 101);
    });
  });
});