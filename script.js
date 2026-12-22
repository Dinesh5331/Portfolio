const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* theme + accent */
const mq = matchMedia('(prefers-color-scheme: dark)');
function applyTheme(t) {
  root.dataset.theme = t === 'system' ? (mq.matches ? 'dark' : 'light') : t;
  document.querySelectorAll('#themeSeg button').forEach(b => b.classList.toggle('on', b.dataset.theme === t));
  localStorage.setItem('theme', t);
}
function applyAccent(a) {
  root.dataset.color = a;
  document.querySelectorAll('#swatches button').forEach(b => b.classList.toggle('on', b.dataset.accent === a));
  localStorage.setItem('accent', a);
}
$('#themeSeg').onclick = (e) => e.target.dataset.theme && applyTheme(e.target.dataset.theme);
$('#swatches').onclick = (e) => e.target.dataset.accent && applyAccent(e.target.dataset.accent);
mq.onchange = () => localStorage.getItem('theme') === 'system' && applyTheme('system');
applyTheme(localStorage.getItem('theme') || 'light');
applyAccent(localStorage.getItem('accent') || 'blue');

document.addEventListener('click', (e) => {
  document.querySelectorAll('.menu[open]').forEach(m => {
    if (!m.contains(e.target) || e.target.closest('nav a')) m.removeAttribute('open');
  });
});
$('#yr').textContent = new Date().getFullYear();

/* scroll progress + reveal */
const bar = $('#progress');
addEventListener('scroll', () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100) + '%';
}, { passive: true });
const io = new IntersectionObserver((es) => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.05 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* collapsible sections: closed by default, the triangle or the title opens them */
function setSection(btn, open) {
  btn.setAttribute('aria-expanded', open);
  btn.setAttribute('aria-label', (open ? 'Collapse' : 'Expand') + btn.getAttribute('aria-label').replace(/^\w+/, ''));
  document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('collapsed', !open);
}
document.querySelectorAll('.section-toggle').forEach(btn => {
  const flip = () => setSection(btn, btn.getAttribute('aria-expanded') !== 'true');
  btn.addEventListener('click', flip);
  btn.closest('.section-title').querySelector('h2').addEventListener('click', flip);
});
function openSectionFor(el) {
  const body = el && el.closest('.section-body');
  if (body && body.classList.contains('collapsed')) setSection(document.querySelector(`[aria-controls="${body.id}"]`), true);
}
function openHash() {
  const t = location.hash && document.querySelector(location.hash);
  if (!t) return;
  const sec = t.closest('section');
  const btn = sec && sec.querySelector('.section-toggle');
  if (btn && btn.getAttribute('aria-expanded') !== 'true') setSection(btn, true);
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const t = document.querySelector(a.getAttribute('href'));
  const btn = t && t.closest('section') && t.closest('section').querySelector('.section-toggle');
  if (btn && btn.getAttribute('aria-expanded') !== 'true') setSection(btn, true);
});
addEventListener('hashchange', openHash);
openHash();

/* route line: fills as you scroll through the list, dots light up when reached */
const routes = [...document.querySelectorAll('.roles')];
function updateRoutes() {
  const vh = innerHeight;
  routes.forEach(r => {
    const box = r.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * 0.65 - box.top) / (box.height || 1)));
    r.style.setProperty('--p', p);
    r.querySelectorAll('.role').forEach(x => x.classList.toggle('reached', x.getBoundingClientRect().top < vh * 0.65));
  });
}
addEventListener('scroll', updateRoutes, { passive: true });
addEventListener('resize', updateRoutes);
setTimeout(updateRoutes, 50);

/* static sections */
$('#helpCards').innerHTML = HELP.map(([t, d]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('');
const toolCount = Object.values(TOOLS).reduce((n, l) => n + l.length, 0);
$('#toolsSub').textContent = `${toolCount} tools and methods behind the work, grouped into ${Object.keys(TOOLS).length} areas, from languages to delivery.`;
$('#toolGroups').innerHTML = Object.entries(TOOLS).map(([g, items]) =>
  `<div><h3>${esc(g)} <span>${items.length}</span></h3><div class="chips">${items.map(i => `<span>${esc(i)}</span>`).join('')}</div></div>`).join('');
const roleRow = (x) => `<article class="role" id="role-${x.id}">
  <button class="role-head" type="button" aria-expanded="false" aria-controls="role-${x.id}-body">
    <span class="logo">${esc(x.logo)}</span>
    <span class="role-main"><h3>${esc(x.title)}</h3><span class="role-org">${esc(x.org)}</span><span class="date-pill">${esc(x.when)}</span></span>
    <span class="plus" aria-hidden="true"></span></button>
  <div class="role-body" id="role-${x.id}-body"><div class="role-inner"><dl>${x.details.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div></div></article>`;
$('#expList').innerHTML = EXPERIENCE.map(roleRow).join('');
$('#eduList').innerHTML = EDUCATION.map(roleRow).join('');
$('#role-jump').innerHTML += EXPERIENCE.map(x => `<option value="role-${x.id}">${esc(x.jump)}</option>`).join('');
document.addEventListener('click', (e) => {
  const head = e.target.closest('.role-head');
  if (head) head.setAttribute('aria-expanded', head.getAttribute('aria-expanded') !== 'true');
});
$('#role-jump').onchange = (e) => {
  const el = document.getElementById(e.target.value);
  if (!el) return;
  openSectionFor(el);
  el.querySelector('.role-head').setAttribute('aria-expanded', 'true');
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  e.target.value = '';
};
$('#langList').innerHTML = LANGUAGES.map(([l, lv]) => `<span><b>${esc(l)}</b> ${esc(lv)}</span>`).join('');
$('#credList').innerHTML = CREDENTIALS.map(c => `<div class="card">
  <div class="meta"><span class="tag">${esc(c.org)}</span><span>${esc(c.when)}</span></div>
  <h3>${esc(c.title)}</h3>
  ${c.id ? `<p>Credential ID ${esc(c.id)}</p>` : ''}
  ${c.note ? `<p>${esc(c.note)}</p>` : ''}
  ${c.url ? `<div class="links"><a href="${esc(c.url)}" target="_blank" rel="noopener">Show credential</a></div>` : ''}</div>`).join('');

/* projects */
let gh = [], cat = 'All', q = '', showAll = false;
const curated = new Set(PROJECTS.map(p => p.repo).filter(Boolean));
const ghUrl = (name) => `https://github.com/${USER}/${name}`;

function projectCard(p, i) {
  return `<article class="project${p.featured ? ' featured' : ''}" style="animation-delay:${i * 40}ms">
    <div class="meta"><span class="tag">${esc(p.cat)}</span>${p.featured ? '<span class="star">★ Featured</span>' : ''}</div>
    ${p.image ? `<figure class="shot"><img src="${esc(p.image.src)}" width="${p.image.w}" height="${p.image.h}" alt="${esc(p.image.alt)}" loading="lazy" decoding="async"><figcaption>${esc(p.image.caption)}</figcaption></figure>`
      : p.flow ? `<figure class="flow"><ol aria-label="Pipeline for ${esc(p.title)}">${p.flow.map(s => `<li>${esc(s)}</li>`).join('')}</ol><figcaption>Pipeline, as described in the project README.</figcaption></figure>` : ''}
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.summary)}</p>
    ${p.stats && p.stats.length ? `<dl class="stats">${p.stats.map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>` : ''}
    <details><summary>How I built it</summary>
      <ul>${p.built.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
      <div class="chips small">${p.tools.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    </details>
    <div class="links">${p.repo || p.repoUrl ? `<a href="${p.repoUrl || ghUrl(p.repo)}" target="_blank" rel="noopener">GitHub</a>` : ''}
      ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo</a>` : ''}</div></article>`;
}
function archiveCard(r) {
  return `<article class="project mini"><div class="meta"><span class="tag">${esc(r.language || 'Code')}</span>
    <span>${r.pushed_at ? new Date(r.pushed_at).toLocaleDateString('en', { month: 'short', year: 'numeric' }) : ''}</span></div>
    <h3>${esc(r.name.replace(/[-_]/g, ' '))}</h3>
    <p>${esc(r.description || 'Source code and notes on GitHub.')}</p>
    <div class="links"><a href="${esc(r.html_url)}" target="_blank" rel="noopener">GitHub</a>
      ${r.homepage ? `<a href="${esc(r.homepage)}" target="_blank" rel="noopener">Live demo</a>` : ''}</div></article>`;
}

function render() {
  const hit = (txt) => txt.toLowerCase().includes(q);
  const filtering = q !== '' || cat !== 'All';
  const list = PROJECTS.filter(p => (cat === 'All' || p.cat === cat) &&
    hit([p.title, p.summary, p.cat, p.tools.join(' '), p.built.join(' ')].join(' ')))
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const rest = cat === 'All' ? gh.filter(r => hit(r.name + ' ' + (r.description || ''))) : [];
  const n = list.length + rest.length;
  const hidden = filtering || showAll ? 0 : list.filter(p => !p.featured).length + rest.length;
  const shown = filtering || showAll ? list : list.filter(p => p.featured);
  $('#count').textContent = filtering || showAll ? `${n} project${n === 1 ? '' : 's'}` : `${shown.length} featured of ${n} projects`;
  $('#featured').innerHTML = shown.map(projectCard).join('') || '<p class="empty">No projects match. Try another word or clear the filters.</p>';
  $('#moreWrap').hidden = !hidden;
  $('#showMore').textContent = `Show all projects (${hidden} more)`;
  const showRest = (filtering || showAll) && rest.length;
  $('#archiveHead').hidden = $('#archive').hidden = !showRest;
  $('#archive').innerHTML = showRest ? rest.map(archiveCard).join('') : '';
}

$('#filters').innerHTML = ['All', ...CATEGORIES].map(c => `<button data-c="${esc(c)}" class="${c === cat ? 'on' : ''}">${esc(c)}</button>`).join('');
$('#filters').onclick = (e) => {
  if (!e.target.dataset.c) return;
  cat = e.target.dataset.c;
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b.dataset.c === cat));
  render();
};
$('#search').oninput = (e) => { q = e.target.value.trim().toLowerCase(); render(); };
$('#showMore').onclick = () => { showAll = true; render(); };
$('#clear').onclick = () => { q = ''; cat = 'All'; showAll = false; $('#search').value = ''; document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b.dataset.c === 'All')); render(); };

render();
fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`)
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(data => {
    gh = data.filter(r => !r.fork && !HIDE.includes(r.name) && !curated.has(r.name));
    render();
  })
  .catch(() => {});

/* stagger indices for entrance animations */
function setStagger() {
  document.querySelectorAll('.chips, .cards, .projects').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--i', i)));
}
setStagger();
new MutationObserver(setStagger).observe(document.body, { childList: true, subtree: true });
