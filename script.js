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
const io = new IntersectionObserver((es) => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* static sections */
$('#helpCards').innerHTML = HELP.map(([t, d]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('');
$('#toolGroups').innerHTML = Object.entries(TOOLS).map(([g, items]) =>
  `<div><h3>${esc(g)}</h3><div class="chips">${items.map(i => `<span>${esc(i)}</span>`).join('')}</div></div>`).join('');
const timeline = (list) => list.map(x => `<div class="item"><h3>${esc(x.title)}</h3>
  <div>${x.org ? `<span class="org">${esc(x.org)}</span> <span class="when">· ${esc(x.when)}</span>` : `<span class="when">${esc(x.when)}</span>`}</div>
  ${x.text ? `<p>${esc(x.text)}</p>` : ''}</div>`).join('');
$('#expList').innerHTML = timeline(EXPERIENCE);
$('#eduList').innerHTML = timeline(EDUCATION);
$('#credList').innerHTML = CREDENTIALS.map(c => `<div class="card">
  <div class="meta"><span class="tag">${esc(c.org)}</span><span>${esc(c.when)}</span></div>
  <h3>${esc(c.title)}</h3>
  ${c.id ? `<p>Credential ID ${esc(c.id)}</p>` : ''}
  ${c.url ? `<div class="links"><a href="${esc(c.url)}" target="_blank" rel="noopener">Show credential</a></div>` : ''}</div>`).join('');

/* projects */
const HIDE = new Set(['Personal-website', USER]);
let repos = [], lang = 'All', q = '';

function cardHTML(r, i) {
  return `<article class="card" style="animation-delay:${i * 35}ms">
    <div class="meta"><span class="tag">${esc(r.language || 'Code')}</span>
      <span>${r.pushed_at ? new Date(r.pushed_at).toLocaleDateString('en', { month: 'short', year: 'numeric' }) : ''}</span></div>
    <h3>${esc(r.name.replace(/[-_]/g, ' '))}</h3>
    <p>${r.description ? esc(r.description) : 'Source code and notes on GitHub.'}</p>
    <div class="links"><a href="${esc(r.html_url)}" target="_blank" rel="noopener">Code</a>
      ${r.homepage ? `<a href="${esc(r.homepage)}" target="_blank" rel="noopener">Live demo</a>` : ''}</div></article>`;
}

function render() {
  const match = (r) => (lang === 'All' || r.language === lang) &&
    (r.name + ' ' + (r.description || '')).toLowerCase().includes(q);
  const list = repos.filter(match);
  const feat = list.filter(r => FEATURED.includes(r.name))
    .sort((a, b) => FEATURED.indexOf(a.name) - FEATURED.indexOf(b.name));
  const rest = list.filter(r => !FEATURED.includes(r.name));
  $('#featured').innerHTML = feat.map(cardHTML).join('') || '<p class="empty">No featured match.</p>';
  $('#archive').innerHTML = rest.map(cardHTML).join('') || '<p class="empty">No archive match.</p>';
}

function setRepos(list) {
  const curated = Object.fromEntries(FALLBACK.map(r => [r.name, r]));
  repos = list.filter(r => !r.fork && !HIDE.has(r.name)).map(r => {
    const c = curated[r.name] || {};
    return { ...r, description: c.description || r.description, homepage: c.homepage || r.homepage };
  });
  const langs = ['All', ...new Set(repos.map(r => r.language).filter(Boolean))];
  $('#filters').innerHTML = langs.map(l => `<button data-l="${esc(l)}" class="${l === lang ? 'on' : ''}">${esc(l)}</button>`).join('');
  render();
}
$('#filters').onclick = (e) => {
  if (!e.target.dataset.l) return;
  lang = e.target.dataset.l;
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
  render();
};
$('#search').oninput = (e) => { q = e.target.value.trim().toLowerCase(); render(); };

setRepos(FALLBACK);
fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`)
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(setRepos)
  .catch(() => {});
