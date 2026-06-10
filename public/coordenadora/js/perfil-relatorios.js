(function (window, document) {
  const DEFAULT_RM_COORDENADORA = '1011';

  function getParams() {
    return new URLSearchParams(window.location.search);
  }

  function getRmCoordenadora() {
    const params = getParams();

    return params.get('rm')
      || window.localStorage.getItem('rmCoordenadora')
      || window.PULSE_COORDENADORA_RM
      || DEFAULT_RM_COORDENADORA;
  }

  function getRaAluno() {
    return getParams().get('ra');
  }

  function formatarData(valor) {
    if (!valor) {
      return 'Data nao informada';
    }

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) {
      return String(valor);
    }

    return data.toLocaleDateString('pt-BR', {
      timeZone: 'UTC',
    });
  }

  function atualizarContagem(total) {
    const contagem = document.getElementById('relatorios-contagem');

    if (!contagem) {
      return;
    }

    if (total === 1) {
      contagem.textContent = '1 registro';
      return;
    }

    contagem.textContent = `${total} registros`;
  }

  function setTextoContagem(texto) {
    const contagem = document.getElementById('relatorios-contagem');

    if (contagem) {
      contagem.textContent = texto;
    }
  }

  function criarEstado(mensagem, tipo, acao) {
    const estado = document.createElement('div');
    estado.className = `anotacao anotacao-estado${tipo ? ` anotacao-estado--${tipo}` : ''}`;

    const bolinha = document.createElement('span');
    bolinha.className = 'anotacao-bolinha';

    if (tipo === 'carregando') {
      bolinha.classList.add('anotacao-spinner');
      bolinha.setAttribute('aria-hidden', 'true');
    }

    const texto = document.createElement('span');
    texto.textContent = mensagem;

    estado.appendChild(bolinha);
    estado.appendChild(texto);

    if (acao) {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'btn-anotacao-estado';
      botao.textContent = acao.rotulo;
      botao.addEventListener('click', acao.onClick);
      estado.appendChild(botao);
    }

    return estado;
  }

  function criarRelatorio(relatorio) {
    const item = document.createElement('article');
    item.className = 'anotacao relatorio-item';

    const bolinha = document.createElement('span');
    bolinha.className = 'anotacao-bolinha';

    const conteudo = document.createElement('div');
    conteudo.className = 'relatorio-conteudo';

    const resumo = document.createElement('p');
    resumo.className = 'relatorio-resumo';
    resumo.textContent = relatorio.info_simplificada || 'Relatorio sem resumo disponivel.';

    const meta = document.createElement('span');
    meta.className = 'relatorio-meta';
    meta.textContent = `Data: ${formatarData(relatorio.data)}`;

    conteudo.appendChild(resumo);
    conteudo.appendChild(meta);
    item.appendChild(bolinha);
    item.appendChild(conteudo);

    return item;
  }

  function renderizarRelatorios(relatorios) {
    const lista = document.getElementById('relatorios-lista');
    lista.innerHTML = '';

    if (!relatorios.length) {
      atualizarContagem(0);
      lista.appendChild(criarEstado('Nenhum relatorio encontrado para este aluno.'));
      return;
    }

    atualizarContagem(relatorios.length);

    relatorios.forEach((relatorio) => {
      lista.appendChild(criarRelatorio(relatorio));
    });
  }

  async function carregarRelatorios() {
    const lista = document.getElementById('relatorios-lista');
    const rm = getRmCoordenadora();
    const ra = getRaAluno();

    if (!lista) {
      return;
    }

    if (!ra) {
      atualizarContagem(0);
      lista.innerHTML = '';
      lista.appendChild(criarEstado('Selecione um aluno para visualizar os relatorios.', 'erro'));
      return;
    }

    setTextoContagem('Carregando');
    lista.innerHTML = '';
    lista.appendChild(criarEstado('Carregando relatorios...', 'carregando'));

    try {
      const relatorios = await window.CoordenadoraAPI.listarRelatorios(rm, ra);
      renderizarRelatorios(relatorios);
    } catch (error) {
      if (error.status === 404) {
        renderizarRelatorios([]);
        return;
      }

      console.error('[Relatorios Coordenadora]', error);
      atualizarContagem(0);
      lista.innerHTML = '';
      lista.appendChild(criarEstado('Nao foi possivel carregar os relatorios.', 'erro', {
        rotulo: 'Tentar novamente',
        onClick: carregarRelatorios,
      }));
    }
  }

  document.addEventListener('DOMContentLoaded', carregarRelatorios);
})(window, document);
