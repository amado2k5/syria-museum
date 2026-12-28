// The search, the map, the page that ties two records, the pages about the museum, and the page for a wrong address
// (docs/engineering/03-information-architecture.md, 2.21 to 2.25).
import { apiPage } from '#engine/site/kit/api-page.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { addressOf } from '#engine/site/lib/address.ts';
import { API, GRAPH, MCP, OPENAPI } from '#engine/site/lib/api-address.ts';
import { typefaceCredits } from '#engine/site/lib/assets.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { dataFiles, dataTermsLine, licenceOf, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import { byImportance, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { config, family } from '#engine/tools/lib/config.mjs';
import { letter, mailLink } from './give.ts';
import { country, mapFrame, spot } from './drawing.ts';
import { allLists } from './lists.ts';
import { course, frame, gates, lastPair, linkTo, pair, placeField, slugOf, titleBlock } from './shell.ts';

const words = (keys: readonly string[]): string => JSON.stringify(Object.fromEntries(keys.map((k) => [k.replace(/^[a-z]+\./, ''), t(k)])));

// ---- Search (2.22) -----------------------------------------------------------------------------------------------------------

// The field has no `name`: without scripts the form then sends no words to the host, and leads to the lists on this page.
export function searchPage(ctx: Ctx): void {
  const { store } = ctx;
  const S = words(['search.title', 'search.one', 'search.many', 'search.none', 'search.noneHelp', 'search.inUnit', 'search.untitled', 'search.short', 'search.failed', 'search.failed.link', 'search.more', 'search.moreLetters', 'search.similar', 'search.similarOnly', 'search.similarHelp', 'search.texts', 'search.textsHelp', 'search.textsSome', 'search.textsOnly', 'search.scope', 'search.scopeAll', 'search.scopeNone']);
  ctx.page('/search/', frame(store, { url: '/search/', title: t('search.title'), desc: t('search.desc'), scripts: ['/assets/search.js'] }, h`${titleBlock({ title: t('search.title'), more: h`<form class="find" action="/search/" role="search" aria-label="${t('search.title')}"><label for="q">${t('search.words')}</label><span class="find-line"><input id="q" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('find.go')}</button></span></form>` })}
<noscript>${course(h`<p>${t('search.page.noscript')}</p>`)}</noscript>
<div class="course answers"><div class="wide"><p id="find-status" class="status" data-fills="search" role="status"></p><div id="results" data-fills="search" data-strings="${S}"></div></div></div>
${course(h`<h2>${t('az.title')}</h2>${allLists(store)}`, { dark: true })}${lastPair(store, { noSwitch: true })}`), { family: 'search' });
}

// ---- The map (2.23) -------------------------------------------------------------------------------------------------------------

export function mapPage(ctx: Ctx): void {
  const { store } = ctx;
  const places = (store.byClass.get('place') ?? []).filter((r) => hasPage(store, r)).sort(byImportance);
  // One file of points: the name, the address, the land and the spot of each place in the drawing.
  const points = places.flatMap((r) => { const at = r.geo ? spot(r.geo[0], r.geo[1]) : undefined; return at ? [[r.label, r.url, slugOf(r.area ?? ''), at.x, at.y]] : []; });
  ctx.out.write('search/map.json', `${JSON.stringify({ v: 1, ...mapFrame, points })}\n`);
  const S = words(['map.one', 'map.many', 'map.none', 'map.failed', 'map.whole']);
  ctx.page('/map/', frame(store, { url: '/map/', title: t('map.title'), desc: t('map.desc'), scripts: ['/assets/map.js'] }, h`${titleBlock({ title: t('map.title'), lede: t('golan') })}
${course(h`<div class="map-tools" data-map-tools hidden><label for="land">${t('map.lands')}</label><select id="land"><option value="">${t('map.all')}</option>${store.areas.map((a) => h`<option value="${slugOf(a.id)}">${a.label}</option>`)}</select></div>
<p id="map-status" class="status" data-fills="map" role="status"></p><div id="map" data-fills="map" data-strings="${S}">${country(store)}</div>`, { dark: true, cls: 'map-course' })}
${course(h`<h2>${t('map.list')}</h2>`, { cls: 'over-rows' })}
${store.areas.map((a) => { const mine = places.filter((r) => r.area === a.id); return pair({ id: slugOf(a.id), told: h`<h3 class="plate-name"><a class="nm" href="${addressOf(a.id)}">${a.label}</a></h3><p>${capital(String(a.note ?? ''))}.</p>`, shown: mine.length ? h`<ul class="plain">${mine.slice(0, 40).map((r) => h`<li>${linkTo(store, r)}</li>`)}</ul>` : h`<p>${t('places.count.none')}</p>` }); })}
${course(h`<h2>${t('map.sources')}</h2><p>The coast and the rivers are drawn from Natural Earth, which is in the public domain. The position of each place has its source on the page of the place. The map shows no boundary.</p>`)}${lastPair(store)}`), { family: 'map' });
}

// ---- A pair (2.21) ----------------------------------------------------------------------------------------------------------------

export function tiePage(ctx: Ctx): void {
  const { store } = ctx;
  // What the script says between two records: the words of each tie, read from either side.
  const ties = Object.fromEntries(Object.entries(store.schema.predicates).map(([k, p]) => [k, [p.out, p.in]]));
  ctx.out.write('search/pair.json', `${JSON.stringify({ v: 1, own: { course: 'period', gate: 'story', script: 'topic' }, ties })}\n`);
  const S = words(['tie.answer', 'tie.none', 'tie.failed', 'tie.unknown', 'tie.short']);
  const stories = (store.byClass.get('story') ?? []).slice(0, 12);
  ctx.page('/pair/', frame(store, { url: '/pair/', title: t('tie.title'), desc: t('tie.lede'), scripts: ['/assets/pair.js'] }, h`${titleBlock({ title: t('tie.title'), lede: t('tie.lede') })}
<noscript>${course(h`<p>${t('tie.noscript')}</p>`)}</noscript>
${course(h`<form class="tie" action="/pair/" data-tie><p><label for="tie-from">${t('tie.first')}</label><input id="tie-from" type="search" list="tie-names" autocomplete="off" spellcheck="false"></p><p><label for="tie-to">${t('tie.second')}</label><input id="tie-to" type="search" list="tie-names" autocomplete="off" spellcheck="false"></p><datalist id="tie-names"></datalist><button type="submit">${t('tie.go')}</button></form>
<p id="tie-status" class="status" data-fills="tie" role="status"></p><div id="tie" data-fills="tie" data-strings="${S}"></div>`, { cls: 'answers' })}
${course(h`<h2>${t('tie.start')}</h2>${stories.length ? h`<ul class="ways">${stories.map((r) => h`<li>${linkTo(store, r)}</li>`)}</ul>` : h`<p>${t('gates.none')}</p>`}`, { dark: true })}${lastPair(store, { noSwitch: true })}`), { family: 'pair' });
}

// ---- The pages about the museum (2.24) ----------------------------------------------------------------------------------------------

const file = (name: string): Raw => h`<a href="${repositoryUrl()}/blob/main/${name}" rel="external">${name}</a>`;
/** A copyright line in two pieces, years and holder: otherwise "2019 The Work Sans Project" reads like a count of works. */
const creditLine = (line: string): Raw => { const m = /^(Copyright (?:\(c\) |© )?[\d-]+),? (.+)$/i.exec(line); return m ? h`<span>${m[1]!}</span> <span>${m[2]!}</span>` : h`${line}`; };
const ABOUT = ['method', 'sources', 'data', 'api', 'cite', 'access', 'privacy', 'colophon'] as const;

export function aboutPages(ctx: Ctx): void {
  const { store } = ctx;
  const { title, tagline } = config();
  const { parent } = family();
  const total = [...store.byClass].filter(([c]) => c !== 'media').reduce((n, [, l]) => n + l.length, 0);
  const own = (store.byClass.get('source') ?? []).filter((s) => ['dataset', 'museum-collection'].includes(s.kind)).sort((a, b) => (a.sort < b.sort ? -1 : 1));
  const page = (key: string, desc: string, body: Raw, fam = 'about') => {
    const url = key ? `/about/${key}/` : '/about/';
    const name = key ? t(`about.${key}.title`) : t('about.title');
    ctx.page(url, frame(store, { url, title: name, desc }, h`${titleBlock({ title: name, lede: desc, emblem: !key })}${body}${lastPair(store)}`), { family: fam });
  };
  const told = (text: Raw, shown: Raw | '' = ''): Raw => pair({ told: text, shown });

  page('', `${title} is a museum of the history of Syria on the web. It tells the story, and beside it shows what the story rests on.`, h`${told(h`<h2>What it is</h2><p>${tagline} The museum belongs to the family of <a href="${parent.url}" rel="external">${parent.name}</a>. It is free, it has no accounts, and all of its records are open.</p><p>A pale course tells the story in plain words. The dark course beside it or under it shows the object, the text or the source behind the story. The museum is still small: these are the first stones of a wall.</p>`, h`<p><span class="big-n" data-claim="records">${num(total)}</span> records</p><p>AI agents built the museum. No human historian has reviewed its texts.</p>`)}
${letter('write', 'Write to the museum', h`<p>Write to this address with a question, a comment or a concern, to work with the museum, or to volunteer. If something here is wrong, name the page and, if you can, a source that shows it.</p>`)}
${told(h`<h2>Take part</h2><p>The museum lacks many places, crafts and readers. <a href="/about/volunteer/">${t('about.volunteer.title')}</a> says how you can help. <a href="/about/donate/">${t('about.donate.title')}</a> lists the ways to give money, and the <a href="https://shop.islam.museum/" rel="external">shop</a> belongs to the whole family of museums.</p>`)}
${course(h`<h2>Read on</h2><ul class="ways">${ABOUT.map((k) => h`<li><a href="/about/${k}/">${t(`about.${k}.title`)}</a></li>`)}</ul>`, { dark: true })}`);

  page('method', 'AI agents built this museum and wrote its texts under the direction of the founder of islam.museum, and the second reader of a page is an AI model.', h`${told(h`<h2>How a record is made</h2><p>A program reads the open record of a museum, a library or a table of data, and keeps the facts that the museum needs. Each fact keeps the number of its source. A note number on a page leads to a row in the list of sources of that page.</p><p>The texts are written by AI models. The end of each text names the model and the day. A small program looks up every citation of a scanned book on its page; it cannot judge the meaning.</p>`, h`<p>The records: ${file('data')}</p><p>The texts: ${file('content/en')}</p><p>The programs: <a href="https://github.com/amado2k5/museum-engine" rel="external">the engine of the museums</a></p>`)}
${told(h`<h2>When a thing is told in more than one way</h2><p>Some pages are about a thing on which people and states do not agree. Such a page gives first what is agreed. Then each account stands under its label, in an order that is fixed and says nothing about weight. The museum gives no verdict. A second reader looks at such a page before it is shown, and this reader is an AI model too.</p><p>This museum names an armed group of the modern period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom.</p>`, h`<p>The labels: ${file('schema/perspectives.json')}</p><p>The frames: ${file('docs/engineering/05-editorial-frames.md')}</p>`)}
${told(h`<h2>Pictures</h2><p>A picture stands here only under an open licence, with its maker or holder and its licence beside it. The museum does not show pictures of prophets or of the Companions, in the art of any tradition. It has no picture made by an AI, and no photograph of the dead, the wounded or the detained.</p>`, h`<p>What the museum saw in each picture: ${file('schema/media-review')}</p>`)}
${told(h`<h2>How to report an error</h2><p>Write what is wrong and where, with your source. You can send it to ${mailLink()}, or put it in the open list of questions of the repository. The museum corrects the record, and the change stays in its open history.</p>`, h`<p><a href="${repositoryUrl()}/issues" rel="external">The list of questions</a></p>`)}`, 'method');

  page('sources', 'Every collection of data that the museum takes from, with its licence, and the licences of the texts and the pictures.', h`${told(h`<h2>The collections of data</h2><p>The museum takes data from <span data-claim="data-sources">${num(own.length)}</span> open collections. Articles, books and web pages are cited on the pages that use them.</p><p><a href="/az/source/">Every source, A to Z</a></p>`, h`<dl class="facts">${own.map((s) => { const l = licenceOf(store, s); return h`<div><dt>${linkTo(store, s)}</dt><dd>${l ? (l.url ? h`<a href="${l.url}" rel="external">${l.label}</a>` : l.label) : ''}</dd></div>`; })}</dl>`)}
${told(h`<h2>The licences of this museum</h2><p>The texts are under ${textLicence()}. ${dataTermsLine(store)} Each picture keeps the licence that stands beside it, with the name of its holder.</p>`, h`<p>A source whose licence does not let the museum copy is cited, and a link leads to it. No text and no picture of it stands here.</p>`)}`);

  const files = dataFiles(store);
  page('data', 'The records of the museum as files that anyone can take and use.', h`${told(h`<h2>The files</h2><p>One file holds the records of one class, one record on each line, as JSON packed with gzip. The list of the files with their sizes and terms is a file too.</p>`, h`<p><a href="/data/index.json">/data/index.json</a></p><dl class="facts">${files.map((f) => h`<div><dt><a href="/data/${f.name}">${f.name}</a></dt><dd>${num(f.ids.size)} lines, ${f.licence}</dd></div>`)}</dl>`)}
${files.some((f) => f.credit.length) ? told(h`<h2>Whom to name</h2><p>These sources ask for credit when their data is used again.</p>`, h`<ul class="plain">${[...new Map(files.flatMap((f) => f.credit.map((c) => [c.source.id, c.source] as const))).values()].map((s: R) => h`<li>${linkTo(store, s)}: ${licenceOf(store, s)?.label ?? ''}</li>`)}</ul>`) : ''}`);

  // The engine writes the words of this page. Each heading keeps the id of the engine: the footer leads to #mcp. Beside a telling stands the address it is about.
  // The engine links a page of the licences; here the licences stand on the page of the sources.
  const ownTerms = (body: Raw): Raw => raw(body.s.replace(/<a href="\/about\/licences\/">[^<]*<\/a>/, h`<a href="/about/sources/">${t('about.sources.title')}</a>`.s));
  const api = apiPage(store);
  const place = (path: string): Raw => h`<p><a href="${path}"><code>${path.split(/(?<=[/.-])/).map((x, i) => h`${i ? raw('<wbr>') : ''}${x}`)}</code></a></p>`;
  const beside: Record<string, Raw> = { files: place(`${API}index.json`), mcp: h`<p><code>${MCP}</code></p>`, graph: place(GRAPH), description: place(OPENAPI) };
  page('api', api.line, h`${told(api.intro)}${api.sections.map((s) => told(h`<h2 id="${s.id}">${s.title}</h2>${ownTerms(s.body)}`, beside[s.id] ?? ''))}`);

  const one = (store.byClass.get('place') ?? []).slice().sort(byImportance)[0];
  page('cite', 'Each page gives its own citation under the list of its sources.', h`${told(h`<h2>The form</h2><p>Give the title of the page, the name of the museum and the address. Name a source of the page as well when your sentence rests on it.</p>`, one ? h`<p class="cite-line">“${one.label}.” <cite>${title}</cite>. ${origin()}${one.url}</p>` : '')}
${told(h`<h2>An address stays</h2><p>The address of a page does not change. If a record gets a better name, the old address leads to the new one.</p>`, h`<p>The addresses that the museum has given: ${file('site/addresses.lock')}</p>`)}`);

  page('access', 'The museum can be read with the eyes, the ears or the keyboard, and with every script turned off.', h`${told(h`<h2>Tell, Show, Both</h2><p>The switch in the header folds the pale courses or the dark ones. In “Tell” one picture stays between two tellings. The titles, the list of sources and the two ways on are never folded. The browser keeps your choice on your device.</p>`, h`<p>${t('sw.what')}</p>`)}
${told(h`<h2>The keyboard and the screen reader</h2><p>Every link and every control can be reached with the Tab key, in the order of the page, and has a ring around it when it is in use. The switch works with the arrow keys. A name in another script is marked with its language, so that a voice can change with it.</p>`, h`<p>Every picture has a description in words.</p>`)}
${told(h`<h2>Without scripts</h2><p>Every page is whole without scripts. Three parts need one: the search, the points on the map, and the page that ties two things. Each of them has a list in its place.</p>`, h`<p><a href="/az/">${t('az.title')}</a></p>`)}
${told(h`<h2>What is known not to work</h2><p>The museum speaks English only. An inscription that no source reads stands here without a reading.</p>`)}`);

  page('privacy', 'The museum sets no cookies, has no accounts and counts no visitors.', h`${told(h`<h2>What stays with you</h2><p>The search runs in the browser. What you type is not sent to the museum: in the address of a search the words stand behind the sign #, and a browser keeps that part to itself. The page asks the host for small files of names, and each is named after the first letters of a word.</p><p>The page “A pair” is different in one point: it sends the names of the two records to the connections service of the museum, because that service finds the way between them.</p>`, h`<p>On your device, and nowhere else: the theme, and the choice of Tell, Show or Both.</p>`)}
${told(h`<h2>What the host adds</h2><p>The host of the site, Cloudflare, adds one script to each page, which lets a program that a visitor uses ask for the tools of the page.</p>`, h`<p><code>/.webmcp/bridge.js</code></p>`)}
${told(h`<h2>When you write or give</h2><p>If you write to the museum, your letter goes to a mailbox of ${parent.name}. It holds your address and what you wrote. Send nothing that must stay secret.</p><p>If you follow a link on the page “${t('about.donate.title')}”, you leave the museum. The service that you choose handles the payment under its own rules. The museum never sees your card.</p>`, h`<p>${mailLink()}</p><p><a href="/about/donate/">${t('about.donate.title')}</a></p>`)}`);

  page('colophon', 'What the museum is made with, and who made it.', h`${told(h`<h2>The typefaces</h2><p>Gentium Plus sets the running text and Greek names. Cardo supplies additional Greek letters. Work Sans sets the words of the museum itself. Arabic stands in IBM Plex Sans Arabic, and the Arabic names in a dark course in Aref Ruqaa. Noto Naskh Arabic supplies punctuation. The Noto families also set Armenian, Hebrew, Syriac, Palmyrene, cuneiform and Ugaritic. The museum serves each typeface cut to the letters that it needs. The licences of Gentium Plus and IBM Plex Sans Arabic reserve their names. The museum calls the cut files Two Stones Text and Two Stones Arabic.</p>`, h`<dl class="facts">${typefaceCredits().map((c) => h`<div><dt>${c.cutFrom}${c.family === c.cutFrom ? '' : `, served as “${c.family}”`}</dt><dd>${creditLine(c.copyright)}${c.licence ? h` <a href="${c.licence}">SIL Open Font License 1.1</a>` : ''}</dd></div>`)}</dl>`)}
${told(h`<h2>The makers</h2><p>AI agents built this museum: Claude models of Anthropic wrote its programs, its design and its texts, under the direction of the founder of ${parent.name}.</p>`, h`<p><a href="${repositoryUrl()}" rel="external">The source code of the museum</a></p><p><a href="https://github.com/amado2k5/museum-engine" rel="external">The source code of the engine</a></p>`)}
${told(h`<h2>The map</h2><p>The coast and the rivers are drawn from Natural Earth, which is in the public domain.</p>`, h`<p><a href="https://www.naturalearthdata.com/" rel="external">Natural Earth</a></p>`)}`);
}

// ---- A wrong address (2.25) ------------------------------------------------------------------------------------------------------------

export function notFound(ctx: Ctx): void {
  const { store } = ctx;
  ctx.notFound(frame(store, { url: '/404.html', title: t('notfound.title'), index: false }, h`${titleBlock({ title: t('notfound.title'), lede: t('notfound.text'), more: placeField('nf-find') })}
${course(h`<ul class="ways"><li><a href="/search/">${t('notfound.search')}</a></li><li><a href="/az/">${t('az.title')}</a></li></ul>`)}${lastPair(store, { noSwitch: true })}`));
}
export { gates };
export type { Store };
