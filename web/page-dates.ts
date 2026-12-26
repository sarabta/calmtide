import { createHash } from 'node:crypto';
import DATES from './page-dates.json';
import type { GuidePage } from './guides';

/**
 * When each guide and home page was first published and when its text last changed, per language, kept in page-dates.json.
 * The file is written by `npm run dates`, which gives a new date only to the pages whose text is different;
 * a test fails when a page was edited and that was forgotten. So the date a reader sees is always a real one.
 */
export interface PageDate {
  published: string;
  updated: string;
  /** fingerprint of the text that `updated` belongs to */
  hash: string;
}

export const PAGE_DATES: Record<string, PageDate> = DATES;

/** Everything a visitor reads on the page that is particular to it. */
export function pageHash(g: GuidePage): string {
  const text = JSON.stringify([g.h1, g.lead, g.sections.map((s) => [s.h, s.html]), g.faq.map((f) => [f.q, f.a]), g.sources]);
  return createHash('sha256').update(text).digest('hex').slice(0, 12);
}
