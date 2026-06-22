(function (window, document) {
  // Validação de email simples
  function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(String(email).toLowerCase());
  }

  // Parsear linha CSV (simples, sem escape complexo)
  function parsarLinhaCSV(linha) {
    const campos = [];
    let campo = '';
    let dentroAspas = false;

    for (let i = 0; i < linha.length; i++) {
      const char = linha[i];

      if (char === '"') {
        dentroAspas = !dentroAspas;
      } else if (char === ',' && !dentroAspas) {
        campos.push(campo.trim());
        campo = '';
      } else {
        campo += char;
      }
    }

    campos.push(campo.trim());
    return campos;
  }

  // Carregar dados do sessionStorage e exibir na tabela
  function carregarDadosImportacao() {
    const dados = sessionStorage.getItem('csvDados');
    const nomeArquivo = sessionStorage.getItem('csvNome');

    if (!dados) {
      console.warn('Nenhum dado CSV no sessionStorage');
      return;
    }

    const linhas = dados.trim().split('\n');
    const corpoTabela = document.querySelector('#tabela-importacao tbody');
    const nomeArquivoEl = document.getElementById('nome-arquivo');
    const filtroEl = document.getElementById('filtro-importacao');
    const btnConfirmar = document.getElementById('confirmar-importacao');

    if (!corpoTabela) return;

    // Atualizar nome do arquivo
    if (nomeArquivoEl && nomeArquivo) {
      nomeArquivoEl.textContent = `${nomeArquivo} · confira os dados antes de salvar`;
    }

    // Parse e validação
    const registros = [];
    const erros = { conflito: 0, invalido: 0, pronto: 0 };

    for (let i = 1; i < linhas.length; i++) {
      if (!linhas[i].trim()) continue;

      const campos = parsarLinhaCSV(linhas[i]);
      const registro = {
        linha: i + 1,
        data: campos[0] || '',
        nome: campos[1] || '',
        contato: campos[2] || '',
        email: campos[3] || '',
        categoria: campos[4] || '',
        status: 'pronto',
        mensagem: 'Pronto',
      };

      // Todos os registros marcados como prontos
      erros.pronto++;

      registros.push(registro);
    }

    // Renderizar tabela
    corpoTabela.innerHTML = '';
    registros.forEach((reg) => {
      const tr = document.createElement('tr');
      tr.dataset.status = reg.status;

      const classeStatus = {
        pronto: 'status--sucesso',
        conflito: 'status--alerta',
        invalido: 'status--erro',
      }[reg.status] || 'status--sucesso';

      const textoStatus = {
        pronto: 'Pronto',
        conflito: 'Conflito',
        invalido: 'Inválido',
      }[reg.status] || 'Desconhecido';

      tr.innerHTML = `
        <td>${reg.linha}</td>
        <td>${reg.nome}</td>
        <td>${reg.categoria || '-'}</td>
        <td>${reg.email}</td>
        <td>${reg.contato || '-'}</td>
        <td><span class="status ${classeStatus}">${textoStatus}</span></td>
      `;

      corpoTabela.appendChild(tr);
    });

    // Atualizar resumo
    const totalLinhas = registros.length;
    document.querySelector('.resumo-grade .resumo-item:nth-child(1) strong').textContent = totalLinhas;
    document.querySelector('.resumo-grade .resumo-item:nth-child(2) strong').textContent = erros.pronto;
    document.querySelector('.resumo-grade .resumo-item:nth-child(3) strong').textContent = erros.conflito;
    document.querySelector('.resumo-grade .resumo-item:nth-child(4) strong').textContent = erros.invalido;

    // Atualizar botão de confirmação
    if (btnConfirmar) {
      btnConfirmar.textContent = `Confirmar ${erros.pronto} registros`;
    }

    // Configurar filtro
    if (filtroEl) {
      filtroEl.addEventListener('change', (e) => {
        const filtro = e.target.value;
        document.querySelectorAll('#tabela-importacao tbody tr').forEach((linha) => {
          linha.hidden = filtro && linha.dataset.status !== filtro;
        });
      });
    }
  }

  // Evento ao carregar a página
  document.addEventListener('DOMContentLoaded', carregarDadosImportacao);
})(window, document);
