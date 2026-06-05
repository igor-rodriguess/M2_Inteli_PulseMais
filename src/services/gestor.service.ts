import { GestorRepository } from '../repositories/gestor.repository';
import {
  AlunoDetalhadoGestor,
  AlunoGestor,
  ArquivoImportacaoCsv,
  ComunicadoGestor,
  Gestor,
  ResultadoImportacaoCsv,
} from '../database/models/gestor.model';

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
    return this.gestorRepository.importarHistoricoCsv(arquivo);
  }
}; 
