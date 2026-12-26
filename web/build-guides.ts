import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { buildSync } from 'esbuild';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Glyph, type GlyphName } from '../src/components/Glyph';
import { Scene } from '../src/components/Scene';
import type { GuideMeta } from './guide-list';
import type { GuidePage } from './guides';
import { ALL_SOURCES, SITE_LANGS, type SiteLang } from './langs';
import { PAGE_DATES } from './page-dates';
import { SOURCE_LINKS } from './source-links';
import logo from '../src/lib/logo.json';
import { BREATH_PATTERNS } from '../src/lib/breath';
import { CONTACT_EMAIL } from '../src/lib/contact';
import type { ToolSpec } from './tool';

/**
 * Turns the guide content into static pages plus sitemap.xml. They read fully without JavaScript;
 * the only script is the small day/night switch.
 * English guides live at /<slug>/, every other language at /<code>/<slug>/, each page pointing to the others.
 */

/** Guides that carry a working tool at the top of the page, so a visitor can use it without leaving. */
const TOOLS: Record<string, ToolSpec> = {
  'box-breathing': { kind: 'breath', pattern: 'box' },
  '4-7-8-breathing': { kind: 'breath', pattern: '478' },
  'cyclic-sighing': { kind: 'breath', pattern: 'sigh' },
  'calming-exercises-for-anxiety': { kind: 'breath', pattern: 'long-exhale' },
  'breathing-exercises-for-anxiety': { kind: 'breath', pattern: 'long-exhale' },
  'vagus-nerve-exercises': { kind: 'breath', pattern: 'long-exhale' },
  'anxiety-at-night': { kind: 'breath', pattern: '478' },
  'test-anxiety': { kind: 'breath', pattern: 'box' },
  'relaxation-techniques': { kind: 'breath', pattern: 'coherent' },
  'how-to-fall-asleep': { kind: 'breath', pattern: '478' },
  'stress-relief': { kind: 'breath', pattern: 'sigh' },
  'social-anxiety': { kind: 'breath', pattern: 'box' },
  nightmares: { kind: 'breath', pattern: 'long-exhale' },
  'racing-heart-anxiety': { kind: 'breath', pattern: 'coherent' },
  'fear-of-death': { kind: 'breath', pattern: 'long-exhale' },
  'bilateral-stimulation': { kind: 'bls', mode: 'dot' },
  'emdr-light-bar': { kind: 'bls', mode: 'dot' },
  'free-online-emdr-tool': { kind: 'bls', mode: 'dot' },
  'bilateral-stimulation-music': { kind: 'bls', mode: 'sound' },
  'butterfly-hug': { kind: 'bls', mode: 'tap' },
  'emdr-tapping': { kind: 'bls', mode: 'tap' },
};

/** The colour and small moving picture of each guide, shared with the app's exercise cards. Anything not listed is a 'place'. */
const LOOKS: Record<string, GlyphName> = {
  ...Object.fromEntries(Object.entries(TOOLS).map(([slug, tool]) => [slug, tool.kind === 'breath' ? 'breath' : 'sway'] as const)),
  'what-is-emdr': 'pair',
  'emdr-for-anxiety': 'pair',
  'self-emdr-at-home': 'sway',
  'find-emdr-therapist': 'pair',
  'for-therapists': 'pair',
  'ptsd-and-emdr': 'pair',
  '5-4-3-2-1-grounding': 'ground',
  'grounding-techniques': 'ground',
  'panic-attack-grounding': 'ground',
  'panic-attack-symptoms': 'ground',
  '4-7-8-breathing': 'night',
  'anxiety-at-night': 'night',
  'how-to-fall-asleep': 'night',
  nightmares: 'night',
  'how-to-stop-overthinking': 'checkin',
  'test-anxiety': 'checkin',
  'social-anxiety': 'checkin',
  'fear-of-death': 'checkin',
  'how-it-works': 'checkin',
};
const lookOf = (slug: string): GlyphName => LOOKS[slug] ?? 'place';
const glyph = (slug: string): string => renderToStaticMarkup(createElement(Glyph, { name: lookOf(slug) }));
const SCENE = renderToStaticMarkup(createElement(Scene));

/** The wording a page's tool needs, in the page's language. Breathing phases reuse the app's own translations. */
function toolText(L: SiteLang, spec: ToolSpec): Record<string, string> {
  const text: Record<string, string> = { ...L.tool };
  if (spec.kind === 'breath' && L.ui) {
    for (const phase of BREATH_PATTERNS[spec.pattern].phases) {
      for (const key of [phase.label, phase.hint]) {
        const words = L.ui[key];
        if (!words) throw new Error(`No ${L.name} for breathing text "${key}"`);
        text[key] = words;
      }
    }
  }
  return text;
}

/** The guide that carries the recorded tour, and where a recording in the page's own language is looked for. */
const VIDEO_SLUG = 'how-it-works';
const VIDEO_SECONDS = 55;
const VIDEO_DATE = '2026-12-18';
/** The tour in this language if one was recorded, otherwise the English one (it is silent, with captions). */
const videoLang = (code: string): string => (existsSync(`web/public/video/calmtide-demo-${code}.mp4`) ? code : 'en');

/** British day order in English; Western digits in Arabic, as in the rest of the site. */
const DATE_LOCALE: Record<string, string> = { en: 'en-GB', ar: 'ar-EG-u-nu-latn' };

const MARK = `<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><path class="moon" d="${logo.moon}" /><g class="waves"><path d="${logo.wave}" /><path class="far" d="${logo.wave2}" /></g></svg>`;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/** A string of the app's interface in the page's language. */
function words(L: SiteLang, text: string): string {
  const out = L.ui ? L.ui[text] : text;
  if (!out) throw new Error(`No ${L.name} for "${text}"`);
  return out;
}

function page(site: string, L: SiteLang, meta: GuideMeta, g: GuidePage, toolScript: string, styles: string): string {
  const t = L.text;
  const lang = L.code;
  const tool = TOOLS[meta.slug];
  const root = L.prefix ? '../../' : '../';
  const url = `${site}${L.prefix}${meta.slug}/`;
  // The home page of this language is one folder up, for every language.
  const home = '../';
  const startHref = `${home}?start=${encodeURIComponent(g.start)}`;
  // Links in the guide texts name the language (../../?start=x&lang=ar); its own home page does not need that.
  const ownHome = (html: string) => html.replace(new RegExp(`"\\.\\./\\.\\./\\?start=([a-z0-9-]+)&(?:amp;)?lang=${lang}"`, 'g'), `"${home}?start=$1"`);
  const others = L.guides.filter((x) => x.slug !== meta.slug);
  const dates = PAGE_DATES[`${lang}/${meta.slug}`]!;
  const day = new Intl.DateTimeFormat(DATE_LOCALE[lang] ?? lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${dates.updated}T00:00:00Z`));
  const video = meta.slug === VIDEO_SLUG ? videoLang(lang) : null;
  const alternates = [...SITE_LANGS.map((o) => [o.code, `${site}${o.prefix}${meta.slug}/`]), ['x-default', `${site}${meta.slug}/`]]
    .map(([code, href]) => `    <link rel="alternate" hreflang="${code}" href="${href}" />`)
    .join('\n');
  // A language menu that works without scripts: the same guide in every other language.
  const langMenu = `<details class="langs"><summary lang="${lang}" aria-label="${t.languages}">${L.name}</summary><div>${SITE_LANGS.filter((o) => o.code !== lang)
    .map((o) => `<a href="${root}${o.prefix}${meta.slug}/" lang="${o.code}" hreflang="${o.code}">${o.name}</a>`)
    .join('')}</div></details>`;
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.h1,
      description: g.description,
      mainEntityOfPage: url,
      inLanguage: lang,
      isAccessibleForFree: true,
      datePublished: dates.published,
      dateModified: dates.updated,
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
        { '@type': 'ListItem', position: 1, name: 'Calmtide', item: site + L.prefix },
        { '@type': 'ListItem', position: 2, name: meta.title, item: url },
      ],
    },
  ];
  if (video) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: g.h1,
      description: g.description,
      thumbnailUrl: `${site}video/poster-${video}.jpg`,
      contentUrl: `${site}video/calmtide-demo-${video}.mp4`,
      uploadDate: VIDEO_DATE,
      duration: `PT${VIDEO_SECONDS}S`,
      inLanguage: video,
    } as never);
  }
  return `<!doctype html>
<html lang="${lang}" dir="${L.rtl ? 'rtl' : 'ltr'}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' https://*.googletagmanager.com; style-src 'self'; img-src 'self' https://*.google-analytics.com https://*.googletagmanager.com; connect-src https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; media-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'" />
    <title>${esc(g.metaTitle)} · Calmtide</title>
    <meta name="description" content="${esc(g.description)}" />
    <link rel="canonical" href="${url}" />
${alternates}
    <meta name="theme-color" content="#10151c" />
    <link rel="icon" href="${root}icons/favicon-32.png" sizes="32x32" type="image/png" />
    <link rel="icon" href="${root}icons/icon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="${root}icons/apple-touch-icon.png" />
    <link rel="stylesheet" href="${root}${styles}" />
    <script src="${root}theme.js"></script>
    <script src="${root}analytics.js" defer></script>${tool ? `\n    <script src="${root}${toolScript}" defer></script>` : ''}
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(g.metaTitle)}" />
    <meta property="og:description" content="${esc(g.description)}" />
    <meta property="og:image" content="${site}og.png" />
    <meta property="og:locale" content="${lang}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
  </head>
  <body class="tone-${lookOf(meta.slug)}">
    <header class="top">
      <a class="brand" href="${home}">${MARK}Calmtide</a>
      <span class="top-actions">
        <button class="theme" type="button" data-theme-toggle hidden data-day="${t.day}" data-night="${t.night}">
          <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
        </button>
        ${langMenu}
        <a class="btn" href="${startHref}"><span class="wide">${t.open}</span><span class="narrow">${t.openShort}</span></a>
      </span>
    </header>
    <main>
      <article>
        <header class="hero">
          ${SCENE}
          <div class="hero-text">
            <nav class="crumbs" aria-label="Breadcrumb"><a href="${home}">Calmtide</a> <span aria-hidden="true">/</span> ${esc(meta.title)}</nav>
            ${glyph(meta.slug)}
            <p class="eyebrow">${t.eyebrow}</p>
            <h1>${esc(g.h1)}</h1>
            <p class="updated">${t.updated} <time datetime="${dates.updated}">${day}</time></p>
            <p class="lead">${esc(g.lead)}</p>
          </div>
          <button class="motion" type="button" data-motion-toggle hidden data-still="${esc(words(L, 'Keep the water still'))}" data-move="${esc(words(L, 'Move the water'))}"></button>
        </header>
${
  tool
    ? `        <div class="tool" data-tool='${JSON.stringify(tool)}' hidden></div>
        <script type="application/json" id="tool-text">${JSON.stringify(toolText(L, tool)).replace(/</g, '\\u003c')}</script>
`
    : ''
}${
  video
    ? `        <video class="demo" controls playsinline preload="none" poster="${root}video/poster-${video}.jpg" src="${root}video/calmtide-demo-${video}.mp4"></video>
`
    : ''
}        <p><a class="btn big" href="${startHref}">${esc(g.startLabel)} ${t.arrow}</a></p>
        <p class="note">${t.note}</p>
${g.sections.map((s) => `        <section>\n          <h2>${esc(s.h)}</h2>\n          ${ownHome(s.html)}\n        </section>`).join('\n')}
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
          <p><button class="share" type="button" data-share data-copied="${t.copied}" hidden>${t.share}</button></p>
        </section>
        <section>
          <h2>${t.more}</h2>
          <ul class="guides">
${others.map((o) => `            <li class="tone-${lookOf(o.slug)}"><a href="../${o.slug}/">${glyph(o.slug)}${esc(o.title)}</a><span>${esc(o.blurb)}</span></li>`).join('\n')}
          </ul>
        </section>
        <section class="sources">
          <h2>${t.sources}</h2>
          <ul dir="ltr" lang="en">
${g.sources.map((k) => `            <li><a href="${esc(SOURCE_LINKS[k]!)}" rel="noopener">${esc(ALL_SOURCES[k]!)}</a></li>`).join('\n')}
          </ul>
        </section>
      </article>
    </main>
    <footer>
      <p>${t.disclaimer}</p>
      <p><a href="${home}">Calmtide</a> · <a href="${root}${L.privacy}">${t.privacy}</a></p>
      <p>${t.contact} <a href="mailto:${CONTACT_EMAIL}"><bdi>${CONTACT_EMAIL}</bdi></a></p>
    </footer>
  </body>
</html>
`;
}

export function buildGuides(outDir: string, site: string): void {
  // The tools script, named after its contents so a new version is never served from an old cache.
  const built = buildSync({ entryPoints: ['web/tool.ts'], bundle: true, minify: true, format: 'iife', target: 'es2020', write: false });
  const code = built.outputFiles[0]!.text;
  const toolScript = `tool-${createHash('sha256').update(code).digest('hex').slice(0, 10)}.js`;
  writeFileSync(path.join(outDir, toolScript), code);
  // The guides share the app's scene and small pictures. Named after its contents for the same reason: a page is always
  // fetched fresh, while a browser that has been here before would go on using the stored style sheet of the last release.
  const css = readFileSync('src/scene.css', 'utf8') + readFileSync('web/guide.css', 'utf8');
  const styles = `guide-${createHash('sha256').update(css).digest('hex').slice(0, 10)}.css`;
  writeFileSync(path.join(outDir, styles), css);
  // Only pages with a known date say when they changed; a date that moves on every release is one search engines learn to ignore.
  const changed = new Map<string, string>();
  const urls = [site, ...SITE_LANGS.slice(1).map((L) => site + L.prefix)];
  // The home pages, kept under the language's code alone.
  for (const L of SITE_LANGS) {
    if (!PAGE_DATES[L.code]) throw new Error(`Home page "${L.code}" has no date; run: npm run dates`);
    changed.set(site + L.prefix, PAGE_DATES[L.code]!.updated);
  }
  const videos = new Map<string, string>();
  const english = SITE_LANGS[0]!;
  for (const L of SITE_LANGS) {
    if (L.guides.map((g) => g.slug).join() !== english.guides.map((g) => g.slug).join()) throw new Error(`The ${L.name} guide list differs from the English one`);
    for (const meta of L.guides) {
      const g = L.pages[meta.slug];
      const id = `${L.code}/${meta.slug}`;
      if (!g) throw new Error(`No content for guide "${id}"`);
      // Keep search snippets within what Google displays, and refuse thin pages.
      if (g.description.length > 165) throw new Error(`Description too long for "${id}" (${g.description.length})`);
      if (strip(g.sections.map((s) => s.html).join(' ')).split(' ').length < 150) throw new Error(`Guide "${id}" is too thin`);
      const ref = english.pages[meta.slug]!;
      if (g.start !== ref.start) throw new Error(`Guide "${id}" opens a different exercise from its English version`);
      if (g.sources.join() !== ref.sources.join()) throw new Error(`Guide "${id}" lists different sources from its English version`);
      for (const k of g.sources) if (!ALL_SOURCES[k]) throw new Error(`Guide "${id}" cites an unknown source "${k}"`);
      for (const k of g.sources) if (!SOURCE_LINKS[k]) throw new Error(`Source "${k}" has no link in web/source-links.ts`);
      if (!PAGE_DATES[id]) throw new Error(`Guide "${id}" has no date; run: npm run dates`);
      const dir = path.join(outDir, L.prefix, meta.slug);
      mkdirSync(dir, { recursive: true });
      writeFileSync(path.join(dir, 'index.html'), page(site, L, meta, g, toolScript, styles));
      urls.push(`${site}${L.prefix}${meta.slug}/`);
      changed.set(`${site}${L.prefix}${meta.slug}/`, PAGE_DATES[id]!.updated);
      if (meta.slug === VIDEO_SLUG) {
        const v = videoLang(L.code);
        const x = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
        videos.set(
          `${site}${L.prefix}${meta.slug}/`,
          `<video:video><video:thumbnail_loc>${site}video/poster-${v}.jpg</video:thumbnail_loc><video:title>${x(g.h1)}</video:title><video:description>${x(g.description)}</video:description><video:content_loc>${site}video/calmtide-demo-${v}.mp4</video:content_loc><video:duration>${VIDEO_SECONDS}</video:duration></video:video>`,
        );
      }
    }
  }
  urls.push(...SITE_LANGS.map((L) => `${site}${L.privacy}`), `${site}tv/`);
  writeFileSync(
    path.join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls
      .map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc>${changed.has(u) ? `<lastmod>${changed.get(u)}</lastmod>` : ''}${videos.get(u) ?? ''}</url>`)
      .join('\n')}\n</urlset>\n`,
  );
}
