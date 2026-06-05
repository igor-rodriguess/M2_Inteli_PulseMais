import { GestorRepository } from '../repositories/gestor.repository';
import { AlunoDetalhadoGestor, AlunoGestor, ComunicadoGestor, Gestor } from '../database/models/gestor.model';

type GestorRepositoryComComunicado = GestorRepository & {
  enviarComunicado(comunicado: ComunicadoGestor): Promise<void>;
};

interface ArquivoCsvImportacao {
  buffer: Buffer;
}

interface RegistroCsvImportacao {
  ra: number;
  nome: string;
  cpf: string;
  email_primario: string;
  tel_primario: string;
  genero: string;
  data_nasc: string;
  data_ingresso: string;
  status: boolean;
  categoria: string;
}

interface ResultadoImportacaoCsv {
  importados: number;
  conflitos: Array<{
    ra: number;
    motivo: string;
  }>;
  ignorados: number;
}

type GestorRepositoryComImportacao = GestorRepository & {
  importarCsv(registros: RegistroCsvImportacao[]): Promise<ResultadoImportacaoCsv>;
};

export class GestorService {
  constructor(private readonly gestorRepository: GestorRepository) {}

  async buscarPorRm(rm: number): Promise<Gestor | null> {
    return this.gestorRepository.buscarPorRm(rm);
  }

  async listarAlunos(rm: number): Promise<AlunoGestor[]> {
    return this.gestorRepository.listarAlunos(rm);
  }

  async buscarAlunoPorRa(rm: number, ra: number): Promise<AlunoDetalhadoGestor | null> {
    return this.gestorRepository.buscarAlunoPorRa(rm, ra);
  }

  async enviarComunicado(comunicado: ComunicadoGestor): Promise<void> {
    return (this.gestorRepository as GestorRepositoryComComunicado).enviarComunicado(comunicado);
  }

  async importarCsv(file: ArquivoCsvImportacao): Promise<ResultadoImportacaoCsv> {
    const conteudo = file.buffer.toString('utf-8').trim();
    const linhas = conteudo.split(/\r?\n/).filter(linha => linha.trim().length > 0);
    const cabecalhoEsperado = [
      'ra',
      'nome',
      'cpf',
      'email_primario',
      'tel_primario',
      'genero',
      'data_nasc',
      'data_ingresso',
      'status',
      'categoria',
    ];
    const cabecalho = linhas[0]?.split(',').map(coluna => coluna.trim()) ?? [];

    if (
      linhas.length < 2
      || cabecalho.length !== cabecalhoEsperado.length
      || cabecalho.some((coluna, index) => coluna !== cabecalhoEsperado[index])
    ) {
      throw new Error('Estrutura do CSV não corresponde ao modelo esperado.');
    }

    const registros = linhas.slice(1).map(linha => {
      const valores = linha.split(',').map(valor => valor.trim());

      return {
        ra: Number(valores[0]),
        nome: valores[1],
        cpf: valores[2],
        email_primario: valores[3],
        tel_primario: valores[4],
        genero: valores[5],
        data_nasc: valores[6],
        data_ingresso: valores[7],
        status: valores[8] === 'true',
        categoria: valores[9],
      };
    });

    return (this.gestorRepository as GestorRepositoryComImportacao).importarCsv(registros);
  }
}; 
