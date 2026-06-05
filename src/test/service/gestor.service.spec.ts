import { AlunoDetalhadoGestor, AlunoGestor, ComunicadoGestor, Gestor } from '../../database/models/gestor.model';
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

  const makeRepository = () =>
    ({
      buscarPorRm: jest.fn(),
      listarAlunos: jest.fn(),
      buscarAlunoPorRa: jest.fn(),
      enviarComunicado: jest.fn(),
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

  it('deve buscar aluno especifico do gestor por RM e RA', async () => {
    const repository = makeRepository();
    repository.buscarAlunoPorRa.mockResolvedValueOnce(alunoDetalhado);
    const service = new GestorService(repository);

    const resultado = await service.buscarAlunoPorRa(1010, 1);

    expect(repository.buscarAlunoPorRa).toHaveBeenCalledWith(1010, 1);
    expect(resultado).toEqual(alunoDetalhado);
  });

  it('deve retornar null quando aluno especifico nao for encontrado', async () => {
    const repository = makeRepository();
    repository.buscarAlunoPorRa.mockResolvedValueOnce(null);
    const service = new GestorService(repository);

    const resultado = await service.buscarAlunoPorRa(1010, 99);

    expect(repository.buscarAlunoPorRa).toHaveBeenCalledWith(1010, 99);
    expect(resultado).toBeNull();
  });

  // POST /gestor/comunicados - RF016

  it('deve enviar comunicado para alunos ativos', async () => {
    const repository = makeRepository();
    const comunicado: ComunicadoGestor = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presenca ate 20/06.',
      destinatarios: 'ativos',
    };
    repository.enviarComunicado.mockResolvedValueOnce(undefined);
    const service = new GestorService(repository);

    await service.enviarComunicado(comunicado);

    expect(repository.enviarComunicado).toHaveBeenCalledWith(comunicado);
  });

  it('deve enviar comunicado para ex-alunos', async () => {
    const repository = makeRepository();
    const comunicado: ComunicadoGestor = {
      titulo: 'Convite para mentoria',
      conteudo: 'Participe do encontro com a turma atual.',
      destinatarios: 'ex-alunos',
    };
    repository.enviarComunicado.mockResolvedValueOnce(undefined);
    const service = new GestorService(repository);

    await service.enviarComunicado(comunicado);

    expect(repository.enviarComunicado).toHaveBeenCalledWith(comunicado);
  });

  it('deve enviar comunicado para todos os alunos cadastrados', async () => {
    const repository = makeRepository();
    const comunicado: ComunicadoGestor = {
      titulo: 'Evento Pulse Mais',
      conteudo: 'Confira a programacao do evento institucional.',
      destinatarios: 'todos',
    };
    repository.enviarComunicado.mockResolvedValueOnce(undefined);
    const service = new GestorService(repository);

    await service.enviarComunicado(comunicado);

    expect(repository.enviarComunicado).toHaveBeenCalledWith(comunicado);
  });

  it('deve propagar erro quando falhar ao enviar ou registrar comunicado', async () => {
    const repository = makeRepository();
    const comunicado: ComunicadoGestor = {
      titulo: 'Hackathon Pulse Mais 2026',
      conteudo: 'Confirme sua presenca ate 20/06.',
      destinatarios: 'ativos',
    };
    repository.enviarComunicado.mockRejectedValueOnce(new Error('Erro no banco'));
    const service = new GestorService(repository);

    await expect(service.enviarComunicado(comunicado)).rejects.toThrow('Erro no banco');
    expect(repository.enviarComunicado).toHaveBeenCalledWith(comunicado);
  });
});
