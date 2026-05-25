import ExemploRepository from '../repositories/exemploRepositories';

class ExemploService {
  async listar() {
    return await ExemploRepository.findAll();
  }
}

export default new ExemploService();
