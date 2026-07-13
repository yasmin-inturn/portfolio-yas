const STACK_ITEMS = ['AdvPL', 'SQL', 'Python', 'TOTVS Protheus', 'Node.js', 'Selenium', 'Git · GitHub', 'APIs', 'CNAB'];

const T = {
  pt: {
    navHome: 'Início', navAbout: 'Sobre', navContact: 'Contato',
    heroKicker: 'DESENVOLVEDORA BACK-END',
    heroRole: 'Desenvolvedora Back-end',
    heroDesc: 'Perfil analítico e criativo, unindo computação em nuvem, automações e dados em engenharia de software — com customização de ERP TOTVS Protheus, automações em Python e SQL.',
    heroCta1: 'SOBRE MIM', heroCta2: 'CONTATO',
    codeComment: 'aberta para novos desafios :)',
    stackLabel: 'STACK PRINCIPAL',
    creatorKicker: 'CRIADORA DE CONTEÚDO',
    creatorDesc: 'Faço vídeos educativos e humorísticos sobre programação ;)',
    aboutSubtitle: 'Desenvolvedora Back-end · Criadora de Conteúdo',
    languages: 'Português nativo · Inglês avançado',
    introLabel: 'INTRODUÇÃO',
    intro1: 'Desenvolvedora Back-end com um perfil analítico e criativo, valorizo a colaboração e buscas inovadoras que unam computação em nuvem, automações e dados em engenharia de software.',
    intro2: 'Minha experiência inclui customização de ERP de sistemas TOTVS Protheus, automações em Python e Selenium e tabelas SQL. Sou proativa na exploração de novas tecnologias, sempre com foco em boas práticas de desenvolvimento (Git/GitHub).',
    currentLabel: 'FUNÇÃO ATUAL',
    lrxRole: 'Desenvolvedora AdvPL',
    lrxPeriod: 'ABR 2026 — PRESENTE',
    remote: 'Remoto',
    lrxBullets: [
      'Desenvolvimento e manutenção de customizações no ERP Protheus utilizando ADVPL e SQL',
      'Atendimento de chamados técnicos, suporte a clientes e debug de rotinas existentes',
      'Integrações bancárias (CNAB e afins) entre sistemas',
      'Boas práticas de código limpo, arquitetura limpa e controle de versão (Git)',
    ],
    eduLabel: 'FORMAÇÃO ACADÊMICA',
    eduCourse: 'Curso Superior de Tecnologia (CST) — Sistemas para Internet',
    volLabel: 'VOLUNTARIADO',
    volRole: 'Suporte · Ciência e tecnologia',
    volPeriod: 'FEV 2026 — PRESENTE',
    volDesc: 'Criação de conteúdo educacional e apoio técnico a membros da comunidade, com participação na organização de eventos do servidor. Hoje somos mais de 20 mil desenvolvedores!',
    volCta: 'Entrar no servidor',
    skillsLabel: 'EXPERTISE TÉCNICA',
    skillGroups: [
      { name: 'Linguagens', items: ['AdvPL', 'SQL', 'Python', 'JavaScript'] },
      { name: 'ERP & Ferramentas', items: ['TOTVS Protheus', 'TDS VSCode', 'Git', 'GitHub'] },
      { name: 'Automação & Integrações', items: ['Selenium', "API's", 'Integração bancária (CNAB)'] },
      { name: 'Qualidade', items: ['Debug', 'Suporte técnico', 'Código limpo'] },
    ],
    contactKicker: 'CONTATO',
    contactTitle: 'Vamos conversar!',
    contactDesc: 'Aberta a novas oportunidades, colaborações e um bom papo sobre tecnologia. Me encontre em qualquer um desses lugares.',
    footer: 'Yasmin Inturn · © 2026',
  },
  en: {
    navHome: 'Home', navAbout: 'About', navContact: 'Contact',
    heroKicker: 'BACK-END DEVELOPER',
    heroRole: 'Back-end Developer',
    heroDesc: 'Analytical and creative profile, bringing together cloud computing, automation and data in software engineering — with TOTVS Protheus ERP customization, Python automation and SQL.',
    heroCta1: 'ABOUT ME', heroCta2: 'CONTACT',
    codeComment: 'open to new challenges :)',
    stackLabel: 'MAIN STACK',
    creatorKicker: 'CONTENT CREATOR',
    creatorDesc: 'I make educational and comedy videos about programming ;)',
    aboutSubtitle: 'Back-end Developer · Content Creator',
    languages: 'Native Portuguese · Advanced English',
    introLabel: 'INTRODUCTION',
    intro1: 'Back-end Developer with an analytical and creative profile. I value collaboration and innovative approaches that bring together cloud computing, automation and data in software engineering.',
    intro2: 'My experience includes TOTVS Protheus ERP customization, automation with Python and Selenium, and SQL tables. I am proactive in exploring new technologies, always focused on development best practices (Git/GitHub).',
    currentLabel: 'CURRENT ROLE',
    lrxRole: 'AdvPL Developer',
    lrxPeriod: 'APR 2026 — PRESENT',
    remote: 'Remote',
    lrxBullets: [
      'Development and maintenance of Protheus ERP customizations using ADVPL and SQL',
      'Handling technical tickets, customer support and debugging existing routines',
      'Banking integrations (CNAB and similar) between systems',
      'Clean code, clean architecture and version control (Git) best practices',
    ],
    eduLabel: 'EDUCATION',
    eduCourse: 'Associate Degree (CST) — Internet Systems',
    volLabel: 'VOLUNTEERING',
    volRole: 'Support · Science & technology',
    volPeriod: 'FEB 2026 — PRESENT',
    volDesc: 'Creating educational content and providing technical support to community members, helping organize server events. Today we are over 20k developers!',
    volCta: 'Join the server',
    skillsLabel: 'TECHNICAL EXPERTISE',
    skillGroups: [
      { name: 'Languages', items: ['AdvPL', 'SQL', 'Python', 'JavaScript'] },
      { name: 'ERP & Tools', items: ['TOTVS Protheus', 'TDS VSCode', 'Git', 'GitHub'] },
      { name: 'Automation & Integrations', items: ['Selenium', "API's", 'Banking integration (CNAB)'] },
      { name: 'Quality', items: ['Debugging', 'Tech support', 'Clean code'] },
    ],
    contactKicker: 'CONTACT',
    contactTitle: "Let's talk!",
    contactDesc: 'Open to new opportunities, collaborations and a good chat about tech. Find me in any of these places.',
    footer: 'Yasmin Inturn · © 2026',
  },
};

const state = {
  view: 'home',
  theme: safeGet('yi-theme', 'light'),
  lang: safeGet('yi-lang', 'pt'),
};

function safeGet(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) {}
}

function setView(view) {
  state.view = view;
  render();
  window.scrollTo(0, 0);
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  safeSet('yi-theme', state.theme);
  render();
}

function toggleLang() {
  state.lang = state.lang === 'pt' ? 'en' : 'pt';
  safeSet('yi-lang', state.lang);
  document.documentElement.lang = state.lang;
  render();
}

function renderMarquee() {
  const track = document.getElementById('marquee-track');
  const items = [...STACK_ITEMS, ...STACK_ITEMS];
  track.innerHTML = items.map(item => `<span>${item}</span>`).join('');
}

function renderLists(t) {
  const bullets = document.getElementById('lrx-bullets');
  bullets.innerHTML = t.lrxBullets.map(b => `<li>${b}</li>`).join('');

  const skillsGrid = document.getElementById('skills-grid');
  skillsGrid.innerHTML = t.skillGroups.map(g => `
    <div class="skill-group">
      <div class="name">${g.name}</div>
      <div class="items">${g.items.map(it => `<span>${it}</span>`).join('')}</div>
    </div>
  `).join('');
}

function render() {
  document.documentElement.dataset.pfTheme = state.theme;
  document.getElementById('theme-toggle').textContent = state.theme === 'light' ? '☾' : '☀';
  document.getElementById('lang-toggle').textContent = state.lang === 'pt' ? 'EN' : 'PT';

  document.querySelectorAll('[data-view]').forEach(btn => {
    if (btn.tagName === 'BUTTON' && btn.closest('.site-nav')) {
      btn.dataset.active = String(btn.dataset.view === state.view);
    }
  });

  ['home', 'about', 'contact'].forEach(v => {
    document.getElementById(`view-${v}`).classList.toggle('active', v === state.view);
  });

  const t = T[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  renderLists(t);
}

document.getElementById('go-home-brand').addEventListener('click', () => setView('home'));
document.querySelectorAll('nav.site-nav [data-view]').forEach(btn => {
  btn.addEventListener('click', () => setView(btn.dataset.view));
});
document.querySelectorAll('.hero-cta [data-view]').forEach(btn => {
  btn.addEventListener('click', () => setView(btn.dataset.view));
});
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
document.getElementById('lang-toggle').addEventListener('click', toggleLang);

renderMarquee();
document.documentElement.lang = state.lang;
render();