import { AR } from '../i18n/ar';

/**
 * Translation by source text: components keep their English wording, wrapped in t('...'),
 * and Arabic is looked up in one dictionary (src/i18n/ar.ts). Anything missing falls back
 * to English, and is recorded so tests can catch it.
 */
export type Lang = 'en' | 'ar';

let current: Lang = 'en';
export const missing = new Set<string>();

export const getLang = (): Lang => current;
export const isRtl = (): boolean => current === 'ar';

export function setLang(lang: Lang): void {
  current = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

/** ?lang=ar in the address wins, then the saved choice, then the browser's language. */
export function detectLang(saved: Lang | null): Lang {
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'ar' || param === 'en') return param;
  if (saved) return saved;
  return (navigator.language ?? '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

export function t(text: string, vars?: Record<string, string | number>): string {
  let out = text;
  if (current === 'ar') {
    const hit = AR[text];
    if (hit === undefined) missing.add(text);
    else out = hit;
  }
  if (vars) out = out.replace(/\{(\w+)\}/g, (whole, key: string) => (key in vars ? String(vars[key]) : whole));
  return out;
}

/** Locale for dates: Arabic month names, but Western digits to match the rest of the interface. */
export const dateLocale = (): string | undefined => (current === 'ar' ? 'ar-u-nu-latn' : undefined);
