// The ways to give and the ways to take part: every address is the one that the founder gave, and every page leads to them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { WAYS } from '../site/templates/give.ts';
import { mailOf } from '../site/templates/shell.ts';

const text = (file: string): string => readFileSync(join(import.meta.dirname, '..', file), 'utf8');

test('the page of the gifts has the seven ways of islam.museum, character by character', () => {
  assert.deepEqual(WAYS.map((w) => w.url), [
    'https://www.paypal.com/donate/?business=KHXBWQAVZK3VE&no_recurring=0&item_name=Support+islam.museum%21+An+ad-free%2C+open-source+archive+mapping+14+centuries+of+Islamic+history%2C+figures%2C+and+heritage.&currency_code=CAD',
    'https://www.gofundme.com/f/help-keep-islammuseum-free-for-everyone',
    'https://www.launchgood.com/v4/campaign/build_the_worlds_first_open_digital_museum_of_islam_islammuseum',
    'https://buymeacoffee.com/islammuseum',
    'https://www.patreon.com/14118699/join',
    'https://github.com/sponsors/amado2k5',
    'https://build-islam-museum.raiselysite.com/',
  ]);
});

test('the museum has one address for letters', () => {
  assert.equal(mailOf(), 'syria@islam.museum');
});

test('the header, the menu and the footer lead to Volunteer, Shop and Donate', () => {
  const shell = text('site/templates/shell.ts');
  for (const href of ['/about/volunteer/', 'https://shop.islam.museum/', '/about/donate/']) assert.ok(shell.includes(`'${href}'`), href);
  assert.equal([...shell.matchAll(/\$\{helpLinks\(/g)].length, 3);
});

test('no state of the switch folds the ways to give or the address for letters away', () => {
  // A dark course of a pair is folded in "Tell"; a course of its own never is.
  const page = text('site/templates/give.ts');
  assert.match(page, /\$\{course\(h`<h2 id="ways">/);
  assert.match(page, /export const letter = .*course\(/);
});
