// The pages of the records: a place, an object, an alphabet, a subject, a holder, a source, and the seven classes that share one page
// (docs/engineering/03-information-architecture.md, 2.8, 2.10, 2.11, 2.14 to 2.19). Each is told in light courses and shown in dark ones.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { tensionView } from '#engine/site/kit/frames.ts';
import { cites, name } from '#engine/site/kit/parts.ts';
import { listView, recordView, rowOf, sourceRows, type Group, type Part, type RecordView, type SourceRow } from '#engine/site/kit/views.ts';
import { addressOf } from '#engine/site/lib/address.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { openTensions } from '#engine/site/lib/frames.ts';
import { h, join, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital, museumNumber } from '#engine/site/lib/labels.ts';
import { licenceOf } from '#engine/site/lib/licence.ts';
import { Notes } from '#engine/site/lib/prose.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { country } from '#engine/tools/lib/config.mjs';
import { directionOf } from './direction.ts';
import { locator } from './drawing.ts';
import { classIndex, rows, rowsCourse, writeList } from './lists.ts';
import { course, crossUrl, frame, inLine, joint, lastPair, link, linkTo, pair, pictureOf, slugOf, sources, titleBlock, wayTo, type JointPart, type LastOpts, type Way } from './shell.ts';

const NEAR = { near: { km: 60, most: 8 } };
export const view = (store: Store, r: R): RecordView => recordView(store, r, { classIndex, ...NEAR });

// ---- Where a record stands: its place and its age -----------------------------------------------------------------

const PLACE_TIES = ['found_at', 'located_in', 'made_in', 'born_in', 'took_place_at', 'about', 'related_to', 'capital_of'];
/** The places that a record names itself, in the order of the ties, then the places that name it. */
export function placesOf(store: Store, r: R): R[] {
  const own = PLACE_TIES.flatMap((p) => (r.rel ?? []).filter((e) => e[0] === p).map((e) => e[1]));
  const ids = [...own, ...r.inb.filter((e) => PLACE_TIES.includes(e[0])).map((e) => e[1])].filter((id) => id.startsWith('place/'));
  return [...new Set(ids)].map((id) => store.byId.get(id)).filter((x): x is R => Boolean(x));
}
const agesOf = (store: Store, r: R, v: RecordView): Way[] => {
  const ids = [...(v.chapter ? [v.chapter.id] : []), ...(r.rel ?? []).filter((e) => e[0] === 'in_period').map((e) => e[1])];
  return [...new Set(ids)].map((id) => store.byId.get(id)).filter((x): x is R => Boolean(x)).map((x) => wayTo(store, x));
};
/** The joint line, and the two gates that end the page. */
export function standing(store: Store, r: R, v: RecordView): { parts: JointPart[]; last: LastOpts } {
  const places = r.cls === 'place' ? [] : placesOf(store, r);
  const land: Way[] = v.area ? [{ href: addressOf(v.area.id), label: v.area.label }] : [];
  const units = v.within.map((x) => wayTo(store, x)).reverse();
  const ages = agesOf(store, r, v);
  const nearest = places[0] ? wayTo(store, places[0]) : undefined;
  const age = v.chapter ? { href: `${addressOf(v.chapter.id)}${v.area ? `#${slugOf(v.area.id)}` : ''}`, label: v.chapter.label } : ages[0];
  const back = places.length > 1 || ages.length > 1 ? [...places.map((x) => wayTo(store, x)), ...ages] : [];
  return {
    parts: [{ word: t('joint.place'), ways: [...places.slice(0, 2).map((x) => wayTo(store, x)), ...units, ...land] }, { word: t(ages.length > 1 ? 'joint.ages' : 'joint.age'), ways: ages }],
    last: { place: nearest ?? units[0] ?? land[0], age, beside: v.way, back },
  };
}

// ---- The parts of a record page -------------------------------------------------------------------------------------

const part = (p: Part): Raw => h`${p.href ? h`<a href="${p.href}"${p.external ? raw(' rel="external"') : ''}>${p.text}</a>` : p.text}${cites(p.note)}`;
/** The facts and the dates of a record, each with the number of its source. */
export function factList(v: RecordView, o: { skip?: (key: string) => boolean } = {}): Raw | '' {
  const line = (label: string, value: Raw | string) => h`<div><dt>${label}</dt><dd>${value}</dd></div>`;
  const list = [
    ...v.dates.map((d) => line(d.label, h`${d.text}${d.hijri ? h` <span class="m-derived">${t('rec.hijri', d.hijri)}</span>` : ''}${d.calendar ? h` (${d.calendar})` : ''}${d.remark ? h` <span class="m-derived">${d.remark}</span>` : ''}${cites(d.note)}`)),
    ...v.facts.filter((f) => !o.skip?.(f.key)).map((f) => line(f.label, join(f.parts.map(part), '; '))),
  ];
  return list.length ? h`<dl class="facts">${list}</dl>` : '';
}

/** "This stands on": the sources that a part of the account cites. */
const standsOn = (list: readonly SourceRow[], html: string): Raw | '' => {
  const used = new Set([...html.matchAll(/href="#src-(\d+)"/g)].map((m) => Number(m[1])));
  const mine = list.filter((s) => used.has(s.n));
  return mine.length ? h`<div class="stands"><p>${t('stands')}</p><ul>${mine.map((s) => h`<li><a href="#src-${s.n}">${s.n}. ${s.label}</a>${s.loc ? h` <span class="m-loc">${s.loc}</span>` : ''}</li>`)}</ul></div>` : '';
};

type Cut = { parts: string[]; written: string };
/** The account, cut at its headings: each part is one light course. */
export function cutAccount(account: Raw | undefined): Cut | undefined {
  if (!account) return undefined;
  const inner = account.s.replace(/^\s*<section[^>]*>/, '').replace(/<\/section>\s*$/, '');
  const at = inner.lastIndexOf('<p class="m-written">');
  const [text, written] = at < 0 ? [inner, ''] : [inner.slice(0, at), inner.slice(at)];
  return { parts: text.split(/(?=<h3[ >])/).filter((p) => p.trim()), written };
}
/** The account in pairs. The first dark course also takes what the page shows first: its picture and its facts. */
function accountPairs(store: Store, v: RecordView, o: { empty: string; first?: Raw | ''; pictures?: readonly string[] }): Raw {
  const cut = cutAccount(v.account);
  const pics = [...(o.pictures ?? [])];
  const pic = (lead: boolean) => pictureOf(store, pics.shift(), v.r, lead);
  if (!cut) return h`${pair({ told: h`<h2 id="h-account">${t('rec.account')}</h2><p>${o.empty}</p>`, fig: pic(true), shown: o.first ?? '' })}`;
  return h`${cut.parts.map((p, i) => pair({
    told: raw(p + (i === cut.parts.length - 1 ? cut.written : '')), fig: pic(i === 0), shown: h`${i === 0 ? o.first ?? '' : ''}${standsOn(v.sources, p)}`,
  }))}${pics.map((id) => course(pictureOf(store, id, v.r) as Raw, { dark: true }))}`;
}

/** The agreed core and the labelled accounts of a framed page that keeps the full look of the museum (kinds D to G). */
function framedPairs(v: RecordView): Raw {
  const f = v.frame!;
  return h`${pair({ told: h`<h2 id="h-account">${f.core.title}</h2>${f.core.text}`, shown: standsOn(v.sources, f.core.text.s) })}
${course(h`<h2 id="h-views">${f.accounts.title}</h2><p>${v.quiet!.order}</p>`)}
${f.accounts.list.map((a) => pair({ told: h`<h3>${a.label}</h3>${a.text}`, shown: standsOn(v.sources, a.text.s) }))}
${f.after ? pair({ told: f.after, shown: standsOn(v.sources, f.after.s) }) : ''}${course(h`${f.written}<p>${v.quiet!.verdict}</p>`)}`;
}

/** Which page carries which card (docs/engineering/03-information-architecture.md, 2.1). */
const CARDS: Record<string, string> = { 'topic/the-finds-of-dura-europos': 'the-finds-of-dura-europos-abroad' };
/** The tension card of a record: one question, what is agreed, what is open, and the readings, each of the same size. */
function tension(v: RecordView, store: Store): { card: Raw; rows: SourceRow[] } | undefined {
  const slug = CARDS[v.r.id];
  if (!slug || !openTensions().has(slug)) return undefined;
  // The card goes on with the numbers of the page.
  const notes = new Notes();
  for (const s of v.sources) notes.add({ id: s.id, ...(s.loc ? { loc: s.loc } : {}), ...(s.href ? { url: s.href } : {}), ...(s.note ? { note: s.note } : {}) });
  const c = tensionView(slug, notes);
  if (!c) return undefined;
  return {
    rows: sourceRows(store, notes).slice(v.sources.length),
    card: h`<section class="tension" aria-labelledby="h-tension"><h2 id="h-tension">${c.question}</h2><dl class="facts"><div><dt>${c.agreed.title}</dt><dd>${c.agreed.text}</dd></div><div><dt>${c.open.title}</dt><dd>${c.open.text}</dd></div></dl>
<h3>${c.readings.title}</h3><ul class="readings">${c.readings.list.map((x) => h`<li><h4>${x.label}</h4><p>${x.says}${cites(...x.notes)}</p></li>`)}</ul><p>${c.verdict}</p></section>`,
  };
}

const groupCourse = (store: Store, v: RecordView, g: Group, title = g.title): Raw =>
  rowsCourse(store, { title, list: g.shown.map((x) => rowOf(store, x, { from: v.r.id, cert: g.cert })), ...(g.rest ? { more: h`<p><a href="${g.url}">${t('rec.seeAll', num(g.list.length))}</a></p>` } : {}) });
const groupCourses = (store: Store, v: RecordView, skip: readonly string[] = []): Raw => h`${v.groups.filter((g) => !skip.includes(g.key)).map((g) => groupCourse(store, v, g))}`;

function books(v: RecordView): Raw | '' {
  return v.books.length ? pair({ told: h`<h2>${t('rec.library')}</h2><p>${t('rec.library.note')}</p>`, shown: h`<ul>${v.books.map((b) => h`<li><a href="${b.book.url}">${b.book.label}</a> ${b.by} <a href="${b.href}" rel="external">${b.where}</a></li>`)}</ul>` }) : '';
}
const idList = (v: RecordView): Raw => h`<ul class="ids">${v.ids.map((x) => h`<li>${x.label}: <a href="${x.href}" rel="external">${x.lang ? name(x.text, x.lang) : x.text}</a></li>`)}</ul>`;
const ids = (v: RecordView): Raw | '' => (v.ids.length ? h`<h3>${t('rec.ids')}</h3>${idList(v)}` : '');
const credits = (v: RecordView): Raw | '' => (v.credits.length || v.remarks.length ? h`${v.remarks.map((x) => h`<p>${x}</p>`)}${v.credits.map((c) => h`<p>${c.text}${c.source ? h` <a href="${c.source.url}">${c.source.label}</a>` : ''}</p>`)}` : '');

/** Where a record lies: the names near it on limestone, the drawing with its point on basalt. */
function whereCourse(store: Store, v: RecordView): Raw | '' {
  const shown = h`${v.position ? h`${locator(v.title, v.position.lat, v.position.lon)}<dl class="facts"><div><dt>${t('rec.coords')}</dt><dd>${v.position.text}${v.position.doubt ? h` <span class="m-derived">${v.position.doubt}</span>` : ''}${cites(v.position.note)}</dd></div></dl>` : ''}${ids(v)}`;
  const near = v.near.length ? h`<h3>${t('rec.near')}</h3><ul class="plain">${v.near.map((x) => h`<li>${linkTo(store, x.rec)} ${t('rec.near.km', x.km < 10 ? x.km.toFixed(1) : String(Math.round(x.km)))}</li>`)}</ul>` : '';
  const other = credits(v);
  if (!shown.s && !near && !other) return '';
  const lies = v.area ? h`<p>${v.title} lies in <a href="${addressOf(v.area.id)}">${inLine(v.area.label)}</a>.</p>` : '';
  if (v.position || near || other) return pair({ told: h`<h2>${v.position ? t('place.where') : t('rec.ids')}</h2>${v.position ? lies : h`<p>${t('rec.ids.note')}</p>`}${near}${other}`, shown });
  return pair({ told: h`<h2>${t('rec.ids')}</h2><p>${t('rec.ids.note')}</p>`, shown: idList(v) });
}

/** The notice of a record that another museum owns. */
const homeNotice = (v: RecordView): Raw | '' => (v.home ? course(h`<h2>${t('home.of', v.home.name)}</h2><p>${t('rec.home.text', v.home.name, country().name)}${v.home.url ? h` <a href="${v.home.url}" rel="external">${t('rec.home.link', v.home.name)}</a>.` : ''}</p>`) : '');

type Build = { body: Raw; family: string; meta?: (string | Raw)[]; rows?: SourceRow[]; top?: Raw | ''; last?: LastOpts; joint?: JointPart[] };
function write(ctx: Ctx, v: RecordView, b: Build): void {
  const { store } = ctx;
  const { r } = v;
  const at = standing(store, r, v);
  const body = h`${joint(b.joint ?? at.parts)}
${titleBlock({ title: v.title, forms: v.forms, meta: b.meta ?? [v.kind, v.when], lede: v.desc, more: h`${v.tie ? h`<p>${t('rec.tie', country().name)} ${v.tie}</p>` : ''}${b.top ?? ''}` })}
${homeNotice(v)}${b.body}
${sources([...v.sources, ...(b.rows ?? [])], v.citeName, r.url)}${lastPair(store, b.last ?? at.last)}`;
  ctx.page(r.url, frame(store, { url: r.url, title: v.fullTitle, desc: v.description, jsonLd: v.jsonLd, ...(v.card && !v.frame ? { card: v.card } : {}) }, body), { family: b.family });
  for (const g of v.groups) if (g.rest) {
    writeList(ctx, { family: 'connection', base: g.url, title: `${v.title}: ${g.title}`, desc: t('conn.desc', v.title, g.title), items: g.list, from: r.id, cert: g.cert, joint: [{ word: 'Record', ways: [wayTo(store, r)] }], last: at.last });
  }
}

// ---- A place (2.8) ----------------------------------------------------------------------------------------------------

const holderOf = (store: Store, r: R): R | undefined => { const id = r.rel?.find((e) => e[0] === 'held_by')?.[1]; return id ? store.byId.get(id) : undefined; };
const factOf = (r: R | undefined, k: string): string | undefined => { const v = r?.facts?.find((f) => f.k === k)?.v; return typeof v === 'string' ? v : undefined; };
/** "At <holder>, <city>": the words where the holder does not say whether the thing is on display. */
export const holderLine = (store: Store, holder: R): Raw => { const city = factOf(holder, 'city'); return h`At ${linkTo(store, holder)}${city ? `, ${city}` : ''}`; };

const golanPlaces = new Set([
  'place/al-ahmadiyah',
  'place/banias',
  'place/banyas',
  'place/buqata',
  'place/caesarea-philippi',
  'place/ein-qiniyye',
  'place/ein-zivan',
  'place/ghajar',
  'place/golan-heights',
  'place/har-bnei-rasan',
  'place/har-senaim',
  'place/hauran',
  'place/hermonit-mountain',
  'place/jubata-ez-zeit',
  'place/kfar-haruv',
  'place/kursi',
  'place/majdal-shams',
  'place/masade',
  'place/mount-avital',
  'place/mount-bental',
  'place/mount-teon',
  'place/mount-yosifon',
  'place/quneitra',
  'place/shayta'
]);

function placePage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const v = view(store, r);
  const group = (key: string) => v.groups.find((g) => g.key === key);
  const found = group('i-found_at-object');
  const abroad = new Map<R, R[]>();
  const here: R[] = [];
  for (const x of found?.list ?? []) {
    const keeper = holderOf(store, x);
    const land = factOf(keeper, 'country');
    if (keeper && land && land !== country().name) abroad.set(keeper, [...(abroad.get(keeper) ?? []), x]);
    else here.push(x);
  }
  const row = (x: R) => rowOf(store, x, { from: r.id, ...(found ? { cert: found.cert } : {}) });
  const stands = v.groups.filter((g) => g.key.startsWith('i-located_in'));
  const skip = ['i-found_at-object', ...stands.map((g) => g.key)];
  const names = v.names.length ? pair({ told: h`<h2 id="h-names">${t('rec.names')}</h2><p>${t('place.names')}</p>`, shown: h`<ul class="names">${v.names.map((n) => h`<li>${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''} <span class="m-derived">${n.langName}${n.typeName ? `, ${n.typeName}` : ''}${n.by ? `, ${n.by}` : ''}</span>${cites(n.note)}</li>`)}</ul>` }) : '';
  write(ctx, v, {
    family: 'place',
    top: h`<nav class="inpage" aria-label="${t('place.gates')}"><a href="#h-account">${t('place.told')}</a> <a href="#h-found">${t('place.found')}</a></nav>`,
    body: h`${r.id === 'place/quneitra-governorate' || r.rel?.some(([, id]) => id === 'place/quneitra-governorate' || id === 'place/golan-heights') || golanPlaces.has(r.id) ? h`<p>${t('golan')}</p>` : ''}${accountPairs(store, v, { empty: t('place.none'), first: factList(v), pictures: [v.pictures.lead, ...v.pictures.more].filter((x): x is string => Boolean(x)) })}
${names}${stands.map((g) => groupCourse(store, v, g, t('place.stands')))}
${rowsCourse(store, { title: t('place.found'), id: 'h-found', lede: t('place.found.lede'), list: here.map(row), empty: abroad.size ? t('place.away.lede') : t('place.nothing') })}
${[...abroad].map(([keeper, list]) => rowsCourse(store, { title: `${t('place.away')}: ${keeper.label}`, lede: holderLine(store, keeper), list: list.map((x) => rowOf(store, x, { from: keeper.id })) }))}
${groupCourses(store, v, skip)}
${v.through.length && v.area ? course(h`<h2>${t('land.courses')}</h2><ol class="ways">${v.through.map((x) => h`<li><a href="${crossUrl(x.chapter.id, v.area!.id)}">${x.chapter.label}</a> ${x.years} <span class="n">${num(x.count)}</span></li>`)}</ol>`) : ''}
${whereCourse(store, v)}${books(v)}`,
  });
}

// ---- An object (2.14) ---------------------------------------------------------------------------------------------------

type Text = { t: string; lang: string; reading?: string; en?: string; note?: string; s?: number };
const HOLDER_WORDS = /, in the holder's words$/;
function objectPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const v = view(store, r);
  const keeper = holderOf(store, r);
  const number = museumNumber(r);
  const foundId = r.rel?.find((e) => e[0] === 'found_at' || e[0] === 'located_in')?.[1];
  const place = foundId ? store.byId.get(foundId) : undefined;
  const cert = r.rel?.find((e) => e[1] === foundId)?.[2]?.cert;
  const also = place ? (store.byClass.get('object') ?? []).filter((x) => x.id !== r.id && x.rel?.some((e) => e[0] === 'found_at' && e[1] === place.id)).slice(0, 6) : [];
  const own = v.facts.filter((f) => HOLDER_WORDS.test(f.key));
  const fig = pictureOf(store, v.pictures.lead, r, true);
  const thing = h`<div class="half dark${fig ? raw(' keeps') : ''}"><div class="in"><p class="lab">${t('lab.shown')}</p><h2>${t('obj.thing')}</h2>${fig}${factList(v, { skip: (k) => HOLDER_WORDS.test(k) })}</div></div>`;
  const home = h`<div class="half"><div class="in"><p class="lab">${t('lab.told')}</p><h2>${t('obj.place')}</h2>${place
    ? h`<p class="half-name">${linkTo(store, place)}${typeof cert === 'string' ? h` <span class="m-derived">${t('rec.cert', cert)}</span>` : ''}</p>${place.desc ? h`<p>${place.desc}</p>` : ''}${place.geo ? locator(place.label, place.geo[0], place.geo[1]) : ''}${also.length ? h`<h3>${t('obj.also')}</h3><ul class="plain">${also.map((x) => h`<li>${linkTo(store, x)}</li>`)}</ul>` : ''}`
    : h`<p>${t('obj.place.none')}</p>`}</div></div>`;
  const texts = (Array.isArray(r.x?.texts) ? r.x.texts : []) as Text[];
  const written = texts.map((x) => pair({
    told: h`<h2>${t('obj.text')}</h2>${x.reading ? h`<p>${name(x.reading, `${x.lang}-Latn`)}</p>` : ''}${x.en ? h`<h3>${t('obj.text.reading')}</h3><p class="reading">${x.en}</p>` : ''}${x.note ? h`<p class="small">${x.note}</p>` : ''}`,
    shown: h`<p class="specimen">${name(x.t, x.lang)}${cites(1)}</p>`,
  }));
  const keeperCourse = own.length ? pair({
    told: h`<h2>${t('obj.keeper')}</h2>${keeper ? h`<p>${holderLine(store, keeper)}${number ? `, number ${number}` : ''}.</p>` : ''}`,
    shown: h`<h3>${t('obj.statement')}</h3><dl class="facts">${own.map((f) => h`<div><dt>${capital(f.key.replace(HOLDER_WORDS, ''))}</dt><dd>${join(f.parts.map(part), '; ')}</dd></div>`)}</dl>`,
  }) : '';
  const cut = cutAccount(v.account);
  write(ctx, v, {
    family: 'object',
    meta: [v.kind, v.when, ...(keeper ? [h`${holderLine(store, keeper)}${number ? `, ${number}` : ''}`] : [])],
    body: h`<div class="halves">${thing}${home}</div>${written}${cut ? accountPairs(store, v, { empty: '', pictures: v.pictures.more }) : v.pictures.more.map((id) => course(pictureOf(store, id, r) as Raw, { dark: true }))}
${keeperCourse}${groupCourses(store, v, ['o-found_at', 'o-held_by', 'o-located_in'])}${v.ids.length || v.credits.length || v.remarks.length ? whereCourse(store, { ...v, position: undefined, near: [] } as unknown as RecordView) : ''}${books(v)}`,
  });
}

// ---- An alphabet (2.10) ---------------------------------------------------------------------------------------------------

type Signs = { source: string; loc: string; lang: string; signs: { t: string; code: string; name: string; group: 'letter' | 'number' | 'sign' }[] };
function scriptPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const v = view(store, r);
  const file = path(ROOT, 'schema', 'alphabets', `${r.slug}.json`);
  const signs = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) as Signs : undefined;
  const n = signs ? v.sources.find((s) => s.id === signs.source)?.n : undefined;
  const letters = signs ? pair({
    told: h`<h2 id="h-letters">${t('script.letters')}</h2><p>${t('script.letters.lede')}${cites(n)}</p>`,
    shown: h`<ul class="letters">${signs.signs.filter((x) => x.group === 'letter').map((x) => h`<li><span class="glyph" lang="${signs.lang}" dir="${directionOf(x.t)}">${raw(x.t)}</span> <span>${x.name}</span></li>`)}</ul>`,
  }) : '';
  const texts = (store.byClass.get('object') ?? []).filter((x) => Array.isArray(x.x?.texts) && (x.x.texts as Text[]).some((y) => y.lang === signs?.lang));
  write(ctx, v, {
    family: 'alphabet',
    body: h`${accountPairs(store, v, { empty: t('record.none'), first: factList(v), pictures: [v.pictures.lead, ...v.pictures.more].filter((x): x is string => Boolean(x)) })}${letters}
${rowsCourse(store, { title: t('script.texts'), list: texts.map((x) => rowOf(store, x)), empty: t('script.texts.none') })}${groupCourses(store, v)}${whereCourse(store, v)}${books(v)}`,
  });
}

// ---- A holder (2.16) and a source (2.17) -------------------------------------------------------------------------------------

function holderPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const v = view(store, r);
  const g = v.groups.find((x) => x.key === 'i-held_by-object');
  const from = new Map<string, number>();
  for (const x of g?.list ?? []) for (const e of x.rel ?? []) if (e[0] === 'found_at') from.set(e[1], (from.get(e[1]) ?? 0) + 1);
  const places = [...from].sort((a, b) => b[1] - a[1]).map(([id]) => store.byId.get(id)).filter((x): x is R => Boolean(x));
  const statements = (g?.list ?? []).flatMap((x) => (x.facts ?? []).filter((f) => HOLDER_WORDS.test(f.k) && !f.k.startsWith('place')).map((f) => ({ x, says: String(f.v) })));
  const at = standing(store, r, v);
  const count = g?.list.length ?? 0;
  const src = r.src.map((s) => store.byId.get(s.id)).find((x): x is R => Boolean(x));
  const lic = src ? licenceOf(store, src) : undefined;
  const city = factOf(r, 'city');
  write(ctx, v, {
    family: 'holder',
    joint: [{ word: t('joint.city'), ways: city ? [{ label: city }] : [] }],
    last: { ...at.last, ...(places[0] ? { place: wayTo(store, places[0]) } : {}), age: undefined },
    body: h`${rowsCourse(store, { title: t('holder.holds'), lede: t(count === 1 ? 'holder.count.one' : 'holder.count.many', num(count)), list: (g?.shown ?? []).map((x) => rowOf(store, x, { from: r.id })), empty: t('holder.none'), ...(g?.rest ? { more: h`<p><a href="${g.url}">${t('rec.seeAll', num(count))}</a></p>` } : {}) })}
${places.length ? rowsCourse(store, { title: t('holder.places'), list: places.map((x) => rowOf(store, x)) }) : ''}
${statements.length ? pair({ told: h`<h2>${t('holder.statement')}</h2><p>The words beside this are those of the holder, for each thing.</p>`, shown: h`<h3>${t('obj.statement')}</h3><dl class="facts">${statements.map((s) => h`<div><dt>${linkTo(store, s.x)}</dt><dd>${s.says}</dd></div>`)}</dl>` }) : ''}
${pair({ told: h`<h2>${t('holder.site')}</h2>${r.page ? h`<p><a href="${r.page}" rel="external">${r.page.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></p>` : ''}`, shown: h`${factList(v)}${src && lic ? h`<p>${linkTo(store, src)}: ${lic.url ? h`<a href="${lic.url}" rel="external">${lic.label}</a>` : lic.label}</p>` : ''}` })}
${groupCourses(store, v, ['i-held_by-object'])}`,
  });
}

/** The records that name a source, the best known first. */
function restingOn(store: Store, id: string): R[] {
  const out: R[] = [];
  for (const [cls, list] of store.byClass) if (cls !== 'media' && cls !== 'source') for (const r of list) if (r.src.some((s) => s.id === id) && hasPage(store, r)) out.push(r);
  return out.sort((a, b) => (a.imp ?? 9) - (b.imp ?? 9) || (a.sort < b.sort ? -1 : 1));
}
function sourcePage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const v = view(store, r);
  const lic = licenceOf(store, r);
  const base = `${r.url}rests-on-it/`;
  const all = restingOn(store, r.id);
  const most = 12;
  ctx.page(r.url, frame(store, { url: r.url, title: v.fullTitle, desc: v.description, jsonLd: v.jsonLd }, h`${joint([{ word: t('joint.source'), ways: [{ label: v.kind }] }])}
${titleBlock({ title: v.title, forms: v.forms, meta: [v.kind], lede: v.desc })}
${course(h`${factList(v, { skip: (k) => k === 'licence' })}<p>${t('source.licence')}: ${lic ? (lic.url ? h`<a href="${lic.url}" rel="external">${lic.label}</a>` : lic.label) : store.schema.licences[r.lic ?? 'unknown']?.label ?? ''}</p>${r.page ? h`<p><a href="${r.page}" rel="external">${t('source.see')}</a></p>` : ''}`, { dark: true })}
${all.length ? rowsCourse(store, { title: t('source.about'), list: all.slice(0, most).map((x) => rowOf(store, x)), ...(all.length > most ? { more: h`<p><a href="${base}">${t('rec.seeAll', num(all.length))}</a></p>` } : {}) }) : ''}${groupCourses(store, v)}
${sources(v.sources, v.citeName, r.url)}${lastPair(store, { beside: v.way })}`), { family: 'source' });
  if (all.length > most) writeList(ctx, { family: 'connection', base, title: `${v.title}: ${t('source.about')}`, desc: t('conn.desc', v.title, t('source.about')), items: all, joint: [{ word: t('joint.source'), ways: [wayTo(store, r)] }] });
}

// ---- A subject (2.11) and the seven classes in courses (2.15) ------------------------------------------------------------------

function coursesPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const v = view(store, r);
  const card = tension(v, store);
  const pictures = [v.pictures.lead, ...v.pictures.more].filter((x): x is string => Boolean(x));
  write(ctx, v, {
    family: r.cls === 'topic' ? 'topic' : 'record', ...(card ? { rows: card.rows } : {}),
    body: h`${v.frame ? framedPairs(v) : accountPairs(store, v, { empty: t('record.none'), first: factList(v), pictures })}${card ? course(card.card, { cls: 'card' }) : ''}
${v.names.length > v.forms.length ? pair({ told: h`<h2 id="h-names">${t('rec.names')}</h2><p>${t('place.names')}</p>`, shown: h`<ul class="names">${v.names.map((n) => h`<li>${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''} <span class="m-derived">${n.langName}${n.typeName ? `, ${n.typeName}` : ''}${n.by ? `, ${n.by}` : ''}</span>${cites(n.note)}</li>`)}</ul>` }) : ''}
${v.stops.length ? pair({ told: h`<h2>${t('rec.stops')}</h2>`, shown: h`<ol>${v.stops.map((s) => h`<li>${s.rec ? link(wayTo(store, s.rec)) : s.text}${cites(s.note)}</li>`)}</ol>` }) : ''}
${groupCourses(store, v)}${whereCourse(store, v)}${books(v)}`,
  });
}

export function recordPages(ctx: Ctx): void {
  for (const cls of ['place', 'object', 'topic', 'person', 'state', 'monument', 'event', 'work', 'group', 'route', 'holder', 'source']) for (const r of ctx.records(cls)) {
    if (cls === 'place') placePage(ctx, r);
    else if (cls === 'object') objectPage(ctx, r);
    else if (cls === 'holder') holderPage(ctx, r);
    else if (cls === 'source') sourcePage(ctx, r);
    else if (cls === 'topic' && r.kind === 'script') scriptPage(ctx, r);
    else coursesPage(ctx, r);
  }
}
export { listView, rows };
