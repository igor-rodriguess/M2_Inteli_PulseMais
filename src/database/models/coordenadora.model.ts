export interface Coordenadora {
  rm: number;
  nome: string;
  cargo: string;
  setor: string;
  email: string;
}

export interface AlunoCoordenadora {
  ra: number;
  nome: string;
  status: string;
  nivel_formacao: string;
  id_turma: number;
  frequencia: boolean;
}

export interface RegistrarFrequencia {
  id_aula: number;
  data: string;
  frequencia: boolean;
}

export interface AtualizarFrequencia {
  frequencia: boolean;
}

export interface RegistrarObservacao {
  info_simplificada: string;
  observacoes?: string;
  data: string;
}

export interface RegistrarEvento {
  tema: string;
  sede: string;
  data: string;
  categoria: string;
}

export interface Relatorio {
  id_relatorio: number;
  info_simplificada: string;
  observacoes?: string;
  data: string;
  id_aluno: number;
  id_psicologo: number;
}