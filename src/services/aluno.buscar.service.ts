import { AlunoRepository } from '../repositories/aluno.buscar.repository';
import { Aluno } from '../database/models/aluno.buscar.model';

export class AlunoService {
  constructor(private readonly alunoRepository: AlunoRepository) {}

  async buscarPorRA(ra: number): Promise<Aluno | null> {
    return this.alunoRepository.buscarPorRA(ra);
  }

  async atualizar(ra: number, dados: Partial<Aluno>): Promise<void> {
    const aluno = await this.alunoRepository.buscarPorRA(ra);

    if (!aluno) {
      throw new Error('Aluno não encontrado.');
    }

    await this.alunoRepository.atualizar(ra, dados);
  }
}