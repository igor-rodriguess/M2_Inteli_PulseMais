(function () {
  const API_BASE_URL = window.ALUNO_API_BASE_URL || '';

  const ENDPOINTS = {
    aluno: (ra) => `/alunos/${ra}`,
    jornada: (ra) => `/aluno/${ra}/jornada`,
    certificados: (ra) => `/aluno/${ra}/certificados`,
    alertas: (ra) => `/aluno/${ra}/alertas`,
    comunicados: (ra) => `/aluno/${ra}/comunicados`,
  };

  const CAMPOS_ATUALIZAVEIS = new Set([
    'foto',
    'data_nasc',
    'id_turma',
    'status',
    'genero',
    'email_primario',
    'email_secundario',
    'tel_primario',
    'tel_secundario',
    'cep',
    'endereco',
    'renda_familiar',
  ]);

  class AlunoApiError extends Error {
    constructor(message, details = {}) {
      super(message);
      this.name = 'AlunoApiError';
      this.status = details.status || 0;
      this.statusText = details.statusText || '';
      this.body = details.body || null;
      this.url = details.url || '';
    }
  }

  function validarRa(ra) {
    const raNumerico = Number(ra);

    if (!Number.isInteger(raNumerico) || raNumerico <= 0) {
      throw new AlunoApiError('RA invalido.', { status: 400 });
    }

    return raNumerico;
  }

  function montarUrl(path, queryParams = {}) {
    const base = API_BASE_URL.replace(/\/$/, '');
    const url = new URL(`${base}${path}`, window.location.origin);

    Object.entries(queryParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, value);
      }
    });

    return base ? url.toString() : `${url.pathname}${url.search}`;
  }

  async function parseBody(response) {
    if (response.status === 204) return null;

    const contentType = response.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      return response.json();
    }

    return response.text();
  }

  async function request(path, options = {}) {
    const { method = 'GET', body, query, headers = {} } = options;
    const url = montarUrl(path, query);
    const requestOptions = {
      method,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...headers,
      },
    };

    if (body !== undefined) {
      requestOptions.headers['Content-Type'] = 'application/json';
      requestOptions.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url, requestOptions);
      const responseBody = await parseBody(response);

      if (!response.ok) {
        const message =
          responseBody && typeof responseBody === 'object' && responseBody.error
            ? responseBody.error
            : 'Erro ao comunicar com a API do aluno.';

        throw new AlunoApiError(message, {
          status: response.status,
          statusText: response.statusText,
          body: responseBody,
          url,
        });
      }

      return responseBody;
    } catch (error) {
      if (error instanceof AlunoApiError) {
        throw error;
      }

      throw new AlunoApiError('Nao foi possivel se conectar ao servidor.', {
        body: error,
        url,
      });
    }
  }

  function montarPayloadAtualizacao(dados = {}) {
    return Object.entries(dados).reduce((payload, [campo, valor]) => {
      if (CAMPOS_ATUALIZAVEIS.has(campo) && valor !== undefined) {
        payload[campo] = valor;
      }

      return payload;
    }, {});
  }

  async function buscarAluno(ra) {
    const raValidado = validarRa(ra);
    return request(ENDPOINTS.aluno(raValidado));
  }

  async function atualizarAluno(ra, dados) {
    const raValidado = validarRa(ra);
    const payload = montarPayloadAtualizacao(dados);

    if (Object.keys(payload).length === 0) {
      throw new AlunoApiError('Informe ao menos um campo para atualizar.', {
        status: 400,
      });
    }

    return request(ENDPOINTS.aluno(raValidado), {
      method: 'PATCH',
      body: payload,
    });
  }

  async function buscarJornada(ra) {
    const raValidado = validarRa(ra);
    return request(ENDPOINTS.jornada(raValidado));
  }

  async function buscarCertificados(ra) {
    const raValidado = validarRa(ra);
    return request(ENDPOINTS.certificados(raValidado));
  }

  async function buscarAlertas(ra) {
    const raValidado = validarRa(ra);
    return request(ENDPOINTS.alertas(raValidado));
  }

  async function buscarComunicados(ra, filtros = {}) {
    const raValidado = validarRa(ra);
    return request(ENDPOINTS.comunicados(raValidado), {
      query: {
        q: filtros.q,
        mes: filtros.mes,
      },
    });
  }

  window.AlunoPortalService = {
    API_BASE_URL,
    ENDPOINTS,
    AlunoApiError,
    buscarAluno,
    atualizarAluno,
    buscarJornada,
    buscarCertificados,
    buscarAlertas,
    buscarComunicados,
  };
})();
