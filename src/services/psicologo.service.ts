import { PsicologoRepository } from '../repositories/Psicologo.repository';
import { Psicologo } from '../database/models/Psicologo.model';

export class PsicologoService {
  constructor(private readonly psicologoRepository: PsicologoRepository) {}

  async buscarRmPsi(ra: number): Promise<Psicologo | null> {
    return this.psicologoRepository.buscarRmPsi(ra);
  }
}
