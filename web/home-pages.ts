import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import ar from '../src/i18n/pack.ar';
import es from '../src/i18n/pack.es';
import fr from '../src/i18n/pack.fr';
import { LANGS, type Lang, type Pack } from '../src/lib/i18n';
import { extraGuideList } from './extra/meta';
import { GUIDES } from './guide-list';

/**
 * The home page of each language: English at /, the others at /<code>/. They all open the same app, but search engines
 * read the title, description and canonical address in the HTML itself, so every language needs a file of its own.
 */

interface HomeText {
  title: string;
  /** at most 160 characters, or Bing reports it as too long */
  description: string;
  /** shown under the opening text when JavaScript is switched off */
  noscript: string;
}

export const HOME_TEXT: Record<Lang, HomeText> = {
  en: {
    title: 'Calmtide · Free calming exercises for anxiety',
    description:
      'A free tool for easing anxiety: slow left-right exercises from EMDR practice, paced breathing and grounding. No subscription, no account, no adverts.',
    noscript: 'Calmtide is free for everyone. It runs entirely in your browser and needs JavaScript switched on.',
  },
  ar: {
    title: 'Calmtide · تمارين مجانية لتهدئة القلق',
    description:
      'أداة مجانية لتخفيف القلق: تمارين بطيئة يمينًا ويسارًا مستمدة من ممارسة EMDR، وتنفّس منتظم وتأريض. بلا اشتراك، بلا حساب، بلا إعلانات.',
    noscript: 'Calmtide مجاني للجميع. يعمل بالكامل داخل متصفحك ويحتاج إلى تفعيل JavaScript.',
  },
  es: {
    title: 'Calmtide · Ejercicios gratuitos para calmar la ansiedad',
    description:
      'Herramienta gratuita para aliviar la ansiedad: ejercicios lentos de la práctica de EMDR, respiración guiada y anclaje al presente. Sin suscripción ni anuncios.',
    noscript: 'Calmtide es gratis para todos. Funciona por completo en tu navegador y necesita que JavaScript esté activado.',
  },
  fr: {
    title: "Calmtide · Exercices gratuits pour apaiser l'anxiété",
    description:
      "Un outil gratuit pour apaiser l'anxiété : exercices lents issus de l'EMDR, respiration guidée et ancrage dans le présent. Sans abonnement ni publicité.",
    noscript: "Calmtide est gratuit pour tous. Il fonctionne entièrement dans votre navigateur et nécessite l'activation de JavaScript.",
  },
};

/** Where the home page of a language lives, from the root of the site: '' for English, 'ar/' for Arabic, and so on. */
export const homePath = (code: string): string => (code === 'en' ? '' : `${code}/`);

/** The part of the page's head that differs from language to language. */
export function homeHead(site: string, code: Lang): string {
  const { title, description } = HOME_TEXT[code];
  const url = site + homePath(code);
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Calmtide',
      url,
      description,
      inLanguage: code,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    })}</script>`;
}

const PACKS: Record<Lang, Pack | null> = { en: null, ar, es, fr };

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * The opening of the front page (src/views/About.tsx) as plain HTML, in the app's own words. Search engines that read
 * the file without running it find the heading, the text and the guides here; the app replaces it as soon as it starts.
 */
export function homeOpening(code: Lang): string {
  const pack = PACKS[code];
  const t = (text: string): string => {
    const words = pack ? pack.ui[text] : text;
    if (!words) throw new Error(`Home page in "${code}": no translation for "${text}"`);
    return esc(words);
  };
  // Guide addresses are relative to the page itself: /box-breathing/ from /, /ar/box-breathing/ from /ar/.
  return `<div class="opening">
      <h1>${t('Calm for an anxious mind, without a subscription.')}</h1>
      <p class="lead">${t('Calmtide is a free tool for easing anxiety: slow left-right exercises drawn from EMDR practice, paced breathing and grounding. Open it and begin. Nobody asks for your email or your card.')}</p>
      <noscript><p>${esc(HOME_TEXT[code].noscript)}</p></noscript>
      <h2>${t('Guides')}</h2>
      <ul class="about-guides">
${(pack?.guides ?? [...GUIDES, ...extraGuideList('en')]).map((g) => `        <li><a class="link" href="${g.slug}/">${esc(g.title)}</a> <span>${esc(g.blurb)}</span></li>`).join('\n')}
      </ul>
    </div>`;
}

/** Fingerprint of what search engines read on a home page, for its date in page-dates.json (see page-dates.ts). */
export const homeHash = (code: Lang): string =>
  createHash('sha256').update(JSON.stringify([HOME_TEXT[code], homeOpening(code)])).digest('hex').slice(0, 12);

/** Writes /<code>/index.html for every language but English, from the finished English page. */
export function buildHomes(outDir: string, site: string): void {
  const english = readFileSync(path.join(outDir, 'index.html'), 'utf8');
  for (const { code, rtl } of LANGS) {
    if (code === 'en') continue;
    let html = english;
    const swap = (from: string, to: string) => {
      if (html.split(from).length !== 2) throw new Error(`Home page in "${code}": expected exactly one "${from.slice(0, 60)}"`);
      html = html.replace(from, () => to);
    };
    swap('<html lang="en"', `<html lang="${code}" dir="${rtl ? 'rtl' : 'ltr'}"`);
    swap(homeHead(site, 'en'), homeHead(site, code));
    swap(homeOpening('en'), homeOpening(code));
    // The page sits one folder deeper than the files it uses.
    html = html.replaceAll('="./', '="../');
    mkdirSync(path.join(outDir, code), { recursive: true });
    writeFileSync(path.join(outDir, code, 'index.html'), html);
  }
}
