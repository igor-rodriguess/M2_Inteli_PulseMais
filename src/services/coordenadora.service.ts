import { Coordenadora } from '../database/models/coordenadora.model';
import { CoordenadoraRepository } from '../repositories/coordenadora.repository';

export class CoordenadoraService {
  constructor(private readonly coordenadoraRepository: CoordenadoraRepository) {}

  async buscarPorRm(rm: number): Promise<Coordenadora | null> {
    return this.coordenadoraRepository.buscarPorRm(rm);
  }
}
