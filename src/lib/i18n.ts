/**
 * Translation by source text: components keep their English wording, wrapped in t('...'),
 * and each other language has one dictionary keyed by that English text (src/i18n/<code>.json)
 * plus the words of the exercises (src/content/exercises.<code>.ts). A language is loaded only
 * when it is chosen. Anything missing falls back to English, and is recorded so tests can catch it.
 */

/** Words of one exercise in another language: same steps in the same order, words only. */
export interface ExerciseText {
  title: string;
  tagline: string;
  goodFor: string;
  steps: { title: string; body: string[]; between?: string; placeholder?: string }[];
}

export interface Pack {
  ui: Record<string, string>;
  exercises: Record<string, ExerciseText>;
  /** names of the guide pages, for the list on the front page */
  guides: { slug: string; title: string; blurb: string }[];
}

/** Every language the interface can be shown in, each named in its own language. */
export const LANGS = [
  { code: 'en', name: 'English', rtl: false },
  { code: 'ar', name: 'العربية', rtl: true },
  { code: 'es', name: 'Español', rtl: false },
  { code: 'fr', name: 'Français', rtl: false },
] as const;

export type Lang = (typeof LANGS)[number]['code'];

const PACKS: Record<Exclude<Lang, 'en'>, () => Promise<{ default: Pack }>> = {
  ar: () => import('../i18n/pack.ar'),
  es: () => import('../i18n/pack.es'),
  fr: () => import('../i18n/pack.fr'),
};

export const isLang = (value: unknown): value is Lang => LANGS.some((l) => l.code === value);

let current: Lang = 'en';
let pack: Pack | null = null;
export const missing = new Set<string>();

export const getLang = (): Lang => current;
export const isRtl = (): boolean => LANGS.find((l) => l.code === current)?.rtl ?? false;

/** Fetch a language's words if needed, then switch the interface to it. */
export async function setLang(lang: Lang): Promise<void> {
  let next: Pack | null = null;
  if (lang !== 'en') {
    try {
      next = (await PACKS[lang]()).default;
    } catch {
      return; // could not be loaded (offline before it was ever cached): stay as we are
    }
  }
  current = lang;
  pack = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl() ? 'rtl' : 'ltr';
}

/** The language whose own home page this is (/ar/ and so on); null at the root, which serves everyone. */
export function folderLang(): Lang | null {
  const folder = window.location.pathname.split('/').at(-2);
  return isLang(folder) && folder !== 'en' ? folder : null;
}

/** The language the address asks for: ?lang=xx, or the folder of a language's own home page. */
export function askedLang(): Lang | null {
  const param = new URLSearchParams(window.location.search).get('lang');
  return isLang(param) ? param : folderLang();
}

/** The address wins, then the saved choice, then the browser's languages in order. */
export function detectLang(saved: Lang | null): Lang {
  const asked = askedLang();
  if (asked) return asked;
  if (saved) return saved;
  for (const wanted of navigator.languages ?? [navigator.language ?? '']) {
    const code = wanted.toLowerCase().split('-')[0];
    if (isLang(code)) return code;
  }
  return 'en';
}

export function t(text: string, vars?: Record<string, string | number>): string {
  let out = text;
  if (pack) {
    const hit = pack.ui[text];
    if (hit === undefined) missing.add(text);
    else out = hit;
  }
  if (vars) out = out.replace(/\{(\w+)\}/g, (whole, key: string) => (key in vars ? String(vars[key]) : whole));
  return out;
}

/** The current language's words for one exercise, if it is not English. */
export const exerciseText = (id: string): ExerciseText | undefined => pack?.exercises[id];

/** The current language's guide names, or null for English. */
export const guideNames = (): Pack['guides'] | null => pack?.guides ?? null;

/** Locale for dates: month names in the interface language, but always Western digits. */
export const dateLocale = (): string | undefined => (current === 'en' ? undefined : `${current}-u-nu-latn`);
