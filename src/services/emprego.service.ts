import { EmpregoRepository } from '../repositories/emprego.repository';

export class EmpregoService {

  // POST — registrar emprego
  static async registrarEmprego(
    ra: number,
    dados: {
      empresa: string;
      cargo: string;
      data_inicio: string;
      faixa_salarial: string;
    }
  ) {
    // Verifica se o aluno existe
    const aluno = await EmpregoRepository.buscarAlunoPorRa(ra);
    if (!aluno) {
      const erro: any = new Error('Aluno não encontrado.');
      erro.status = 404;
      throw erro;
    }

    const historico = await EmpregoRepository.listarEmpregosPorRa(ra);

    return {
      ra,
      historico_empregos: historico,
    };
  }
}
