/* =========================================================
   Configuração: preencha para exibir e-mail no site
   ========================================================= */
const CONFIG = {
  email: '', // ex.: 'voce@email.com' (vazio = não aparece)
};

/* =========================================================
   Textos em inglês (o português está no próprio HTML)
   ========================================================= */
const EN = {
  'nav.home': 'home',
  'nav.works': 'works',
  'nav.about': 'about-me',
  'nav.contacts': 'contacts',
  'hero.title': 'Ítalo is a <em>backend</em> and <em>full-stack</em> software engineer',
  'hero.lead': 'I design and scale serverless architectures, data pipelines and high-concurrency systems with Python, Node.js, TypeScript and AWS.',
  'hero.cta': "Let's talk!!",
  'hero.cta2': 'See projects',
  'hero.status': 'Currently building <b>Gamelo</b>',
  'quote.text': 'Make it work, make it right, make it fast.',
  'projects.title': 'projects',
  'projects.all': 'View GitHub',
  'tag.realtime': 'Real-time',
  'p.gamelo': 'Interactive live-stream game platform: viewers play through chat and gifts on TikTok, Twitch, YouTube and Kick.',
  'p.sdk': 'Open-source SDK and CLI for building live games: deduplicated comments and gifts, TikTok combos resolved, round and timer control built in.',
  'p.slotkit': 'A system for building slot games compatible with Stake Engine, from payout math to game configuration.',
  'p.building': 'In progress',
  'cases.title': 'where-i-have-worked',
  'c1.t': 'Mystery Box in iGaming',
  'c1.d': 'Loot box and rewards modules with probability algorithms, built for data integrity and performance.',
  'c2.t': 'Fintech and compliance',
  'c2.d': 'Financial systems and compliance automation: complex business rules turned into testable flows.',
  'c3.t': 'Prediction markets',
  'c3.d': 'High-concurrency backends ready for real traffic spikes.',
  'c4.t': 'Legacy migration',
  'c4.d': 'Adonis v4 to v6 migration with Clean Architecture, without stopping the product.',
  'c5.t': 'AI agents',
  'c5.d': 'WhatsApp support agents integrated with business APIs.',
  'c6.t': 'Web performance',
  'c6.d': 'Next.js front-ends tuned for Core Web Vitals (LCP) with edge caching.',
  'skills.title': 'skills',
  'sk.lang': 'Languages',
  'sk.data': 'Data',
  'sk.pipes': 'Pipelines',
  'sk.arch': 'Architecture',
  'sk.ai': 'AI & automation',
  'sk.agents': 'LLM-agents',
  'about.title': 'about-me',
  'about.hi': "Hi, I'm Ítalo!",
  'about.p1': "I've been a software engineer for over 6 years, taking products from zero to production across fintech, compliance automation, prediction markets, iGaming and AI-driven microservices.",
  'about.p2': 'My job is turning complex business rules into software that is resilient, testable and easy to maintain. I work with Clean Architecture, DDD and SOLID every day, testing from the start so I can ship safely in high-traffic environments.',
  'about.p3': 'Beyond code, I think in product terms: I model data carefully, remove performance bottlenecks and build critical integrations ready for real load.',
  'about.cta': 'View LinkedIn',
  'facts.title': 'how-i-work',
  'f1': 'I model the data before writing the first route',
  'f2': 'Tests are part of the delivery',
  'f3': 'I measure the bottleneck before optimizing',
  'f4': 'Critical integrations are born ready for real load',
  'f5': "Documented code that won't need a rewrite in six months",
  'contacts.title': 'contacts',
  'contacts.text': "I'm open to backend and full-stack engineering roles, on-site or remote. If you have a role or a technical challenge in mind, reach out.",
  'contacts.box': 'Message me here',
  'footer.role': 'Backend and full-stack software engineer',
  'footer.media': 'Media',
  'footer.made': 'Made by Ítalo José',
};

const TERMINAL = {
  pt: [
    ['whoami', 'italo-jose, engenheiro de software'],
    ['cat experiencia.txt', '6+ anos levando produtos do zero à produção'],
    ['ls stack/', 'python/  node/  typescript/  php/  aws/  docker/'],
    ['cat agora.txt', 'construindo a Gamelo: jogos para lives'],
    ['echo $STATUS', 'aberto a novas vagas'],
  ],
  en: [
    ['whoami', 'italo-jose, software engineer'],
    ['cat experience.txt', '6+ years taking products from zero to production'],
    ['ls stack/', 'python/  node/  typescript/  php/  aws/  docker/'],
    ['cat now.txt', 'building Gamelo: games for live streams'],
    ['echo $STATUS', 'open to new roles'],
  ],
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- idioma ---------- */
const PT = {};
$$('[data-i18n]').forEach((el) => { PT[el.dataset.i18n] = el.textContent; });
$$('[data-i18n-html]').forEach((el) => { PT[el.dataset.i18nHtml] = el.innerHTML; });

function storedLang() {
  try { return localStorage.getItem('lang'); } catch { return null; }
}
function saveLang(l) {
  try { localStorage.setItem('lang', l); } catch { /* sem storage */ }
}

let lang = storedLang()
  || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');

function applyLang(l, { animate = false } = {}) {
  lang = l;
  const dict = l === 'en' ? EN : PT;
  document.documentElement.lang = l === 'en' ? 'en' : 'pt-BR';
  $$('[data-i18n]').forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.textContent = v; });
  $$('[data-i18n-html]').forEach((el) => {
    const v = dict[el.dataset.i18nHtml];
    if (v == null) return;
    el.innerHTML = v;
    if (el.classList.contains('js-type')) typeTitle(el, animate);
  });
  $('.lang__current').textContent = l.toUpperCase();
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.lang === l)));
  document.title = l === 'en'
    ? 'Ítalo José | Backend & Full-Stack Software Engineer'
    : 'Ítalo José | Engenheiro de Software Backend & Full-Stack';
  runTerminal();
}

$$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  saveLang(b.dataset.lang);
  applyLang(b.dataset.lang, { animate: true });
  closeLang();
  closeMenu();
}));

const langEl = $('.lang');
const langBtn = $('.lang__btn');
function closeLang() { langEl.classList.remove('is-open'); langBtn.setAttribute('aria-expanded', 'false'); }
langBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = !langEl.classList.contains('is-open');
  langEl.classList.toggle('is-open', open);
  langBtn.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', closeLang);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLang(); closeMenu(); } });

/* ---------- título digitado ---------- */
let typeTimer;
function typeTitle(el, animate) {
  clearTimeout(typeTimer);
  if (reduceMotion || !animate) return;
  const chars = [];
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        [...n.textContent].forEach((c) => {
          const s = document.createElement('span');
          s.className = 'ch';
          s.textContent = c;
          frag.appendChild(s);
          chars.push(s);
        });
        n.replaceWith(frag);
      } else walk(n);
    });
  };
  walk(el);
  const caret = document.createElement('span');
  caret.className = 'type-caret';
  caret.setAttribute('aria-hidden', 'true');
  el.appendChild(caret);
  el.setAttribute('aria-label', el.textContent);
  let i = 0;
  const step = () => {
    if (i < chars.length) {
      chars[i].classList.add('on');
      chars[i].after(caret);
      i += 1;
      typeTimer = setTimeout(step, chars[i - 1].textContent === ' ' ? 20 : 34 + Math.random() * 30);
    }
  };
  typeTimer = setTimeout(step, 350);
}

/* ---------- terminal ---------- */
let termRun = 0;
let termStarted = false;
const termEl = $('.js-terminal');
function runTerminal() {
  if (!termStarted) return;
  const run = ++termRun;
  const lines = TERMINAL[lang] || TERMINAL.pt;
  termEl.textContent = '';
  if (reduceMotion) {
    termEl.innerHTML = lines.map(([c, o]) => `<span class="prompt">$</span> <span class="cmd">${c}</span>\n${o}`).join('\n') + '\n<span class="prompt">$</span> <span class="cur"></span>';
    return;
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  (async () => {
    for (const [cmd, out] of lines) {
      if (run !== termRun) return;
      const p = document.createElement('span'); p.className = 'prompt'; p.textContent = '$ ';
      const c = document.createElement('span'); c.className = 'cmd';
      const cur = document.createElement('span'); cur.className = 'cur';
      termEl.append(p, c, cur);
      for (const ch of cmd) {
        if (run !== termRun) return;
        c.textContent += ch;
        await wait(45 + Math.random() * 40);
      }
      await wait(260);
      cur.remove();
      termEl.append(`\n${out}\n`);
      await wait(420);
    }
    if (run !== termRun) return;
    const p = document.createElement('span'); p.className = 'prompt'; p.textContent = '$ ';
    const cur = document.createElement('span'); cur.className = 'cur';
    termEl.append(p, cur);
  })();
}

/* ---------- reveal ao rolar ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    if (el === termEl.parentElement && !termStarted) { termStarted = true; runTerminal(); }
    el.classList.add('is-in');
    io.unobserve(el);
    if (el.style.transitionDelay) {
      setTimeout(() => { el.style.transitionDelay = ''; }, 1200);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

// escalonamento por grupo
['.cards', '.cases', '.skills__grid', '.facts'].forEach((sel) => {
  $$(sel).forEach((group) => {
    $$('.reveal', group).forEach((el, i) => { el.style.transitionDelay = `${i * 0.08}s`; });
  });
});
$$('.reveal, .section__head').forEach((el) => io.observe(el));

/* ---------- header, progresso e nav ativa ---------- */
const header = $('.header');
const bar = $('.progress span');
const navLinks = $$('.nav__link');
const sections = navLinks.map((a) => $(a.getAttribute('href')));
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
  header.classList.toggle('is-scrolled', y > 8);
  let current = 0;
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  if (y + innerHeight >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
  navLinks.forEach((a, i) => a.classList.toggle('is-active', i === current));
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* ---------- parallax suave com o mouse ---------- */
if (!reduceMotion && matchMedia('(pointer: fine)').matches) {
  const layers = $$('[data-depth]');
  let mx = 0; let my = 0; let raf = 0;
  addEventListener('mousemove', (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = e.clientY / innerHeight - 0.5;
    if (!raf) raf = requestAnimationFrame(() => {
      layers.forEach((l) => {
        const d = Number(l.dataset.depth);
        const base = l.getAttribute('data-base') ?? (l.getAttribute('transform') || '');
        if (!l.hasAttribute('data-base')) l.setAttribute('data-base', base);
        if (l instanceof SVGGElement) l.setAttribute('transform', `${base} translate(${(mx * d).toFixed(2)} ${(my * d).toFixed(2)})`);
        else l.style.transform = `translate(${mx * d}px, ${my * d}px)`;
      });
      raf = 0;
    });
  });
}

/* ---------- menu mobile ---------- */
const burger = $('.burger');
const menu = $('.mobile-menu');
function closeMenu() {
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
burger.addEventListener('click', () => {
  const open = !menu.classList.contains('is-open');
  menu.classList.toggle('is-open', open);
  menu.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});
$$('.mobile-menu a').forEach((a) => a.addEventListener('click', closeMenu));

/* ---------- e-mail opcional e ano ---------- */
if (CONFIG.email) {
  $$('.js-email-link').forEach((a) => { a.href = `mailto:${CONFIG.email}`; a.hidden = false; });
  $$('.js-email-text span').forEach((s) => { s.textContent = CONFIG.email; });
  $$('.js-email-text-plain').forEach((s) => { s.textContent = CONFIG.email; });
}
$$('.js-year').forEach((s) => { s.textContent = new Date().getFullYear(); });

/* ---------- start ---------- */
applyLang(lang, { animate: true });
onScroll();
requestAnimationFrame(() => {
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
});
