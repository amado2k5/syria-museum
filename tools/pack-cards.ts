// Packs the preview cards that `.engine/tools/media/share.ts` made, and writes them into the pack index (derived/media/).
//   node tools/pack-cards.ts
//
// The engine's own command for this, `tools/media/pack.ts --family cards`, plans 0 files at the version that museum.json names: it lists the files of
// the media records alone, and a card belongs to a record of another class. This tool uses the engine's own parts and does the one
// step that is missing. Take it away when the engine packs the cards itself.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadMuseum } from '#engine/site/build.ts';
import { cardOf } from '#engine/site/lib/cards.ts';
import { load } from '#engine/site/lib/store.ts';
import { WORK } from '#engine/tools/lib/paths.ts';
import { familyOfKey, familyOfPack } from '#engine/tools/media/lib/pack-family.ts';
import { readIndex, writeIndex } from '#engine/tools/media/lib/pack-index.ts';
import type { IndexLine } from '#engine/tools/media/lib/pack-plan.ts';
import { TAR_END, tarHeader, tarPadding } from '#engine/tools/media/lib/tar-write.ts';

const NAME = 'cards-0001.tar';
await loadMuseum();
const store = load();
const keys = [...store.byId.values()].flatMap((r) => { const url = cardOf(store, r); return url ? [url.replace(/^\/media\//, '')] : []; }).sort();
const lines: IndexLine[] = [];
const parts: Buffer[] = [];
for (const k of keys) {
  const file = join(WORK, 'media', k);
  if (!existsSync(file)) throw new Error(`${k} is not made yet: run node .engine/tools/media/share.ts <folder of packs>`);
  const data = readFileSync(file);
  lines.push({ k, h: createHash('sha256').update(data).digest('hex'), n: data.length, p: NAME });
  parts.push(tarHeader(k, data.length), data, tarPadding(data.length));
}
const pack = Buffer.concat([...parts, TAR_END]);
writeFileSync(join(WORK, 'media-packs', NAME), pack);
const index = readIndex();
writeIndex({
  packs: [...index.packs.filter((p) => familyOfPack(p.name)?.name !== 'cards'), { name: NAME, sha256: createHash('sha256').update(pack).digest('hex'), bytes: pack.length, files: lines.length }].sort((a, b) => (a.name < b.name ? -1 : 1)),
  lines: [...index.lines.filter((l) => familyOfKey(l.k).name !== 'cards'), ...lines],
});
console.log(`${NAME}: ${lines.length} cards, ${pack.length} bytes`);
