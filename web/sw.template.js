/* Calmtide offline worker. Generated at build time: do not edit dist-web/sw.js by hand.
 *
 * The app is cached on first visit, so later visits work with no connection; guide pages are
 * cached as they are opened.
 * Pages are fetched fresh whenever there is a connection, so a new release shows up on the next
 * load; the cached copy is used only when offline or when the network is too slow to answer.
 */
const VERSION = '__VERSION__';
const CACHE = `calmtide-${VERSION}`;
const ASSETS = __ASSETS__;
const PAGE_TIMEOUT_MS = 3500;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      // 'reload' skips the browser's HTTP cache, so a new release never stores stale files.
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('calmtide-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function freshPage(request, cache) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PAGE_TIMEOUT_MS);
  try {
    const response = await fetch(request, { cache: 'no-cache', signal: controller.signal });
    if (response.ok) {
      // Keep a copy, so a guide someone has opened can be read again with no connection.
      void cache.put(request, response.clone()).catch(() => undefined);
      return response;
    }
    // A redirect (for example an address typed without its last slash) is handed back for the browser to follow.
    if (response.type === 'opaqueredirect') return response;
    throw new Error(`status ${response.status}`);
  } catch {
    return (await cache.match(request, { ignoreSearch: true })) || (await cache.match('./index.html')) || Response.error();
  } finally {
    clearTimeout(timer);
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // Recordings are streamed in pieces, which browsers handle best without a worker in between.
  if (new URL(request.url).pathname.endsWith('.mp3')) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      // Pages: network first. Everything else has a fingerprint in its name or rarely changes: cache first.
      if (request.mode === 'navigate') return freshPage(request, cache);
      return (await cache.match(request, { ignoreSearch: true })) || fetch(request);
    })(),
  );
});
