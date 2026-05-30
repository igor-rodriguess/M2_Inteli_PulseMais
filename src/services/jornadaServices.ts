import JornadaRepository from '../repositories/jornadaRepositories';

class JornadaService {
  async getJornada(ra: number) {
    return await JornadaRepository.findJornada(ra);
  }

  async getAluno(ra: number) {
    return await JornadaRepository.findAluno(ra);
  }

  async getCertificados(ra: number) {
    return await JornadaRepository.findCertificados(ra);
  }
}

export default new JornadaService();
