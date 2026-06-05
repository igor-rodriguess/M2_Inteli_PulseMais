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

export interface AlunoComunicado {
  ra: number;
  email: string;
}

export interface ArquivoCsvImportacao {
  buffer: Buffer;
}

export interface RegistroCsvImportacao {
  ra: number;
  nome: string;
  cpf: string;
  email_primario: string;
  tel_primario: string;
  genero: string;
  data_nasc: string;
  data_ingresso: string;
  status: boolean;
  categoria: string;
}

export interface ConflitoImportacao {
  ra: number;
  motivo: string;
}

export interface ResultadoImportacaoCsv {
  importados: number;
  conflitos: ConflitoImportacao[];
  ignorados: number;
}

export interface AlunoConflitoImportacao {
  ra: number;
  cpf: string;
}
