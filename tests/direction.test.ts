// The letters of an alphabet run in the direction of their own script.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { directionOf } from '../site/templates/direction.ts';

const ROOT = join(import.meta.dirname, '..');

test('a script runs in its own direction', () => {
  for (const [name, text] of [['Arabic', 'ا ب'], ['Syriac', 'ܐ ܒ'], ['Hebrew', 'א ב'], ['Palmyrene', '𐡠 𐡡'], ['Imperial Aramaic', '𐡀 𐡁'], ['Nabataean', '𐢀 𐢃'], ['Phoenician', '𐤀 𐤁']]) assert.equal(directionOf(text!), 'rtl', name);
  for (const [name, text] of [['Greek', 'Α Β'], ['Latin', 'A B'], ['Armenian', 'Ա Բ'], ['Ugaritic', '𐎀 𐎁']]) assert.equal(directionOf(text!), 'ltr', name);
});

test('no template writes a direction from right to left by hand', () => {
  const dir = join(ROOT, 'site', 'templates');
  for (const f of readdirSync(dir)) assert.doesNotMatch(readFileSync(join(dir, f), 'utf8'), /dir="rtl"/, f);
});
