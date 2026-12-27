// The home page, the wall, an age, a land in an age, and the pages of the five words of the header
// (docs/engineering/03-information-architecture.md, 2.2 to 2.7, 2.9, 2.11 to 2.13).
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { areaView, chapterView, crossingView, rowOf, sourceRows, type ChapterView, type CrossingView, type SourceRow } from '#engine/site/kit/views.ts';
import { addressOf } from '#engine/site/lib/address.ts';
import { cardOf } from '#engine/site/lib/cards.ts';
import { date } from '#engine/site/lib/dates.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital, hasThumb, kindLabel, picturesOf } from '#engine/site/lib/labels.ts';
import { leavesOf, Notes, prose } from '#engine/site/lib/prose.ts';
import { byImportance, type R, type Store } from '#engine/site/lib/store.ts';
import type { Part, Story } from '#engine/site/lib/story.ts';
import { t } from '#engine/site/lib/strings.ts';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { config } from '#engine/tools/lib/config.mjs';
import { directionOf } from './direction.ts';
import { country } from './drawing.ts';
import { classIndex, rowsCourse, writePages } from './lists.ts';
import { cutAccount, factList, view } from './record.ts';
import { course, crossUrl, frame, gates, inLine, joint, lastPair, link, linkTo, pair, pictureOf, placeField, slugOf, sources, titleBlock, wayTo, type Way } from './shell.ts';
import home from '../../content/home-pairs.json' with { type: 'json' };
import admin from '../../schema/admin.json' with { type: 'json' };

const total = (store: Store): number => [...store.byClass].filter(([c]) => c !== 'media').reduce((n, [, l]) => n + l.length, 0);
const many = (store: Store, cls: string, one: string, more: string): Raw => { const n = store.byClass.get(cls)?.length ?? 0; return h`<li><span class="big-n" data-claim="records:${cls}">${num(n)}</span> ${n === 1 ? one : more}</li>`; };
const byName = (a: R, b: R): number => (a.sort < b.sort ? -1 : a.sort > b.sort ? 1 : 0);

// ---- The two gates (2.2) ---------------------------------------------------------------------------------------------------

export function homePage(ctx: Ctx): void {
  const { store } = ctx;
  const { title, tagline } = config();
  const pairs = home.pairs.map((id) => {
    const r = store.byId.get(id);
    if (!r || !hasPage(store, r) || r.x?.frame || r.flags?.length || !hasThumb(store, r)) throw new Error(`content/home-pairs.json: ${id} cannot stand on the home page (no page, no open picture, a frame or a caution flag)`);
    const at = r.rel?.find((e) => e[0] === 'found_at')?.[1];
    const place = at ? store.byId.get(at) : undefined;
    if (!place) throw new Error(`content/home-pairs.json: ${id} names no place where it was found`);
    return { r, place };
  });
  const first = pairs[0]!;
  const age = first.r.chapter ? store.byId.get(first.r.chapter) : undefined;
  ctx.page('/', frame(store, { url: '/', title }, h`<div class="title home"><div class="wide"><h1>${title}</h1><p class="lede">${tagline}</p></div></div>
${gates([{ href: '/place/', name: t('pair.place'), line: t('home.gate.place') }, { href: '/course/', name: t('pair.age'), line: t('home.gate.age') }], { label: t('pair.label'), big: true })}
${course(h`${placeField('home-find')}<p>${t('sw.what')}</p>`, { cls: 'entrance' })}
${course(h`<h2>${t('home.pairs')}</h2>`, { cls: 'over-rows' })}
${pairs.map(({ r, place }, i) => pair({
    told: h`<h3 class="plate-name">${linkTo(store, place)}</h3><p>${r.desc ?? place.desc ?? ''}</p>`,
    fig: pictureOf(store, picturesOf(store, r)[0], r, i === 0), shown: h`<p class="from">${linkTo(store, r)}</p>`,
  }))}
${course(h`<ul class="ways"><li><a href="/gate/">${t('home.gates')}</a></li><li><a href="/map/">${t('home.map')}</a></li></ul>`)}
${course(h`<h2>${t('home.holds')}</h2><ul class="counts"><li><span class="big-n" data-claim="records">${num(total(store))}</span> records</li>${many(store, 'place', 'place', 'places')}${many(store, 'object', 'object', 'objects')}</ul>`, { dark: true })}
${lastPair(store, { place: wayTo(store, first.place), ...(age ? { age: wayTo(store, age) } : {}) })}`), { family: 'home' });
}

// ---- The wall and its courses (2.3 to 2.5) ---------------------------------------------------------------------------------

/** An age is read once in a build: the wall and the page of the age show the same view. */
const ages = new Map<string, ChapterView>();
const ageOf = (store: Store, c: Store['chapters'][number]): ChapterView => { const v = ages.get(c.id) ?? chapterView(store, c, { classIndex }); ages.set(c.id, v); return v; };

export function wallPage(ctx: Ctx): void {
  const { store } = ctx;
  const last = store.chapters.at(-1)!;
  ctx.page('/course/', frame(store, { url: '/course/', title: t('wall.title'), desc: t('wall.desc') }, h`${titleBlock({ title: t('wall.title'), lede: t('wall.lede'), ...(store.chapters.length > 1 ? { more: h`<p><a href="#c-${slugOf(last.id)}">${t('wall.newest')}</a></p>` } : {}) })}
<ol class="wall">${store.chapters.map((c) => {
    const v = ageOf(store, c);
    const url = addressOf(c.id);
    return h`<li id="c-${slugOf(c.id)}"><div class="wide"><h2><a class="nm" href="${url}">${c.label}</a></h2><p class="years">${v.years}</p>${v.record?.r.desc ? h`<p>${v.record.r.desc}.</p>` : ''}${v.total ? '' : h`<p>${t('wall.empty')}</p>`}</div>
<ul class="stones">${v.areas.map((a) => h`<li><a href="${url}#${slugOf(a.area.id)}"><span class="stone-name">${a.area.label.replace(/^The /, '')}</span> <span class="n">${num(a.count)}</span></a></li>`)}</ul></li>`;
  })}</ol>
${course(h`<p>${t('wall.more')}</p>`)}${lastPair(store, { age: { href: addressOf(store.chapters[0]!.id), label: store.chapters[0]!.label }, noSwitch: true })}`), { family: 'ages' });
}

/** The first picture among the records of a list that may stand on a page of another record. */
function leadOf(store: Store, list: readonly R[], used: Set<string>): { r: R; id: string } | undefined {
  for (const r of list) { const id = picturesOf(store, r)[0]; if (id && hasThumb(store, r) && !used.has(id)) { used.add(id); return { r, id }; } }
  return undefined;
}

export function agePages(ctx: Ctx): void {
  const { store } = ctx;
  for (const c of store.chapters) {
    const v = ageOf(store, c);
    const rec = v.record;
    if (!rec) throw new Error(`${c.id} has no record`);
    const url = addressOf(c.id);
    const cut = cutAccount(rec.account);
    const states = (store.inChapter.get(c.id) ?? []).filter((r) => r.cls === 'state').sort(byImportance);
    const used = new Set<string>();
    const land = (id: string, half: boolean): Raw => {
      const area = store.areas.find((a) => a.id === id)!;
      const x = crossingView(store, area, c);
      const slug = slugOf(id);
      const list = x.groups.flatMap((g) => g.list);
      const lead = leadOf(store, list, used);
      const told = h`<h2 id="${slug}">${area.label}</h2><p>${capital(String(area.note ?? ''))}.</p>${x.total ? h`<p><a href="${crossUrl(c.id, id)}">${t('age.all', inLine(area.label))}</a> <span class="n">${num(x.total)}</span></p>` : h`<p>${t('age.empty', inLine(area.label))}</p>`}`;
      if (half) return h`<div class="half"><div class="in">${told}</div></div>`;
      return h`${pair({ told, ...(lead ? { fig: pictureOf(store, lead.id, lead.r), shown: h`<p class="from">${linkTo(store, lead.r)}</p>` } : {}) })}${x.groups.map((g) => rowsCourse(store, { title: g.label, list: g.rows }))}`;
    };
    const stories = (store.byClass.get('story') ?? []).filter((s) => store.stories.get(s.slug)?.parts.some((p) => p.period === c.id));
    const lands = store.areas.map((a): Way => ({ href: `#${slugOf(a.id)}`, label: inLine(a.label) }));
    const parts = cut?.parts ?? [];
    ctx.page(url, frame(store, { url, title: rec.fullTitle, desc: rec.description, jsonLd: rec.jsonLd, ...(rec.card ? { card: rec.card } : {}) }, h`${joint([{ word: t('joint.age'), ways: [{ label: c.label }] }, { word: t('joint.lands'), ways: lands }])}
${titleBlock({ title: rec.title, forms: rec.forms, meta: [v.years], lede: rec.desc })}
${pair({ told: h`${parts.map((p) => raw(p))}${cut ? raw(cut.written) : h`<h2 id="h-account">${t('rec.account')}</h2><p>${t('record.none')}</p>`}`,
      shown: h`<h2>${t('age.dates')}</h2>${factList(rec)}${states.length ? h`<h2>${t('age.states')}</h2><ul class="plain">${states.map((s) => h`<li>${linkTo(store, s)}</li>`)}</ul>` : ''}` })}
<div class="halves">${land('area/north', true)}${land('area/south', true)}</div>
${land('area/coast', false)}${land('area/orontes', false)}${land('area/east', false)}
${stories.length ? rowsCourse(store, { title: t('age.gates'), list: stories.map((s) => rowOf(store, s)) }) : ''}
${course(h`<h2>${t('age.beside')}</h2><p>${v.earlier ? h`${t('age.under')} <a href="${addressOf(v.earlier.id)}">${v.earlier.label}</a>` : t('age.first')}</p><p>${v.later ? h`${t('age.over')} <a href="${addressOf(v.later.id)}">${v.later.label}</a>` : t('age.last')}</p>`)}
${sources(rec.sources, rec.citeName, url)}${lastPair(store, { age: { href: '/course/', label: t('pair.allAges') } })}`), { family: 'course' });
    for (const a of store.areas) crossPage(ctx, crossingView(store, a, c, { most: 1e6 }));
  }
}

function crossPage(ctx: Ctx, x: CrossingView): void {
  const { store } = ctx;
  const url = crossUrl(x.chapter.id, x.area.id);
  const title = t('cross.title', x.area.label, x.chapter.label);
  const items = x.groups.flatMap((g) => g.list);
  const per = 100;
  const pages = Math.max(1, Math.ceil(items.length / per));
  const others = course(h`<h2>${t('cross.other')}</h2><ul class="ways">${store.areas.filter((a) => a.id !== x.area.id).map((a) => h`<li><a href="${crossUrl(x.chapter.id, a.id)}">${a.label}</a></li>`)}</ul>`);
  const ways = [{ word: t('joint.age'), ways: [{ href: addressOf(x.chapter.id), label: x.chapter.label }] }, { word: t('joint.land'), ways: [{ href: addressOf(x.area.id), label: x.area.label }] }];
  const last = lastPair(store, { place: { href: addressOf(x.area.id), label: x.area.label }, age: { href: `${addressOf(x.chapter.id)}#${slugOf(x.area.id)}`, label: x.chapter.label } });
  const desc = t('cross.desc', inLine(x.area.label), x.chapter.label);
  if (pages === 1) {
    ctx.page(url, frame(store, { url, title, desc }, h`${joint(ways)}${titleBlock({ title, meta: [x.years], lede: desc })}${x.total ? x.groups.map((g) => rowsCourse(store, { title: g.label, list: g.rows })) : course(h`<p>${t('cross.none', inLine(x.area.label))}</p>`)}${others}${last}`), { family: 'course-land' });
    return;
  }
  const numbers = Array.from({ length: pages }, (_x, i) => ({ n: i + 1, url: i ? `${url}${i + 1}/` : url }));
  writePages(ctx, numbers.map(({ n, url: at }) => ({ url: at, n, pages, total: items.length, rows: items.slice((n - 1) * per, n * per).map((r) => rowOf(store, r)), numbers, ...(n > 1 ? { prev: numbers[n - 2]!.url } : {}), ...(n < pages ? { next: numbers[n]!.url } : {}) })),
    { family: 'course-land', title, desc, joint: ways, last: { place: { href: addressOf(x.area.id), label: x.area.label }, age: { href: addressOf(x.chapter.id), label: x.chapter.label } } });
}

// ---- Places and lands (2.6, 2.7) ---------------------------------------------------------------------------------------------

const unitNames = (units: readonly string[]): string => units.map((u) => admin.units.find((x) => x.unit === u)?.name ?? u).join(', ');
const placesIn = (store: Store, area: string): R[] => (store.byClass.get('place') ?? []).filter((r) => r.area === area).sort(byImportance);

export function placesPage(ctx: Ctx): void {
  const { store } = ctx;
  ctx.page('/place/', frame(store, { url: '/place/', title: t('nav.places'), desc: t('places.desc') }, h`${titleBlock({ title: t('nav.places'), more: placeField('places-find') })}
${gates([{ href: '#lands', name: t('places.land') }, { href: '/az/place/', name: t('places.az') }], { label: t('pair.label') })}
${course(h`<h2 id="lands">${t('places.five')}</h2>`, { cls: 'over-rows' })}
${store.areas.map((a) => { const list = placesIn(store, a.id); return pair({
    told: h`<h3 class="plate-name"><a class="nm" href="${addressOf(a.id)}">${a.label}</a></h3><p>${capital(String(a.note ?? ''))}.</p>`,
    shown: h`<p>${t('places.units')}: ${unitNames(a.units)}.</p><p>${list.length ? h`${t('places.count.many')} <span class="n">${num(list.length)}</span>: ${list.slice(0, 6).map((r, i) => h`${i ? ', ' : ''}${linkTo(store, r)}`)}` : t('places.count.none')}</p>`,
  }); })}
${course(h`<h2>${t('places.where')}</h2>${country(store)}<p>${t('golan')}</p><p><a href="/map/">${t('places.map')}</a></p>`, { dark: true })}${lastPair(store, { noSwitch: false })}`), { family: 'places' });
}

export function landPages(ctx: Ctx): void {
  const { store } = ctx;
  for (const a of store.areas) {
    const v = areaView(store, a, { classIndex });
    const rec = v.record!;
    const url = addressOf(a.id);
    const cut = cutAccount(rec.account);
    ctx.page(url, frame(store, { url, title: rec.fullTitle, desc: `${rec.description}`, jsonLd: rec.jsonLd, ...(rec.card ? { card: rec.card } : {}) }, h`${joint([{ word: t('joint.land'), ways: [{ label: a.label }] }])}
${titleBlock({ title: a.label, forms: rec.forms, meta: ['Land'], lede: `${rec.r.desc ?? ''}.` })}
${pair({ told: h`${cut ? h`${cut.parts.map((p) => raw(p))}${raw(cut.written)}` : h`<h2 id="h-account">${t('rec.account')}</h2><p>${t('land.none')}</p>`}`, shown: h`<p>${t('places.units')}: ${unitNames(a.units)}.</p>${a.id === 'area/south' ? h`<p>${t('golan')}</p>` : ''}` })}
${course(h`<h2>${t('land.courses')}</h2><ol class="ways">${v.chapters.map((x) => h`<li><a href="${crossUrl(x.chapter.id, a.id)}">${x.chapter.label}</a> ${x.years} <span class="n">${num(x.count)}</span></li>`)}</ol>`)}
${v.units.length ? rowsCourse(store, { title: t('places.units'), list: v.units }) : ''}
${v.groups.length ? v.groups.map((g) => rowsCourse(store, { title: g.label, list: g.rows })) : ''}
${course(h`<h2>${t('land.other')}</h2><ul class="ways">${store.areas.filter((x) => x !== a).map((x) => h`<li><a href="${addressOf(x.id)}">${x.label}</a></li>`)}</ul>`)}
${sources(rec.sources, rec.citeName, url)}${lastPair(store, {})}`), { family: 'land' });
  }
}

// ---- Alphabets, crafts, people (2.9, 2.11, 2.12) --------------------------------------------------------------------------------

const line = (store: Store, r: R): Raw => { const x = rowOf(store, r); return h`${[x.kind, x.when].filter(Boolean).join(', ')}`; };

export function scriptsPage(ctx: Ctx): void {
  const { store } = ctx;
  const list = (store.byClass.get('topic') ?? []).filter((r) => r.kind === 'script').sort((a, b) => (a.ty ?? 9e9) - (b.ty ?? 9e9) || byName(a, b));
  const sign = (r: R): Raw | '' => {
    const file = path(ROOT, 'schema', 'alphabets', `${r.slug}.json`);
    if (!existsSync(file)) return '';
    const s = JSON.parse(readFileSync(file, 'utf8')) as { lang: string; signs: { t: string; group: string }[] };
    const letters = s.signs.filter((x) => x.group === 'letter').map((x) => x.t).join(' ');
    return h`<p class="glyphs" lang="${s.lang}" dir="${directionOf(letters)}">${raw(letters)}</p>`;
  };
  ctx.page('/script/', frame(store, { url: '/script/', title: t('scripts.title'), desc: t('scripts.desc') }, h`${titleBlock({ title: t('scripts.title'), lede: t('scripts.lede') })}
${list.map((r) => pair({ told: h`<h2 class="plate-name">${linkTo(store, r)}</h2><p>${r.desc ?? ''}</p>`, shown: h`${sign(r)}<p>${line(store, r)}</p>` }))}
${course(h`<p>${t('scripts.more')}</p>`)}${lastPair(store)}`), { family: 'alphabets' });
}

const CRAFTS = ['craft', 'art-form', 'technology'];
export function craftsPage(ctx: Ctx): void {
  const { store } = ctx;
  const list = (store.byClass.get('topic') ?? []).filter((r) => CRAFTS.includes(r.kind)).sort(byName);
  const made = (r: R): R | undefined => r.inb.filter((e) => e[0] === 'example_of').map((e) => store.byId.get(e[1])).find((x): x is R => Boolean(x && hasThumb(store, x)));
  ctx.page('/topic/', frame(store, { url: '/topic/', title: t('crafts.title'), desc: t('crafts.desc') }, h`${titleBlock({ title: t('crafts.title'), lede: list.length ? t('crafts.desc') : t('crafts.none') })}
${list.map((r) => { const x = made(r); return pair({ told: h`<h2 class="plate-name">${linkTo(store, r)}</h2><p>${r.desc ?? ''}</p>`, fig: x ? pictureOf(store, picturesOf(store, x)[0], x) : '' }); })}
${course(h`<h2>${t('crafts.other')}</h2><p><a href="/az/topic/">${t('crafts.other.link')}</a></p>`, { dark: true })}${lastPair(store)}`), { family: 'crafts' });
}

export function peoplePage(ctx: Ctx): void {
  const { store } = ctx;
  const persons = (store.byClass.get('person') ?? []).filter((r) => (r.imp ?? 9) <= 2).sort((a, b) => (a.ty ?? 9e9) - (b.ty ?? 9e9)).slice(0, 60);
  const groups = (store.byClass.get('group') ?? []).filter((r) => ['people', 'community', 'religious-community'].includes(r.kind)).sort(byName);
  ctx.page('/person/', frame(store, { url: '/person/', title: t('people.title'), desc: t('people.desc') }, h`${titleBlock({ title: t('people.title') })}
${gates([{ href: '#h-persons', name: t('people.persons') }, { href: '#h-groups', name: t('people.groups') }], { label: t('pair.label') })}
${rowsCourse(store, { title: t('people.persons'), id: 'h-persons', lede: t('people.persons.lede'), list: persons.map((r) => rowOf(store, r)), more: h`<p><a href="/az/person/">${t('people.all')}</a></p>` })}
${rowsCourse(store, { title: t('people.groups'), id: 'h-groups', lede: t('people.groups.lede'), list: groups.map((r) => rowOf(store, r)), empty: t('people.groups.none'), more: h`<p><a href="/az/group/">${t('people.groups.all')}</a></p>` })}${lastPair(store)}`), { family: 'people' });
}

// ---- Gates (2.13) ----------------------------------------------------------------------------------------------------------------

export function gatesPages(ctx: Ctx): void {
  const { store } = ctx;
  const list = store.byClass.get('story') ?? [];
  ctx.page('/gate/', frame(store, { url: '/gate/', title: t('gates.title'), desc: t('gates.lede') }, h`${titleBlock({ title: t('gates.title'), lede: t('gates.lede') })}
${list.length ? list.map((r) => { const s = store.stories.get(r.slug)!; return pair({ told: h`<h2 class="plate-name">${linkTo(store, r)}</h2><p>${s.line}</p>`, shown: h`<ul class="plain two">${s.parts.slice(0, 2).map((p) => h`<li><a href="${r.url}#s-${p.n}">${p.title}</a></li>`)}</ul>` }); }) : course(h`<p>${t('gates.none')}</p>`)}${lastPair(store)}`), { family: 'gates' });
  for (const r of list) gatePage(ctx, r, store.stories.get(r.slug)!);
}

function gatePage(ctx: Ctx, r: R, story: Story): void {
  const { store } = ctx;
  if (story.parts.length < 2) throw new Error(`${story.file}: a gate has two halves, and this one has ${story.parts.length} part`);
  for (const p of story.parts.slice(0, 2)) if (!p.picture && !p.place && !p.see.length) throw new Error(`${story.file}: the half "${p.title}" names no picture, no place and no record`);
  const notes = new Notes();
  const file = path(ROOT, story.file.replace(/\.md$/, '.cites.json'));
  const leaves = leavesOf(existsSync(file) ? readFileSync(file, 'utf8') : null);
  const intro = prose(story.intro, notes, 1, leaves);
  const texts = [{ id: '', heading: '', html: intro.s }];
  const rec = (id: string | undefined): R | undefined => (id ? store.byId.get(id) : undefined);
  const told = (p: Part, level: 'h2' | 'h3'): Raw => {
    const text = h`${p.text ? prose(p.text, notes, 1, leaves) : ''}${p.views.length ? h`<p>${t('frame.order')}</p>` : ''}${p.views.map((x) => h`<section class="view"><h4>${x.label}</h4>${prose(x.text, notes, 2, leaves)}</section>`)}${p.after ? prose(p.after, notes, 1, leaves) : ''}`;
    texts.push({ id: `s-${p.n}`, heading: p.title, html: text.s });
    return h`${raw(`<${level} id="s-${p.n}">`)}${p.title}${raw(`</${level}>`)}${text}`;
  };
  const shown = (p: Part): { fig: Raw | ''; rest: Raw | '' } => {
    const [place, period] = [rec(p.place), rec(p.period)];
    const see = p.see.map(rec).filter((x): x is R => Boolean(x));
    return { fig: pictureOf(store, p.picture), rest: h`<dl class="facts">${place ? h`<div><dt>${t('joint.place')}</dt><dd>${linkTo(store, place)}</dd></div>` : ''}${period ? h`<div><dt>${t('joint.age')}</dt><dd>${linkTo(store, period)}</dd></div>` : ''}${see.length ? h`<div><dt>${t('story.see')}</dt><dd>${see.map((x, i) => h`${i ? ', ' : ''}${linkTo(store, x)}`)}</dd></div>` : ''}</dl>` };
  };
  const [a, b, ...more] = story.parts;
  const half = (p: Part): Raw => { const words = told(p, 'h2'); const s = shown(p); return h`<div class="gate-half">${pair({ told: words, fig: s.fig, shown: s.rest })}</div>`; };
  const halves = h`<div class="gate-halves">${half(a!)}${half(b!)}</div>`;
  const rest = more.map((p) => { const words = told(p, 'h3'); const s = shown(p); return pair({ told: words, fig: s.fig, shown: s.rest }); });
  const places = [...new Set(story.parts.map((p) => p.place))].map(rec).filter((x): x is R => Boolean(x)).map((x) => wayTo(store, x));
  const ages = [...new Set(story.parts.map((p) => p.period))].map(rec).filter((x): x is R => Boolean(x)).map((x) => wayTo(store, x));
  const card = cardOf(store, r);
  ctx.page(r.url, frame(store, { url: r.url, title: story.title, desc: story.line, ...(card ? { card } : {}) }, h`${joint([{ word: t('joint.place'), ways: places }, { word: t('joint.age'), ways: ages }])}
${titleBlock({ title: story.title, lede: story.line })}${pair({ told: intro })}${halves}
${rest.length ? h`${course(h`<h2>${t('gate.other')}</h2>`, { cls: 'over-rows' })}${rest}` : ''}
${course(h`<p class="m-written">${t('story.written', story.front.by, date(story.front.written))}</p>`)}
${sources(sourceRows(store, notes) as SourceRow[], story.title, r.url)}${lastPair(store, { place: places[0], age: ages[0], back: places.length > 1 || ages.length > 1 ? [...places, ...ages] : [] })}`),
  { family: 'gate', text: { title: story.title, kind: capital(kindLabel(store, r)), parts: texts } });
}
export { link, view };
