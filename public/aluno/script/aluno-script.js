const prototypeStudent = {
  ra: '2024001',
  nome: 'Carlos Sales de Alcântara',
  status: 'Capacitado',
  turma: 'Turma 1',
  ingresso: '2024',
  email_primario: 'carlossantos@email.com',
  email_secundario: 'carlossantos@email.com',
  tel_primario: '(11) 98735-3004',
  tel_secundario: '(11) 98754-3000',
  genero: 'Masculino',
  cep: '55443-00',
  id_turma: 'Carreira Tech em Inteligência Artificial',
  renda_familiar: 'R$1610,00',
  data_nascimento: '09/12/2004',
  rua: 'Rua ABC nº1',
  cpf: '999.666.333-00',
  bairro_estado: 'Morumbi, São Paulo',
};

const notices = [
  {
    title: 'Speed Mentoring',
    promoter: 'Promovido em parceria com a Softtek',
    deadline: 'Inscrições até 2 de maio',
    description: 'Momento de troca, aprendizado e inspiração, conectando talentos a profissionais experientes e fortalecendo o desenvolvimento de carreira.',
    imageClass: 'softtek',
    imageHtml: '<strong>PULSE + CARREIRA</strong><span>SPEED MENTORING</span><small>PATROCINADOR</small><strong>Softtek</strong>',
  },
  {
    title: 'PULSAR - Jantar Anual',
    promoter: 'Promovido pela Pulse Mais',
    deadline: 'Inscrições até 20 de julho',
    description: 'Mais do que um jantar, o Pulsar é uma noite recheada de conexão e propósito. Reunimos quem acredita no poder da tecnologia para transformar o futuro de jovens de baixa renda!',
    imageClass: 'pulsar',
    imageHtml: '<strong>PULSAR</strong><small>2025 JANTAR ANUAL</small><small>INGRESSOS DE 1º LOTE!</small>',
  },
  {
    title: 'Conectando Talentos',
    promoter: 'Promovido em parceria com o Mauro Wainstock',
    deadline: 'Inscrições até 14 de junho',
    description: 'Evento que irá abordar estratégias para construção de um perfil atrativo, como chamar a atenção de recrutadores, como aumentar sua rede de contatos, e a melhor forma de procurar vagas, além de muito mais.',
    imageClass: 'linkedin',
    imageHtml: '<div class="photo-block"></div><div><strong>Conectando Talentos</strong><small>Aprenda o Poder do LinkedIn na Carreira</small><p>Mauro Wainstock</p></div>',
  },
];

const DEFAULT_STUDENT_RA = 101;
let currentStudentRa = getCurrentStudentRa();

function byId(id) {
  return document.getElementById(id);
}

function getCurrentStudentRa() {
  const queryRa = new URLSearchParams(window.location.search).get('ra');
  let storedRa = null;

  try {
    storedRa = window.localStorage.getItem('alunoRa');
  } catch {
    storedRa = null;
  }

  const ra = [queryRa, storedRa, DEFAULT_STUDENT_RA]
    .map(Number)
    .find(value => Number.isInteger(value) && value > 0);

  return ra || DEFAULT_STUDENT_RA;
}

function getAlunoService() {
  if (!window.AlunoPortalService) {
    throw new Error('Servico do Portal do Aluno indisponivel.');
  }

  return window.AlunoPortalService;
}

function formatDate(value) {
  if (!value) return '';

  const [year, month, day] = String(value).slice(0, 10).split('-');

  if (!year || !month || !day) {
    return value;
  }

  return `${day}/${month}/${year}`;
}

function normalizeStudentFromApi(student) {
  return {
    ...student,
    ra: student.ra || currentStudentRa,
    data_nascimento: formatDate(student.data_nasc),
    status: student.status === true ? 'Ativo' : student.status === false ? 'Inativo' : student.status,
  };
}

function setText(id, value) {
  const element = byId(id);
  if (element) element.textContent = value || '';
}

function setValue(id, value) {
  const element = byId(id);
  if (element) element.value = value || '';
}

function renderStudent(student = prototypeStudent) {
  const data = { ...prototypeStudent, ...student };
  setText('studentName', data.nome);
  setText('studentRa', data.ra);
  setText('studentEmail', data.email_primario);
  setText('studentEmail2', data.email_secundario);
  setText('studentPhone', data.tel_primario);
  setText('studentPhone2', data.tel_secundario);
  setText('gender', data.genero);
  setText('cep', data.cep);
  setText('studentClass', data.id_turma || data.turma);
  setText('income', data.renda_familiar);
  setText('birthDate', data.data_nascimento);
  setText('street', data.rua || data.endereco);
  setText('cpf', data.cpf);
  setText('district', data.bairro_estado);
  setValue('editEmail', data.email_primario);
  setValue('editEmail2', data.email_secundario);
  setValue('editPhone', data.tel_primario);
  setValue('editPhone2', data.tel_secundario);
}

function selectScreen(screenName) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(button => button.classList.remove('active'));
  const screen = byId(`screen-${screenName}`);
  const button = document.querySelector(`[data-screen="${screenName}"]`);
  if (screen) screen.classList.add('active');
  if (button) button.classList.add('active');
}

function renderNotices(items = notices) {
  byId('noticeCards').innerHTML = items.map(notice => `
    <article class="event-card">
      <div class="event-image ${notice.imageClass}">${notice.imageHtml}</div>
      <div class="event-content">
        <span class="event-deadline">${notice.deadline}</span>
        <h3>${notice.title}</h3>
        <p class="event-promoter">${notice.promoter}</p>
        <p class="event-description">${notice.description}</p>
        <div class="event-actions">
          <button type="button">Ler mais</button>
          <button class="primary" type="button">Inscrever-se</button>
        </div>
      </div>
    </article>
  `).join('');
}

async function loadStudent() {
  try {
    const student = await getAlunoService().buscarAluno(currentStudentRa);
    currentStudentRa = student.ra || currentStudentRa;
    renderStudent({ ...prototypeStudent, ...normalizeStudentFromApi(student) });
  } catch (error) {
    console.error(error);
    renderStudent(prototypeStudent);
  }
}

document.querySelectorAll('.nav-item').forEach(button => {
  button.addEventListener('click', () => selectScreen(button.dataset.screen));
});

byId('editProfileButton').addEventListener('click', () => selectScreen('editar'));
byId('cancelEditButton').addEventListener('click', () => selectScreen('dados'));
byId('saveEditButton').addEventListener('click', async () => {
  const saveButton = byId('saveEditButton');
  const payload = {
    email_primario: byId('editEmail').value,
    email_secundario: byId('editEmail2').value,
    tel_primario: byId('editPhone').value,
    tel_secundario: byId('editPhone2').value,
  };

  try {
    saveButton.disabled = true;
    await getAlunoService().atualizarAluno(currentStudentRa, payload);
    renderStudent({ ...prototypeStudent, ...payload, ra: currentStudentRa });
    await loadStudent();
    selectScreen('dados');
  } catch (error) {
    console.error(error);
    alert(error.message || 'Nao foi possivel salvar os dados do aluno.');
  } finally {
    saveButton.disabled = false;
  }
});

byId('searchNotice').addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase();
  const filtered = notices.filter(notice => `${notice.title} ${notice.promoter} ${notice.description}`.toLowerCase().includes(query));
  renderNotices(query ? filtered : notices);
});

loadStudent();
renderNotices();
