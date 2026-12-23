import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { buildGuides } from './web/build-guides';
import { buildTv } from './web/build-tv';
import { LANGS } from './src/lib/i18n';

/**
 * Two builds from one codebase:
 *   vite build              → dist/      loaded by Electron from file://
 *   vite build --mode web   → dist-web/  a static, installable, offline-capable site
 */

const SITE = 'https://calmtide.org/';
const DESCRIPTION =
  'A free tool for easing anxiety, open to everyone: slow left-right exercises from EMDR practice, paced breathing and grounding. No subscription, no account, no adverts. Private and works offline.';

// Google Analytics (web/public/analytics.js) needs Google's tag script and its collection endpoints; the web build only.
export const GA_CSP = {
  script: 'https://*.googletagmanager.com',
  img: 'https://*.google-analytics.com https://*.googletagmanager.com',
  connect: 'https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com',
};

// No network access for the page itself. The web build additionally allows its own offline worker and manifest,
// and Google Analytics.
const csp = (web: boolean) =>
  `default-src 'self'; script-src 'self'${web ? ` ${GA_CSP.script}` : ''}; style-src 'self' 'unsafe-inline'; ` +
  `img-src 'self' data:${web ? ` ${GA_CSP.img}` : ''}; font-src 'self'; ` +
  `connect-src ${web ? GA_CSP.connect : "'none'"}; object-src 'none'; base-uri 'none'; form-action 'none'` +
  (web ? "; worker-src 'self'; manifest-src 'self'" : '');

const WEB_HEAD = `
    <meta name="description" content="${DESCRIPTION}" />
    <meta name="theme-color" content="#10151c" />
    <meta name="google-site-verification" content="nCBBCfghVBdG5kJRMVULTROADCyPU4QKl9HbpnEJO28" />
    <link rel="canonical" href="${SITE}" />
${LANGS.map((l) => `    <link rel="alternate" hreflang="${l.code}" href="${SITE}${l.code === 'en' ? '' : `?lang=${l.code}`}" />`).join('\n')}
    <link rel="alternate" hreflang="x-default" href="${SITE}" />
    <link rel="manifest" href="./manifest.webmanifest" />
    <link rel="icon" href="./icons/favicon-32.png" sizes="32x32" type="image/png" />
    <link rel="icon" href="./icons/icon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="./icons/apple-touch-icon.png" />
    <script src="./analytics.js" defer></script>
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${SITE}" />
    <meta property="og:title" content="Calmtide" />
    <meta property="og:description" content="${DESCRIPTION}" />
    <meta property="og:image" content="${SITE}og.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Calmtide',
      url: SITE,
      description: DESCRIPTION,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    })}</script>`;

const NOSCRIPT = `
    <noscript>
      <div style="max-width:640px;margin:48px auto;padding:0 20px;font:16px/1.6 system-ui,sans-serif;color:#e6ecf2">
        <h1>Calmtide</h1>
        <p>${DESCRIPTION}</p>
        <p>Calmtide is free for everyone. It runs entirely in your browser and needs JavaScript switched on.</p>
      </div>
    </noscript>`;

function htmlPlugin(web: boolean, build: boolean): Plugin {
  return {
    name: 'calmtide-html',
    transformIndexHtml: (html) =>
      html
        // The strict policy is left out of the dev server, where hot reload needs inline scripts and a websocket.
        .replace('<!-- csp -->', build ? `<meta http-equiv="Content-Security-Policy" content="${csp(web)}" />` : '')
        .replace('<!-- head -->', web ? WEB_HEAD.trim() : '')
        .replace('<!-- noscript -->', web ? NOSCRIPT.trim() : '')
        .replace('<title>Calmtide</title>', web ? '<title>Calmtide · Free calming exercises for anxiety</title>' : '<title>Calmtide</title>'),
  };
}

/** Writes the guide pages and sitemap, then sw.js with the exact list of built files so the site works offline. */
function offlineWorker(outDir: string): Plugin {
  const skip = new Set(['sw.js', '.htaccess', '_headers', 'robots.txt', 'og.png', 'sitemap.xml', 'llms.txt', '331ee2c13ed1c98cae2240a85c648f7f.txt']);
  const walk = (dir: string, base = ''): string[] =>
    readdirSync(dir).flatMap((name) => {
      const rel = base ? `${base}/${name}` : name;
      return statSync(path.join(dir, name)).isDirectory() ? walk(path.join(dir, name), rel) : [rel];
    });
  return {
    name: 'calmtide-offline-worker',
    apply: 'build',
    closeBundle() {
      buildGuides(outDir, SITE);
      buildTv(outDir);
      // Stored up front for offline use: the app itself and what the plain pages share. Guide pages are kept
      // as they are visited (see sw.template.js); handouts, videos and recordings are fetched only when asked for.
      const all = walk(outDir).filter((f) => !skip.has(f) && !f.startsWith('flyer/') && !f.startsWith('video/') && !f.startsWith('clips/') && !f.endsWith('.wgt')).sort();
      const files = all.filter((f) => !f.endsWith('/index.html') && !f.endsWith('.mp3'));
      const hash = createHash('sha256');
      // Every page counts toward the version, so a change to any guide is still a new release.
      for (const f of all) hash.update(f).update(readFileSync(path.join(outDir, f)));
      const version = hash.digest('hex').slice(0, 12);
      const assets = ['./', ...files.map((f) => `./${f}`)];
      const template = readFileSync('web/sw.template.js', 'utf8');
      writeFileSync(
        path.join(outDir, 'sw.js'),
        template.replace('__VERSION__', version).replace('__ASSETS__', JSON.stringify(assets, null, 2)),
      );
    },
  };
}

export default defineConfig(({ mode, command }) => {
  const web = mode === 'web';
  const outDir = web ? 'dist-web' : 'dist';
  return {
    // Relative asset paths: the desktop build is loaded from file://, and the web build can sit in any folder.
    base: './',
    publicDir: web ? 'web/public' : false,
    plugins: [react(), htmlPlugin(web, command === 'build'), ...(web ? [offlineWorker(outDir)] : [])],
    build: { outDir, emptyOutDir: true, target: web ? 'es2022' : 'chrome140' },
    server: { port: 5173, strictPort: true },
    preview: { port: 4173, strictPort: true },
    test: { include: ['tests/**/*.test.ts'], environment: 'node' },
  };
});
