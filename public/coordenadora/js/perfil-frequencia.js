(function (window, document) {
  const DEFAULT_RM_COORDENADORA = '1001';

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
    return getParams().get('ra')
      || window.localStorage.getItem('alunoSelecionadoRa')
      || window.PerfilAluno?.getRaAtual?.();
  }

  function getDataHoje() {
    return new Date().toISOString().slice(0, 10);
  }

  function setResumo(mensagem, tipo) {
    const resumo = document.getElementById('frequencia-resumo');

    if (!resumo) return;

    resumo.textContent = mensagem;
    resumo.className = `frequencia-resumo${tipo ? ` frequencia-resumo--${tipo}` : ''}`;
  }

  function setFeedback(mensagem, tipo) {
    const feedback = document.getElementById('modal-frequencia-feedback');

    if (!feedback) return;

    feedback.textContent = mensagem || '';
    feedback.className = `modal-feedback${tipo ? ` modal-feedback--${tipo}` : ''}`;
  }

  function setCarregando(carregando) {
    const form = document.getElementById('form-frequencia');
    const botaoSalvar = form?.querySelector('[type="submit"]');

    if (!form) return;

    Array.from(form.elements).forEach((elemento) => {
      elemento.disabled = carregando;
    });

    if (botaoSalvar) {
      botaoSalvar.textContent = carregando ? 'Salvando...' : 'Salvar';
    }
  }

  function abrirModal() {
    const modal = document.getElementById('modal-frequencia');
    const form = document.getElementById('form-frequencia');
    const ra = getRaAluno();

    if (!modal || !form) return;

    if (!ra) {
      setResumo('Selecione um aluno antes de registrar frequencia.', 'erro');
      return;
    }

    form.reset();
    form.data.value = getDataHoje();
    form.frequencia.value = 'true';
    form.acao.value = 'registrar';
    setFeedback('');
    modal.hidden = false;
  }

  function fecharModal() {
    const modal = document.getElementById('modal-frequencia');

    if (modal) {
      modal.hidden = true;
    }
  }

  function formatarFrequencia(valor) {
    return valor ? 'presente' : 'falta';
  }

  async function salvarFrequencia(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const rm = getRmCoordenadora();
    const ra = getRaAluno();
    const idAula = Number(form.id_aula.value);
    const data = form.data.value;
    const frequencia = form.frequencia.value === 'true';
    const acao = form.acao.value;

    if (!ra) {
      setFeedback('Aluno nao informado para registrar frequencia.', 'erro');
      return;
    }

    if (!Number.isInteger(idAula) || idAula <= 0 || !data) {
      setFeedback('Informe uma aula valida e a data da frequencia.', 'erro');
      return;
    }

    setCarregando(true);
    setFeedback('Salvando frequencia...', 'carregando');
    setResumo('Salvando frequencia...', 'carregando');

    try {
      if (acao === 'atualizar') {
        await window.CoordenadoraAPI.atualizarFrequencia(rm, ra, idAula, {
          frequencia,
        });
      } else {
        await window.CoordenadoraAPI.registrarFrequencia(rm, ra, {
          id_aula: idAula,
          data,
          frequencia,
        });
      }

      const verbo = acao === 'atualizar' ? 'atualizada' : 'registrada';
      setResumo(
        `Frequencia ${verbo}: aula ${idAula}, ${formatarFrequencia(frequencia)}, data ${data}.`,
        'sucesso',
      );
      fecharModal();
    } catch (error) {
      console.error('[Frequencia Coordenadora]', error);

      const mensagem = error.status === 404
        ? 'Frequencia nao encontrada para atualizar. Use a acao de registrar.'
        : error.message || 'Nao foi possivel salvar a frequencia.';

      setFeedback(mensagem, 'erro');
      setResumo(mensagem, 'erro');
    } finally {
      setCarregando(false);
    }
  }

  function configurarModal() {
    const btnAbrir = document.getElementById('btn-registrar-frequencia');
    const btnFechar = document.getElementById('modal-frequencia-fechar');
    const btnCancelar = document.getElementById('modal-frequencia-cancelar');
    const modal = document.getElementById('modal-frequencia');
    const form = document.getElementById('form-frequencia');

    btnAbrir?.addEventListener('click', abrirModal);
    btnFechar?.addEventListener('click', fecharModal);
    btnCancelar?.addEventListener('click', fecharModal);
    form?.addEventListener('submit', salvarFrequencia);

    modal?.addEventListener('click', (event) => {
      if (event.target === modal) {
        fecharModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal && !modal.hidden) {
        fecharModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', configurarModal);
})(window, document);
