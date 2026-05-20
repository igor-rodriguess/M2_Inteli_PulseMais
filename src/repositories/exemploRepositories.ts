import pool from '../config/databaseTeste';

class ExemploRepository {
  async findAll(): Promise<Array<{ id: number; nome: string }>> {
    return [{ id: 1, nome: 'Exemplo de dado do banco' }];
  }
}

export default new ExemploRepository();