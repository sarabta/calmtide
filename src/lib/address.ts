import { bridge } from './bridge';
import { folderLang, getLang, isLang } from './i18n';

/**
 * On the website each language has its own home page: / for English, /ar/, /es/ and /fr/ for the others. All of them
 * open this same app, so files are addressed from the root of the site, never from the page.
 */

/** The root of the site, worked out once, before anything changes the address. */
const ROOT = new URL(folderLang() ? '../' : './', window.location.href).href.replace(/[?#].*$/, '');

/** The address of a file or page of the site, given from its root. */
export const at = (path: string): string => ROOT + path;

const homeOf = (lang: string): string => at(lang === 'en' ? '' : `${lang}/`);

/** The address of a language's home page, keeping everything else that was in the address except ?lang=. */
function homeAddress(lang: string): string {
  const params = new URLSearchParams(window.location.search);
  params.delete('lang');
  const rest = params.toString();
  return homeOf(lang) + (rest ? `?${rest}` : '') + window.location.hash;
}

/**
 * Older links ask for a language with /?lang=xx. Those move on to that language's own page, as a real page load, so
 * search engines pass them on too. Returns whether the page is being left.
 */
export function leaveOldAddress(): boolean {
  const asked = new URLSearchParams(window.location.search).get('lang');
  if (bridge.isDesktop || !isLang(asked) || asked === 'en' || asked === folderLang()) return false;
  window.location.replace(homeAddress(asked));
  return true;
}

/** After the language is changed inside the app, the address follows, so that a reload or a copied link keeps it. */
export function followLang(): void {
  if (!bridge.isDesktop) window.history.replaceState(null, '', homeAddress(getLang()));
}
