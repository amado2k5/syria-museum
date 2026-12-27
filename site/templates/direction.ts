// The direction of writing belongs to the script and not to the page of an alphabet: right to left for the Aramaic scripts, Arabic and
// Hebrew, left to right for Greek, Latin, Armenian and Ugaritic. The table is the engine's (site/lib/scripts.ts).
import { scriptsIn } from '#engine/site/lib/scripts.ts';

/** The direction of a text by its first letter that has a script of its own; Latin has none in the table and runs from left to right. */
export const directionOf = (text: string): 'ltr' | 'rtl' => scriptsIn(text)[0]?.dir ?? 'ltr';
