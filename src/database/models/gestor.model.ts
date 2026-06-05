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

export interface AlunoDetalhadoGestor {
  ra: number;
  nome: string;
  foto: string | null;
  idTurma: number | null;
  status: string;
  genero: string;
  email_primario: string;
  email_secundario?: string | null;
  tel_primario: string;
  tel_secundario?: string | null;
  cep: string;
  endereco: string;
  renda_familiar: string;
  empregabilidade: {
    empresa: string;
    cargo: string;
    faixa_salarial: string;
    nivel_formacao: string | null;
  } | null;
}

export type DestinatariosComunicado = 'ativos' | 'ex-alunos' | 'todos';

export interface ComunicadoGestor {
  titulo: string;
  conteudo: string;
  destinatarios: DestinatariosComunicado;
}

export interface AlunoDestinatarioComunicado {
  ra: number;
  nome: string;
  email_primario: string;
}
