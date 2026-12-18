import { GUIDES, GUIDES_AR, type GuideMeta } from './guide-list';
import { GUIDE_PAGES, type GuidePage } from './guides';
import { GUIDE_PAGES_AR } from './guides.ar';
import { SITE_TEXT_AR, SITE_TEXT_EN, TOOL_TEXT_AR, TOOL_TEXT_EN, type SiteText, type ToolText } from './site-text';
import AR from '../src/i18n/ar.json';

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
];
