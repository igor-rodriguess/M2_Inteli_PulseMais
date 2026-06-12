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

  document.addEventListener('DOMContentLoaded', carregarPerfil);
})(window, document);
