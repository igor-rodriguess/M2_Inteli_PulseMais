export interface NovoEmprego {
  empresa: string;
  cargo: string;
  data_inicio: string;
  faixa_salarial: string;
}

export interface EmpregoAtivo {
  id_emprego: number;
  empresa: string;
  cargo: string;
  data_inicio: string;
}
