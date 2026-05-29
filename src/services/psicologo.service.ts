import { PsicologoRepository } from '../repositories/psicologo.repository';
import { Psicologo } from '../database/models/psicologo.model';

export class PsicologoService {
  constructor(private readonly psicologoRepository: PsicologoRepository) {}

  async buscarRmPsi(ra: number): Promise<Psicologo | null> {
    return this.psicologoRepository.buscarRmPsi(ra);
  }
}
