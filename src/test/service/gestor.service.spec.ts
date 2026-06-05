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
      importarCsv: jest.fn(),
    } as unknown as jest.Mocked<GestorRepository> & {
      importarCsv: jest.Mock;
    });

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

  // POST /gestor/importacao - RF017

  it('deve processar CSV valido e delegar registros para o repository', async () => {
    const repository = makeRepository();
    const file = {
      originalname: 'historico_alunos.csv',
      mimetype: 'text/csv',
      buffer: Buffer.from(
        [
          'ra,nome,cpf,email_primario,tel_primario,genero,data_nasc,data_ingresso,status,categoria',
          '101,Ana Silva,12345678900,ana@email.com,11999999999,Feminino,2000-01-01,2021-02-01,true,migrado',
          '102,Carlos Souza,98765432100,carlos@email.com,11888888888,Masculino,1999-05-10,2020-03-01,false,migrado',
        ].join('\n'),
      ),
    };
    const resultado = {
      importados: 1,
      conflitos: [{ ra: 101, motivo: 'CPF já cadastrado' }],
      ignorados: 0,
    };
    repository.importarCsv.mockResolvedValueOnce(resultado);
    const service = new GestorService(repository);

    const resposta = await (service as any).importarCsv(file);

    expect(repository.importarCsv).toHaveBeenCalledWith([
      {
        ra: 101,
        nome: 'Ana Silva',
        cpf: '12345678900',
        email_primario: 'ana@email.com',
        tel_primario: '11999999999',
        genero: 'Feminino',
        data_nasc: '2000-01-01',
        data_ingresso: '2021-02-01',
        status: true,
        categoria: 'migrado',
      },
      {
        ra: 102,
        nome: 'Carlos Souza',
        cpf: '98765432100',
        email_primario: 'carlos@email.com',
        tel_primario: '11888888888',
        genero: 'Masculino',
        data_nasc: '1999-05-10',
        data_ingresso: '2020-03-01',
        status: false,
        categoria: 'migrado',
      },
    ]);
    expect(resposta).toEqual(resultado);
  });

  it('deve rejeitar CSV com estrutura diferente do modelo esperado', async () => {
    const repository = makeRepository();
    const file = {
      originalname: 'historico_alunos.csv',
      mimetype: 'text/csv',
      buffer: Buffer.from('nome,email\nAna Silva,ana@email.com'),
    };
    const service = new GestorService(repository);

    await expect((service as any).importarCsv(file)).rejects.toThrow(
      'Estrutura do CSV não corresponde ao modelo esperado.',
    );
    expect(repository.importarCsv).not.toHaveBeenCalled();
  });

  it('deve propagar erro quando repository falhar ao importar CSV', async () => {
    const repository = makeRepository();
    const file = {
      originalname: 'historico_alunos.csv',
      mimetype: 'text/csv',
      buffer: Buffer.from(
        [
          'ra,nome,cpf,email_primario,tel_primario,genero,data_nasc,data_ingresso,status,categoria',
          '101,Ana Silva,12345678900,ana@email.com,11999999999,Feminino,2000-01-01,2021-02-01,true,migrado',
        ].join('\n'),
      ),
    };
    repository.importarCsv.mockRejectedValueOnce(new Error('Erro no banco'));
    const service = new GestorService(repository);

    await expect((service as any).importarCsv(file)).rejects.toThrow('Erro no banco');
    expect(repository.importarCsv).toHaveBeenCalled();
  });
});
