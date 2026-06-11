const EMPTY_VALUE = '--';
const LOADING_VALUE = 'Carregando...';

let currentStudentRa = null;
let currentStudent = null;
let isProfileLoading = false;
let feedbackTimeout = null;
let currentJourney = null;
let hasJourneyLoaded = false;
let isJourneyLoading = false;
let currentNotices = [];
let hasNoticesLoaded = false;
let isNoticesLoading = false;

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

function formatShortDate(value) {
  if (!hasValue(value)) return '';

  const formatted = formatDate(value);
  if (formatted === EMPTY_VALUE) return '';

  const [day, month] = formatted.split('/');
  return day && month ? `${day}/${month}` : formatted;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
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

function showJourneyFeedback(message, type = 'loading') {
  const feedback = byId('jornadaFeedback');
  if (!feedback) return;

  if (!message) {
    feedback.hidden = true;
    feedback.textContent = '';
    return;
  }

  feedback.hidden = false;
  feedback.className = `profile-feedback profile-feedback--${type}`;
  feedback.textContent = message;
}

function setJourneyLoading(isLoading) {
  isJourneyLoading = isLoading;
  const jornadaScreen = byId('screen-jornada');
  const content = byId('jornadaContent');

  if (jornadaScreen) jornadaScreen.setAttribute('aria-busy', String(isLoading));
  if (content) content.hidden = isLoading || !currentJourney;
}

async function getActiveStudentRa() {
  if (currentStudentRa) return currentStudentRa;

  const studentSource = await resolveStudentSource();
  currentStudentRa = studentSource.ra || extractRaFromValue(studentSource.student);

  if (studentSource.student && !currentStudent) {
    currentStudent = normalizeStudentFromApi(studentSource.student);
    currentStudentRa = currentStudent.ra || currentStudentRa;
    renderStudent(currentStudent);
  }

  return currentStudentRa;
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

function getJourneyFilters() {
  return {
    query: (byId('searchJourney')?.value || '').trim().toLowerCase(),
    status: byId('filterJourneyStatus')?.value || '',
  };
}

function getJourneyStatusClass(status) {
  const text = String(status || '').toLowerCase();

  if (text.includes('conclu')) return 'concluido';
  if (text.includes('andamento')) return 'andamento';
  return 'breve';
}

function matchesJourneyQuery(item, query) {
  if (!query) return true;
  return Object.values(item).join(' ').toLowerCase().includes(query);
}

function renderJourneyPrograms(journey, filters) {
  const list = byId('journeyProgramList');
  if (!list) return;

  const turmas = Array.isArray(journey.turmas) ? journey.turmas : [];
  const aulas = Array.isArray(journey.aulas) ? journey.aulas : [];
  const turmaItems = turmas.map(turma => ({
    type: 'turma',
    title: turma.nome_turma || `Turma ${turma.id_turma || ''}`.trim(),
    date: turma.data_inicio,
    status: turma.status || 'Em andamento',
    description: [
      turma.data_inicio ? `Início: ${formatDate(turma.data_inicio)}` : '',
      turma.data_fim ? `Fim: ${formatDate(turma.data_fim)}` : '',
    ].filter(Boolean).join(' • '),
  }));
  const aulaItems = aulas.map(aula => ({
    type: 'aula',
    title: aula.tema || `Aula ${aula.id_aula || ''}`.trim(),
    date: aula.data,
    status: aula.frequencia ? 'Concluído' : 'Em andamento',
    description: aula.frequencia ? 'Presença registrada.' : 'Presença não registrada.',
  }));

  const items = [...turmaItems, ...aulaItems]
    .filter(item => !filters.status || getJourneyStatusClass(item.status) === filters.status)
    .filter(item => matchesJourneyQuery(item, filters.query));

  if (items.length === 0) {
    list.innerHTML = '<li class="jornada-empty">Nenhum programa ou aula encontrado.</li>';
    return;
  }

  list.innerHTML = items.map(item => {
    const statusClass = getJourneyStatusClass(item.status);
    return `
      <li class="trilha-item trilha-item--${statusClass}">
        <span class="trilha-rail"><span class="trilha-check"><i data-lucide="check"></i></span></span>
        <div class="trilha-modulo">
          <div class="trilha-modulo-topo">
            <time class="trilha-data">${escapeHtml(formatShortDate(item.date) || item.type)}</time>
            <span class="pill-status">${escapeHtml(item.status)}</span>
          </div>
          <h3 class="trilha-titulo">${escapeHtml(item.title || 'Registro da jornada')}</h3>
          <p class="trilha-desc">${escapeHtml(item.description || 'Sem detalhes adicionais.')}</p>
        </div>
      </li>
    `;
  }).join('');
}

function renderJourneyEvents(journey, filters) {
  const list = byId('journeyEventList');
  if (!list) return;

  const events = (Array.isArray(journey.eventos) ? journey.eventos : [])
    .filter(event => matchesJourneyQuery(event, filters.query));

  if (events.length === 0) {
    list.innerHTML = '<p class="jornada-empty">Nenhum evento encontrado.</p>';
    return;
  }

  list.innerHTML = events.map(event => `
    <article class="jornada-registro">
      <div class="jornada-registro-topo">
        <h3>${escapeHtml(event.tema || 'Evento')}</h3>
        <span class="pill-status">${escapeHtml(event.frequencia ? 'Presente' : 'Sem presença')}</span>
      </div>
      <p>${escapeHtml([event.categoria, formatDate(event.data)].filter(hasValue).join(' • ') || 'Sem detalhes adicionais.')}</p>
    </article>
  `).join('');
}

function renderJourneyEmployability(journey) {
  const container = byId('journeyEmployability');
  if (!container) return;

  const emprego = journey.empregabilidade || {};
  const details = [
    emprego.empresa,
    emprego.cargo,
    emprego.faixa_salarial,
    emprego.data_inicio ? `Início: ${formatDate(emprego.data_inicio)}` : '',
  ].filter(hasValue);

  container.innerHTML = `
    <article class="jornada-registro">
      <div class="jornada-registro-topo">
        <h3>${escapeHtml(emprego.status || 'Sem informação de empregabilidade')}</h3>
        <span class="pill-status">${escapeHtml(emprego.status || 'Não informado')}</span>
      </div>
      <p>${escapeHtml(details.join(' • ') || 'Nenhum registro de empregabilidade encontrado.')}</p>
    </article>
  `;
}

function renderJourney() {
  if (!currentJourney) return;

  const content = byId('jornadaContent');
  const filters = getJourneyFilters();

  if (content) content.hidden = false;
  renderJourneyPrograms(currentJourney, filters);
  renderJourneyEvents(currentJourney, filters);
  renderJourneyEmployability(currentJourney);

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

async function loadJourney(force = false) {
  if (isJourneyLoading || (hasJourneyLoaded && !force)) {
    renderJourney();
    return;
  }

  setJourneyLoading(true);
  showJourneyFeedback('Carregando jornada do aluno...', 'loading');

  try {
    const ra = await getActiveStudentRa();

    if (!ra) {
      throw new Error('RA do aluno não identificado.');
    }

    currentJourney = await getAlunoService().buscarJornada(ra);
    hasJourneyLoaded = true;
    renderJourney();

    const hasAnyData =
      (currentJourney.turmas || []).length > 0 ||
      (currentJourney.aulas || []).length > 0 ||
      (currentJourney.eventos || []).length > 0 ||
      Boolean(currentJourney.empregabilidade);

    showJourneyFeedback(hasAnyData ? '' : 'Nenhum dado de jornada encontrado para este aluno.', 'info');
  } catch (error) {
    console.error(error);
    currentJourney = null;
    hasJourneyLoaded = false;
    const content = byId('jornadaContent');
    if (content) content.hidden = true;
    showJourneyFeedback(error.message || 'Não foi possível carregar a jornada do aluno.', 'error');
  } finally {
    setJourneyLoading(false);
  }
}

function selectScreen(screenName) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(button => button.classList.remove('active'));
  const screen = byId(`screen-${screenName}`);
  const button = document.querySelector(`[data-screen="${screenName}"]`);
  if (screen) screen.classList.add('active');
  if (button) button.classList.add('active');
  if (screenName === 'jornada') loadJourney();
  if (screenName === 'comunicados') loadNotices();
}

function showNoticeFeedback(message, type = 'loading') {
  const feedback = byId('noticeFeedback');
  if (!feedback) return;

  if (!message) {
    feedback.hidden = true;
    feedback.textContent = '';
    return;
  }

  feedback.hidden = false;
  feedback.className = `profile-feedback profile-feedback--${type}`;
  feedback.textContent = message;
}

function setNoticesLoading(isLoading) {
  isNoticesLoading = isLoading;
  const screen = byId('screen-comunicados');
  const grid = byId('noticeCards');

  if (screen) screen.setAttribute('aria-busy', String(isLoading));
  if (grid) grid.hidden = isLoading;
}

function getNoticeDate(notice) {
  return notice.data || notice.data_envio || notice.created_at || notice.enviado_em || null;
}

function getNoticeMonthKey(value) {
  if (!hasValue(value)) return '';

  const rawDate = String(value).slice(0, 10);
  const isoMatch = rawDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (isoMatch) {
    return isoMatch[2];
  }

  const brMatch = rawDate.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return brMatch ? brMatch[2] : '';
}

function getMonthLabel(monthKey) {
  const labels = {
    '01': 'Janeiro',
    '02': 'Fevereiro',
    '03': 'Marco',
    '04': 'Abril',
    '05': 'Maio',
    '06': 'Junho',
    '07': 'Julho',
    '08': 'Agosto',
    '09': 'Setembro',
    '10': 'Outubro',
    '11': 'Novembro',
    '12': 'Dezembro',
  };

  return labels[monthKey] || monthKey;
}

function normalizeNoticeFromApi(notice) {
  const data = notice || {};
  const date = getNoticeDate(data);
  const tipo = data.tipo || data.categoria || 'Comunicado';
  const sede = data.sede || data.local || '';
  const destinatarios = data.destinatarios ? `Destinatarios: ${data.destinatarios}` : '';
  const promoter = [tipo, sede, destinatarios].filter(hasValue).join(' - ') || 'Pulse Mais';

  return {
    id: data.id_comunicado || data.id || data.codigo || '',
    title: data.titulo || data.tema || data.assunto || 'Comunicado',
    promoter,
    date,
    month: getNoticeMonthKey(date),
    deadline: date ? `Data: ${formatDate(date)}` : 'Comunicado',
    description: data.conteudo || data.descricao || data.mensagem || 'Sem detalhes adicionais.',
    type: tipo,
  };
}

function getNoticeFilters() {
  return {
    query: (byId('searchNotice')?.value || '').trim().toLowerCase(),
    month: byId('filterNoticeMonth')?.value || '',
  };
}

function matchesNoticeFilters(notice, filters) {
  const queryText = `${notice.title} ${notice.promoter} ${notice.description} ${notice.type}`.toLowerCase();
  const matchesQuery = !filters.query || queryText.includes(filters.query);
  const matchesMonth = !filters.month || notice.month === filters.month;

  return matchesQuery && matchesMonth;
}

function renderNoticeMonthOptions() {
  const select = byId('filterNoticeMonth');
  if (!select) return;

  const selected = select.value;
  const months = Array.from(new Set(currentNotices.map(notice => notice.month).filter(Boolean))).sort();
  select.innerHTML = '<option value="">Todos os meses</option>';

  months.forEach(month => {
    const option = document.createElement('option');
    option.value = month;
    option.textContent = getMonthLabel(month);
    select.appendChild(option);
  });

  select.value = months.includes(selected) ? selected : '';
}

function renderNotices() {
  const grid = byId('noticeCards');
  const emptyMessage = byId('noticeEmptyMessage');
  if (!grid) return;

  const filters = getNoticeFilters();
  const visibleNotices = currentNotices.filter(notice => matchesNoticeFilters(notice, filters));

  grid.hidden = false;
  if (emptyMessage) emptyMessage.hidden = true;

  if (visibleNotices.length === 0) {
    grid.innerHTML = '';
    showNoticeFeedback(
      currentNotices.length === 0
        ? 'Nenhum comunicado disponivel.'
        : 'Nenhum comunicado encontrado para os filtros aplicados.',
      'info',
    );
    return;
  }

  showNoticeFeedback('');
  grid.innerHTML = visibleNotices.map(notice => `
    <article class="event-card">
      <div class="event-image comunicado">
        <i data-lucide="message-square-dot"></i>
        <strong>${escapeHtml(notice.type || 'Comunicado')}</strong>
        ${notice.date ? `<small>${escapeHtml(formatDate(notice.date))}</small>` : ''}
      </div>
      <div class="event-content">
        <span class="event-deadline">${escapeHtml(notice.deadline)}</span>
        <h3>${escapeHtml(notice.title)}</h3>
        <p class="event-promoter">${escapeHtml(notice.promoter)}</p>
        <p class="event-description">${escapeHtml(notice.description)}</p>
      </div>
    </article>
  `).join('');

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

async function loadNotices(force = false) {
  if (isNoticesLoading || (hasNoticesLoaded && !force)) {
    renderNotices();
    return;
  }

  setNoticesLoading(true);
  showNoticeFeedback('Carregando comunicados...', 'loading');

  try {
    const response = await getAlunoService().buscarComunicados();
    const comunicados = Array.isArray(response)
      ? response
      : Array.isArray(response?.comunicados)
        ? response.comunicados
        : [];

    currentNotices = comunicados.map(normalizeNoticeFromApi);
    hasNoticesLoaded = true;
    renderNoticeMonthOptions();
    renderNotices();
  } catch (error) {
    console.error(error);
    currentNotices = [];
    hasNoticesLoaded = false;
    renderNoticeMonthOptions();
    const grid = byId('noticeCards');
    const emptyMessage = byId('noticeEmptyMessage');
    if (grid) {
      grid.hidden = false;
      grid.innerHTML = '';
    }
    if (emptyMessage) emptyMessage.hidden = true;
    showNoticeFeedback(
      error.message || 'Nao foi possivel carregar os comunicados. Tente novamente em instantes.',
      'error',
    );
  } finally {
    setNoticesLoading(false);
  }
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

const searchJourney = byId('searchJourney');
if (searchJourney) {
  searchJourney.addEventListener('input', renderJourney);
}

const filterJourneyStatus = byId('filterJourneyStatus');
if (filterJourneyStatus) {
  filterJourneyStatus.addEventListener('change', renderJourney);
}

const searchNotice = byId('searchNotice');
if (searchNotice) {
  searchNotice.addEventListener('input', renderNotices);
}

const filterNoticeMonth = byId('filterNoticeMonth');
if (filterNoticeMonth) {
  filterNoticeMonth.addEventListener('change', renderNotices);
}

loadStudent();
