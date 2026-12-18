// Packages Calmtide for television as a Samsung (Tizen) TV web app.
//   npm run build:web && node scripts/make-tizen.mjs [en,ar,...]
// With a list of language codes the package carries only those languages; without one, all of them.
// Writes release/tizen/CalmtideTV/ (the app's files) and release/tizen/CalmtideTV.wgt (the same, zipped).
// The .wgt is unsigned: Tizen Studio signs it with the owner's own certificate when it is imported and run
// (see docs/samsung-tv.md). Everything is inside the package, so the app works with no internet connection.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const from = path.join(root, 'dist-web/tv');
const out = path.join(root, 'release/tizen/CalmtideTV');
const version = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version;

rmSync(path.join(root, 'release/tizen'), { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ['tv.js', 'tv.css']) copyFileSync(path.join(from, f), path.join(out, f));
copyFileSync(path.join(root, 'web/public/icons/icon-512.png'), path.join(out, 'icon.png'));
// On the television the page also loads Samsung's own script, which lets it keep the screensaver away.
const only = (process.argv[2] ?? '').split(',').filter(Boolean);
const page = readFileSync(path.join(from, 'index.html'), 'utf8')
  .replace('<!-- tizen -->', '<script src="$WEBAPIS/webapis/webapis.js"></script>')
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(/\s*<link rel="icon"[^>]*>/, '');
const trimmed = !only.length
  ? page
  : page.replace(/(<script type="application\/json" id="tv-text">)([\s\S]*?)(<\/script>)/, (_all, open, json, close) => {
      const b = JSON.parse(json);
      b.langs = b.langs.filter((l) => only.includes(l.code));
      if (!b.langs.length) throw new Error(`None of these languages exist: ${only.join(', ')}`);
      for (const part of ['text', 'exercises', 'senses']) b[part] = Object.fromEntries(Object.entries(b[part]).filter(([code]) => only.includes(code)));
      return open + JSON.stringify(b).replace(/</g, '\\u003c') + close;
    });
writeFileSync(path.join(out, 'index.html'), trimmed);
writeFileSync(path.join(out, 'config.xml'), readFileSync(path.join(root, 'web/tv/config.xml'), 'utf8').replace('__VERSION__', version));
execFileSync('python3', ['-c', `
import zipfile, os, sys
src, dst = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as z:
    for name in sorted(os.listdir(src)):
        z.write(os.path.join(src, name), name)
print('wrote', dst, os.path.getsize(dst), 'bytes')
`, out, path.join(root, 'release/tizen/CalmtideTV.wgt')], { stdio: 'inherit' });
