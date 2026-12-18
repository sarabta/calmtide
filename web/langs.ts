import { GUIDES, GUIDES_AR, type GuideMeta } from './guide-list';
import { GUIDE_PAGES, type GuidePage } from './guides';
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

export const SITE_LANGS: SiteLang[] = [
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
