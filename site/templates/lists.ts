// The rows of the museum and its lists: each row is a small pair, with the name and one sentence on limestone, and the kind, the date and
// the keeper on basalt.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { name, thumb } from '#engine/site/kit/parts.ts';
import { azView, listView, type AzView, type ListPage, type Row, type RowOpts } from '#engine/site/kit/views.ts';
import { h, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital, kindLabel } from '#engine/site/lib/labels.ts';
import { byImportance, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { course, frame, joint, lastPair, titleBlock, type JointPart, type LastOpts } from './shell.ts';

/** The classes that have a list from A to Z, in the order of the page /az/. */
export const CLASSES = ['place', 'object', 'person', 'group', 'state', 'monument', 'event', 'work', 'topic', 'route', 'holder', 'source'] as const;
export const classIndex: Record<string, string> = { ...Object.fromEntries(CLASSES.map((c) => [c, `/az/${c}/`])), period: '/course/', story: '/gate/', area: '/place/' };

function rowItem(store: Store, row: Row): Raw {
  const facts = [row.kind, row.when, row.where, row.doubt].filter(Boolean);
  const pic = row.thumb ? thumb(store, row.r) : '';
  return h`<li><div class="row-told"><p class="row-name">${row.url ? h`<a class="nm" href="${row.url}">${row.label}</a>` : h`<span class="nm">${row.label}</span>`}${row.names.map((n) => h` ${name(n.text, n.lang)}`)}</p>${
    row.desc ? h`<p class="row-says">${row.desc}</p>` : ''}${row.r.cls === 'group' && !row.url ? h`<p class="row-says">${t('page.unwritten')}</p>` : ''}</div><div class="row-shown dark">${pic}${facts.length ? h`<p>${facts.map((f) => h`<span>${f}</span> `)}</p>` : ''}</div></li>`;
}
export const rows = (store: Store, list: readonly Row[]): Raw => h`<ul class="rows">${list.map((r) => rowItem(store, r))}</ul>`;

/** A heading and its rows. */
export function rowsCourse(store: Store, o: { title: string; id?: string; lede?: string | Raw; list: readonly Row[]; empty?: string; more?: Raw | '' }): Raw {
  return h`${course(h`<h2${o.id ? h` id="${o.id}"` : ''}>${o.title}</h2>${o.list.length ? (o.lede ? h`<p>${o.lede}</p>` : '') : h`<p>${o.empty ?? t('list.empty')}</p>`}`, { cls: 'over-rows' })}${o.list.length ? rows(store, o.list) : ''}${
    o.more && o.more.s ? course(o.more, { cls: 'under-rows' }) : ''}`;
}

function pager(p: ListPage): Raw | '' {
  if (p.pages < 2) return '';
  return course(h`<nav class="pager" aria-label="${t('list.pages')}"><p>${t('list.page', p.n, p.pages)}</p><ul>${p.prev ? h`<li><a rel="prev" href="${p.prev}">${t('list.prev')}</a></li>` : ''}${
    p.numbers.map((x) => (x ? h`<li><a href="${x.url}"${x.n === p.n ? raw(' aria-current="page"') : ''}>${x.n}</a></li>` : h`<li aria-hidden="true">…</li>`))}${p.next ? h`<li><a rel="next" href="${p.next}">${t('list.next')}</a></li>` : ''}</ul></nav>`);
}

export type ListInfo = { family: string; title: string; full?: string; desc: string; joint: readonly JointPart[]; last?: LastOpts; top?: Raw | ''; empty?: string; /** The name of the number for the check `claims`. A list without one prints no number. */ claim?: string };
const counted = (total: number, claim: string): Raw => { const [before = '', after = ''] = t('list.count', '|').split('|'); return h`${before}<span data-claim="${claim}">${num(total)}</span>${total === 1 ? after.replace(/s$/, '') : after}`; };
export function writePages(ctx: Ctx, list: readonly ListPage[], o: ListInfo): void {
  for (const p of list) {
    const title = `${o.full ?? o.title}${p.pages > 1 ? `, page ${p.n}` : ''}`;
    ctx.page(p.url, frame(ctx.store, { url: p.url, title, desc: o.desc }, h`${joint(o.joint)}
${titleBlock({ title: o.title, ...(p.total && o.claim ? { meta: [counted(p.total, o.claim)] } : {}) })}
${o.top ?? ''}${p.rows.length ? rows(ctx.store, p.rows) : course(h`<p>${o.empty ?? t('list.empty')}</p>`)}${pager(p)}${lastPair(ctx.store, o.last)}`), { family: o.family });
  }
}
export const writeList = (ctx: Ctx, o: ListInfo & RowOpts & { base: string; items: readonly R[] }): void => writePages(ctx, listView(ctx.store, o), o);

/** The rail of the alphabet: every letter, a link where the class has a name under it. */
function rail(az: AzView, at?: string): Raw {
  const have = new Map(az.letters.map((l) => [l.letter, l]));
  const all = [...'abcdefghijklmnopqrstuvwxyz', ...(have.has('0-9') ? ['0-9'] : [])];
  return course(h`<nav class="rail" aria-label="${t('list.letters')}"><ul>${all.map((x) => { const l = have.get(x); return l
    ? h`<li><a href="${l.url}"${x === at ? raw(' aria-current="page"') : ''}>${x.toUpperCase()} <span class="n">${num(l.count)}</span></a></li>` : h`<li><span class="off">${x.toUpperCase()}</span></li>`; })}</ul></nav>`, { dark: true });
}

export const listNames = (store: Store): { cls: string; label: string; url: string; count: number }[] =>
  CLASSES.map((cls) => ({ cls, label: capital(store.schema.classes[cls]!.plural), url: classIndex[cls]!, count: store.byClass.get(cls)?.length ?? 0 }));
/** The list of the lists: every class with its number. */
export const allLists = (store: Store): Raw => h`<ul class="ways">${listNames(store).map((c) => h`<li><a href="${c.url}">${c.label}</a> <span class="n">${num(c.count)}</span></li>`)}</ul>`;

export function azPages(ctx: Ctx): void {
  const { store } = ctx;
  const here: JointPart[] = [{ word: 'Lists', ways: [{ href: '/az/', label: t('az.title') }] }];
  ctx.page('/az/', frame(store, { url: '/az/', title: t('az.title'), desc: t('az.lede') }, h`${titleBlock({ title: t('az.title'), lede: t('az.lede') })}${course(allLists(store), { dark: true })}${
    course(h`<p><a href="/script/">${t('scripts.title')}</a></p>`)}${lastPair(store)}`), { family: 'az' });
  for (const { cls, label, url: base } of listNames(store)) {
    const items = store.byClass.get(cls) ?? [];
    const az = azView(store, { base, items });
    const kinds = Map.groupBy(items, (r) => r.kind);
    const kindTitle = (k: string) => capital(kindLabel(store, { cls, kind: k }, true));
    const title = t('az.class', label);
    ctx.page(base, frame(store, { url: base, title, desc: `${title}. ${t('az.lede')}` }, h`${joint(here)}${titleBlock({ title })}${items.length ? rail(az) : course(h`<p>${t('az.none')}</p>`)}${
      az.featured.length ? rowsCourse(store, { title: t('az.first'), list: az.featured }) : ''}${
      kinds.size > 1 ? course(h`<h2>${t('az.kinds')}</h2><ul class="ways">${[...kinds.keys()].sort().map((k) => h`<li><a href="${base}kind/${k}/">${kindTitle(k)}</a> <span class="n">${num(kinds.get(k)!.length)}</span></li>`)}</ul>`) : ''}${lastPair(store)}`), { family: 'az' });
    const under: JointPart[] = [{ word: 'Lists', ways: [{ href: '/az/', label: t('az.title') }, { href: base, label }] }];
    for (const l of az.letters) writePages(ctx, l.pages, { family: 'letter', claim: `records:${cls}:letter:${l.letter}`, title: t('az.letter', label, l.letter.toUpperCase()), desc: `${t('az.letter', label, l.letter.toUpperCase())}. ${t('az.lede')}`, joint: under, top: rail(az, l.letter) });
    if (kinds.size > 1) for (const [kind, list] of [...kinds].sort(([a], [b]) => (a < b ? -1 : 1))) {
      writeList(ctx, { family: 'letter', claim: `records:${cls}:kind:${kind}`, base: `${base}kind/${kind}/`, title: t('az.letter', label, kindTitle(kind)), desc: `${t('az.letter', label, kindTitle(kind))}. ${t('az.lede')}`, items: list.slice().sort(byImportance), joint: under });
    }
  }
}
