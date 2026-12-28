// The frame of every page of Two Stones: the head, the header with the switch, the footer; and the parts that stand on every page:
// the joint line, the title block, the courses, the source list and the last pair (docs/engineering/03-information-architecture.md, 2.1).
import { head, type HeadOpts } from '#engine/site/kit/head.ts';
import { cites, figure, name, sourceLine } from '#engine/site/kit/parts.ts';
import { repositoryUrl, type NameRow, type RecordView, type SourceRow } from '#engine/site/kit/views.ts';
import { addressOf } from '#engine/site/lib/address.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, join, raw, type Raw } from '#engine/site/lib/html.ts';
import { dataTermsLine, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { config, country, family } from '#engine/tools/lib/config.mjs';
import design from '../design.json' with { type: 'json' };

export const LOOK = { firstFonts: ['Two Stones Text', 'Work Sans'], themeColour: { dark: design.themes.dark.tokens.ground, light: design.themes.light.tokens.ground } } as const;

const PARTS = [['/course/', 'nav.wall'], ['/place/', 'nav.places'], ['/script/', 'nav.scripts'], ['/topic/', 'nav.crafts'], ['/person/', 'nav.people']] as const;
/** What a visitor can do for the museum. The shop is a site of the family. */
const SHOP = 'https://shop.islam.museum/';
const HELP = [['/about/volunteer/', 'nav.volunteer'], [SHOP, 'nav.shop'], ['/about/donate/', 'nav.donate']] as const;
const FOOT = [
  ['/about/', 'about.title'], ['/about/method/', 'about.method.title'], ['/about/sources/', 'about.sources.title'], ['/about/data/', 'about.data.title'], ['/about/cite/', 'about.cite.title'],
  ['/about/access/', 'about.access.title'], ['/about/privacy/', 'about.privacy.title'], ['/about/colophon/', 'about.colophon.title'],
  ['/gate/', 'gates.title'], ['/map/', 'map.title'], ['/pair/', 'tie.title'], ['/az/', 'az.title'],
] as const;

/** The one address of the museum for letters. */
export const mailOf = (): string => `${country().slug}@islam.museum`;

export type FrameOpts = HeadOpts & { scripts?: readonly string[]; quiet?: boolean };

const partLinks = (url: string): Raw => h`<ul>${PARTS.map(([href, key]) => h`<li><a href="${href}"${url === href ? raw(' aria-current="page"') : ''}>${t(key)}</a></li>`)}</ul>`;

const helpLinks = (url: string): Raw => h`<ul>${HELP.map(([href, key]) => h`<li><a href="${href}"${href === SHOP ? raw(' rel="external"') : ''}${url === href ? raw(' aria-current="page"') : ''}>${t(key)}</a></li>`)}</ul>`;
/** The emblem of the museum. Beside the name it is decoration; where it stands alone it has a description. */
export const emblem = (size: number, alt = ''): Raw => h`<img class="emblem" src="/emblem.svg" width="${size}" height="${size}" alt="${alt}">`;

/** A search field that names a place. Without scripts the form leads to the search page and sends no word. */
export const placeField = (id: string): Raw => h`<form class="find" action="/search/" role="search" aria-label="${t('find.place')}" data-find="place"><label for="${id}">${t('find.place')}</label><span class="find-line"><input id="${id}" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('find.go')}</button></span></form>`;

/** A whole page around the content of `<main>`. */
export function frame(store: Store, o: FrameOpts, body: Raw): string {
  const { title, lang } = config();
  const { parent, sisters } = family();
  const choice = (value: string, checked = false) => h`<span class="choice"><input type="radio" name="courses" id="sw-${value}" value="${value}" autocomplete="off"${checked ? raw(' checked') : ''}><label for="sw-${value}">${t(`sw.${value}`)}</label></span>`;
  return h`<!doctype html>
<html lang="${lang}" dir="ltr"${o.quiet ? raw(' data-tone="quiet"') : ''}>
<head>
${head(LOOK, { early: ['/assets/theme.js', '/assets/site.js'], ...o })}
</head>
<body>
<a class="skip" href="#main">${t('site.skip')}</a>
<header class="site-head"><nav class="lintel dark" aria-label="${t('nav.help')}">${helpLinks(o.url)}</nav>
<div class="bar"><a class="mark" href="/">${emblem(32)}${title}</a>
<nav class="parts-wide" aria-label="${t('nav.label')}">${partLinks(o.url)}</nav>
<a class="to-search" href="/search/">${t('nav.search')}</a>
<details class="parts"><summary>${t('nav.parts')}</summary><div class="panel"><nav aria-label="${t('nav.label')}">${partLinks(o.url)}</nav><nav aria-label="${t('nav.help')}">${helpLinks(o.url)}</nav><p><a href="/about/">${emblem(32)}${t('about.title')}</a></p></div></details>
<fieldset class="switch" id="switch"><legend class="vh">${t('sw.label')}</legend>${choice('tell')}${choice('show')}${choice('both', true)}</fieldset><p class="switch-quiet">${t('sw.quiet')}</p>
${placeField('find')}</div></header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-foot"><div class="foot-in"><p class="foot-mark">${emblem(48)}<span>${title}<br><a href="mailto:${mailOf()}">${mailOf()}</a></span></p>
<nav class="foot-help" aria-label="${t('nav.help')}">${helpLinks('')}</nav>
<nav aria-label="${t('foot.words')}"><ul>${FOOT.map(([href, key]) => h`<li><a href="${href}">${t(key)}</a></li>`)}</ul></nav>
<p>${t('foot.line', textLicence(), dataTermsLine(store))}</p>
<p class="theme"><button type="button" data-switch="theme" data-dark="${t('switch.theme.dark')}" data-light="${t('switch.theme.light')}" hidden>${t('switch.theme')}</button></p>
<nav aria-label="${t('foot.family')}"><ul><li><a href="${parent.url}" rel="external">${parent.name}</a></li>${sisters.map((s) => h`<li><a href="${s.url}" rel="external">${s.name}</a></li>`)}<li><a href="${repositoryUrl()}" rel="external">${t('foot.code')}</a></li></ul></nav></div></footer>
${(o.scripts ?? []).map((s) => h`<script type="module" src="${s}"></script>`)}
</body>
</html>
`.s;
}

// ---- Links -------------------------------------------------------------------------------------------------------

export type Way = { href?: string; label: string };
/** The way to a record: a link, or the name alone where the record has no page. */
export const wayTo = (store: Store, r: R): Way => ({ label: r.label, ...(hasPage(store, r) ? { href: r.url } : {}) });
export const link = (w: Way): Raw => (w.href ? h`<a class="nm" href="${w.href}">${w.label}</a>` : h`<span class="nm">${w.label}</span>`);
export const linkTo = (store: Store, r: R): Raw => link(wayTo(store, r));
export const slugOf = (id: string): string => id.slice(id.indexOf('/') + 1);
/** "The north" inside a sentence. */
export const inLine = (label: string): string => label.replace(/^The /, 'the ');
export const crossUrl = (chapter: string, area: string): string => `${addressOf(chapter)}${slugOf(area)}/`;

// ---- The joint line and the title block ---------------------------------------------------------------------------

export type JointPart = { word: string; ways: readonly Way[] };
export function joint(parts: readonly JointPart[]): Raw {
  const shown = parts.filter((p) => p.ways.length);
  const words = h`<div class="wide"><p>${shown.map((p) => h`<span class="joint-part">${p.word}: ${join(p.ways.map(link), ', ')}</span> `)}</p></div>`;
  // A line that leads nowhere is no landmark.
  return shown.some((p) => p.ways.some((w) => w.href)) ? h`<nav class="joint" aria-label="${t('joint.label')}">${words}</nav>` : shown.length ? h`<div class="joint">${words}</div>` : h``;
}

export type TitleOpts = { title: string | Raw; forms?: readonly NameRow[]; meta?: readonly (string | Raw)[]; lede?: string | Raw; more?: Raw | ''; /** The large emblem beside the title: only on the pages about the museum itself. */ emblem?: boolean };
export function titleBlock(o: TitleOpts): Raw {
  const meta = (o.meta ?? []).filter((x) => (typeof x === 'string' ? x : x.s));
  return h`<div class="title${o.emblem ? raw(' with-emblem') : ''}"><div class="wide">${o.emblem ? emblem(176, t('emblem.alt', config().title)) : ''}<h1>${o.title}</h1>${
    o.forms?.length ? h`<p class="forms">${o.forms.map((n) => h`<span class="form">${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''}${cites(n.note)}</span> `)}</p>` : ''}${
    meta.length ? h`<p class="meta">${meta.map((m) => h`<span>${m}</span> `)}</p>` : ''}${o.lede ? h`<p class="lede">${o.lede}</p>` : ''}${o.more ?? ''}</div></div>`;
}

// ---- The courses ---------------------------------------------------------------------------------------------------

const lab = (kind: 'told' | 'shown'): Raw => h`<p class="lab">${t(`lab.${kind}`)}</p>`;
export type PairOpts = {
  told: Raw;
  /** The picture of the dark course. In the state "Tell" it stays, with its caption and credit. */
  fig?: Raw | '';
  shown?: Raw | '';
  id?: string;
};
/** A light course and the dark course that it stands on. A telling without anything to show stands alone. */
export function pair(o: PairOpts): Raw {
  const fig = o.fig && o.fig.s ? o.fig : undefined;
  const shown = o.shown && o.shown.s ? o.shown : undefined;
  const at = o.id ? h` id="${o.id}"` : '';
  const told = h`<div class="told"><div class="fi"><div class="in">${lab('told')}${o.told}</div></div></div>`;
  if (!fig && !shown) return h`<div class="pair alone"${at}>${told}</div>`;
  return h`<div class="pair${fig ? raw(' keeps') : ''}"${at}>${told}<div class="shown dark"><div class="fi"><div class="in">${lab('shown')}${fig ?? ''}${
    shown ? (fig ? h`<div class="rest"><div class="fi">${shown}</div></div>` : shown) : ''}</div></div></div></div>`;
}
/** A light course over the whole width that no state folds: a heading above rows, an entrance, a list of ways. */
export const course = (body: Raw, o: { dark?: boolean; id?: string; cls?: string } = {}): Raw =>
  h`<div class="course${o.dark ? raw(' dark') : ''}${o.cls ? ` ${o.cls}` : ''}"${o.id ? h` id="${o.id}"` : ''}><div class="wide">${body}</div></div>`;

export type Gate = { href: string; name: string | Raw; line?: string | Raw; word?: string };
/** Two gates side by side, one of limestone and one of basalt. */
export function gates(list: readonly [Gate, Gate], o: { label: string; big?: boolean; last?: boolean }): Raw {
  return h`<nav class="gates${o.big ? raw(' big') : ''}" aria-label="${o.label}"${o.last ? raw(' data-last') : ''}>${list.map((g, i) => h`<div class="gate${i ? raw(' dark') : ''}"><div class="gate-in">${
    g.word ? h`<p class="lab">${g.word}</p>` : ''}<a href="${g.href}">${g.name}</a>${g.line ? h`<p>${g.line}</p>` : ''}</div></div>`)}</nav>`;
}

export type LastOpts = { place?: Way | undefined; age?: Way | undefined; beside?: RecordView['way']; back?: readonly Way[]; noSwitch?: boolean };
/** The last pair of a page, "By place" and "By age", and the small lines above and under it. */
export function lastPair(store: Store, o: LastOpts = {}): Raw {
  const place = o.place?.href ? o.place : { href: '/place/', label: t('pair.allPlaces') };
  const age = o.age?.href ? o.age : { href: '/course/', label: t('pair.allAges') };
  const back = o.back ?? [];
  const beside = o.beside ? [o.beside.prev, o.beside.next].filter((x): x is R => Boolean(x) && hasPage(store, x!)) : [];
  return h`${back.length > 1 || !o.noSwitch ? course(h`${back.length > 1 ? h`<p>${t('pair.back')} ${join(back.slice(0, 8).map(link), ', ')}</p>` : ''}${o.noSwitch ? '' : h`<p class="to-switch"><a href="#switch">${t('pair.switch')}</a></p>`}`, { cls: 'back' }) : ''}
${gates([{ href: place.href!, name: place.label, word: t('pair.place') }, { href: age.href!, name: age.label, word: t('pair.age') }], { label: t('pair.label'), last: true })}${
  beside.length ? course(h`<p>${t('pair.beside')}: ${join(beside.map((x) => linkTo(store, x)), ', ')}</p>`, { cls: 'beside' }) : ''}`;
}

/** The list of the sources of a page, and how to cite it: the last dark course. */
export function sources(list: readonly SourceRow[], citeName: string, url: string): Raw {
  return course(h`<h2 id="h-sources">${t('rec.sources')}</h2><p>${t('rec.sources.intro')}</p><ol class="sources">${list.map(sourceLine)}</ol>
<h3>${t('rec.cite')}</h3><p class="cite-line">“${citeName}${/[.!?]$/.test(citeName) ? '' : '.'}” <cite>${config().title}</cite>. ${origin()}${url}</p>`, { dark: true, cls: 'sources-course' });
}

const SIZES = '(min-width: 768px) and (min-height: 480px) 40vw, 100vw';
/** A picture of a record in a dark course. */
export const pictureOf = (store: Store, id: string | undefined, of?: R, lead = false): Raw | '' => (id ? figure(store, id, { ...(of ? { of } : {}), lead, sizes: SIZES }) : '');
