(function () {
  window.lucide?.createIcons();
  const form = document.getElementById('form-login');
  const senhaToggle = document.querySelector('.login-senha-toggle');
  senhaToggle?.addEventListener('click', () => {
    const senha = form?.elements.senha;
    if (!senha) return;
    const exibir = senha.type === 'password';
    senha.type = exibir ? 'text' : 'password';
    senhaToggle.setAttribute('aria-label', exibir ? 'Ocultar senha' : 'Mostrar senha');
    senhaToggle.setAttribute('aria-pressed', String(exibir));
    senhaToggle.innerHTML = `<i data-lucide="${exibir ? 'eye' : 'eye-off'}" aria-hidden="true"></i>`;
    window.lucide?.createIcons();
  });
  form?.addEventListener('submit', async function (event) {
    event.preventDefault();
    const botao = this.querySelector('button[type="submit"]');
    const erro = document.getElementById('erro-login');
    if (!this.reportValidity()) return;
    botao.disabled = true;
    erro.textContent = '';
    try {
      const response = await fetch('/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ perfil: this.perfil.value, identificador: this.identificador.value.trim(), senha: this.senha.value }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Não foi possível entrar.');
      const chavesPorPerfil = { coordenadora: ['rmCoordenadora'], gestor: ['rmGestor'], psicologa: ['psicologaRm'], aluno: ['alunoRa', 'raAluno'] };
      localStorage.clear(); sessionStorage.clear();
      [...(chavesPorPerfil[data.usuario.perfil] || []), 'perfilAcesso'].forEach((chave) => {
        const valor = chave === 'perfilAcesso' ? data.usuario.perfil : String(data.usuario.id);
        localStorage.setItem(chave, valor); sessionStorage.setItem(chave, valor);
      });
      window.location.href = data.destino;
    } catch (error) { erro.textContent = error.message || 'Credenciais inválidas.'; }
    finally { botao.disabled = false; }
  });
})();
