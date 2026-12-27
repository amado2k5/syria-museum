// The drawing of the country: the coast and the rivers of Natural Earth in the frame of the museum (tools/drawing.py), without a boundary.
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import type { Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import drawing from '../data/drawing.json' with { type: 'json' };

const [west, south, east, north] = drawing.frame as [number, number, number, number];
/** Where a position stands in the drawing, or nothing when it lies outside the frame. */
export function spot(lat: number, lon: number): { x: number; y: number } | undefined {
  if (lon < west || lon > east || lat < south || lat > north) return undefined;
  return { x: Math.round((lon - west) / (east - west) * drawing.width), y: Math.round((north - lat) / (north - south) * drawing.height) };
}
const svg = (inner: Raw | '', label: string): Raw => h`<svg viewBox="0 0 ${drawing.width} ${drawing.height}" width="${drawing.width}" height="${drawing.height}" role="img" aria-label="${label}"><use href="/drawing.svg#d"/>${inner}</svg>`;

/** The small drawing with one point, and the note that stands on every map. */
export function locator(label: string, lat: number, lon: number): Raw | '' {
  const at = spot(lat, lon);
  if (!at) return '';
  return h`<figure class="loc">${svg(h`<circle class="loc-ring" cx="${at.x}" cy="${at.y}" r="34"/><circle class="loc-point" cx="${at.x}" cy="${at.y}" r="13"/>`, t('loc.alt', label))}<figcaption>${t('golan')}</figcaption></figure>`;
}
/** The drawing with the names of the five lands. */
export const country = (store: Store, o: { id?: string } = {}): Raw =>
  h`<div class="country"${o.id ? h` id="${o.id}"` : ''}>${svg('', t('map.alt'))}<ul class="lands"${raw(' aria-hidden="true"')}>${store.areas.map((a) => h`<li class="at-${a.id.slice(5)}">${a.label.replace(/^The /, '')}</li>`)}</ul></div>`;
export const mapFrame = { frame: drawing.frame, width: drawing.width, height: drawing.height };
