(function (window, document) {
  function getRaAluno() {
    return window.GestorApp.getParams().get('ra');
  }

  function setText(selector, value) {
    const element = document.querySelector(selector);

    if (element) {
      element.textContent = value || '-';
    }
  }

  function setCampo(id, valor) {
    setText(`[data-campo="${id}"]`, valor);
  }

  function renderizarAluno(aluno) {
    const empregabilidade = aluno.empregabilidade || {};

    setText('.perfil-nome', aluno.nome || 'Aluno sem nome');
    setText('.perfil-ra', `RA: ${aluno.ra}`);
    setText('[data-perfil="turma"]', aluno.idTurma ? `Turma ${aluno.idTurma}` : 'Sem turma');
    setText('[data-perfil="status"]', window.GestorApp.formatarStatus(aluno.status));
    setCampo('email_primario', aluno.email_primario);
    setCampo('email_secundario', aluno.email_secundario || '-');
    setCampo('tel_primario', aluno.tel_primario);
    setCampo('tel_secundario', aluno.tel_secundario || '-');
    setCampo('turma', aluno.idTurma || '-');
    setCampo('genero', aluno.genero);
    setCampo('renda_familiar', aluno.renda_familiar || '-');
    setCampo('endereco', aluno.endereco || aluno.cep || '-');
    setText('[data-emp="status"]', empregabilidade.cargo ? 'Empregado' : 'Sem emprego registrado');
    setText('[data-emp="programas"]', aluno.status || '-');
    setText('[data-emp="formacao"]', empregabilidade.nivel_formacao || '-');
    setText('[data-emp="engajamento"]', empregabilidade.empresa || '-');

    window.GestorApp.recriarIcones();
  }

  function setResumoFrequencia(mensagem, tipo) {
    const resumo = document.getElementById('frequencia-resumo');

    if (!resumo) return;

    resumo.textContent = mensagem;
    resumo.className = `frequencia-resumo${tipo ? ` frequencia-resumo--${tipo}` : ''}`;
  }

  function getClassePercentual(percentual) {
    if (percentual >= 85) return 'alta';
    if (percentual >= 70) return 'media';

    return 'baixa';
  }

  function renderizarResumoFrequencia(dados) {
    const resumo = document.getElementById('frequencia-resumo');

    if (!resumo) return;

    const frequencias = Array.isArray(dados?.frequencias) ? dados.frequencias : [];
    const totalAulas = Number(dados?.total_aulas ?? frequencias.length);
    const presencas = frequencias.filter((item) => item.frequencia === true).length;
    const faltas = Math.max(totalAulas - presencas, 0);
    const percentual = Number(dados?.percentual_presenca ?? (
      totalAulas > 0 ? ((presencas / totalAulas) * 100).toFixed(1) : 0
    ));

    if (totalAulas === 0) {
      resumo.className = 'frequencia-resumo frequencia-resumo--painel frequencia-resumo--baixa';
      resumo.innerHTML = [
        '<div class="frequencia-percentual frequencia-percentual--vazio">0%</div>',
        '<div class="frequencia-detalhes">',
        '<strong>Nenhuma frequencia registrada</strong>',
        '<span>Ainda nao ha presencas ou faltas registradas para este aluno.</span>',
        '</div>',
      ].join('');
      return;
    }

    resumo.className = `frequencia-resumo frequencia-resumo--painel frequencia-resumo--${getClassePercentual(percentual)}`;
    resumo.innerHTML = [
      `<div class="frequencia-percentual">${percentual.toLocaleString('pt-BR')}%</div>`,
      '<div class="frequencia-detalhes">',
      '<strong>Presenca do aluno</strong>',
      `<span>${totalAulas} aulas registradas &middot; ${presencas} presencas &middot; ${faltas} faltas</span>`,
      '</div>',
    ].join('');
  }

  async function carregarResumoFrequencia() {
    const ra = getRaAluno();

    if (!ra) return;

    setResumoFrequencia('Carregando frequencia...', 'carregando');

    try {
      const dados = await window.GestorAPI.buscarFrequenciaAluno(ra);
      renderizarResumoFrequencia(dados);
    } catch (error) {
      console.error('[Frequencia Gestor]', error);
      setResumoFrequencia(
        error.status === 404
          ? 'Frequencia nao encontrada para este aluno.'
          : 'Nao foi possivel carregar a frequencia.',
        'erro',
      );
    }
  }

  function renderizarErro(mensagem) {
    const conteudo = document.querySelector('.pagina-perfil-aluno');
    const erro = document.createElement('div');
    erro.className = 'gestor-estado gestor-estado--erro';
    erro.textContent = mensagem;
    conteudo.prepend(erro);
  }

  async function carregarPerfil() {
    const ra = getRaAluno();
    const nomeUrl = window.GestorApp.getParams().get('nome');

    if (nomeUrl) {
      setText('.perfil-nome', nomeUrl);
    }

    if (!ra) {
      renderizarErro('Selecione um aluno para visualizar o perfil.');
      return;
    }

    try {
      const aluno = await window.GestorAPI.buscarAlunoPorRa(window.GestorApp.getRmGestor(), ra);
      renderizarAluno(aluno);
    } catch (error) {
      console.error('[Perfil Gestor]', error);
      renderizarErro(error.status === 404
        ? 'Aluno nao encontrado para este gestor.'
        : 'Nao foi possivel carregar os dados do aluno.');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    carregarPerfil();
    carregarResumoFrequencia();
  });
})(window, document);
