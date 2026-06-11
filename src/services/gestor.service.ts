import { GestorRepository } from '../repositories/gestor.repository';
import {
  AlunoDetalhadoGestor,
  AlunoGestor,
  ArquivoImportacaoCsv,
  ComunicadoGestor,
  ComunicadoListado,
  FiltrosAluno,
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

  async filtrarAlunos(rm: number, filtros: FiltrosAluno): Promise<AlunoGestor[]> {
    return this.gestorRepository.filtrarAlunos(rm, filtros);
  }

  async enviarComunicado(comunicado: ComunicadoGestor): Promise<void> {
    return this.gestorRepository.enviarComunicado(comunicado);
  }

  async listarComunicados(): Promise<ComunicadoListado[]> {
    return this.gestorRepository.listarComunicados();
  }

  async importarHistoricoCsv(arquivo: ArquivoImportacaoCsv): Promise<ResultadoImportacaoCsv> {
    return this.gestorRepository.importarHistoricoCsv(arquivo);
  }
}; 
