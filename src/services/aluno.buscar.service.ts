import { AlunoRepository } from '../repositories/aluno.buscar.repository';
import { Aluno } from '../database/models/aluno.buscar.model';

export class AlunoService {
  constructor(private readonly alunoRepository: AlunoRepository) {}

  async buscarPorRA(ra: number): Promise<Aluno | null> {
    return this.alunoRepository.buscarPorRA(ra);
  }
}
