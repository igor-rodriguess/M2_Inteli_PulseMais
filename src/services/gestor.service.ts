import { GestorRepository } from '../repositories/gestor.repository';
import { AlunoGestor, Gestor } from '../database/models/gestor.model';

export class GestorService {
  constructor(private readonly gestorRepository: GestorRepository) {}

  async buscarPorRm(rm: number): Promise<Gestor | null> {
    return this.gestorRepository.buscarPorRm(rm);
  }

  async listarAlunos(rm: number): Promise<AlunoGestor[]> {
    return this.gestorRepository.listarAlunos(rm);
  }
}; 
