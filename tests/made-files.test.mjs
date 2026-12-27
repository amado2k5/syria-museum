// The files that the tools of the museum make are the ones that its design gives, and the rules of its first pages hold.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { drawingSvg, emblemSvg } from '../tools/static.mjs';
import { stepSize, tokensCss } from '../tools/tokens.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const text = (file) => readFileSync(join(ROOT, file), 'utf8');
const lines = (dir) => readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.jsonl')).flatMap((f) => text(join(dir, f)).split('\n').filter(Boolean).map((l) => JSON.parse(l)));

test('the colours and the sizes of the styles are those of site/design.json', () => {
  assert.equal(text('site/styles/tokens.css'), tokensCss());
});

test('a size stands on the half pixel, and on the whole pixel on a television', () => {
  assert.equal(stepSize(18, 1.25, 1), 22.5);
  assert.equal(Number.isInteger(stepSize(30, 1.25, 1)), true);
});

test('the drawings of site/static/ are made from the data of the museum', () => {
  assert.equal(text('site/static/favicon.svg'), emblemSvg());
  assert.equal(text('site/static/drawing.svg'), drawingSvg());
});

test('the icon for a telephone is a picture of 180 by 180 px without a transparent corner', () => {
  const png = readFileSync(join(ROOT, 'site/static/apple-touch-icon.png'));
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [180, 180]);
  // The colour type of a PNG: 2 is colour without transparency.
  assert.equal(png[25], 2);
});

test('no colour is typed in a stylesheet: each is a token', () => {
  for (const f of ['base.css', 'courses.css', 'parts.css']) assert.doesNotMatch(text(`site/styles/${f}`), /#[0-9a-f]{3,8}\b(?![^{]*\{)|\brgba?\(|\bhsla?\(/i, f);
});

test('a picture of the slice shows an object that its holder gave free, and never the synagogue', () => {
  const media = lines('data/media');
  assert.ok(media.length > 0);
  for (const m of media) {
    assert.equal(m.lic, 'cc0', m.id);
    assert.doesNotMatch(JSON.stringify(m), /synagogue/i, m.id);
  }
});
