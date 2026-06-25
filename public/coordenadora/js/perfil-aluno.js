(function (window, document) {
  const TEXTO_VAZIO = "Nao informado";
  let alunoAtual = null;

  function getParams() {
    const params = new URLSearchParams(window.location.search);

    return {
      ra: params.get("ra") || window.localStorage.getItem("alunoSelecionadoRa"),
    };
  }

  function setTexto(id, valor) {
    const elemento = document.getElementById(id);

    if (elemento) {
      elemento.textContent = valor || TEXTO_VAZIO;
    }
  }

  function formatarData(valor) {
    if (!valor) return TEXTO_VAZIO;

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) {
      return String(valor);
    }

    return data.toLocaleDateString("pt-BR");
  }

  function formatarAno(valor) {
    if (!valor) return TEXTO_VAZIO;

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) {
      return String(valor);
    }

    return String(data.getFullYear());
  }

  function normalizarStatus(status) {
    if (!status) return TEXTO_VAZIO;

    return String(status).charAt(0).toUpperCase() + String(status).slice(1);
  }

  function setEstadoCarregando() {
    setTexto("perfil-nome", "Carregando aluno...");
    setTexto("perfil-status-texto", "Carregando");
    setTexto("perfil-ra", "RA: --");
    setTexto("perfil-turma-tag", "Turma");
    setTexto("perfil-ingresso-tag", "Ingresso");
  }

  function setEstadoErro(mensagem) {
    setTexto("perfil-nome", mensagem);
    setTexto("perfil-status-texto", "Erro");
    setTexto("perfil-ra", "RA: --");
    setTexto("perfil-turma-tag", "Nao carregado");
    setTexto("perfil-ingresso-tag", "Nao carregado");
  }

  function preencherAluno(aluno) {
    alunoAtual = aluno;
    const turma = aluno.id_turma ? `Turma ${aluno.id_turma}` : TEXTO_VAZIO;
    const ingresso = aluno.data_ingresso ? `Ingresso: ${formatarAno(aluno.data_ingresso)}` : "Ingresso nao informado";

    document.title = `${aluno.nome || "Aluno"} - Coordenadora | Pulse Mais`;

    setTexto("perfil-nome", aluno.nome);
    setTexto("perfil-ra", aluno.ra ? `RA: ${aluno.ra}` : "RA: --");
    setTexto("perfil-status-texto", normalizarStatus(aluno.status));
    setTexto("perfil-turma-tag", turma);
    setTexto("perfil-ingresso-tag", ingresso);

    setTexto("contato-email-primario", aluno.email_primario);
    setTexto("contato-email-secundario", aluno.email_secundario);
    setTexto("contato-telefone-primario", aluno.tel_primario);
    setTexto("contato-telefone-secundario", aluno.tel_secundario);

    setTexto("dp-turma", aluno.id_turma ? String(aluno.id_turma) : TEXTO_VAZIO);
    setTexto("dp-genero", aluno.genero);
    setTexto("dp-formacao", aluno.nivel_formacao);
    setTexto("dp-renda", aluno.renda_familiar);
    setTexto("dp-endereco", aluno.endereco);
    setTexto("jornada-tipo-jovem", aluno.categoria);

    const selectTipoJovem = document.getElementById("jornada-tipo-jovem-select");
    if (selectTipoJovem) {
      const categoriaAtual = String(aluno.categoria || "").trim();
      const existeOpcao = Array.from(selectTipoJovem.options).some((option) => option.value === categoriaAtual);

      if (categoriaAtual && !existeOpcao) {
        const option = document.createElement("option");
        option.value = categoriaAtual;
        option.textContent = categoriaAtual;
        selectTipoJovem.appendChild(option);
      }

      selectTipoJovem.value = categoriaAtual;
    }

    window.localStorage.setItem("alunoSelecionadoRa", String(aluno.ra));
  }

  async function carregarAluno() {
    const { ra } = getParams();

    if (!ra) {
      setEstadoErro("Aluno nao informado");
      return;
    }

    setEstadoCarregando();

    try {
      const aluno = await window.CoordenadoraAPI.buscarAlunoPorRa(ra);
      preencherAluno(aluno);
    } catch (error) {
      console.error("[Perfil Aluno Coordenadora]", error);
      setEstadoErro("Nao foi possivel carregar o aluno");
    }
  }

  window.PerfilAluno = {
    carregar: carregarAluno,
    getAlunoAtual() {
      return alunoAtual;
    },
    getRaAtual() {
      return alunoAtual?.ra || getParams().ra;
    },
  };

  document.addEventListener("DOMContentLoaded", carregarAluno);
})(window, document);
