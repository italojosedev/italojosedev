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
  'hero.status': 'Currently building <a href="https://gamelo.com.br" target="_blank" rel="noopener"><b>Gamelo</b></a>',
  'quote.text': 'Make it work, make it right, make it fast.',
  'projects.title': 'projects',
  'projects.all': 'View GitHub',
  'tag.realtime': 'Real-time',
  'p.gamelo': 'Interactive live-stream game platform: viewers play through chat and gifts on TikTok, Twitch, YouTube and Kick.',
  'p.sdk': 'Open-source SDK and CLI for building live games: deduplicated comments and gifts, TikTok combos resolved, round and timer control built in.',
  'p.slotkit': 'A system for building slot games compatible with Stake Engine, from payout math to game configuration.',
  'p.building': 'In progress',
  'p.site': 'Visit site',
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
  splitQuote();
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


/* =========================================================
   Citação: quadro desenhado à mão guiado pela rolagem
   ========================================================= */
const NS = 'http://www.w3.org/2000/svg';
const qs = $('#qs');
const qBoard = $('#q-board');
const qText = $('#q-text');
const qFrame = $('#q-frame');
const qAuthor = $('#q-author');
const QUOTE_KEYS = ['funcionar,', 'certo,', 'rápido.', 'work,', 'right,', 'fast.'];
// janelas de revelação das palavras de cada trecho
const WORD_WIN = [[0.10, 0.20], [0.38, 0.46], [0.64, 0.72]];
let qWords = [];

function splitQuote() {
  if (!qText) return;
  const txt = qText.textContent.trim();
  qText.setAttribute('aria-label', txt);
  let seg = 0;
  qWords = txt.split(/\s+/).map((w) => {
    const key = QUOTE_KEYS.includes(w);
    const item = { w, key, seg };
    if (key) seg += 1;
    return item;
  });
  qText.innerHTML = qWords.map((o) => `<span class="w${o.key ? ' k' : ''}" aria-hidden="true">${o.w}</span>`).join(' ');
  qWords.forEach((o, i) => { o.el = qText.children[i]; });
  // posição de cada palavra dentro do seu trecho
  [0, 1, 2].forEach((sg) => {
    const list = qWords.filter((o) => o.seg === Math.min(sg, 2));
    list.forEach((o, i) => { o.t = (i + 1) / list.length; });
  });
  qWords.forEach((o) => { if (o.seg > 2) { o.seg = 2; o.t = 1; } });
  if (typeof renderQuote === 'function' && qStrokes.length) renderQuote(qCur);
}

// traço "à mão" com semente fixa (sempre o mesmo desenho)
let qSeed = 11;
const qRnd = () => { qSeed = (qSeed * 9301 + 49297) % 233280; return qSeed / 233280 - 0.5; };
const roughLine = (x1, y1, x2, y2, j = 2) => {
  const mx = (x1 + x2) / 2 + qRnd() * j * 2; const my = (y1 + y2) / 2 + qRnd() * j * 2;
  return `M${(x1 + qRnd() * j).toFixed(1)} ${(y1 + qRnd() * j).toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${(x2 + qRnd() * j).toFixed(1)} ${(y2 + qRnd() * j).toFixed(1)}`;
};
const roughRect = (x, y, w, h) => [
  roughLine(x - 4, y, x + w + 4, y), roughLine(x + w, y - 4, x + w, y + h + 4),
  roughLine(x + w + 4, y + h, x - 4, y + h), roughLine(x, y + h + 4, x, y - 4),
];
const arrow = (x1, x2, y) => `${roughLine(x1, y, x2, y, 1.2)} M${x2 - 8} ${y - 7} L${x2 + 1} ${y} L${x2 - 8} ${y + 7}`;

const qStrokes = [];
let qPen;
function qAdd(d, cls, a, b) {
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', d); p.setAttribute('class', `ln ${cls}`);
  qBoard.insertBefore(p, qPen);
  const L = p.getTotalLength();
  p.style.strokeDasharray = `${L} ${L}`; p.style.strokeDashoffset = L;
  qStrokes.push({ el: p, L, a, b });
}
// distribui vários traços dentro de uma janela [a, b]
function qGroup(ds, cls, a, b) {
  const step = (b - a) / ds.length;
  ds.forEach((d, i) => qAdd(d, cls, a + step * i, a + step * (i + 1)));
}
function qWrite(txt, x, y, a, b) {
  const t = document.createElementNS(NS, 'text');
  t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('class', 'hand');
  t.textContent = txt;
  const cp = document.createElementNS(NS, 'clipPath'); cp.id = 'q-clip';
  const r = document.createElementNS(NS, 'rect'); r.setAttribute('height', 60); r.setAttribute('width', 0);
  cp.appendChild(r);
  qBoard.insertBefore(cp, qPen); qBoard.insertBefore(t, qPen);
  t.setAttribute('clip-path', 'url(#q-clip)');
  qStrokes.push({ text: t, rect: r, x, y, a, b });
}

function buildBoard() {
  if (!qBoard) return;
  qPen = document.createElementNS(NS, 'g');
  qPen.setAttribute('class', 'pen');
  qPen.innerHTML = '<g transform="scale(.72) rotate(35)"><rect x="-5" y="-58" width="10" height="44" rx="2" fill="#3A3F48" stroke="#ABB2BF" stroke-width="1.2"/><rect x="-5" y="-64" width="10" height="9" rx="2" fill="#00FFC3"/><path d="M-5 -14 L5 -14 L2 -3 L-2 -3 Z" fill="#ABB2BF"/><path d="M-2 -3 L2 -3 L0 0 Z" fill="#00FFC3"/></g>';
  qPen.style.opacity = 0;
  qBoard.appendChild(qPen);
  // 1. faça funcionar: duas caixas, ligação torta, ✓
  qGroup(roughRect(30, 38, 54, 42), '', 0.12, 0.17);
  qGroup(roughRect(166, 38, 54, 42), '', 0.17, 0.22);
  qAdd('M84 59 C96 26 104 92 114 59 S128 26 138 82 S154 44 166 59', '', 0.22, 0.31);
  qAdd('M174 108 L186 122 L210 94', 'g', 0.31, 0.36);
  // 2. faça certo: seta, caixas com ligação reta, ✓✓✓
  qAdd(arrow(236, 262, 59), 'dim', 0.40, 0.43);
  qGroup(roughRect(276, 38, 54, 42), '', 0.43, 0.47);
  qGroup(roughRect(404, 38, 54, 42), '', 0.47, 0.51);
  qAdd('M330 59 L404 59', 'g', 0.51, 0.55);
  qGroup(['M320 110 L326 117 L338 103', 'M354 110 L360 117 L372 103', 'M388 110 L394 117 L406 103'], 'g', 0.55, 0.62);
  // 3. faça rápido: seta, linhas de velocidade, cronômetro, 1200ms → 80ms
  qAdd(arrow(478, 504, 59), 'dim', 0.66, 0.69);
  qAdd('M614 62 m-34 0 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0', '', 0.69, 0.75);
  qAdd('M608 20 L620 20 M614 20 L614 28', '', 0.75, 0.77);
  qAdd('M614 62 L636 46', 'g', 0.77, 0.79);
  qGroup(['M546 48 L566 48', 'M540 62 L562 62', 'M548 76 L568 76'], 'dim', 0.79, 0.82);
  qWrite('1200ms → 80ms', 536, 136, 0.82, 0.88);
}

const qClamp = (v) => Math.max(0, Math.min(1, v));
function renderQuote(p) {
  if (!qFrame) return;
  // moldura e aspas
  const f = qClamp(p / 0.1);
  qFrame.style.setProperty('--ea', qClamp(f * 4));
  qFrame.style.setProperty('--eb', qClamp(f * 4 - 1));
  qFrame.style.setProperty('--ec', qClamp(f * 4 - 2));
  qFrame.style.setProperty('--ed', qClamp(f * 4 - 3));
  qFrame.style.setProperty('--em', p > 0.04 ? 1 : 0);
  // palavras
  qWords.forEach((o) => {
    const [a, b] = WORD_WIN[o.seg];
    o.el.classList.toggle('on', p >= a + (b - a) * o.t - 0.001 && p > 0);
    o.el.classList.toggle('done', o.key && p >= 0.95);
  });
  // desenhos
  let penPt = null;
  qStrokes.forEach((s) => {
    const k = qClamp((p - s.a) / (s.b - s.a));
    if (s.el) {
      s.el.style.strokeDashoffset = s.L * (1 - k);
      if (k > 0 && k < 1) { const pt = s.el.getPointAtLength(s.L * k); penPt = [pt.x, pt.y]; }
    } else {
      const bb = s.text.getBBox();
      s.rect.setAttribute('x', bb.x - 2); s.rect.setAttribute('y', bb.y - 8);
      s.rect.setAttribute('width', (bb.width + 6) * k);
      if (k > 0 && k < 1) penPt = [bb.x + (bb.width + 6) * k, s.y - bb.height * 0.35 + Math.sin(k * 30) * bb.height * 0.2];
    }
  });
  if (penPt) qPen.setAttribute('transform', `translate(${penPt[0].toFixed(1)} ${penPt[1].toFixed(1)})`);
  qPen.style.opacity = (p > 0.12 && p < 0.89) ? 1 : 0;
  qAuthor.classList.toggle('on', p >= 0.9);
}

let qTarget = 0; let qCur = 0; let qRaf = 0;
function quoteProgress() {
  if (reduceMotion) return 1;
  const r = qs.getBoundingClientRect();
  const pinH = innerHeight - 72;
  const start = pinH * 0.35; // começa um pouco antes de fixar
  return qClamp((72 + start - r.top) / (qs.offsetHeight - pinH + start));
}
function quoteLoop() {
  qCur += (qTarget - qCur) * 0.14;
  if (Math.abs(qTarget - qCur) < 0.0008) qCur = qTarget;
  renderQuote(qCur);
  qRaf = qCur !== qTarget ? requestAnimationFrame(quoteLoop) : 0;
}
function onQuoteScroll() {
  qTarget = quoteProgress();
  if (!qRaf) qRaf = requestAnimationFrame(quoteLoop);
}
if (qs) {
  buildBoard();
  addEventListener('scroll', onQuoteScroll, { passive: true });
  addEventListener('resize', onQuoteScroll);
  document.fonts?.ready.then(() => renderQuote(qCur));
}

/* ---------- start ---------- */
applyLang(lang, { animate: true });
onScroll();
if (qs) { qTarget = qCur = quoteProgress(); renderQuote(qCur); }
requestAnimationFrame(() => {
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
});
