// Checks one guide kept in web/extra/<slug>.ts: four languages with the same structure, links and sources.
//   node scripts/check-extra.mjs <slug>
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildSync } from 'esbuild';

const slug = process.argv[2];
if (!slug) throw new Error('usage: node scripts/check-extra.mjs <slug>');
const problems = [];
const bad = (m) => problems.push(m);
async function load(file) {
  const out = path.join(mkdtempSync(path.join(tmpdir(), 'extra-')), 'm.mjs');
  buildSync({ entryPoints: [file], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'silent' });
  return import(pathToFileURL(out).href);
}
const tags = (h) => (h.match(/<\/?[a-z0-9]+/g) ?? []).join(' ');
const hrefs = (h) => [...h.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
const words = (h) => h.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

const mod = await load(`web/extra/${slug}.ts`);
const g = mod.GUIDE;
if (!g) throw new Error(`web/extra/${slug}.ts must export GUIDE`);
const { SOURCES } = await load('web/guides.ts');
const { GUIDES } = await load('web/guide-list.ts');
const known = new Set(GUIDES.map((x) => x.slug));
const { EXERCISES } = await load('src/content/exercises.ts');
if (g.slug !== slug) bad(`slug is "${g.slug}", expected "${slug}"`);
if (known.has(slug)) bad(`"${slug}" already exists as a guide`);
// The other guides in web/extra/ can be linked to as well.
for (const x of (await load('web/extra/index.ts')).EXTRA_GUIDES) known.add(x.slug);
const allSources = { ...SOURCES, ...g.sources };
const en = g.pages.en;
const starts = new Set(['free', 'clinician', ...EXERCISES.map((e) => e.id)]);
if (!starts.has(en.start)) bad(`en: start "${en.start}" is not an exercise id`);
for (const k of en.sources) if (!allSources[k]) bad(`en: unknown source "${k}"`);
for (const h of en.sections.flatMap((s) => hrefs(s.html))) {
  const m = /^\.\.\/([a-z0-9-]+)\/$/.exec(h);
  if (m && !known.has(m[1])) bad(`en: links to "${h}", which is not an existing guide`);
}
const total = words(en.sections.map((s) => s.html).join(' '));
if (total < 350) bad(`en: only ${total} words in the sections; write at least 350`);
for (const code of ['en', 'ar', 'es', 'fr']) {
  const p = g.pages[code];
  const m = g.meta[code];
  if (!p || !m) { bad(`${code}: missing`); continue; }
  if (!m.title?.trim() || !m.blurb?.trim()) bad(`${code}: meta title or blurb empty`);
  if (p.description.length < 115 || p.description.length > 160) bad(`${code}: description is ${p.description.length} characters, must be 115 to 160`);
  if (p.metaTitle.length > 65) bad(`${code}: metaTitle is ${p.metaTitle.length} characters, keep to 65`);
  if (code === 'en') continue;
  if (p.start !== en.start) bad(`${code}: start must be "${en.start}"`);
  if (p.sources.join() !== en.sources.join()) bad(`${code}: sources must be ${JSON.stringify(en.sources)}`);
  if (p.sections.length !== en.sections.length) { bad(`${code}: ${p.sections.length} sections, English has ${en.sections.length}`); continue; }
  if (p.faq.length !== en.faq.length) bad(`${code}: ${p.faq.length} questions, English has ${en.faq.length}`);
  en.sections.forEach((s, i) => {
    const t = p.sections[i];
    if (tags(t.html) !== tags(s.html)) bad(`${code}: section ${i + 1} has a different HTML structure from English`);
    const want = hrefs(s.html).map((h) => (h.startsWith('../?start=') ? `../${h}&lang=${code}` : h.startsWith('../flyer/') ? `../${h}` : h)).join(' ');
    if (hrefs(t.html).join(' ') !== want) bad(`${code}: section ${i + 1} links must be exactly: ${want || '(none)'}`);
    if (t.html === s.html) bad(`${code}: section ${i + 1} is still English`);
  });
  for (const k of ['metaTitle', 'description', 'h1', 'lead', 'startLabel']) if (p[k] === en[k]) bad(`${code}: ${k} is still English`);
  if (code === 'ar') {
    // Link addresses are not shown, and already-wrapped sequences are fine: check what remains.
    const shown = JSON.stringify(p).replace(/href=\\?"[^"\\]*\\?"/g, '').replace(/\u2066[^\u2069]*\u2069/g, '');
    for (const m2 of shown.matchAll(/\d+(?:-\d+)+/g)) bad(`ar: digit sequence "${m2[0]}" must be wrapped in \\u2066 … \\u2069`);
  }
}
if (problems.length) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} problem(s) in ${slug}`);
  process.exit(1);
}
console.log(`${slug}: all checks pass`);
