import pool from '../../config/databaseTeste';
import JornadaRepository from '../../repositories/jornadaRepositories';

jest.mock('../../config/databaseTeste', () => ({
  __esModule: true,
  default: {
    query: jest.fn(),
  },
}));

describe('JornadaRepository', () => {
  const queryMock = pool.query as jest.Mock;

  beforeEach(() => {
    queryMock.mockReset();
  });

  it('deve buscar eventos a partir de comunicado quando participa usa id_comunicado', async () => {
    const evento = {
      id_evento: 1,
      tema: 'HackSaude 2024',
      data: '2024-05-20',
      categoria: 'Evento',
      frequencia: true,
    };

    queryMock
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({
        rows: [
          { table_name: 'participa', column_name: 'id_comunicado' },
          { table_name: 'comunicado', column_name: 'id_comunicado' },
        ],
      })
      .mockResolvedValueOnce({ rows: [evento] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] });

    const resultado = await JornadaRepository.findJornada(101);

    expect(queryMock).toHaveBeenNthCalledWith(
      4,
      expect.stringContaining('JOIN comunicado'),
      [101],
    );
    expect(resultado.eventos).toEqual([evento]);
  });

  it('deve manter fallback para evento quando participa usa id_evento', async () => {
    const evento = {
      id_evento: 2,
      tema: 'Mercado de TI',
      data: '2024-06-10',
      categoria: 'Evento',
      frequencia: true,
    };

    queryMock
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({
        rows: [
          { table_name: 'participa', column_name: 'id_evento' },
          { table_name: 'evento', column_name: 'id_evento' },
        ],
      })
      .mockResolvedValueOnce({ rows: [evento] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] });

    const resultado = await JornadaRepository.findJornada(101);

    expect(queryMock).toHaveBeenNthCalledWith(
      4,
      expect.stringContaining('JOIN evento'),
      [101],
    );
    expect(resultado.eventos).toEqual([evento]);
  });

  it('deve retornar eventos vazio quando nao houver estrutura de eventos no schema', async () => {
    queryMock
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] });

    const resultado = await JornadaRepository.findJornada(101);

    expect(queryMock).toHaveBeenCalledTimes(5);
    expect(resultado.eventos).toEqual([]);
  });

  it('deve comparar tipo e status de alerta sem depender do tipo fisico da coluna', async () => {
    queryMock
      .mockResolvedValueOnce({ rows: [{ total_aulas: 2, presencas: 1 }] })
      .mockResolvedValueOnce({ rows: [] });

    await JornadaRepository.findAlertas(101);

    const sqlAlertas = queryMock.mock.calls[1][0] as string;
    expect(sqlAlertas).toEqual(expect.stringContaining('status::text'));
    expect(sqlAlertas).toEqual(expect.stringContaining('tipo::text'));
  });
});
