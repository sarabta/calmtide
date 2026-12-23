import { GUIDES, GUIDES_AR, type GuideMeta } from './guide-list';
import { GUIDE_PAGES, SOURCES, type GuidePage } from './guides';
import { GUIDE_PAGES_AR } from './guides.ar';
import { SITE_TEXT_AR, SITE_TEXT_EN, TOOL_TEXT_AR, TOOL_TEXT_EN, type SiteText, type ToolText } from './site-text';
import { GUIDE_PAGES_ES_1 } from './guides.es.1';
import { GUIDE_PAGES_ES_2 } from './guides.es.2';
import { GUIDE_PAGES_ES_3 } from './guides.es.3';
import { GUIDE_PAGES_FR_1 } from './guides.fr.1';
import { GUIDE_PAGES_FR_2 } from './guides.fr.2';
import { GUIDE_PAGES_FR_3 } from './guides.fr.3';
import { GUIDES_ES, SITE_TEXT_ES, TOOL_TEXT_ES } from './meta.es';
import { GUIDES_FR, SITE_TEXT_FR, TOOL_TEXT_FR } from './meta.fr';
import AR from '../src/i18n/ar.json';
import { EXTRA_GUIDES } from './extra';
import ES from '../src/i18n/es.json';
import FR from '../src/i18n/fr.json';

/** Everything the website needs to publish its pages in one language. English is first and is the reference. */
export interface SiteLang {
  code: string;
  /** the language's own name, as shown in the language menu */
  name: string;
  rtl: boolean;
  /** folder its guide pages live in: '' for English, 'ar/' for Arabic, and so on */
  prefix: string;
  guides: GuideMeta[];
  pages: Record<string, GuidePage>;
  text: SiteText;
  tool: ToolText;
  /** the app's own translations, reused for the breathing words; null for English */
  ui: Record<string, string> | null;
  privacy: string;
}

/** The first 29 guides of a language, followed by the guides kept one per file in web/extra/. */
function withExtras(code: 'en' | 'ar' | 'es' | 'fr', guides: GuideMeta[], pages: Record<string, GuidePage>) {
  return {
    guides: [...guides, ...EXTRA_GUIDES.map((g) => ({ slug: g.slug, ...g.meta[code] }))],
    pages: { ...pages, ...Object.fromEntries(EXTRA_GUIDES.map((g) => [g.slug, g.pages[code]])) },
  };
}

const BASE: SiteLang[] = [
  { code: 'en', name: 'English', rtl: false, prefix: '', guides: GUIDES, pages: GUIDE_PAGES, text: SITE_TEXT_EN, tool: TOOL_TEXT_EN, ui: null, privacy: 'privacy.html' },
  { code: 'ar', name: 'العربية', rtl: true, prefix: 'ar/', guides: GUIDES_AR, pages: GUIDE_PAGES_AR, text: SITE_TEXT_AR, tool: TOOL_TEXT_AR, ui: AR, privacy: 'privacy-ar.html' },
  {
    code: 'es',
    name: 'Español',
    rtl: false,
    prefix: 'es/',
    guides: GUIDES_ES,
    pages: { ...GUIDE_PAGES_ES_1, ...GUIDE_PAGES_ES_2, ...GUIDE_PAGES_ES_3 },
    text: SITE_TEXT_ES,
    tool: TOOL_TEXT_ES,
    ui: ES,
    privacy: 'privacy-es.html',
  },
  {
    code: 'fr',
    name: 'Français',
    rtl: false,
    prefix: 'fr/',
    guides: GUIDES_FR,
    pages: { ...GUIDE_PAGES_FR_1, ...GUIDE_PAGES_FR_2, ...GUIDE_PAGES_FR_3 },
    text: SITE_TEXT_FR,
    tool: TOOL_TEXT_FR,
    ui: FR,
    privacy: 'privacy-fr.html',
  },
];

export const SITE_LANGS: SiteLang[] = BASE.map((L) => ({ ...L, ...withExtras(L.code as 'en' | 'ar' | 'es' | 'fr', L.guides, L.pages) }));

/** Every citation a guide may list: the shared ones and each extra guide's own. */
export const ALL_SOURCES: Record<string, string> = Object.assign({}, SOURCES, ...EXTRA_GUIDES.map((g) => g.sources));
