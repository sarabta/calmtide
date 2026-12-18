// Checks the files of one translation against the English originals.
//   node scripts/check-lang.mjs <code> <part>
// part: ui | exercises | meta | guides1 | guides2 | guides3 | all
import { existsSync, readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildSync } from 'esbuild';

const [code, part = 'all'] = process.argv.slice(2);
if (!code) throw new Error('usage: node scripts/check-lang.mjs <code> <part>');
const UP = code.toUpperCase();
const problems = [];
const bad = (msg) => problems.push(msg);

async function load(file) {
  const dir = mkdtempSync(path.join(tmpdir(), 'lang-'));
  const out = path.join(dir, 'm.mjs');
  buildSync({ entryPoints: [file], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'silent' });
  return import(pathToFileURL(out).href);
}
const placeholders = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join();
const count = (s, re) => (s.match(re) ?? []).length;
const tags = (html) => (html.match(/<\/?[a-z0-9]+/g) ?? []).join(' ');
const hrefs = (html) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
/** A link as it should read on a page of this language: app links gain the language, files sit one folder deeper. */
const expectedHref = (h) => (h.startsWith('../?start=') ? `../${h}&lang=${code}` : h.startsWith('../flyer/') ? `../${h}` : h);

function checkUi() {
  const file = `src/i18n/${code}.json`;
  if (!existsSync(file)) return bad(`${file} is missing`);
  const ui = JSON.parse(readFileSync(file, 'utf8'));
  const ref = JSON.parse(readFileSync('src/i18n/ar.json', 'utf8'));
  for (const key of Object.keys(ref)) {
    const v = ui[key];
    if (typeof v !== 'string' || !v.trim()) { bad(`ui: no translation for "${key}"`); continue; }
    if (placeholders(v) !== placeholders(key)) bad(`ui: placeholders differ for "${key}"`);
    if (count(v, /\*\*/g) !== count(key, /\*\*/g)) bad(`ui: ** markers differ for "${key}"`);
    if (count(v, /`/g) !== count(key, /`/g)) bad(`ui: backtick markers differ for "${key}"`);
    if (v === key && key.split(' ').length > 2) bad(`ui: left in English: "${key}"`);
  }
  for (const key of Object.keys(ui)) if (!(key in ref)) bad(`ui: unknown key "${key}"`);
}

async function checkExercises() {
  const file = `src/content/exercises.${code}.ts`;
  if (!existsSync(file)) return bad(`${file} is missing`);
  const words = (await load(file))[`EXERCISES_${UP}`];
  if (!words) return bad(`${file} must export EXERCISES_${UP}`);
  const { EXERCISES } = await load('src/content/exercises.ts');
  for (const ex of EXERCISES) {
    const tr = words[ex.id];
    if (!tr) { bad(`exercises: "${ex.id}" is missing`); continue; }
    for (const k of ['title', 'tagline', 'goodFor']) if (!tr[k]?.trim()) bad(`exercises: ${ex.id}.${k} is empty`);
    if (tr.steps.length !== ex.steps.length) { bad(`exercises: ${ex.id} has ${tr.steps.length} steps, English has ${ex.steps.length}`); continue; }
    ex.steps.forEach((step, i) => {
      const s = tr.steps[i];
      const where = `exercises: ${ex.id} step ${i + 1}`;
      if (s.body.length !== step.body.length) bad(`${where}: ${s.body.length} paragraphs, English has ${step.body.length}`);
      if ((s.between !== undefined) !== (step.kind === 'bls')) bad(`${where}: "between" must be present exactly when the English step is a stimulation step`);
      if ((s.placeholder !== undefined) !== (step.kind === 'input')) bad(`${where}: "placeholder" must be present exactly when the English step asks for input`);
      const en = [step.title, ...step.body, step.kind === 'bls' ? step.between : ''].join(' ');
      const there = [s.title, ...s.body, s.between ?? ''].join(' ');
      if ([...new Set(placeholders(there).split(','))].join() !== [...new Set(placeholders(en).split(','))].join()) bad(`${where}: {placeholders} differ from English`);
    });
  }
  for (const id of Object.keys(words)) if (!EXERCISES.some((e) => e.id === id)) bad(`exercises: unknown id "${id}"`);
}

async function checkMeta() {
  const file = `web/meta.${code}.ts`;
  if (!existsSync(file)) return bad(`${file} is missing`);
  const m = await load(file);
  const { GUIDES } = await load('web/guide-list.ts');
  const ref = await load('web/site-text.ts');
  const list = m[`GUIDES_${UP}`];
  if (!list) bad(`${file} must export GUIDES_${UP}`);
  else {
    if (list.map((g) => g.slug).join() !== GUIDES.map((g) => g.slug).join()) bad('meta: guide list must have the same slugs in the same order as GUIDES');
    for (const g of list) if (!g.title?.trim() || !g.blurb?.trim()) bad(`meta: empty title or blurb for ${g.slug}`);
  }
  for (const [name, en] of [[`SITE_TEXT_${UP}`, ref.SITE_TEXT_EN], [`TOOL_TEXT_${UP}`, ref.TOOL_TEXT_EN]]) {
    const o = m[name];
    if (!o) { bad(`${file} must export ${name}`); continue; }
    for (const k of Object.keys(en)) {
      if (typeof o[k] !== 'string' || !o[k].trim()) bad(`meta: ${name}.${k} is missing`);
      else if (placeholders(o[k]) !== placeholders(en[k])) bad(`meta: ${name}.${k} placeholders differ`);
    }
  }
  if (!existsSync(`web/public/privacy-${code}.html`)) bad(`web/public/privacy-${code}.html is missing`);
}

async function checkGuides(n) {
  const file = `web/guides.${code}.${n}.ts`;
  if (!existsSync(file)) return bad(`${file} is missing`);
  const pages = (await load(file))[`GUIDE_PAGES_${UP}_${n}`];
  if (!pages) return bad(`${file} must export GUIDE_PAGES_${UP}_${n}`);
  const { GUIDE_PAGES } = await load('web/guides.ts');
  const { GUIDES } = await load('web/guide-list.ts');
  const slices = { 1: GUIDES.slice(0, 10), 2: GUIDES.slice(10, 20), 3: GUIDES.slice(20) };
  const want = slices[n].map((g) => g.slug);
  if (Object.keys(pages).join() !== want.join()) bad(`guides${n}: expected exactly these slugs in this order: ${want.join(', ')}`);
  for (const slug of want) {
    const g = pages[slug];
    const en = GUIDE_PAGES[slug];
    if (!g) continue;
    const at = `guides${n}: ${slug}`;
    if (g.start !== en.start) bad(`${at}: start must be "${en.start}"`);
    if (g.sources.join() !== en.sources.join()) bad(`${at}: sources must be ${JSON.stringify(en.sources)}`);
    if (g.description.length < 115 || g.description.length > 160) bad(`${at}: description is ${g.description.length} characters, must be 115 to 160`);
    if (g.metaTitle.length > 65) bad(`${at}: metaTitle is ${g.metaTitle.length} characters, keep it to 65 or fewer`);
    for (const k of ['metaTitle', 'description', 'h1', 'lead', 'startLabel']) if (g[k] === en[k]) bad(`${at}: ${k} is still in English`);
    if (g.sections.length !== en.sections.length) { bad(`${at}: ${g.sections.length} sections, English has ${en.sections.length}`); continue; }
    if (g.faq.length !== en.faq.length) bad(`${at}: ${g.faq.length} questions, English has ${en.faq.length}`);
    en.sections.forEach((sec, i) => {
      const tr = g.sections[i];
      if (tags(tr.html) !== tags(sec.html)) bad(`${at}: section ${i + 1} ("${sec.h}") has a different HTML structure from the English`);
      const expected = hrefs(sec.html).map(expectedHref).join(' ');
      if (hrefs(tr.html).join(' ') !== expected) bad(`${at}: section ${i + 1} links must be exactly: ${expected || '(none)'}`);
      if (tr.html === sec.html) bad(`${at}: section ${i + 1} is still in English`);
    });
  }
}

const parts = part === 'all' ? ['ui', 'exercises', 'meta', 'guides1', 'guides2', 'guides3'] : [part];
for (const p of parts) {
  if (p === 'ui') checkUi();
  else if (p === 'exercises') await checkExercises();
  else if (p === 'meta') await checkMeta();
  else if (/^guides[123]$/.test(p)) await checkGuides(Number(p.slice(-1)));
  else throw new Error(`unknown part "${p}"`);
}
if (problems.length) {
  console.log(problems.slice(0, 60).join('\n'));
  console.log(`\n${problems.length} problem(s) in ${code} ${part}`);
  process.exit(1);
}
console.log(`${code} ${part}: all checks pass`);
