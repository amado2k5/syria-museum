// Two Stones, the museum of Syria: which pages it has, at which addresses, and its style sheets
// (docs/engineering/03-information-architecture.md and 04-design-system.md).
import type { Museum } from '#engine/site/kit/museum.ts';
import { azPages, classIndex } from './templates/lists.ts';
import { agePages, craftsPage, gatesPages, homePage, landPages, peoplePage, placesPage, scriptsPage, wallPage } from './templates/landings.ts';
import { donatePage, volunteerPage } from './templates/give.ts';
import { recordPages } from './templates/record.ts';
import { LOOK } from './templates/shell.ts';
import { aboutPages, mapPage, notFound, searchPage, tiePage } from './templates/tools.ts';

export default {
  styles: { sheet: ['tokens.css', 'fonts.css', 'base.css', 'courses.css', 'parts.css'] },
  ...LOOK,
  engineScripts: ['search-keys.js', 'search-text.js', 'theme.js'],
  classIndex,
  standsFor: {
    period: (r) => `/course/${r.slug}/`,
    story: (r) => `/gate/${r.slug}/`,
    topic: (r) => (r.kind === 'script' ? `/script/${r.slug}/` : undefined),
  },
  pages(ctx) {
    homePage(ctx);
    wallPage(ctx);
    agePages(ctx);
    placesPage(ctx);
    landPages(ctx);
    scriptsPage(ctx);
    craftsPage(ctx);
    peoplePage(ctx);
    gatesPages(ctx);
    recordPages(ctx);
    azPages(ctx);
    searchPage(ctx);
    mapPage(ctx);
    tiePage(ctx);
    aboutPages(ctx);
    volunteerPage(ctx);
    donatePage(ctx);
    notFound(ctx);
  },
} satisfies Museum;
