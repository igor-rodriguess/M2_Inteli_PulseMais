import { PsicologoRepository } from '../repositories/psicologo.repository';
import { AlunoAtendido, Psicologo } from '../database/models/psicologo.model';

export interface RegistrarProntuario {
  info_simplificada: string;
  observacoes?: string;
  data: string;
}

export class PsicologoService {
  constructor(private readonly psicologoRepository: PsicologoRepository) { }

  async buscarRmPsi(rm: number): Promise<Psicologo | null> {
    return this.psicologoRepository.buscarRmPsi(rm);
  }

  async buscarAlunosPorRm(rm: number): Promise<AlunoAtendido[]> {
    return this.psicologoRepository.buscarAlunosPorRm(rm);
  }

  async registrarProntuario(
    rm: number,
    ra: number,
    dados: RegistrarProntuario,
  ): Promise<void> {
    await this.psicologoRepository.registrarProntuario(rm, ra, dados);
  }
}
