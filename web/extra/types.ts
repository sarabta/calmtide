import type { GuidePage } from '../guides';

type Lang = 'en' | 'ar' | 'es' | 'fr';

/**
 * A guide that lives in its own file, in every language at once. Added after the first
 * 29 guides; web/extra/index.ts lists them and web/langs.ts merges them into each language.
 */
export interface ExtraGuide {
  slug: string;
  /** citations used only by this guide, by key; keys shared with web/guides.ts SOURCES may be used too */
  sources: Record<string, string>;
  /** the short name and one-line blurb used in lists of guides */
  meta: Record<Lang, { title: string; blurb: string }>;
  pages: Record<Lang, GuidePage>;
}
