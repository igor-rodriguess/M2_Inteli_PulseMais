export interface DashboardFiltros {
  periodo_inicio?: string;
  periodo_fim?: string;
  id_turma?: number;
}

export class DashboardService {
  async obterDashboard(filtros: DashboardFiltros): Promise<never> {
    this.validarPeriodo(filtros);

    const erro: any = new Error('Camada repository do dashboard ainda nao implementada.');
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
