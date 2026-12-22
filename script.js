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

/* static sections */
$('#helpCards').innerHTML = HELP.map(([t, d]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('');
const toolCount = Object.values(TOOLS).reduce((n, l) => n + l.length, 0);
$('#toolsSub').textContent = `${toolCount} tools and methods behind the work, grouped into ${Object.keys(TOOLS).length} areas, from languages to delivery.`;
$('#toolGroups').innerHTML = Object.entries(TOOLS).map(([g, items]) =>
  `<div><h3>${esc(g)} <span>${items.length}</span></h3><div class="chips">${items.map(i => `<span>${esc(i)}</span>`).join('')}</div></div>`).join('');
const timeline = (list) => list.map(x => `<div class="item"><h3>${esc(x.title)}</h3>
  <div>${x.org ? `<span class="org">${esc(x.org)}</span> <span class="when">· ${esc(x.when)}</span>` : `<span class="when">${esc(x.when)}</span>`}</div>
  ${x.text ? `<p>${esc(x.text)}</p>` : ''}</div>`).join('');
$('#expList').innerHTML = timeline(EXPERIENCE);
$('#eduList').innerHTML = timeline(EDUCATION);
$('#langList').innerHTML = LANGUAGES.map(([l, lv]) => `<span><b>${esc(l)}</b> ${esc(lv)}</span>`).join('');
$('#credList').innerHTML = CREDENTIALS.map(c => `<div class="card">
  <div class="meta"><span class="tag">${esc(c.org)}</span><span>${esc(c.when)}</span></div>
  <h3>${esc(c.title)}</h3>
  ${c.id ? `<p>Credential ID ${esc(c.id)}</p>` : ''}
  ${c.url ? `<div class="links"><a href="${esc(c.url)}" target="_blank" rel="noopener">Show credential</a></div>` : ''}</div>`).join('');

/* projects */
let gh = [], cat = 'All', q = '';
const curated = new Set(PROJECTS.map(p => p.repo));
const ghUrl = (name) => `https://github.com/${USER}/${name}`;

function projectCard(p, i) {
  return `<article class="project" style="animation-delay:${i * 40}ms">
    <div class="meta"><span class="tag">${esc(p.cat)}</span></div>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.summary)}</p>
    ${p.stats && p.stats.length ? `<dl class="stats">${p.stats.map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>` : ''}
    <details><summary>How I built it</summary>
      <ul>${p.built.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
      <div class="chips small">${p.tools.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    </details>
    <div class="links"><a href="${ghUrl(p.repo)}" target="_blank" rel="noopener">GitHub</a>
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
  const list = PROJECTS.filter(p => (cat === 'All' || p.cat === cat) &&
    hit([p.title, p.summary, p.cat, p.tools.join(' '), p.built.join(' ')].join(' ')));
  const rest = cat === 'All' ? gh.filter(r => hit(r.name + ' ' + (r.description || ''))) : [];
  const n = list.length + rest.length;
  $('#count').textContent = `${n} project${n === 1 ? '' : 's'}`;
  $('#featured').innerHTML = list.map(projectCard).join('') || '<p class="empty">No projects match. Try another word or clear the filters.</p>';
  $('#archiveHead').hidden = $('#archive').hidden = !rest.length;
  $('#archive').innerHTML = rest.map(archiveCard).join('');
}

$('#filters').innerHTML = ['All', ...CATEGORIES].map(c => `<button data-c="${esc(c)}" class="${c === cat ? 'on' : ''}">${esc(c)}</button>`).join('');
$('#filters').onclick = (e) => {
  if (!e.target.dataset.c) return;
  cat = e.target.dataset.c;
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b.dataset.c === cat));
  render();
};
$('#search').oninput = (e) => { q = e.target.value.trim().toLowerCase(); render(); };
$('#clear').onclick = () => { q = ''; cat = 'All'; $('#search').value = ''; document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b.dataset.c === 'All')); render(); };

render();
fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`)
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(data => {
    gh = data.filter(r => !r.fork && !HIDE.includes(r.name) && !curated.has(r.name));
    render();
  })
  .catch(() => {});
