import {
  DashboardDados,
  DashboardRepository,
} from '../repositories/dashboard.repository';

export interface DashboardFiltros {
  periodo_inicio?: string;
  periodo_fim?: string;
  id_turma?: number;
}

// Filtros para o endpoint de frequencia do dashboard
export interface DashboardFrequenciaFiltros {
  id_turma?: number;
  apenas_alertas?: boolean;
}

export class DashboardService {
  constructor(private readonly dashboardRepository: DashboardRepository) {}

  async obterDashboard(filtros: DashboardFiltros): Promise<DashboardDados> {
    this.validarPeriodo(filtros);

    if (filtros.id_turma) {
      const turmaExiste = await this.dashboardRepository.turmaExiste(filtros.id_turma);

      if (!turmaExiste) {
        const erro: any = new Error('Turma nao encontrada.');
        erro.status = 404;
        throw erro;
      }
    }

    return this.dashboardRepository.obterDashboard(filtros);
  }

  // função para obter frequência do Dashboard para o endpoint de frequência
  async obterFrequenciasDashboard(filtros: DashboardFrequenciaFiltros): Promise<never> {
    if (filtros.id_turma) {
      const turmaExiste = await this.dashboardRepository.turmaExiste(filtros.id_turma);

      if (!turmaExiste) {
        const erro: any = new Error('Turma nao encontrada.');
        erro.status = 404;
        throw erro;
      }
    }

    const erro: any = new Error('Camada repository de frequencia do dashboard ainda nao implementada.');
    erro.status = 501;
    throw erro;
  }

  //valida periodo inicio e fim  de turma, impedindo periodos contraditórios
  private validarPeriodo(filtros: DashboardFiltros): void {
    const { periodo_inicio, periodo_fim } = filtros;

    if (!periodo_inicio || !periodo_fim) {
      return;
    }

    if (new Date(periodo_inicio) > new Date(periodo_fim)) {
      const erro: any = new Error('periodo_inicio nao pode ser maior que periodo_fim.');
      erro.status = 400;
      throw erro;
    }
  }
}
