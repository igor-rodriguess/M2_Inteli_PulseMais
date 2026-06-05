import { GestorRepository } from '../repositories/gestor.repository';
import {
  AlunoDetalhadoGestor,
  AlunoGestor,
  ComunicadoGestor,
  Gestor,
} from '../database/models/gestor.model';

interface ArquivoImportacaoCsv {
  originalname: string;
  mimetype?: string;
  buffer: Buffer;
}

interface ResultadoImportacaoCsv {
  importados: number;
  conflitos: Array<{
    ra: number;
    motivo: string;
  }>;
  ignorados: number;
}

interface GestorRepositoryComImportacao extends GestorRepository {
  importarHistoricoCsv(arquivo: ArquivoImportacaoCsv): Promise<ResultadoImportacaoCsv>;
}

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
    return this.gestorRepository.enviarComunicado(comunicado);
  }

  async importarHistoricoCsv(arquivo: ArquivoImportacaoCsv): Promise<ResultadoImportacaoCsv> {
    const repository = this.gestorRepository as GestorRepositoryComImportacao;
    return repository.importarHistoricoCsv(arquivo);
  }
}; 
