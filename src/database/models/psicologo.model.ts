export interface Psicologo {
  rm: number;
  nome: string;
  cargo?: string;
  email?: string;
}

export interface AlunoAtendido {
  ra: number;
  nome: string;
  status: string;
  id_turma: number;
}
