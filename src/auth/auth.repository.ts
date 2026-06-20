import pool from '../config/databaseTeste';
import { PerfilAutenticado, UsuarioAutenticado } from './auth.types';

const configuracaoPorPerfil: Record<PerfilAutenticado, {
  tabela: string;
  chave: 'ra' | 'rm';
  email: 'email_primario' | 'email';
}> = {
  aluno: { tabela: 'aluno', chave: 'ra', email: 'email_primario' },
  coordenadora: { tabela: 'coordenador', chave: 'rm', email: 'email' },
  gestor: { tabela: 'gestor', chave: 'rm', email: 'email' },
  psicologa: { tabela: 'psicologo', chave: 'rm', email: 'email' },
};

export class AuthRepository {
  async autenticar(
    perfil: PerfilAutenticado,
    identificador: string,
    senha: string,
  ): Promise<UsuarioAutenticado | null> {
    const config = configuracaoPorPerfil[perfil];
    const resultado = await pool.query(
      `SELECT ${config.chave} AS id, nome, ${config.email} AS email
       FROM ${config.tabela}
       WHERE (LOWER(${config.email}) = LOWER($1) OR ${config.chave}::TEXT = $1)
         AND senha_hash = crypt($2, senha_hash)
       LIMIT 1`,
      [identificador.trim(), senha],
    );

    if (!resultado.rows[0]) return null;

    return {
      id: Number(resultado.rows[0].id),
      nome: resultado.rows[0].nome,
      email: resultado.rows[0].email,
      perfil,
    };
  }
}
