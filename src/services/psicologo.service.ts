import { PsicologoRepository } from '../repositories/psicologo.repository';
import { AlunoAtendido, Psicologo } from '../database/models/psicologo.model';

export class PsicologoService {
  constructor(private readonly psicologoRepository: PsicologoRepository) {}

  async buscarRmPsi(rm: number): Promise<Psicologo | null> {
    return this.psicologoRepository.buscarRmPsi(rm);
  }

  async buscarAlunosPorRm(rm: number): Promise<AlunoAtendido[]> {
    return this.psicologoRepository.buscarAlunosPorRm(rm);
  }
}
