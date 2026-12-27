#!/usr/bin/env node
// Makes the files of site/static/ from site/design.json, site/data/drawing.json and the emblem, site/static/emblem.svg, which is drawn by hand:
//   drawing.svg            the coast and the rivers, for the map and for the small drawing of each place
//   favicon.svg            the emblem
//   apple-touch-icon.png   the emblem, 180 by 180 px, on a ground of its own colour, without a transparent corner
//   share.jpg              the preview card, 1200 by 630 px: limestone with the name and the emblem, basalt with one gold line
//
//   node tools/static.mjs            writes the two drawings
//   node tools/static.mjs --render   also draws the two pictures in a browser (Playwright of the engine in .engine/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'));

/** The emblem: the one drawing that the header, the pages, the browser tab and the preview card share. */
export const emblemSvg = () => readFileSync(join(ROOT, 'site', 'static', 'emblem.svg'), 'utf8');

/** The drawing as a symbol: a page draws it with <use>, and it takes the colour of the page. */
export function drawingSvg(d = read('site/data/drawing.json')) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${d.width} ${d.height}"><symbol id="d" viewBox="0 0 ${d.width} ${d.height}"><path d="${d.rivers}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="${d.coast}" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/></symbol><use href="#d"/></svg>\n`;
}

async function render() {
  const design = read('site/design.json');
  const t = design.themes.light.tokens;
  const font = readFileSync(join(ROOT, 'site', 'fonts', read('site/fonts/fonts.json').find((f) => f.family === design.faces.reading && f.weight === '700' && f.style === 'normal' && f.subset === 'latin').file)).toString('base64');
  const page = (body, css) => `<!doctype html><meta charset="utf-8"><style>@font-face { font-family: M; font-weight: 700; src: url(data:font/woff2;base64,${font}); } html, body { margin: 0; } ${css}</style>${body}`;
  const sized = (px) => emblemSvg().replace('<svg ', `<svg width="${px}" height="${px}" `);
  const { chromium } = await import(pathToFileURL(join(ROOT, '.engine', 'node_modules', 'playwright', 'index.mjs')).href);
  const browser = await chromium.launch();
  try {
    const shot = async (width, height, html, file, type) => {
      const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
      await p.setContent(html, { waitUntil: 'load' });
      if (!await p.evaluate(`document.fonts.load('700 100px M').then((l) => l.length > 0)`)) throw new Error('the reading face did not load');
      await p.screenshot({ path: join(ROOT, 'site', 'static', file), type, ...(type === 'jpeg' ? { quality: 88 } : {}) });
      await p.close();
    };
    await shot(1200, 630, page(`<div class="a"><p>${design.name}</p></div>${sized(112)}<div class="b"><i></i></div>`,
      `.a { height: 376px; background: ${t.ground}; color: ${t.ink}; border-bottom: 4px solid ${t.rule}; display: flex; align-items: flex-end; } p { margin: 0 0 42px 80px; font: 700 168px/1 M; } .b { height: 250px; background: ${t.ground2}; } i { display: block; position: absolute; left: 80px; right: 80px; top: 500px; height: 4px; background: ${t.accent_on_ground2}; } svg { position: absolute; top: 44px; left: 80px; }`), 'share.jpg', 'jpeg');
    await shot(180, 180, page(sized(180), `body { background: ${t.link}; } svg { display: block; }`), 'apple-touch-icon.png', 'png');
  } finally { await browser.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(join(ROOT, 'site', 'static', 'favicon.svg'), emblemSvg());
  writeFileSync(join(ROOT, 'site', 'static', 'drawing.svg'), drawingSvg());
  if (process.argv.includes('--render')) await render();
}
