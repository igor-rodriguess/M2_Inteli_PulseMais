import { AlunoCoordenadora, Coordenadora, RegistrarFrequencia } from '../database/models/coordenadora.model';
import { CoordenadoraRepository } from '../repositories/coordenadora.repository';

export class CoordenadoraService {
  constructor(private readonly coordenadoraRepository: CoordenadoraRepository) {}

  async buscarPorRm(rm: number): Promise<Coordenadora | null> {
    return this.coordenadoraRepository.buscarPorRm(rm);
  }

  async listarAlunos(rm: number): Promise<AlunoCoordenadora[]> {
    return this.coordenadoraRepository.listarAlunos(rm);
  }

  async registrarFrequencia(
    rm: number,
    ra: number,
    dados: RegistrarFrequencia,
  ): Promise<void> {
    await this.coordenadoraRepository.registrarFrequencia(rm, ra, dados);
  }
}
