// "A pair": how the records tie two things. The names are looked up in the files of the search, and the graph service of the museum
// finds the way between the two records. The address of the page keeps the two, so an answer can be sent on.
import { answer } from './search-keys.js';

const root = document.documentElement;
const box = document.getElementById('tie');
const line = document.getElementById('tie-status');
const form = document.querySelector('[data-tie]');
const [from, to] = [document.getElementById('tie-from'), document.getElementById('tie-to')];
const names = document.getElementById('tie-names');
const S = JSON.parse(box.dataset.strings);
const fill = (text, ...args) => text.replace(/\{(\d)\}/g, (_m, i) => String(args[Number(i)]));
const kept = new Map();
const load = (url) => { if (!kept.has(url)) kept.set(url, fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null)); return kept.get(url); };
let words;
let wait;

const addresses = () => Object.fromEntries(Object.entries(words?.own ?? {}).map(([path, cls]) => [cls, path]));
/** "/course/x/" stands for the record "period/x". */
const idOf = (url) => { const [, path, slug] = url.split('/'); return `${words?.own[path] ?? path}/${slug}`; };
const urlOf = (node) => { const [cls, slug] = node.id.split('/'); const own = addresses()[cls]; return `/${own && (cls !== 'topic' || node.kind === 'script') ? own : cls}/${slug}/`; };

async function look(text) {
  const index = await load('/search/index.json');
  return index ? (await answer(text, index, load, null)).hits : undefined;
}
async function suggest(text) {
  const hits = text.trim().length > 1 ? await look(text) : [];
  names.replaceChildren(...(hits ?? []).slice(0, 8).map((x) => Object.assign(document.createElement('option'), { value: x.label })));
}

/** The line tells a screen reader; the same words stand in the box for the eye. */
function say(status, ...nodes) { line.textContent = status; box.replaceChildren(Object.assign(document.createElement('p'), { textContent: status }), ...nodes); }
const link = (node) => Object.assign(document.createElement('a'), { className: 'nm', href: urlOf(node), textContent: node.label });

function chain(path) {
  const list = document.createElement('ol');
  list.className = 'chain';
  path.nodes.forEach((node, i) => {
    const li = document.createElement('li');
    const step = path.steps[i - 1];
    if (step) {
      const said = words?.ties[step.predicate];
      const word = document.createElement('span');
      word.className = 'tie-word';
      word.textContent = said ? said[step.forward ? 0 : 1] : step.predicate.replace(/_/g, ' ');
      li.append(word, ' ');
    }
    li.append(link(node));
    list.append(li);
  });
  return list;
}

async function ask(a, b) {
  root.setAttribute('data-asked', '');
  words ??= await load('/search/pair.json');
  const got = await fetch(`/api/graph/path?${new URLSearchParams({ from: a, to: b })}`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  if (got?.from && got.to) { from.value = got.from.label; to.value = got.to.label; }
  if (!got) say(S.failed);
  else if (!got.found || !got.paths?.length) say(S.none);
  else say(fill(S.answer, got.from.label, got.to.label), ...got.paths.slice(0, 1).map(chain));
  root.toggleAttribute('data-empty', Boolean(got) && !got.found);
  root.setAttribute('data-answered', '');
}

for (const field of [from, to]) field.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(() => suggest(field.value), 180); });
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!from.value.trim() || !to.value.trim()) { say(S.short); return; }
  words ??= await load('/search/pair.json');
  const ids = [];
  for (const field of [from, to]) {
    const hits = await look(field.value);
    if (!hits) { say(S.failed); return; }
    if (!hits.length) { say(fill(S.unknown, field.value.trim())); return; }
    ids.push(idOf((hits.find((x) => x.label === field.value.trim()) ?? hits[0]).url));
  }
  history.replaceState(null, '', `/pair/?${new URLSearchParams({ from: ids[0], to: ids[1] })}`);
  ask(ids[0], ids[1]);
});
const params = new URLSearchParams(location.search);
if (params.get('from') && params.get('to')) ask(params.get('from'), params.get('to'));
