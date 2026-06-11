const EMPTY_VALUE = '--';
const LOADING_VALUE = 'Carregando...';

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

let currentStudentRa = null;
let currentStudent = null;
let isProfileLoading = false;
let feedbackTimeout = null;

function byId(id) {
  return document.getElementById(id);
}

function hasValue(value) {
  return value !== undefined && value !== null && String(value).trim() !== '';
}

function parsePositiveInteger(value) {
  if (!hasValue(value)) return null;

  const numericValue = Number(value);
  return Number.isInteger(numericValue) && numericValue > 0 ? numericValue : null;
}

function extractRaFromValue(value) {
  const directRa = parsePositiveInteger(value);
  if (directRa) return directRa;

  if (!value || typeof value !== 'object') return null;

  return parsePositiveInteger(
    value.ra ||
    value.alunoRa ||
    value.raAluno ||
    value.id ||
    value.usuario?.ra ||
    value.usuario?.alunoRa ||
    value.aluno?.ra ||
    value.aluno?.id,
  );
}

function extractStudentFromValue(value) {
  if (!value || typeof value !== 'object') return null;

  const student = value.aluno || value.student || value.usuario || value;
  const hasStudentShape = [
    'nome',
    'cpf',
    'data_nasc',
    'email_primario',
    'tel_primario',
  ].some(field => Object.prototype.hasOwnProperty.call(student, field));

  return hasStudentShape ? student : null;
}

function getRaFromStorage() {
  const storageKeys = ['alunoRa', 'raAluno', 'studentRa'];

  try {
    for (const key of storageKeys) {
      const ra = extractRaFromValue(window.localStorage.getItem(key));
      if (ra) return ra;
    }

    const storedUser = window.localStorage.getItem('aluno') || window.localStorage.getItem('usuario');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      return extractRaFromValue(user);
    }
  } catch {
    return null;
  }

  return null;
}

function getExplicitStudentRa() {
  const params = new URLSearchParams(window.location.search);
  const candidates = [
    params.get('ra'),
    params.get('id'),
    window.ALUNO_RA,
  ];

  return candidates.map(extractRaFromValue).find(Boolean) || null;
}

function getCurrentStudentRa() {
  return getExplicitStudentRa() || getRaFromStorage();
}

function getAlunoService() {
  if (!window.AlunoPortalService) {
    throw new Error('Serviço do Portal do Aluno indisponível.');
  }

  return window.AlunoPortalService;
}

async function callRaProvider(provider) {
  if (typeof provider !== 'function') return { ra: null, student: null };

  const result = await provider();
  return {
    ra: extractRaFromValue(result),
    student: extractStudentFromValue(result),
  };
}

async function resolveStudentSource() {
  const explicitRa = getExplicitStudentRa();
  if (explicitRa) return { ra: explicitRa, student: null };

  const service = getAlunoService();
  const providers = [
    service.buscarRa,
    service.buscarRA,
    window.buscarRa,
    window.buscarRA,
  ];

  for (const provider of providers) {
    const source = await callRaProvider(provider);
    if (source.student || source.ra) return source;
  }

  return { ra: getRaFromStorage(), student: null };
}

function formatDate(value) {
  if (!hasValue(value)) return EMPTY_VALUE;

  const rawDate = String(value).slice(0, 10);
  const isoMatch = rawDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (isoMatch) {
    const [, year, month, day] = isoMatch;
    return `${day}/${month}/${year}`;
  }

  return String(value);
}

function formatCpf(value) {
  if (!hasValue(value)) return EMPTY_VALUE;

  const digits = String(value).replace(/\D/g, '');
  if (digits.length !== 11) return String(value);

  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function formatCep(value) {
  if (!hasValue(value)) return EMPTY_VALUE;

  const digits = String(value).replace(/\D/g, '');
  if (digits.length !== 8) return String(value);

  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

function formatPhone(value) {
  if (!hasValue(value)) return EMPTY_VALUE;

  const digits = String(value).replace(/\D/g, '');
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  return String(value);
}

function formatCurrency(value) {
  if (!hasValue(value)) return EMPTY_VALUE;
  if (typeof value === 'number') {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  }

  const text = String(value).trim();
  if (/^[\d.,]+$/.test(text)) {
    const numberValue = Number(text.replace(/\./g, '').replace(',', '.'));
    if (!Number.isNaN(numberValue)) {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(numberValue);
    }
  }

  return text;
}

function formatText(value) {
  return hasValue(value) ? String(value).trim() : EMPTY_VALUE;
}

function formatStatus(value) {
  if (value === true) return 'Ativo';
  if (value === false) return 'Inativo';
  if (!hasValue(value)) return EMPTY_VALUE;

  const text = String(value).trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatClass(value) {
  if (!hasValue(value)) return '';

  const text = String(value).trim();
  return /^turma\b/i.test(text) ? text : `Turma ${text}`;
}

function extractYear(value) {
  if (!hasValue(value)) return '';

  const text = String(value).trim();
  const year = text.match(/\b\d{4}\b/);
  return year ? year[0] : text;
}

function formatIngress(student) {
  const ingress = student.ingresso || student.ano_ingresso || student.data_ingresso;
  const year = extractYear(ingress);

  return year ? `Ingresso: ${year}` : '';
}

function joinAddressParts(...parts) {
  const address = parts.filter(hasValue).map(part => String(part).trim()).join(', ');
  return address || EMPTY_VALUE;
}

function normalizeStudentFromApi(student) {
  const data = student || {};
  const ra = parsePositiveInteger(data.ra) || currentStudentRa;

  return {
    ra,
    nome: formatText(data.nome),
    status: formatStatus(data.status),
    turma: formatClass(data.nome_turma || data.turma || data.id_turma),
    ingresso: formatIngress(data),
    email_primario: formatText(data.email_primario),
    email_secundario: formatText(data.email_secundario),
    tel_primario: formatPhone(data.tel_primario),
    tel_secundario: formatPhone(data.tel_secundario),
    genero: formatText(data.genero),
    cep: formatCep(data.cep),
    id_turma: formatClass(data.nome_turma || data.turma || data.id_turma) || EMPTY_VALUE,
    renda_familiar: formatCurrency(data.renda_familiar),
    data_nascimento: formatDate(data.data_nascimento || data.data_nasc),
    endereco: formatText(data.rua || data.endereco),
    cpf: formatCpf(data.cpf),
    bairro_estado: joinAddressParts(data.bairro_estado || data.bairro, data.cidade, data.estado || data.uf),
  };
}

function setText(id, value) {
  const element = byId(id);
  if (element) element.textContent = hasValue(value) ? value : EMPTY_VALUE;
}

function setValue(id, value) {
  const element = byId(id);
  if (!element) return;

  element.value = value === EMPTY_VALUE || value === LOADING_VALUE ? '' : value || '';
}

function setTag(selector, value) {
  document.querySelectorAll(selector).forEach(tag => {
    const textElement = tag.querySelector('span');
    tag.hidden = !hasValue(value);

    if (textElement) {
      textElement.textContent = value;
    }
  });
}

function setStudentRa(ra) {
  const raText = hasValue(ra) ? String(ra) : EMPTY_VALUE;

  setText('studentRa', raText);
  document.querySelectorAll('[data-student-ra]').forEach(element => {
    element.textContent = raText;
  });
  document.querySelectorAll('[data-student-ra-label]').forEach(element => {
    element.textContent = `RA: ${raText}`;
  });
}

function setStudentStatus(status) {
  const statusText = hasValue(status) ? status : EMPTY_VALUE;
  const isInactive = /inativo|desligado|evadido|cancelado/i.test(statusText);

  document.querySelectorAll('[data-student-status]').forEach(element => {
    const textElement = element.lastElementChild;
    if (textElement) {
      textElement.textContent = statusText;
    }
    element.classList.toggle('perfil-status--inactive', isInactive);
  });
}

function setProfileControlsEnabled(enabled) {
  const editButton = byId('editProfileButton');
  const saveButton = byId('saveEditButton');

  if (editButton) editButton.disabled = !enabled || isProfileLoading;
  if (saveButton) saveButton.disabled = !enabled || isProfileLoading;
}

function renderStudent(student) {
  const isLoading = isProfileLoading && !student;
  const data = student || {};
  const name = hasValue(data.nome) && data.nome !== EMPTY_VALUE
    ? data.nome
    : isLoading
      ? LOADING_VALUE
      : 'Perfil do aluno';
  const firstName = hasValue(data.nome) && data.nome !== EMPTY_VALUE
    ? String(data.nome).trim().split(/\s+/)[0]
    : '';

  setText('studentGreeting', firstName ? `Olá, ${firstName}` : isLoading ? LOADING_VALUE : 'Aluno');
  setText('studentName', name);
  setText('editarTitle', name);
  setStudentRa(data.ra || currentStudentRa);
  setStudentStatus(data.status || (isLoading ? LOADING_VALUE : EMPTY_VALUE));
  setTag('[data-student-class]', data.turma);
  setTag('[data-student-ingresso]', data.ingresso);

  setText('studentEmail', data.email_primario);
  setText('studentEmail2', data.email_secundario);
  setText('studentPhone', data.tel_primario);
  setText('studentPhone2', data.tel_secundario);
  setText('gender', data.genero);
  setText('cep', data.cep);
  setText('studentClass', data.id_turma || data.turma);
  setText('income', data.renda_familiar);
  setText('birthDate', data.data_nascimento);
  setText('street', data.endereco);
  setText('cpf', data.cpf);
  setText('district', data.bairro_estado);

  setValue('editEmail', data.email_primario);
  setValue('editEmail2', data.email_secundario);
  setValue('editPhone', data.tel_primario);
  setValue('editPhone2', data.tel_secundario);
}

function showProfileFeedback(message, type = 'loading', autoHide = false) {
  const feedback = byId('profileFeedback');
  if (!feedback) return;

  window.clearTimeout(feedbackTimeout);

  if (!message) {
    feedback.hidden = true;
    feedback.textContent = '';
    return;
  }

  feedback.hidden = false;
  feedback.className = `profile-feedback profile-feedback--${type}`;
  feedback.textContent = message;

  if (autoHide) {
    feedbackTimeout = window.setTimeout(() => showProfileFeedback(''), 3500);
  }
}

function setProfileLoading(isLoading) {
  isProfileLoading = isLoading;

  const dadosScreen = byId('screen-dados');
  const editarScreen = byId('screen-editar');

  [dadosScreen, editarScreen].forEach(screen => {
    if (screen) screen.setAttribute('aria-busy', String(isLoading));
  });

  setProfileControlsEnabled(Boolean(currentStudent));
}

function getFriendlyError(error) {
  if (error && error.status === 404) {
    return 'Aluno não encontrado. Confira o RA informado.';
  }

  if (error && error.status === 400) {
    return error.message || 'Não foi possível carregar o perfil com o RA informado.';
  }

  return error && error.message
    ? error.message
    : 'Não foi possível carregar os dados do aluno. Tente novamente em instantes.';
}

function persistCurrentRa(ra) {
  if (!ra) return;

  try {
    window.localStorage.setItem('alunoRa', String(ra));
  } catch {
    // O armazenamento local pode estar indisponível em alguns navegadores.
  }
}

async function loadStudent(options = {}) {
  setProfileLoading(true);
  renderStudent(null);
  showProfileFeedback('Carregando dados do aluno...', 'loading');

  try {
    const studentSource = await resolveStudentSource();
    currentStudentRa = studentSource.ra || extractRaFromValue(studentSource.student);

    if (!currentStudentRa) {
      throw new Error('RA do aluno não identificado.');
    }

    const student = studentSource.student || await getAlunoService().buscarAluno(currentStudentRa);
    currentStudent = normalizeStudentFromApi(student);
    currentStudentRa = currentStudent.ra || currentStudentRa;

    persistCurrentRa(currentStudentRa);
    renderStudent(currentStudent);

    if (options.successMessage) {
      showProfileFeedback(options.successMessage, 'success', true);
    } else {
      showProfileFeedback('');
    }
  } catch (error) {
    console.error(error);
    currentStudent = null;
    renderStudent(null);
    showProfileFeedback(getFriendlyError(error), 'error');
  } finally {
    setProfileLoading(false);
  }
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

function getEditPayload() {
  return {
    email_primario: byId('editEmail').value.trim(),
    email_secundario: byId('editEmail2').value.trim(),
    tel_primario: byId('editPhone').value.trim(),
    tel_secundario: byId('editPhone2').value.trim(),
  };
}

async function saveStudent() {
  const saveButton = byId('saveEditButton');

  try {
    if (!currentStudentRa) {
      throw new Error('RA do aluno não identificado.');
    }

    if (saveButton) {
      saveButton.disabled = true;
      saveButton.textContent = 'Salvando...';
    }

    showProfileFeedback('Salvando dados do aluno...', 'loading');
    await getAlunoService().atualizarAluno(currentStudentRa, getEditPayload());
    await loadStudent({ successMessage: 'Dados atualizados com sucesso.' });
    selectScreen('dados');
  } catch (error) {
    console.error(error);
    showProfileFeedback(
      error.message || 'Não foi possível salvar os dados do aluno.',
      'error',
    );
  } finally {
    if (saveButton) {
      saveButton.textContent = 'Salvar';
    }
    setProfileControlsEnabled(Boolean(currentStudent));
  }
}

document.querySelectorAll('.nav-item').forEach(button => {
  button.addEventListener('click', () => selectScreen(button.dataset.screen));
});

const editProfileButton = byId('editProfileButton');
if (editProfileButton) {
  editProfileButton.addEventListener('click', () => {
    if (!currentStudent) return;
    renderStudent(currentStudent);
    selectScreen('editar');
  });
}

const cancelEditButton = byId('cancelEditButton');
if (cancelEditButton) {
  cancelEditButton.addEventListener('click', () => {
    renderStudent(currentStudent);
    selectScreen('dados');
  });
}

const saveEditButton = byId('saveEditButton');
if (saveEditButton) {
  saveEditButton.addEventListener('click', saveStudent);
}

const searchNotice = byId('searchNotice');
if (searchNotice) {
  searchNotice.addEventListener('input', event => {
    const query = event.target.value.trim().toLowerCase();
    const filtered = notices.filter(notice => `${notice.title} ${notice.promoter} ${notice.description}`.toLowerCase().includes(query));
    renderNotices(query ? filtered : notices);
  });
}

loadStudent();
renderNotices();
