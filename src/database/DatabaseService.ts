import pool from '../config/databaseTeste';
import { QueryResult } from 'pg';

/**
 * DatabaseService
 * Serviço responsável por operações gerais de banco de dados
 */
class DatabaseService {
  /**
   * Executar uma query no banco de dados
   * @param query - SQL query string
   * @param params - Parâmetros para a query
   * @returns Resultado da query
   */
  async executeQuery(query: string, params?: unknown[]): Promise<QueryResult> {
    try {
      const result = await pool.query(query, params);
      return result;
    } catch (error) {
      console.error('Erro ao executar query:', error);
      throw error;
    }
  }

  /**
   * Verificar se a conexão com o banco está ativa
   * @returns true se conectado, false caso contrário
   */
  async healthCheck(): Promise<boolean> {
    try {
      await pool.query('SELECT NOW()');
      return true;
    } catch (error) {
      console.error('Erro na verificação de conexão:', error);
      return false;
    }
  }

  /**
   * Fechar a conexão com o banco de dados
   */
  async closeConnection(): Promise<void> {
    try {
      await pool.end();
      console.log('Conexão com banco de dados fechada');
    } catch (error) {
      console.error('Erro ao fechar conexão:', error);
      throw error;
    }
  }
}

export default new DatabaseService();
