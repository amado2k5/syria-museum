// The two ways to take part: the page for volunteers and the page of the gifts, with the letter that both lead to
// (docs/engineering/03-information-architecture.md, 2.24). The shop is a site of the family, and has no page here.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import type { Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { family } from '#engine/tools/lib/config.mjs';
import { course, frame, lastPair, mailOf, pair, slugOf, titleBlock } from './shell.ts';

export const mailLink = (): Raw => h`<a href="mailto:${mailOf()}">${mailOf()}</a>`;
/** The letter in a dark course that no state of the switch folds away. */
export const letter = (id: string, title: string, body: Raw): Raw => course(h`<h2 id="${id}">${title}</h2><p class="mail">${mailLink()}</p>${body}`, { dark: true });

/** The ways to give of islam.museum, as its own page names them (https://islam.museum/en/support/, read on 27 December 2026). They belong to the whole family. */
export const WAYS: readonly { name: string; url: string; when?: string }[] = [
  { name: 'PayPal', url: 'https://www.paypal.com/donate/?business=KHXBWQAVZK3VE&no_recurring=0&item_name=Support+islam.museum%21+An+ad-free%2C+open-source+archive+mapping+14+centuries+of+Islamic+history%2C+figures%2C+and+heritage.&currency_code=CAD' },
  { name: 'GoFundMe', url: 'https://www.gofundme.com/f/help-keep-islammuseum-free-for-everyone' },
  { name: 'LaunchGood', url: 'https://www.launchgood.com/v4/campaign/build_the_worlds_first_open_digital_museum_of_islam_islammuseum' },
  { name: 'Buy Me a Coffee', url: 'https://buymeacoffee.com/islammuseum' },
  { name: 'Patreon', url: 'https://www.patreon.com/14118699/join', when: 'A membership, paid each month' },
  { name: 'GitHub Sponsors', url: 'https://github.com/sponsors/amado2k5', when: 'Each month or once' },
  { name: 'Raisely', url: 'https://build-islam-museum.raiselysite.com/', when: 'Each month or once' },
];
const COSTS = 'https://islam.museum/en/support/';
const PARENT_VOLUNTEER = 'https://islam.museum/en/volunteer/';

const fact = (name: Raw | string, value: Raw): Raw => h`<div><dt>${name}</dt><dd>${value}</dd></div>`;
/** A number that the engine counts again (`check claims`), or the words for none: the engine has no count of an empty land. */
const counted = (store: Store, claim: string): Raw => {
  const [, cls = '', part, value] = claim.split(':');
  const list = (store.byClass.get(cls) ?? []).filter((r) => !part || (part === 'kind' ? r.kind === value : r.area === `area/${value}`));
  return list.length ? h`<span class="big-n" data-claim="${claim}">${num(list.length)}</span>` : h`none yet`;
};
const told = (text: Raw, shown: Raw | '' = ''): Raw => pair({ told: text, shown });

export function volunteerPage(ctx: Ctx): void {
  const { store } = ctx;
  const { parent } = family();
  const url = '/about/volunteer/';
  const desc = 'Help Two Stones to tell more of the history of Syria, and to show where each story comes from.';
  ctx.page(url, frame(store, { url, title: t('about.volunteer.title'), desc }, h`${titleBlock({ title: t('about.volunteer.title'), lede: desc, emblem: true })}
${told(h`<h2>What the museum lacks</h2><p>This museum is a wall with many gaps. Beside this text stands the number of places that it holds in each land. The lands with none or few need you most.</p><p>Tell us about a town or a village that is missing. Give its name, in Arabic too if you can, and a book, an article or a public record that speaks of it.</p>`,
    h`<h3>Places in each land</h3><dl class="facts lands-count">${store.areas.map((a) => fact(a.label, counted(store, `records:place:area:${slugOf(a.id)}`)))}</dl>`)}
${told(h`<h2>The crafts and the alphabets</h2><p>The museum wants to tell of inlaid wood, glass, silk, soap, steel and mosaic. Do you know one of these crafts, or a good book about it? Tell us who made the thing, where, and which source says so.</p><p>Can you read Syriac, Aramaic, Greek, Ugaritic or old Arabic script? Compare our readings with the inscriptions, and tell us where we are wrong.</p>`,
    h`<dl class="facts">${fact('Pages of crafts', counted(store, 'records:topic:kind:craft'))}${fact('Pages of alphabets', counted(store, 'records:topic:kind:script'))}</dl>`)}
${told(h`<h2>The communities of Syria</h2><p>Each community should be told in its own words, from its own books. Name a printed or public source in which your community tells its history. The museum puts it beside the other accounts and takes no side.</p>`,
    h`<dl class="facts">${fact('Peoples and communities with a record', counted(store, 'records:group'))}</dl>`)}
${told(h`<h2>A reader who knows the subject</h2><p>AI agents built this museum, and no human historian has reviewed its texts. If you teach or study the history of Syria, choose one page and read it against its sources. Tell us which sentence does not hold.</p>`,
    h`<p><a href="/about/method/">${t('about.method.title')}</a></p><p><a href="${repositoryUrl()}" rel="external">The records and the programs, for those who work with code</a></p>`)}
${course(h`<h2>Your safety comes first</h2><p>Do not travel for this museum. Do not enter a closed or dangerous place, and do not take photographs where it is unsafe or forbidden. Everything asked for here can be done at a table, with books and public records.</p><p>Do not send anything that could put you or another person in danger, such as where somebody lives now.</p>`)}
${letter('write', 'Write to the museum', h`<p>Say what you know, which page it belongs to, and which source shows it. One line is enough to begin.</p><p>Volunteers are not paid. <a href="${PARENT_VOLUNTEER}" rel="external">Volunteering for all the museums of ${parent.name}</a></p>`)}
${lastPair(store)}`), { family: 'about' });
}

export function donatePage(ctx: Ctx): void {
  const { store } = ctx;
  const { parent } = family();
  const url = '/about/donate/';
  const desc = `A gift helps to keep Two Stones and the other museums of ${parent.name} free for everyone.`;
  ctx.page(url, frame(store, { url, title: t('about.donate.title'), desc }, h`${titleBlock({ title: t('about.donate.title'), lede: desc, emblem: true })}
${told(h`<h2>Where the money goes</h2><p>Your gift goes to ${parent.name}, the parent of this museum. It serves the whole family of museums, and not Syria alone. The founder pays the costs of the family.</p>`,
    h`<p>What the museums cost: <a href="${COSTS}" rel="external">the costs, on the site of ${parent.name}</a></p>`)}
${told(h`<h2>What a gift does not buy</h2><p>Every page is free, for those who give and for those who do not. No access is sold. A gift buys no say in what the museum tells or shows.</p>`,
    h`<p>How the museum decides what it writes: <a href="/about/method/">${t('about.method.title')}</a></p>`)}
${course(h`<h2 id="ways">Ways to give</h2><p>Each link leads out of the museum, to a service that handles the payment. The museum never sees your card.</p><ul class="give">${WAYS.map((w) => h`<li><a href="${w.url}" rel="external">${w.name}</a>${w.when ? h` <span class="small">${w.when}</span>` : ''}</li>`)}</ul>`, { dark: true })}
${course(h`<h2>Other ways to help</h2><p>You can also give time and knowledge. <a href="/about/volunteer/">${t('about.volunteer.title')}</a> says what the museum lacks. A question about a gift can go to ${mailLink()}.</p>`)}
${lastPair(store)}`), { family: 'about' });
}
