(function (window, document) {
  const state = {
    comunicados: [],
  };
  const classePorTipo = { Eventos: 'evento', Informativo: 'info', Aviso: 'aviso' };
  const rotuloDestinatario = {
    todos: 'Todos os alunos',
    ativos: 'Alunos ativos',
    'ex-alunos': 'Ex-alunos',
  };

  function getHistorico() {
    return document.getElementById('com-historico');
  }

  function normalizarTipo(tipo) {
    const valor = window.GestorApp.normalizarTexto(tipo);

    if (valor === 'evento' || valor === 'eventos') return 'Eventos';
    if (valor === 'aviso') return 'Aviso';
    return 'Informativo';
  }

  function formatarData(valor) {
    if (!valor) return '-';

    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
    }).format(new Date(valor));
  }

  function setEstadoHistorico(mensagem, tipo) {
    const historico = getHistorico();
    historico.innerHTML = '';

    const estado = document.createElement('div');
    estado.className = `com-estado${tipo ? ` com-estado--${tipo}` : ''}`;
    estado.textContent = mensagem;
    historico.appendChild(estado);
  }

  function aplicarFiltro() {
    const historico = getHistorico();
    const termo = window.GestorApp.normalizarTexto(document.querySelector('.busca-input')?.value || '');
    const tipo = document.querySelector('.filtro-select')?.value || '';

    historico.querySelectorAll('.com-card').forEach((card) => {
      const titulo = window.GestorApp.normalizarTexto(card.dataset.titulo);
      const tag = card.dataset.tag || '';
      const casaBusca = titulo.includes(termo);
      const casaTipo = !tipo || tag === tipo;
      card.style.display = casaBusca && casaTipo ? '' : 'none';
    });
  }

  function criarCardComunicado(comunicado) {
    const {
      id_comunicado: idComunicado,
      titulo,
      destinatarios,
      conteudo,
      data_envio: dataEnvio,
      total_destinatarios: totalDestinatarios,
    } = comunicado;
    const tipo = normalizarTipo(comunicado.tipo);
    const data = formatarData(dataEnvio);
    const classe = classePorTipo[tipo] || 'info';
    const card = document.createElement('article');
    card.className = `com-card com-card--${classe}`;
    card.dataset.id = idComunicado;
    card.dataset.tipo = classe;
    card.dataset.tag = tipo;
    card.dataset.data = data;
    card.dataset.titulo = titulo;
    card.dataset.dest = rotuloDestinatario[destinatarios] || destinatarios || 'Todos os alunos';
    card.dataset.conteudo = conteudo;
    card.innerHTML = `
      <button type="button" class="com-card-menu-btn" aria-label="Opcoes do comunicado"><i data-lucide="ellipsis-vertical"></i></button>
      <div class="com-card-menu">
        <button type="button" class="com-card-menu-item com-card-menu-item--excluir"><i data-lucide="trash-2"></i> Excluir</button>
      </div>
      <div class="com-card-topo">
        <span class="com-tag"></span>
        <span class="com-data"></span>
      </div>
      <h3 class="com-card-titulo"></h3>
      <p class="com-card-texto"></p>
      <div class="com-card-rodape"><i data-lucide="users"></i> <span class="com-dest"></span></div>`;

    card.querySelector('.com-tag').textContent = tipo;
    card.querySelector('.com-data').textContent = data;
    card.querySelector('.com-card-titulo').textContent = titulo;
    card.querySelector('.com-card-texto').textContent = conteudo;
    card.querySelector('.com-dest').textContent = totalDestinatarios > 0
      ? `${card.dataset.dest} (${totalDestinatarios})`
      : card.dataset.dest;
    return card;
  }

  function renderizarHistorico() {
    const historico = getHistorico();
    historico.innerHTML = '';

    if (!state.comunicados.length) {
      setEstadoHistorico('Nenhum comunicado cadastrado.');
      return;
    }

    state.comunicados.forEach((comunicado) => {
      historico.appendChild(criarCardComunicado(comunicado));
    });
    aplicarFiltro();
    window.GestorApp.recriarIcones();
  }

  async function carregarComunicados() {
    setEstadoHistorico('Carregando comunicados...', 'carregando');

    try {
      const comunicados = await window.GestorAPI.listarComunicados();
      state.comunicados = Array.isArray(comunicados) ? comunicados : [];
      renderizarHistorico();
    } catch (error) {
      console.error('[Comunicados Gestor]', error);
      setEstadoHistorico('Nao foi possivel carregar os comunicados.', 'erro');
    }
  }

  function fecharMenusCom() {
    getHistorico().querySelectorAll('.com-card-menu.aberto')
      .forEach((menu) => menu.classList.remove('aberto'));
  }

  function abrirModalComunicado(card) {
    const modal = document.getElementById('com-modal');
    const tipo = card.dataset.tipo || 'info';

    document.getElementById('com-modal-tag').textContent = card.dataset.tag || '';
    document.getElementById('com-modal-tag').className = `com-tag com-tag--${tipo}`;
    document.getElementById('com-modal-data').textContent = card.dataset.data || '';
    document.getElementById('com-modal-titulo').textContent = card.dataset.titulo || '';
    document.getElementById('com-modal-dest').textContent = card.dataset.dest || '';
    document.getElementById('com-modal-conteudo').textContent = card.dataset.conteudo || '';
    document.getElementById('com-modal-evento').hidden = true;
    modal.hidden = false;
    window.GestorApp.recriarIcones();
  }

  async function publicarComunicado(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const titulo = form.titulo.value.trim();
    const tipo = form.tipo.value;
    const destinatarios = form.destinatarios.value;
    const conteudo = form.conteudo.value.trim();
    const botao = form.querySelector('.btn-publicar');

    if (!titulo || !conteudo || !destinatarios) {
      alert('Preencha titulo, destinatarios e conteudo do comunicado.');
      return;
    }

    botao.disabled = true;
    botao.textContent = 'Publicando...';

    try {
      const resposta = await window.GestorAPI.enviarComunicado({
        titulo,
        tipo,
        conteudo,
        destinatarios,
        enviado_por: Number(window.GestorApp.getRmGestor()),
      });

      if (resposta.comunicado) {
        state.comunicados.unshift(resposta.comunicado);
        renderizarHistorico();
      } else {
        await carregarComunicados();
      }
      form.reset();
      alert('Comunicado enviado e registrado com sucesso.');
    } catch (error) {
      console.error('[Comunicados Gestor]', error);
      alert(error.message || 'Nao foi possivel enviar o comunicado.');
    } finally {
      botao.disabled = false;
      botao.textContent = 'Publicar comunicado';
    }
  }

  async function importarCsv(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const arquivo = form.elements.file.files[0];
    const resultado = document.getElementById('importacao-resultado');
    const botao = form.querySelector('button[type="submit"]');

    if (!arquivo) {
      resultado.textContent = 'Selecione um arquivo CSV para importar.';
      return;
    }

    botao.disabled = true;
    resultado.textContent = 'Importando arquivo...';

    try {
      const resumo = await window.GestorAPI.importarHistoricoCsv(arquivo);
      resultado.textContent =
        `Importados: ${resumo.importados}. Conflitos: ${resumo.conflitos.length}. Ignorados: ${resumo.ignorados}.`;
      form.reset();
    } catch (error) {
      console.error('[Importacao Gestor]', error);
      resultado.textContent = error.message || 'Nao foi possivel importar o arquivo.';
    } finally {
      botao.disabled = false;
    }
  }

  function configurarEventos() {
    const historico = getHistorico();

    document.querySelector('.busca-input')?.addEventListener('input', aplicarFiltro);
    document.querySelector('.filtro-select')?.addEventListener('change', aplicarFiltro);
    document.getElementById('form-comunicado')?.addEventListener('submit', publicarComunicado);
    document.getElementById('form-importacao')?.addEventListener('submit', importarCsv);

    historico.addEventListener('click', (event) => {
      const btnMenu = event.target.closest('.com-card-menu-btn');
      const btnExcluir = event.target.closest('.com-card-menu-item--excluir');
      const dentroMenu = event.target.closest('.com-card-menu');

      if (btnMenu) {
        event.stopPropagation();
        const menu = btnMenu.parentElement.querySelector('.com-card-menu');
        const jaAberto = menu.classList.contains('aberto');
        fecharMenusCom();
        if (!jaAberto) menu.classList.add('aberto');
        return;
      }

      if (btnExcluir) {
        event.stopPropagation();
        const card = btnExcluir.closest('.com-card');
        const idComunicado = Number(card.dataset.id);

        if (!idComunicado) return;

        btnExcluir.disabled = true;
        window.GestorAPI.excluirComunicado(idComunicado)
          .then(() => {
            state.comunicados = state.comunicados
              .filter((comunicado) => comunicado.id_comunicado !== idComunicado);
            renderizarHistorico();
          })
          .catch((error) => {
            console.error('[Comunicados Gestor]', error);
            alert(error.message || 'Nao foi possivel excluir o comunicado.');
            btnExcluir.disabled = false;
          });
        return;
      }

      if (dentroMenu) return;

      const card = event.target.closest('.com-card');
      if (card) abrirModalComunicado(card);
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.com-card-menu-btn') && !event.target.closest('.com-card-menu')) {
        fecharMenusCom();
      }
    });

    document.getElementById('com-modal').addEventListener('click', (event) => {
      if (event.target.closest('[data-fechar]')) {
        document.getElementById('com-modal').hidden = true;
      }
    });

    document.addEventListener('keydown', (event) => {
      const modal = document.getElementById('com-modal');
      if (event.key === 'Escape' && !modal.hidden) {
        modal.hidden = true;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    configurarEventos();
    carregarComunicados();
  });
})(window, document);
