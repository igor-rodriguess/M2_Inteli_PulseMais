import { GestorRepository } from '../repositories/gestor.repository';
import { AlunoDetalhadoGestor, AlunoGestor, Gestor } from '../database/models/gestor.model';

export type DestinatariosComunicado = 'ativos' | 'ex-alunos' | 'todos';

export interface ComunicadoGestor {
  titulo: string;
  conteudo: string;
  destinatarios: DestinatariosComunicado;
}

type GestorRepositoryComComunicado = GestorRepository & {
  enviarComunicado(comunicado: ComunicadoGestor): Promise<void>;
};

export class GestorService {
  constructor(private readonly gestorRepository: GestorRepository) {}

  async buscarPorRm(rm: number): Promise<Gestor | null> {
    return this.gestorRepository.buscarPorRm(rm);
  }

  async listarAlunos(rm: number): Promise<AlunoGestor[]> {
    return this.gestorRepository.listarAlunos(rm);
  }

  async buscarAlunoPorRa(rm: number, ra: number): Promise<AlunoDetalhadoGestor | null> {
    return this.gestorRepository.buscarAlunoPorRa(rm, ra);
  }

  async enviarComunicado(comunicado: ComunicadoGestor): Promise<void> {
    return (this.gestorRepository as GestorRepositoryComComunicado).enviarComunicado(comunicado);
  }
}; 
