#!/usr/bin/env node
// Draws the files of site/static/ from site/design.json and site/data/drawing.json, so that no colour of them is typed:
//   drawing.svg            the coast and the rivers, for the map and for the small drawing of each place
//   favicon.svg            two stones, the pale one on the dark one
//   apple-touch-icon.png   the same sign, 180 by 180 px
//   share.jpg              the preview card, 1200 by 630 px: limestone with the name, basalt with one gold line
//
//   node tools/static.mjs            writes the two drawings
//   node tools/static.mjs --render   also draws the two pictures in a browser (Playwright of the engine in .engine/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'));

export function signSvg(design = read('site/design.json')) {
  const t = design.themes.light.tokens;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="11" fill="${t.ground}"/><rect y="11" width="24" height="2" fill="${t.rule}"/><rect y="13" width="24" height="11" fill="${t.ground2}"/><rect x="5" y="18" width="14" height="1.5" fill="${t.accent_on_ground2}"/></svg>\n`;
}

/** The drawing as a symbol: a page draws it with <use>, and it takes the colour of the page. */
export function drawingSvg(d = read('site/data/drawing.json')) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${d.width} ${d.height}"><symbol id="d" viewBox="0 0 ${d.width} ${d.height}"><path d="${d.rivers}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="${d.coast}" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/></symbol><use href="#d"/></svg>\n`;
}

async function render() {
  const design = read('site/design.json');
  const t = design.themes.light.tokens;
  const font = readFileSync(join(ROOT, 'site', 'fonts', read('site/fonts/fonts.json').find((f) => f.family === design.faces.reading && f.weight === '700' && f.style === 'normal' && f.subset === 'latin').file)).toString('base64');
  const page = (body, css) => `<!doctype html><meta charset="utf-8"><style>@font-face { font-family: M; font-weight: 700; src: url(data:font/woff2;base64,${font}); } html, body { margin: 0; } ${css}</style>${body}`;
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
    await shot(1200, 630, page(`<div class="a"><p>${design.name}</p></div><div class="b"><i></i></div>`,
      `.a { height: 376px; background: ${t.ground}; color: ${t.ink}; border-bottom: 4px solid ${t.rule}; display: flex; align-items: flex-end; } p { margin: 0 0 42px 80px; font: 700 168px/1 M; } .b { height: 250px; background: ${t.ground2}; } i { display: block; position: absolute; left: 80px; right: 80px; top: 500px; height: 4px; background: ${t.accent_on_ground2}; }`), 'share.jpg', 'jpeg');
    await shot(180, 180, page(signSvg(design).replace('<svg ', '<svg width="180" height="180" '), 'svg { display: block; }'), 'apple-touch-icon.png', 'png');
  } finally { await browser.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(join(ROOT, 'site', 'static', 'favicon.svg'), signSvg());
  writeFileSync(join(ROOT, 'site', 'static', 'drawing.svg'), drawingSvg());
  if (process.argv.includes('--render')) await render();
}
