import TurmasRepository from '../repositories/turmasRepositories';

class TurmasService {
  async listar(page: number, limit: number) {
    return await TurmasRepository.findAll(page, limit);
  }

  async buscarPorId(id: number) {
    return await TurmasRepository.findById(id);
  }

  async criar(nome_turma: string, data_inicio: string, data_fim: string, id_coordenador: number) {
    return await TurmasRepository.create(nome_turma, data_inicio, data_fim, id_coordenador);
  }

  async atualizar(id: number, nome_turma: string, data_inicio: string, data_fim: string, id_coordenador: number) {
    return await TurmasRepository.update(id, nome_turma, data_inicio, data_fim, id_coordenador);
  }

  async associarAluno(id_turma: number, ra: number) {
    return await TurmasRepository.associarAluno(id_turma, ra);
  }
}

export default new TurmasService();
