(function (window, document) {
  const DEFAULT_RM_GESTOR = '2001';

  function getParams() {
    return new URLSearchParams(window.location.search);
  }

  function getRmGestor() {
    const params = getParams();

    return params.get('rm')
      || window.localStorage.getItem('rmGestor')
      || window.PULSE_GESTOR_RM
      || DEFAULT_RM_GESTOR;
  }

  function normalizarTexto(valor) {
    return String(valor || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function formatarStatus(status) {
    if (typeof status === 'boolean') {
      return status ? 'Ativo' : 'Inativo';
    }

    const texto = String(status || '').trim();

    if (!texto) {
      return 'Sem status';
    }

    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }

  function getClasseStatus(status) {
    if (typeof status === 'boolean') {
      return status ? 'pill-ativo' : 'pill-inativo';
    }

    const statusNormalizado = normalizarTexto(status);

    if (
      statusNormalizado === 'ativo'
      || statusNormalizado === 'ativa'
      || statusNormalizado === 'capacitado'
      || statusNormalizado === 'em andamento'
    ) {
      return 'pill-ativo';
    }

    if (
      statusNormalizado === 'inativo'
      || statusNormalizado === 'inativa'
      || statusNormalizado === 'evadido'
      || statusNormalizado === 'desligado'
    ) {
      return 'pill-inativo';
    }

    return 'pill-neutro';
  }

  function statusAtivo(status) {
    return getClasseStatus(status) !== 'pill-inativo';
  }

  function recriarIcones() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  async function preencherGestorLogado() {
    const card = document.querySelector('.manager-card p');

    if (!card || !window.GestorAPI) {
      return;
    }

    try {
      const gestor = await window.GestorAPI.buscarGestor(getRmGestor());
      const primeiroNome = String(gestor.nome || 'Gestor').split(' ')[0];
      card.innerHTML = `Ola, Gestor<br>${primeiroNome}`;
    } catch (error) {
      if (error && error.status === 404) {
        window.localStorage.removeItem('rmGestor');
      }
      console.warn('[Gestor] Nao foi possivel carregar o gestor logado.', error);
    }
  }

  window.GestorApp = {
    getParams,
    getRmGestor,
    normalizarTexto,
    formatarStatus,
    getClasseStatus,
    statusAtivo,
    recriarIcones,
    preencherGestorLogado,
  };

  document.addEventListener('DOMContentLoaded', () => {
    preencherGestorLogado();
    recriarIcones();
  });
})(window, document);
