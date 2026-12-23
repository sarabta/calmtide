// Gives today's date to every guide whose text changed since its date was last set, and to new guides.
//   npm run dates
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildSync } from 'esbuild';

const FILE = 'web/page-dates.json';
const old = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
const out = path.join(mkdtempSync(path.join(tmpdir(), 'dates-')), 'm.mjs');
buildSync({
  stdin: { contents: "export { SITE_LANGS } from './web/langs'; export { pageHash } from './web/page-dates';", resolveDir: '.', loader: 'ts' },
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: out,
  logLevel: 'silent',
});
const { SITE_LANGS, pageHash } = await import(pathToFileURL(out).href);
const today = new Date().toISOString().slice(0, 10);
const lines = [];
const changed = [];
for (const L of SITE_LANGS) {
  for (const { slug } of L.guides) {
    const id = `${L.code}/${slug}`;
    const hash = pageHash(L.pages[slug]);
    const was = old[id];
    const same = was?.hash === hash;
    if (!same) changed.push(id);
    const now = same ? was : { published: was?.published ?? today, updated: today, hash };
    lines.push(`  ${JSON.stringify(id)}: ${JSON.stringify(now)}`);
  }
}
writeFileSync(FILE, `{\n${lines.join(',\n')}\n}\n`);
console.log(changed.length ? `Dated ${today}:\n  ${changed.join('\n  ')}` : 'No guide text has changed.');
