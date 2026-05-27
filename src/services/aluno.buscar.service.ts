import { AlunoRepository } from '../repositories/aluno.buscar.repository';

export interface Aluno {
  ra: number;
  nome: string;
}

export class AlunoService {
  constructor(private readonly alunoRepository: AlunoRepository) {}

  async buscarPorRA(ra: number): Promise<Aluno | null> {
    return this.alunoRepository.buscarPorRA(ra);
  }
}
