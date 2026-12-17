import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { GUIDES } from './guide-list';
import { GUIDE_PAGES, SOURCES, type GuidePage } from './guides';

/** Turns the guide content into static pages (one folder each) plus sitemap.xml. No JavaScript on these pages. */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

function page(site: string, slug: string, title: string, g: GuidePage): string {
  const url = `${site}${slug}/`;
  const startHref = `../?start=${encodeURIComponent(g.start)}`;
  const others = GUIDES.filter((x) => x.slug !== slug);
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.h1,
      description: g.description,
      mainEntityOfPage: url,
      inLanguage: 'en',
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
        { '@type': 'ListItem', position: 1, name: 'Calmtide', item: site },
        { '@type': 'ListItem', position: 2, name: title, item: url },
      ],
    },
  ];
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'" />
    <title>${esc(g.metaTitle)} · Calmtide</title>
    <meta name="description" content="${esc(g.description)}" />
    <link rel="canonical" href="${url}" />
    <meta name="theme-color" content="#10151c" />
    <link rel="icon" href="../icons/favicon-32.png" sizes="32x32" type="image/png" />
    <link rel="icon" href="../icons/icon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="../icons/apple-touch-icon.png" />
    <link rel="stylesheet" href="../guide.css" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(g.metaTitle)}" />
    <meta property="og:description" content="${esc(g.description)}" />
    <meta property="og:image" content="${site}og.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
  </head>
  <body>
    <header class="top">
      <a class="brand" href="../"><span class="mark" aria-hidden="true"></span>Calmtide</a>
      <a class="btn" href="${startHref}">Open the free tool</a>
    </header>
    <main>
      <nav class="crumbs" aria-label="Breadcrumb"><a href="../">Calmtide</a> <span aria-hidden="true">/</span> ${esc(title)}</nav>
      <article>
        <p class="eyebrow">Free for everyone</p>
        <h1>${esc(g.h1)}</h1>
        <p class="lead">${esc(g.lead)}</p>
        <p><a class="btn big" href="${startHref}">${esc(g.startLabel)} &rarr;</a></p>
        <p class="note">No sign-up, no subscription, no adverts. Works on phone and computer.</p>
${g.sections.map((s) => `        <section>\n          <h2>${esc(s.h)}</h2>\n          ${s.html}\n        </section>`).join('\n')}
        <section>
          <h2>Common questions</h2>
          <dl class="faq">
${g.faq.map((f) => `            <div><dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd></div>`).join('\n')}
          </dl>
        </section>
        <section class="cta">
          <h2>Try it now</h2>
          <p>Calmtide is free for everyone. Nothing to install, and nothing you enter leaves your device.</p>
          <p><a class="btn big" href="${startHref}">${esc(g.startLabel)} &rarr;</a></p>
        </section>
        <section>
          <h2>More guides</h2>
          <ul class="guides">
${others.map((o) => `            <li><a href="../${o.slug}/">${esc(o.title)}</a><span>${esc(o.blurb)}</span></li>`).join('\n')}
          </ul>
        </section>
        <section class="sources">
          <h2>Sources</h2>
          <ul>
${g.sources.map((k) => `            <li>${esc(SOURCES[k])}</li>`).join('\n')}
          </ul>
        </section>
      </article>
    </main>
    <footer>
      <p>Calmtide is a self-care tool, not therapy or medical care. It does not diagnose, treat or cure any condition. If you are in danger or thinking about ending your life, call your local emergency number now.</p>
      <p><a href="../">Calmtide</a> · <a href="../privacy.html">Privacy</a> · <a href="https://github.com/sarabta/calmtide">Source</a></p>
    </footer>
  </body>
</html>
`;
}

export function buildGuides(outDir: string, site: string): void {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [site];
  for (const meta of GUIDES) {
    const g = GUIDE_PAGES[meta.slug];
    if (!g) throw new Error(`No content for guide "${meta.slug}"`);
    // Keep search snippets within what Google displays.
    if (g.description.length > 165) throw new Error(`Description too long for "${meta.slug}" (${g.description.length})`);
    if (strip(g.sections.map((s) => s.html).join(' ')).split(' ').length < 150) throw new Error(`Guide "${meta.slug}" is too thin`);
    mkdirSync(path.join(outDir, meta.slug), { recursive: true });
    writeFileSync(path.join(outDir, meta.slug, 'index.html'), page(site, meta.slug, meta.title, g));
    urls.push(`${site}${meta.slug}/`);
  }
  urls.push(`${site}?lang=ar`, `${site}privacy.html`, `${site}privacy-ar.html`);
  writeFileSync(
    path.join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`,
  );
}
