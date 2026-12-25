import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { LANGS, type Lang } from '../src/lib/i18n';

/**
 * The home page of each language: English at /, the others at /<code>/. They all open the same app, but search engines
 * read the title, description and canonical address in the HTML itself, so every language needs a file of its own.
 */

interface HomeText {
  title: string;
  description: string;
  /** shown under the description when JavaScript is switched off */
  noscript: string;
}

export const HOME_TEXT: Record<Lang, HomeText> = {
  en: {
    title: 'Calmtide · Free calming exercises for anxiety',
    description:
      'A free tool for easing anxiety, open to everyone: slow left-right exercises from EMDR practice, paced breathing and grounding. No subscription, no account, no adverts. Private and works offline.',
    noscript: 'Calmtide is free for everyone. It runs entirely in your browser and needs JavaScript switched on.',
  },
  ar: {
    title: 'Calmtide · تمارين مجانية لتهدئة القلق',
    description:
      'أداة مجانية لتخفيف القلق، مفتوحة للجميع: تمارين بطيئة يمينًا ويسارًا مستمدة من ممارسة EMDR، وتنفّس منتظم وتأريض. بلا اشتراك، بلا حساب، بلا إعلانات. خاصة وتعمل بلا إنترنت.',
    noscript: 'Calmtide مجاني للجميع. يعمل بالكامل داخل متصفحك ويحتاج إلى تفعيل JavaScript.',
  },
  es: {
    title: 'Calmtide · Ejercicios gratuitos para calmar la ansiedad',
    description:
      'Herramienta gratuita para aliviar la ansiedad: ejercicios lentos de izquierda a derecha tomados de la práctica de EMDR, respiración guiada y anclaje al presente. Sin suscripción, sin cuenta, sin anuncios.',
    noscript: 'Calmtide es gratis para todos. Funciona por completo en tu navegador y necesita que JavaScript esté activado.',
  },
  fr: {
    title: "Calmtide · Exercices gratuits pour apaiser l'anxiété",
    description:
      "Un outil gratuit pour apaiser l'anxiété : exercices gauche-droite lents issus de la pratique de l'EMDR, respiration guidée et ancrage dans le présent. Sans abonnement, sans compte, sans publicité.",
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

export const homeNoscript = (code: Lang): string => `<h1>Calmtide</h1>
        <p>${HOME_TEXT[code].description}</p>
        <p>${HOME_TEXT[code].noscript}</p>`;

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
    swap(homeNoscript('en'), homeNoscript(code));
    // The page sits one folder deeper than the files it uses.
    html = html.replaceAll('="./', '="../');
    mkdirSync(path.join(outDir, code), { recursive: true });
    writeFileSync(path.join(outDir, code, 'index.html'), html);
  }
}
