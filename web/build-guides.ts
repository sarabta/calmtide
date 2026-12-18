import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { GUIDES, GUIDES_AR, type GuideMeta } from './guide-list';
import { GUIDE_PAGES, SOURCES, type GuidePage } from './guides';
import { GUIDE_PAGES_AR } from './guides.ar';
import logo from '../src/lib/logo.json';

/**
 * Turns the guide content into static pages plus sitemap.xml. They read fully without JavaScript;
 * the only script is the small day/night switch.
 * English guides live at /<slug>/, Arabic ones at /ar/<slug>/, each pointing to the other.
 */

type Lang = 'en' | 'ar';

const TEXT = {
  en: {
    open: 'Open the free tool',
    eyebrow: 'Free for everyone',
    note: 'No sign-up, no subscription, no adverts. Works on phone and computer.',
    faq: 'Common questions',
    tryNow: 'Try it now',
    tryText: 'Calmtide is free for everyone. Nothing to install, and nothing you enter leaves your device.',
    more: 'More guides',
    sources: 'Sources',
    disclaimer:
      'Calmtide is a self-care tool, not therapy or medical care. It does not diagnose, treat or cure any condition. If you are in danger or thinking about ending your life, call your local emergency number now.',
    privacy: 'Privacy',
    source: 'Source',
    other: 'العربية',
    day: 'Switch to day view',
    night: 'Switch to night view',
    arrow: '&rarr;',
  },
  ar: {
    open: 'افتح الأداة المجانية',
    eyebrow: 'مجاني للجميع',
    note: 'بلا تسجيل، بلا اشتراك، بلا إعلانات. يعمل على الهاتف والحاسوب.',
    faq: 'أسئلة شائعة',
    tryNow: 'جرّبه الآن',
    tryText: 'Calmtide مجاني للجميع. لا شيء تثبّته، ولا شيء مما تدخله يغادر جهازك.',
    more: 'أدلّة أخرى',
    sources: 'المصادر',
    disclaimer:
      'Calmtide أداة للعناية الذاتية، وليس علاجًا ولا رعاية طبية. لا يشخّص أي حالة ولا يعالجها ولا يشفيها. إذا كنت في خطر أو تفكّر في إنهاء حياتك، اتصل برقم الطوارئ المحلي الآن.',
    privacy: 'الخصوصية',
    source: 'المصدر',
    other: 'English',
    day: 'التبديل إلى الوضع النهاري',
    night: 'التبديل إلى الوضع الليلي',
    arrow: '&larr;',
  },
} as const;

const MARK = `<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><path class="moon" d="${logo.moon}" /><g class="waves"><path d="${logo.wave}" /><path class="far" d="${logo.wave2}" /></g></svg>`;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

function page(site: string, lang: Lang, meta: GuideMeta, g: GuidePage, list: GuideMeta[]): string {
  const t = TEXT[lang];
  const ar = lang === 'ar';
  const root = ar ? '../../' : '../';
  const enUrl = `${site}${meta.slug}/`;
  const arUrl = `${site}ar/${meta.slug}/`;
  const url = ar ? arUrl : enUrl;
  const startHref = `${root}?start=${encodeURIComponent(g.start)}${ar ? '&lang=ar' : ''}`;
  const home = ar ? `${root}?lang=ar` : root;
  const otherHref = ar ? `${root}${meta.slug}/` : `${root}ar/${meta.slug}/`;
  const others = list.filter((x) => x.slug !== meta.slug);
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.h1,
      description: g.description,
      mainEntityOfPage: url,
      inLanguage: lang,
      isAccessibleForFree: true,
      publisher: { '@type': 'Organization', name: 'Calmtide', url: site },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: g.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Calmtide', item: ar ? `${site}?lang=ar` : site },
        { '@type': 'ListItem', position: 2, name: meta.title, item: url },
      ],
    },
  ];
  return `<!doctype html>
<html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'" />
    <title>${esc(g.metaTitle)} · Calmtide</title>
    <meta name="description" content="${esc(g.description)}" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="ar" href="${arUrl}" />
    <link rel="alternate" hreflang="x-default" href="${enUrl}" />
    <meta name="theme-color" content="#10151c" />
    <link rel="icon" href="${root}icons/favicon-32.png" sizes="32x32" type="image/png" />
    <link rel="icon" href="${root}icons/icon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="${root}icons/apple-touch-icon.png" />
    <link rel="stylesheet" href="${root}guide.css" />
    <script src="${root}theme.js"></script>
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(g.metaTitle)}" />
    <meta property="og:description" content="${esc(g.description)}" />
    <meta property="og:image" content="${site}og.png" />
    <meta property="og:locale" content="${ar ? 'ar' : 'en'}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
  </head>
  <body>
    <header class="top">
      <a class="brand" href="${home}">${MARK}Calmtide</a>
      <span class="top-actions">
        <button class="theme" type="button" data-theme-toggle hidden data-day="${t.day}" data-night="${t.night}">
          <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
        </button>
        <a class="lang" href="${otherHref}" lang="${ar ? 'en' : 'ar'}" hreflang="${ar ? 'en' : 'ar'}">${t.other}</a>
        <a class="btn" href="${startHref}">${t.open}</a>
      </span>
    </header>
    <main>
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${home}">Calmtide</a> <span aria-hidden="true">/</span> ${esc(meta.title)}</nav>
      <article>
        <p class="eyebrow">${t.eyebrow}</p>
        <h1>${esc(g.h1)}</h1>
        <p class="lead">${esc(g.lead)}</p>
        <p><a class="btn big" href="${startHref}">${esc(g.startLabel)} ${t.arrow}</a></p>
        <p class="note">${t.note}</p>
${g.sections.map((s) => `        <section>\n          <h2>${esc(s.h)}</h2>\n          ${s.html}\n        </section>`).join('\n')}
        <section>
          <h2>${t.faq}</h2>
          <dl class="faq">
${g.faq.map((f) => `            <div><dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd></div>`).join('\n')}
          </dl>
        </section>
        <section class="cta">
          <h2>${t.tryNow}</h2>
          <p>${t.tryText}</p>
          <p><a class="btn big" href="${startHref}">${esc(g.startLabel)} ${t.arrow}</a></p>
        </section>
        <section>
          <h2>${t.more}</h2>
          <ul class="guides">
${others.map((o) => `            <li><a href="../${o.slug}/">${esc(o.title)}</a><span>${esc(o.blurb)}</span></li>`).join('\n')}
          </ul>
        </section>
        <section class="sources">
          <h2>${t.sources}</h2>
          <ul dir="ltr" lang="en">
${g.sources.map((k) => `            <li>${esc(SOURCES[k])}</li>`).join('\n')}
          </ul>
        </section>
      </article>
    </main>
    <footer>
      <p>${t.disclaimer}</p>
      <p><a href="${home}">Calmtide</a> · <a href="${root}${ar ? 'privacy-ar.html' : 'privacy.html'}">${t.privacy}</a> · <a href="https://github.com/sarabta/calmtide">${t.source}</a></p>
    </footer>
  </body>
</html>
`;
}

export function buildGuides(outDir: string, site: string): void {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [site, `${site}?lang=ar`];
  const sets: [Lang, GuideMeta[], Record<string, GuidePage>, string][] = [
    ['en', GUIDES, GUIDE_PAGES, ''],
    ['ar', GUIDES_AR, GUIDE_PAGES_AR, 'ar/'],
  ];
  if (GUIDES_AR.map((g) => g.slug).join() !== GUIDES.map((g) => g.slug).join()) throw new Error('Arabic and English guide lists differ');

  for (const [lang, list, pages, prefix] of sets) {
    for (const meta of list) {
      const g = pages[meta.slug];
      const id = `${lang}/${meta.slug}`;
      if (!g) throw new Error(`No content for guide "${id}"`);
      // Keep search snippets within what Google displays, and refuse thin pages.
      if (g.description.length > 165) throw new Error(`Description too long for "${id}" (${g.description.length})`);
      if (strip(g.sections.map((s) => s.html).join(' ')).split(' ').length < 150) throw new Error(`Guide "${id}" is too thin`);
      if (g.start !== GUIDE_PAGES[meta.slug]?.start) throw new Error(`Guide "${id}" opens a different exercise from its English version`);
      const dir = path.join(outDir, prefix, meta.slug);
      mkdirSync(dir, { recursive: true });
      writeFileSync(path.join(dir, 'index.html'), page(site, lang, meta, g, list));
      urls.push(`${site}${prefix}${meta.slug}/`);
    }
  }
  urls.push(`${site}privacy.html`, `${site}privacy-ar.html`);
  writeFileSync(
    path.join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc><lastmod>${today}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`,
  );
}
