import { describe, expect, it } from 'vitest';
import { ALL_SOURCES, SITE_LANGS } from '../web/langs';
import { PAGE_DATES, pageHash } from '../web/page-dates';
import { SOURCE_LINKS } from '../web/source-links';

describe('guide dates', () => {
  const pages = SITE_LANGS.flatMap((L) => L.guides.map((g) => ({ id: `${L.code}/${g.slug}`, page: L.pages[g.slug]! })));

  it('belong to the text that is published (if this fails, run: npm run dates)', () => {
    expect(pages.filter(({ id, page }) => PAGE_DATES[id]?.hash !== pageHash(page)).map((p) => p.id)).toEqual([]);
    expect(Object.keys(PAGE_DATES).sort()).toEqual(pages.map((p) => p.id).sort());
  });

  it('are real days, and no guide changed before it was published', () => {
    for (const [id, d] of Object.entries(PAGE_DATES)) {
      for (const day of [d.published, d.updated]) expect(new Date(`${day}T00:00:00Z`).toISOString().slice(0, 10), id).toBe(day);
      expect(d.published <= d.updated, id).toBe(true);
    }
  });
});

describe('guide sources', () => {
  it('each have one secure link', () => {
    expect(Object.keys(SOURCE_LINKS).sort()).toEqual(Object.keys(ALL_SOURCES).sort());
    for (const url of Object.values(SOURCE_LINKS)) expect(url).toMatch(/^https:\/\/[^\s"<>]+$/);
    expect(new Set(Object.values(SOURCE_LINKS)).size).toBe(Object.keys(SOURCE_LINKS).length);
  });
});
