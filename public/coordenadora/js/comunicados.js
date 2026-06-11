(function (window, document) {
  const DEFAULT_RM_COORDENADORA = '1001';
  const classePorTipo = {
    Informativo: 'info',
    Eventos: 'evento',
    Aviso: 'aviso',
  };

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

  function formatarData(valor) {
    if (!valor) return new Date().toLocaleDateString('pt-BR');

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) {
      return String(valor);
    }

    return data.toLocaleDateString('pt-BR', {
      timeZone: 'UTC',
    });
  }

  function normalizarTexto(valor) {
    return String(valor || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function setFeedback(mensagem, tipo) {
    const feedback = document.getElementById('com-feedback');

    if (!feedback) return;

    feedback.textContent = mensagem || '';
    feedback.className = `com-feedback${tipo ? ` com-feedback--${tipo}` : ''}`;
  }

  function setCarregando(carregando) {
    const form = document.getElementById('form-comunicado');
    const botao = form?.querySelector('[type="submit"]');

    if (!form) return;

    Array.from(form.elements).forEach((elemento) => {
      elemento.disabled = carregando;
    });

    if (botao) {
      botao.textContent = carregando ? 'Publicando...' : 'Publicar comunicado';
    }
  }

  function criarCard({ titulo, tipo, destinatario, conteudo, data }) {
    const classe = classePorTipo[tipo] || 'info';
    const dataFormatada = formatarData(data);
    const card = document.createElement('article');

    card.className = `com-card com-card--${classe}`;
    card.dataset.tipo = classe;
    card.dataset.tag = tipo;
    card.dataset.data = dataFormatada;
    card.dataset.titulo = titulo;
    card.dataset.dest = destinatario;
    card.dataset.conteudo = conteudo;
    card.dataset.local = destinatario;
    card.dataset.eventoData = dataFormatada;

    card.innerHTML = [
      '<button type="button" class="com-card-menu-btn" aria-label="Opcoes do comunicado"><i data-lucide="ellipsis-vertical"></i></button>',
      '<div class="com-card-menu">',
      '<button type="button" class="com-card-menu-item com-card-menu-item--excluir"><i data-lucide="trash-2"></i> Excluir</button>',
      '</div>',
      '<div class="com-card-topo">',
      '<span class="com-tag"></span>',
      '<span class="com-data"></span>',
      '</div>',
      '<h3 class="com-card-titulo"></h3>',
      '<p class="com-card-texto"></p>',
      '<div class="com-card-rodape"><i data-lucide="users"></i> <span class="com-dest"></span></div>',
    ].join('');

    card.querySelector('.com-tag').textContent = tipo;
    card.querySelector('.com-data').textContent = dataFormatada;
    card.querySelector('.com-card-titulo').textContent = titulo;
    card.querySelector('.com-card-texto').textContent = conteudo;
    card.querySelector('.com-dest').textContent = destinatario;

    return card;
  }

  async function publicarComunicado(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const historico = document.getElementById('com-historico');
    const rm = getRmCoordenadora();
    const titulo = form.titulo.value.trim();
    const tipo = form.tipo.value;
    const destinatario = form.destinatario.value;
    const data = form.data.value;
    const conteudo = form.conteudo.value.trim();

    if (!titulo || !conteudo || !data) {
      setFeedback('Preencha titulo, data e conteudo do comunicado.', 'erro');
      return;
    }

    setCarregando(true);
    setFeedback('Publicando comunicado...', 'carregando');

    try {
      await window.CoordenadoraAPI.registrarEvento(rm, {
        tema: titulo,
        sede: destinatario,
        data,
        categoria: tipo,
        descricao: conteudo,
      });

      historico.prepend(criarCard({
        titulo,
        tipo,
        destinatario,
        conteudo,
        data,
      }));

      form.reset();
      preencherDataPadrao();
      setFeedback('Comunicado publicado e registrado no backend.', 'sucesso');
      window.lucide?.createIcons();
      aplicarFiltros();
    } catch (error) {
      console.error('[Comunicados Coordenadora]', error);
      setFeedback(error.message || 'Nao foi possivel publicar o comunicado.', 'erro');
    } finally {
      setCarregando(false);
    }
  }

  function fecharMenus() {
    document.querySelectorAll('#com-historico .com-card-menu.aberto')
      .forEach((menu) => menu.classList.remove('aberto'));
  }

  function abrirModalComunicado(card) {
    const modal = document.getElementById('com-modal');
    const modalTag = document.getElementById('com-modal-tag');
    const modalData = document.getElementById('com-modal-data');
    const modalTitulo = document.getElementById('com-modal-titulo');
    const modalDest = document.getElementById('com-modal-dest');
    const modalConteudo = document.getElementById('com-modal-conteudo');
    const modalEvento = document.getElementById('com-modal-evento');
    const modalLocalItem = document.getElementById('com-modal-local-item');
    const modalQuandoItem = document.getElementById('com-modal-quando-item');
    const modalLocal = document.getElementById('com-modal-local');
    const modalQuando = document.getElementById('com-modal-quando');
    const tipo = card.dataset.tipo || 'info';
    const local = card.dataset.local;
    const quando = card.dataset.eventoData;

    modalTag.textContent = card.dataset.tag || '';
    modalTag.className = `com-tag com-tag--${tipo}`;
    modalData.textContent = card.dataset.data || '';
    modalTitulo.textContent = card.dataset.titulo || '';
    modalDest.textContent = card.dataset.dest || '';
    modalConteudo.textContent = card.dataset.conteudo || '';
    modalLocal.textContent = local || '';
    modalQuando.textContent = quando || '';
    modalLocalItem.hidden = !local;
    modalQuandoItem.hidden = !quando;
    modalEvento.hidden = !(local || quando);
    modal.hidden = false;
    window.lucide?.createIcons();
  }

  function configurarHistorico() {
    const historico = document.getElementById('com-historico');

    historico.addEventListener('click', (event) => {
      const btnMenu = event.target.closest('.com-card-menu-btn');
      const btnExcluir = event.target.closest('.com-card-menu-item--excluir');
      const dentroMenu = event.target.closest('.com-card-menu');

      if (btnMenu) {
        event.stopPropagation();
        const menu = btnMenu.parentElement.querySelector('.com-card-menu');
        const jaAberto = menu.classList.contains('aberto');
        fecharMenus();
        if (!jaAberto) menu.classList.add('aberto');
        return;
      }

      if (btnExcluir) {
        event.stopPropagation();
        btnExcluir.closest('.com-card').remove();
        aplicarFiltros();
        return;
      }

      if (dentroMenu) return;

      const card = event.target.closest('.com-card');
      if (card) abrirModalComunicado(card);
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.com-card-menu-btn') && !event.target.closest('.com-card-menu')) {
        fecharMenus();
      }
    });
  }

  function fecharModalComunicado() {
    const modal = document.getElementById('com-modal');

    if (modal) {
      modal.hidden = true;
    }
  }

  function configurarModal() {
    const modal = document.getElementById('com-modal');

    modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-fechar]')) {
        fecharModalComunicado();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        fecharModalComunicado();
      }
    });
  }

  function aplicarFiltros() {
    const busca = normalizarTexto(document.querySelector('.busca-input')?.value);
    const filtro = document.querySelector('.filtro-select')?.value || '';
    const cards = document.querySelectorAll('#com-historico .com-card');
    let totalVisiveis = 0;

    cards.forEach((card) => {
      const texto = normalizarTexto([
        card.dataset.titulo,
        card.dataset.conteudo,
        card.dataset.dest,
        card.dataset.tag,
      ].join(' '));
      const passaBusca = !busca || texto.includes(busca);
      const passaTipo = !filtro || card.dataset.tipo === filtro;
      const visivel = passaBusca && passaTipo;

      card.hidden = !visivel;

      if (visivel) {
        totalVisiveis += 1;
      }
    });

    atualizarEstadoVazio(totalVisiveis);
  }

  function atualizarEstadoVazio(totalVisiveis) {
    const historico = document.getElementById('com-historico');
    let estado = document.getElementById('com-estado-vazio');

    if (!historico) return;

    if (totalVisiveis > 0) {
      estado?.remove();
      return;
    }

    if (!estado) {
      estado = document.createElement('div');
      estado.id = 'com-estado-vazio';
      estado.className = 'com-estado-vazio';
      estado.textContent = 'Nenhum comunicado encontrado para os filtros aplicados.';
      historico.appendChild(estado);
    }
  }

  function configurarFiltros() {
    document.querySelector('.busca-input')?.addEventListener('input', aplicarFiltros);
    document.querySelector('.filtro-select')?.addEventListener('change', aplicarFiltros);
  }

  function preencherDataPadrao() {
    const campoData = document.querySelector('#form-comunicado [name="data"]');

    if (campoData && !campoData.value) {
      campoData.value = new Date().toISOString().slice(0, 10);
    }
  }

  function configurarFormulario() {
    const form = document.getElementById('form-comunicado');

    preencherDataPadrao();
    form.addEventListener('submit', publicarComunicado);
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.lucide?.createIcons();
    configurarFormulario();
    configurarHistorico();
    configurarModal();
    configurarFiltros();
    aplicarFiltros();
  });
})(window, document);
