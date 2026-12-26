// The search page. A name is looked up in the small files that the build wrote, so the words of a visitor stay in the browser.
// It has three answers, each with its words: results, nothing found, and an index that did not come.
import { answer, askedIn, idKeys, idUrl, scopeOf, scriptOf, searchAddress, statusOf, within } from './search-keys.js';
import { passageUrl, snippet, textLookup } from './search-text.js';

const root = document.documentElement;
const out = document.getElementById('results');
const field = document.getElementById('q');
const line = document.getElementById('find-status');
const S = JSON.parse(out.dataset.strings);
const MOST = 50;
const kept = new Map();
let scope = '';
let turn = 0;
let wait;

const fill = (text, ...args) => text.replace(/\{(\d)\}/g, (_m, i) => String(args[Number(i)]));
function make(tag, attrs, ...inside) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs ?? {})) if (v) node.setAttribute(k, v);
  node.append(...inside);
  return node;
}
function load(url) {
  if (!kept.has(url)) kept.set(url, fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null));
  return kept.get(url);
}

async function names(q) {
  const index = await load('/search/index.json');
  if (!index) { kept.clear(); return { q, hits: [], loose: [], failed: true }; }
  const found = await answer(q, index, load, await load('/search/guides.json'));
  // A number of a museum or of a corpus is found as it is written.
  const numbered = [];
  for (const key of idKeys(q)) for (const [url, label, hint] of (await load(idUrl(key)))?.[key] ?? []) numbered.push({ url, label, name: label, hint });
  const seen = new Set(numbered.map((x) => x.url));
  const all = { q, ...found, hits: [...numbered, ...found.hits.filter((x) => !seen.has(x.url))], loose: found.loose ?? [] };
  if (numbered.length) all.short = false;
  return within(all, scope);
}
async function passages(q) {
  const index = await load('/search/text/index.json');
  if (!index?.n) return [];
  const { hits, terms } = await textLookup(q, index, load);
  const got = await Promise.all(hits.slice(0, 6).map(async (n) => (await load(passageUrl(n, index.per)))?.p[n % index.per]));
  return got.filter(Boolean).map((p) => ({ p, terms }));
}

function hitRow(hit) {
  const told = make('p', { class: 'row-name' }, make('a', { class: 'nm', href: hit.url }, hit.label));
  if (hit.name !== hit.label && !hit.label.startsWith(hit.name)) {
    const { lang, dir } = scriptOf(hit.name);
    told.append(' ', make(dir ? 'bdi' : 'span', { lang, dir }, hit.name));
  }
  return make('li', null, make('div', { class: 'row-told' }, told), make('div', { class: 'row-shown dark' }, make('p', null, hit.hint ?? '')));
}
const rows = (hits) => make('ul', { class: 'rows' }, ...hits.slice(0, MOST).map(hitRow));

function paint(found, texts) {
  const { q, hits, loose, guide } = found;
  const said = q.trim() ? statusOf({ ...found, texts: texts && { hits: texts }, done: texts !== null }, S, scope) : '';
  if (line.textContent !== said) line.textContent = said;
  out.replaceChildren();
  if (!q.trim()) return;
  if (found.failed) { out.append(make('p', null, S.failed), make('p', null, make('a', { href: '/az/place/' }, S['failed.link']))); return; }
  if (found.short) { out.append(make('p', null, S.short)); return; }
  if (guide) out.append(make('h2', null, guide[0]), make('ul', { class: 'ways' }, ...guide[1].map(([url, label]) => make('li', null, make('a', { href: url }, label)))));
  if (hits.length) {
    out.append(make('h2', null, fill(hits.length === 1 ? S.one : S.many, hits.length, found.as ?? q)));
    if (found.as) out.append(make('p', null, found.unit ? fill(S.inUnit, q, found.as, found.unit) : fill(S.untitled, q, found.as)));
    out.append(rows(hits));
    if (found.more) out.append(make('p', null, S.moreLetters));
  }
  if (loose.length) out.append(make('h2', null, hits.length ? S.similar : fill(S.similarOnly, q)), make('p', null, S.similarHelp), rows(loose));
  if (texts?.length) {
    out.append(make('h2', null, S.texts), make('ul', { class: 'passages' }, ...texts.map(({ p: [url, title, kind, heading, text], terms }) => make('li', null,
      make('p', { class: 'row-name' }, make('a', { class: 'nm', href: url }, heading ? `${title}: ${heading}` : title), ' ', make('span', { class: 'm-derived' }, kind)),
      make('p', null, ...snippet(text, terms).map(([piece, hit]) => (hit ? make('mark', null, piece) : piece)))))));
  }
  const nothing = texts !== null && !hits.length && !loose.length && !texts.length && !guide;
  if (nothing && scope) out.append(make('h2', null, fill(S.scopeNone, q)));
  else if (nothing) out.append(make('h2', null, fill(S.none, q)), make('p', null, S.noneHelp));
  if (scope && (nothing || hits.length || loose.length)) out.append(make('p', null, make('a', { href: searchAddress(q) }, fill(S.scopeAll, q))));
}

async function run(q) {
  const mine = ++turn;
  const words = q.trim();
  if (words) root.setAttribute('data-asked', '');
  const found = words ? await names(q) : { q, hits: [], loose: [] };
  if (mine !== turn) return;
  paint(found, null);
  const texts = words && !scope && !found.short && !found.failed ? await passages(q).catch(() => []) : [];
  if (mine !== turn) return;
  paint(found, texts);
  root.toggleAttribute('data-empty', !found.hits.length && !found.loose.length && !texts.length);
  root.setAttribute('data-answered', '');
}

field.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(() => run(field.value), 180); });
field.form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearTimeout(wait);
  if (field.value.trim()) history.replaceState(null, '', searchAddress(field.value, scope));
  run(field.value);
});
function asked() {
  const params = askedIn(location.hash);
  const q = params.get('q');
  // Another "#" leads to a part of the page.
  if (q === null) return;
  scope = scopeOf(params);
  clearTimeout(wait);
  field.value = q;
  run(q);
}
addEventListener('hashchange', asked);
asked();
