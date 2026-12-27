#!/usr/bin/env node
// Writes site/styles/tokens.css from site/design.json and site/data/drawing.json, so that no colour and no size is typed twice.
//   node tools/tokens.mjs           writes the file
//   node tools/tokens.mjs --check   fails when the file is not what the design gives
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'));
const kebab = (s) => s.replace(/_/g, '-').replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** The size of a step in px (docs/engineering/04-design-system.md, 2.2): the base times the scale, to the half pixel; to the whole pixel on a television. */
export function stepSize(base, scale, step) {
  const grid = base >= 29 ? 1 : 2;
  return Math.floor(base * scale ** step * grid + 0.5 + 1e-9) / grid;
}

export function tokensCss(design = read('site/design.json'), drawing = read('site/data/drawing.json')) {
  const { base, scale, steps, measure, leading } = design.type;
  const colours = (theme) => Object.entries(design.themes[theme].tokens).map(([k, v]) => `--${kebab(k)}: ${v};`).join(' ');
  const rem = (px, at) => `${Number((px / at).toFixed(4))}rem`;
  const sizes = (at) => [-1, 1, 2, 3, 4, 5].map((n) => `--s${n < 0 ? 'm' : n}: ${rem(stepSize(at, scale, n), at)};`).join(' ');
  const root = (at) => `:root { font-size: ${Number((at / 16 * 100).toFixed(4))}%; ${sizes(at)} }`;
  const lands = Object.entries(drawing.lands).map(([id, [x, y]]) => `.at-${id.slice(5)} { left: ${(x / drawing.width * 100).toFixed(1)}%; top: ${(y / drawing.height * 100).toFixed(1)}%; }`);
  return `/* Made by tools/tokens.mjs from site/design.json and site/data/drawing.json. Do not edit by hand. */
:root { color-scheme: light; ${colours('light')} --measure: ${measure}ch; --leading: ${leading}; --column: ${design.layout.column}rem; --radius: ${design.radius.control}px; --fold: ${design.motion.fold.ms}ms ${design.motion.fold.easing}; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { color-scheme: dark; ${colours('dark')} } }
:root[data-theme="dark"] { color-scheme: dark; ${colours('dark')} }
${root(base)}
@media (width: 1280px) and (height: 720px) { ${root(steps['1600'])} }
${Object.entries(steps).map(([w, at]) => `@media (min-width: ${w}px) { ${root(at)} }`).join('\n')}
${lands.join('\n')}
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = join(ROOT, 'site', 'styles', 'tokens.css');
  if (process.argv.includes('--check')) {
    if (readFileSync(file, 'utf8') !== tokensCss()) { console.error('site/styles/tokens.css is not what site/design.json gives; run node tools/tokens.mjs'); process.exit(1); }
  } else writeFileSync(file, tokensCss());
}
