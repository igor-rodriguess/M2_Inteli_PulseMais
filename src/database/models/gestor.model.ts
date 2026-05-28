export interface Gestor {
  rm: number;
  nome: string;
  email: string;
} 

export interface AlunoGestor {
  ra: number;
  nome: string;
  status: string;
  nivel_formacao: string;
  idTurma: number;
  frequencia: boolean;
  empregabilidade: {
    empresa: string;
    cargo: string;
    faixa_salarial: string;
  } | null;
}
