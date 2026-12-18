import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { buildSync } from 'esbuild';
import path from 'node:path';
import { GUIDES, GUIDES_AR, type GuideMeta } from './guide-list';
import { GUIDE_PAGES, SOURCES, type GuidePage } from './guides';
import { GUIDE_PAGES_AR } from './guides.ar';
import logo from '../src/lib/logo.json';
import AR from '../src/i18n/ar.json';
import { BREATH_PATTERNS } from '../src/lib/breath';
import type { ToolSpec } from './tool';

/**
 * Turns the guide content into static pages plus sitemap.xml. They read fully without JavaScript;
 * the only script is the small day/night switch.
 * English guides live at /<slug>/, Arabic ones at /ar/<slug>/, each pointing to the other.
 */

type Lang = 'en' | 'ar';

const TEXT = {
  en: {
    open: 'Open the free tool',
    openShort: 'Open',
    share: 'Share this guide',
    copied: 'Link copied',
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
    openShort: 'افتح',
    share: 'شارك هذا الدليل',
    copied: 'تم نسخ الرابط',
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
  'bilateral-stimulation': { kind: 'bls', mode: 'dot' },
  'emdr-light-bar': { kind: 'bls', mode: 'dot' },
  'free-online-emdr-tool': { kind: 'bls', mode: 'dot' },
  'bilateral-stimulation-music': { kind: 'bls', mode: 'sound' },
  'butterfly-hug': { kind: 'bls', mode: 'tap' },
  'emdr-tapping': { kind: 'bls', mode: 'tap' },
};

const TOOL_TEXT = {
  en: {
    start: 'Start',
    stop: 'Stop',
    pause: 'Pause',
    resume: 'Resume',
    again: 'Start again',
    sound: 'Soft sound cue',
    length: 'How long',
    minutes: '{n} min',
    normal: 'Breathe normally',
    notice: 'Notice how you feel',
    speed: 'Speed',
    tones: 'Left-right tones (headphones)',
    dot: 'Moving dot',
    left: 'Left',
    right: 'Right',
    set: 'Set {n} of {total}',
    rest: 'Rest. Next set in {n}',
    done: 'Done. Take a slow breath and notice how you feel.',
    dotHow: 'Keep your head still and follow the dot with your eyes.',
    soundHow: 'Put headphones on and let the tone move from side to side.',
    tapHow: 'Tap the side that lights up: left hand, right hand, slowly.',
    safe: 'Three short, slow sets with a rest between them. If you have epilepsy or are sensitive to moving light, switch the dot off and use the tones. Stop if you feel worse.',
  },
  ar: {
    start: 'ابدأ',
    stop: 'إيقاف',
    pause: 'إيقاف مؤقت',
    resume: 'متابعة',
    again: 'ابدأ من جديد',
    sound: 'إشارة صوتية هادئة',
    length: 'المدة',
    minutes: '{n} د',
    normal: 'تنفّس بشكل طبيعي',
    notice: 'لاحظ كيف تشعر',
    speed: 'السرعة',
    tones: 'نغمات يمين-يسار (بسماعات)',
    dot: 'النقطة المتحركة',
    left: 'يسار',
    right: 'يمين',
    set: 'المجموعة {n} من {total}',
    rest: 'استرح. المجموعة التالية بعد {n}',
    done: 'انتهى. خذ نفسًا بطيئًا ولاحظ كيف تشعر.',
    dotHow: 'أبقِ رأسك ثابتًا وتابع النقطة بعينيك.',
    soundHow: 'ضع السماعات ودع النغمة تنتقل من جانب إلى آخر.',
    tapHow: 'اربت على الجانب الذي يضيء: اليد اليسرى ثم اليمنى، ببطء.',
    safe: 'ثلاث مجموعات قصيرة وبطيئة بينها استراحة. إذا كنت مصابًا بالصرع أو تتحسس من الضوء المتحرك فأوقف النقطة واستخدم النغمات. توقّف إذا شعرت بأنك أسوأ.',
  },
} as const;

/** The wording a page's tool needs, in the page's language. Breathing phases reuse the app's own translations. */
function toolText(lang: Lang, spec: ToolSpec): Record<string, string> {
  const text: Record<string, string> = { ...TOOL_TEXT[lang] };
  if (spec.kind === 'breath' && lang === 'ar') {
    const ar = AR as Record<string, string>;
    for (const phase of BREATH_PATTERNS[spec.pattern].phases) {
      for (const key of [phase.label, phase.hint]) {
        if (!ar[key]) throw new Error(`No Arabic for breathing text "${key}"`);
        text[key] = ar[key];
      }
    }
  }
  return text;
}

const MARK = `<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><path class="moon" d="${logo.moon}" /><g class="waves"><path d="${logo.wave}" /><path class="far" d="${logo.wave2}" /></g></svg>`;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

function page(site: string, lang: Lang, meta: GuideMeta, g: GuidePage, list: GuideMeta[], toolScript: string): string {
  const t = TEXT[lang];
  const tool = TOOLS[meta.slug];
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
    <script src="${root}theme.js"></script>${tool ? `\n    <script src="${root}${toolScript}" defer></script>` : ''}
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
        <a class="btn" href="${startHref}"><span class="wide">${t.open}</span><span class="narrow">${t.openShort}</span></a>
      </span>
    </header>
    <main>
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${home}">Calmtide</a> <span aria-hidden="true">/</span> ${esc(meta.title)}</nav>
      <article>
        <p class="eyebrow">${t.eyebrow}</p>
        <h1>${esc(g.h1)}</h1>
        <p class="lead">${esc(g.lead)}</p>
${
  tool
    ? `        <div class="tool" data-tool='${JSON.stringify(tool)}' hidden></div>
        <script type="application/json" id="tool-text">${JSON.stringify(toolText(lang, tool)).replace(/</g, '\\u003c')}</script>
`
    : ''
}        <p><a class="btn big" href="${startHref}">${esc(g.startLabel)} ${t.arrow}</a></p>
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
          <p><button class="share" type="button" data-share data-copied="${t.copied}" hidden>${t.share}</button></p>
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
  // The tools script, named after its contents so a new version is never served from an old cache.
  const built = buildSync({ entryPoints: ['web/tool.ts'], bundle: true, minify: true, format: 'iife', target: 'es2020', write: false });
  const code = built.outputFiles[0]!.text;
  const toolScript = `tool-${createHash('sha256').update(code).digest('hex').slice(0, 10)}.js`;
  writeFileSync(path.join(outDir, toolScript), code);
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
      writeFileSync(path.join(dir, 'index.html'), page(site, lang, meta, g, list, toolScript));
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
