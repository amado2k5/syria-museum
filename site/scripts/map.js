// The map: it lays the points of a land on the drawing of the page. The drawing and the lists stand without it.
const root = document.documentElement;
const box = document.getElementById('map');
const line = document.getElementById('map-status');
const choose = document.getElementById('land');
const S = JSON.parse(box.dataset.strings);
const fill = (text, ...args) => text.replace(/\{(\d)\}/g, (_m, i) => String(args[Number(i)]));
let file;

const landName = (slug) => { const o = [...choose.options].find((x) => x.value === slug); return slug && o ? o.textContent.replace(/^The /, 'the ') : S.whole; };

function paint(slug) {
  const country = box.querySelector('.country');
  country.querySelector('.points')?.remove();
  country.toggleAttribute('data-pointed', true);
  const points = file.points.filter((p) => !slug || p[2] === slug);
  const list = document.createElement('ul');
  list.className = 'points';
  // With very many points the names would cover the drawing: then only the points of one land have them.
  if (points.length > 40) list.dataset.many = '';
  for (const [label, url, , x, y] of points) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = url;
    a.append(Object.assign(document.createElement('span'), { textContent: label }));
    li.style.left = `${(x / file.width) * 100}%`;
    li.style.top = `${(y / file.height) * 100}%`;
    li.append(a);
    list.append(li);
  }
  if (points.length) country.append(list);
  line.textContent = points.length ? fill(points.length === 1 ? S.one : S.many, points.length, landName(slug)) : S.none;
  root.toggleAttribute('data-empty', !points.length);
  root.setAttribute('data-answered', '');
}

const landOf = () => { const slug = location.hash.slice(1); return [...choose.options].some((o) => o.value === slug) ? slug : ''; };
async function start() {
  file = await fetch('/search/map.json').then((r) => (r.ok ? r.json() : null)).catch(() => null);
  if (!file) { line.textContent = S.failed; root.setAttribute('data-answered', ''); return; }
  document.querySelector('[data-map-tools]').hidden = false;
  choose.value = landOf();
  paint(choose.value);
  choose.addEventListener('change', () => { history.replaceState(null, '', choose.value ? `#${choose.value}` : location.pathname); paint(choose.value); });
  addEventListener('hashchange', () => { choose.value = landOf(); paint(choose.value); });
}
start();
