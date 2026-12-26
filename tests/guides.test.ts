import { describe, expect, it } from 'vitest';
import { LANGS } from '../src/lib/i18n';
import { extraGuideList } from '../web/extra/meta';
import { homeHash } from '../web/home-pages';
import { ALL_SOURCES, SITE_LANGS } from '../web/langs';
import { PAGE_DATES, pageHash } from '../web/page-dates';
import { SOURCE_LINKS } from '../web/source-links';

describe('page dates', () => {
  const pages = [
    ...LANGS.map(({ code }) => ({ id: code as string, hash: homeHash(code) })),
    ...SITE_LANGS.flatMap((L) => L.guides.map((g) => ({ id: `${L.code}/${g.slug}`, hash: pageHash(L.pages[g.slug]!) }))),
  ];

  it('belong to the text that is published (if this fails, run: npm run dates)', () => {
    expect(pages.filter(({ id, hash }) => PAGE_DATES[id]?.hash !== hash).map((p) => p.id)).toEqual([]);
    expect(Object.keys(PAGE_DATES).sort()).toEqual(pages.map((p) => p.id).sort());
  });

  it('are real days, and no page changed before it was published', () => {
    for (const [id, d] of Object.entries(PAGE_DATES)) {
      for (const day of [d.published, d.updated]) expect(new Date(`${day}T00:00:00Z`).toISOString().slice(0, 10), id).toBe(day);
      expect(d.published <= d.updated, id).toBe(true);
    }
  });
});

describe('the guide list of the front page', () => {
  it('names every guide, in the order of the guide pages', () => {
    for (const L of SITE_LANGS) {
      const extras = extraGuideList(L.code as 'en' | 'ar' | 'es' | 'fr');
      expect(L.guides.slice(-extras.length)).toEqual(extras);
      expect(L.guides.length).toBe(Object.keys(L.pages).length);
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
