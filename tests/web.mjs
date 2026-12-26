// End-to-end check of the web build (dist-web/), on a desktop and a phone-sized browser.
//   npm run test:web
// Set CALMTIDE_SHOTS=<dir> to also save screenshots there.
import assert from 'node:assert/strict';
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';

const { chromium, devices } = createRequire(import.meta.url)('playwright');
const root = path.resolve('dist-web');
const shots = process.env.CALMTIDE_SHOTS;
if (shots) mkdirSync(shots, { recursive: true });

/* ---- a plain static file server, like any web host ---- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.mp3': 'audio/mpeg' };
let release = 0; // raised by the test to imitate publishing a new version of the site
const server = http.createServer((req, res) => {
  if (release && new URL(req.url, 'http://x').pathname === '/sw.js') {
    res.writeHead(200, { 'content-type': 'text/javascript' });
    return res.end(readFileSync(path.join(root, 'sw.js'), 'utf8').replace(/const VERSION = '[^']+'/, `const VERSION = 'release-${release}'`));
  }
  let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!existsSync(file)) return res.writeHead(404).end('not found');
  // Recordings are asked for in pieces, as real hosts allow.
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
  if (range) {
    const size = statSync(file).size;
    const from = Number(range[1]);
    const to = range[2] ? Number(range[2]) : size - 1;
    res.writeHead(206, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'content-range': `bytes ${from}-${to}/${size}`, 'content-length': to - from + 1, 'accept-ranges': 'bytes' });
    return createReadStream(file, { start: from, end: to }).pipe(res);
  }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;

const step = (msg) => console.log(`  ✓ ${msg}`);
const shot = async (page, name) => shots && page.screenshot({ path: path.join(shots, `${name}.png`) });
const nav = (page, name) => page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name, exact: true });
// Measured against the size the browser was given: on a phone, a page that is too wide makes the browser
// zoom out and report a wider window, which would hide the very problem this looks for.
const overflow = async (page) => (await page.evaluate(() => document.documentElement.scrollWidth)) - page.viewportSize().width;
const onboard = async (page) => {
  // First-time visitors land on the public front page, then go through the safety check.
  await page.getByRole('button', { name: /Start now/ }).first().click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('I understand this is a self-care tool').click();
  await page.getByRole('button', { name: 'Begin' }).click();
};

const browser = await chromium.launch();
try {
  console.log('Calmtide web build');

  /* ================= desktop browser ================= */
  const desktop = await browser.newContext({ viewport: { width: 1280, height: 820 }, deviceScaleFactor: shots ? 2 : 1 });
  const page = await desktop.newPage();
  const external = [];
  const blocked = [];
  page.on('request', (r) => !r.url().startsWith(base) && !r.url().startsWith('data:') && external.push(r.url()));
  page.on('console', (m) => /Content Security Policy/i.test(m.text()) && blocked.push(m.text()));
  await page.goto(base);

  const head = await page.evaluate(() => ({
    title: document.title,
    csp: document.querySelector('meta[http-equiv="Content-Security-Policy"]')?.content ?? '',
    description: document.querySelector('meta[name=description]')?.content ?? '',
    manifest: document.querySelector('link[rel=manifest]')?.getAttribute('href'),
    canonical: document.querySelector('link[rel=canonical]')?.href,
  }));
  assert.match(head.title, /Calmtide/);
  // The only hosts the page may reach are Google Analytics' (loaded on calmtide.org only, see web/public/analytics.js).
  assert.match(head.csp, /connect-src https:\/\/\*\.google-analytics\.com https:\/\/\*\.analytics\.google\.com https:\/\/\*\.googletagmanager\.com;/);
  assert.ok(head.description.length > 60);
  assert.equal(head.canonical, 'https://calmtide.org/');
  step('page has its title, description, canonical address and a strict content policy');

  await page.getByText('Free for everyone').first().waitFor();
  await page.getByRole('heading', { name: 'Why it is free' }).waitFor();
  await page.getByText('No subscription', { exact: true }).waitFor();
  await shot(page, 'web-desktop-front');
  step('first-time visitors see a public front page that says what it is and that it is free');
  await onboard(page);
  await nav(page, 'Home').waitFor();
  await page.getByRole('radio', { name: '3', exact: true }).click();
  await shot(page, 'web-desktop-home');
  step('onboarding and home work in a plain browser, with browser wording');

  // The offline worker installs and caches every file.
  const cached = await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    for (let i = 0; i < 50; i++) {
      const keys = await caches.keys();
      if (keys.length) {
        const entries = await (await caches.open(keys[0])).keys();
        if (entries.length >= 10) return entries.length;
      }
      await new Promise((r) => setTimeout(r, 100));
    }
    return 0;
  });
  assert.ok(cached >= 10, `expected the app to be cached, found ${cached} files`);
  step(`offline worker cached ${cached} files`);

  // A stimulation set runs, and a session is saved in the browser.
  await nav(page, 'Free practice').click();
  await page.getByRole('button', { name: 'Skip and begin' }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(700);
  assert.equal(await page.getByRole('button', { name: 'Pause' }).count(), 1);
  await page.getByRole('button', { name: 'End & save' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
  assert.equal(await page.locator('.history tbody tr').count(), 1);
  step('stimulation runs and the session is saved to browser storage');

  // A guide that has been opened once is kept for offline reading.
  await page.goto(`${base}butterfly-hug/`);
  await page.goto(base);
  await nav(page, 'Home').waitFor();
  // With the network gone, a reload still gives the full app and the saved data.
  await page.waitForTimeout(400);
  await desktop.setOffline(true);
  await page.reload();
  await nav(page, 'Progress').click();
  assert.equal(await page.locator('.history tbody tr').count(), 1);
  await page.goto(`${base}privacy.html`);
  await page.getByRole('heading', { name: 'Privacy' }).waitFor();
  await page.goto(`${base}butterfly-hug/`);
  await page.getByRole('heading', { name: 'The butterfly hug: how to do it' }).waitFor();
  await desktop.setOffline(false);
  step('works with no connection after the first visit, including the privacy page and a guide already opened');

  assert.deepEqual(external, [], 'the site must not contact any other host');
  assert.deepEqual(blocked, [], 'nothing the app does should trip its own content policy');
  step('no requests to any other host, and no content-policy violations');
  await desktop.close();

  /* ================= guide pages (what search engines index) ================= */
  const sitemap = await (await fetch(`${base}sitemap.xml`)).text();
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);
  assert.ok(locs.includes('https://calmtide.org/tv/'), 'the TV version should be in the sitemap');
  const slugs = locs.filter((u) => /calmtide\.org\/[a-z0-9-]+\/$/.test(u) && !/\/(tv|ar|es|fr)\/$/.test(u)).map((u) => u.split('/').at(-2));
  assert.equal(slugs.length, 38, `expected 38 English guides in the sitemap, found ${slugs.length}`);
  const OTHER = ['ar', 'es', 'fr'];
  for (const code of OTHER) {
    const theirs = locs.filter((u) => new RegExp(`calmtide\\.org/${code}/[a-z0-9-]+/$`).test(u)).map((u) => u.split('/').at(-2));
    assert.deepEqual(theirs, slugs, `every guide should exist in "${code}"`);
    assert.ok(locs.includes(`https://calmtide.org/${code}/`), `the "${code}" front page should be in the sitemap`);
    assert.equal((await fetch(`${base}privacy-${code}.html`)).status, 200, `privacy page in "${code}"`);
  }
  // The contact address is on the guides and the privacy page of every language.
  for (const at of ['privacy.html', 'box-breathing/', ...OTHER.flatMap((code) => [`privacy-${code}.html`, `${code}/box-breathing/`])]) {
    assert.ok((await (await fetch(base + at)).text()).includes('href="mailto:hello@calmtide.org"'), `contact address on ${at}`);
  }
  assert.equal((sitemap.match(/<video:video>/g) ?? []).length, 4, 'the tour page should be marked as a video in every language');
  assert.ok(!locs.some((u) => u.includes('?')), 'only real pages belong in the sitemap');
  assert.ok(locs.every((u) => u.startsWith('https://calmtide.org/')));
  assert.match(await (await fetch(`${base}robots.txt`)).text(), /Sitemap: https:\/\/calmtide\.org\/sitemap\.xml/);

  const reader = await browser.newContext({ ...devices['iPhone 13'], javaScriptEnabled: false });
  const g = await reader.newPage();
  const guideProblems = [];
  g.on('response', (r) => r.status() >= 400 && guideProblems.push(`${r.status()} ${r.url()}`));
  const titles = new Set();
  const pages = ['en', ...OTHER].flatMap((code) => slugs.map((slug) => ({ slug, code, prefix: code === 'en' ? '' : `${code}/` })));
  const englishH1 = {};
  for (const { slug, prefix, code } of pages) {
    const ar = code === 'ar';
    const id = `${prefix}${slug}`;
    await g.goto(`${base}${id}/`);
    const info = await g.evaluate(() => ({
      title: document.title,
      h1: document.querySelectorAll('h1').length,
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      canonical: document.querySelector('link[rel=canonical]')?.href,
      alternates: [...document.querySelectorAll('link[rel=alternate]')].map((l) => l.hreflang).sort(),
      description: document.querySelector('meta[name=description]')?.content ?? '',
      words: document.querySelector('article').innerText.split(/\s+/).length,
      arabic: /[\u0600-\u06FF]/.test(document.querySelector('h1').textContent),
      h1Text: document.querySelector('h1').textContent,
      data: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent).map((d) => d['@type']),
      updated: document.querySelector('.updated time')?.dateTime ?? '',
      modified: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)[0].dateModified,
      unlinked: [...document.querySelectorAll('.sources li')].filter((li) => !li.querySelector('a[href^="https://"]')).length,
      start: document.querySelector('a.btn.big')?.getAttribute('href') ?? '',
      width: document.documentElement.scrollWidth,
      toggleShown: document.querySelector('[data-theme-toggle]').offsetParent !== null,
      toolShown: [...document.querySelectorAll('.tool')].some((n) => n.offsetParent !== null),
      edge: [...document.querySelectorAll('h1, .lead, .top .btn, article li')].map((el) => el.getBoundingClientRect()).filter((r) => r.left < 6 || r.right > document.documentElement.clientWidth - 6).length,
    }));
    assert.equal(info.h1, 1, `${id}: exactly one h1`);
    assert.deepEqual([info.lang, info.dir, info.arabic], [code, ar ? 'rtl' : 'ltr', ar], `${id}: language`);
    if (code === 'en') englishH1[slug] = info.h1Text;
    else assert.notEqual(info.h1Text, englishH1[slug], `${id}: heading is still in English`);
    assert.equal(info.canonical, `https://calmtide.org/${id}/`);
    assert.deepEqual(info.alternates, ['ar', 'en', 'es', 'fr', 'x-default'], `${id}: language alternates`);
    assert.ok(info.description.length >= 110 && info.description.length <= 165, `${id}: description length ${info.description.length}`);
    assert.ok(info.words >= 350, `${id}: only ${info.words} words`);
    assert.deepEqual(info.data, ['Article', 'FAQPage', 'BreadcrumbList', ...(slug === 'how-it-works' ? ['VideoObject'] : [])]);
    assert.match(info.updated, /^\d{4}-\d\d-\d\d$/, `${id}: update date`);
    assert.equal(info.modified, info.updated, `${id}: the date in the structured data differs from the one shown`);
    assert.ok(sitemap.includes(`<loc>https://calmtide.org/${id}/</loc><lastmod>${info.updated}</lastmod>`), `${id}: sitemap date`);
    assert.equal(info.unlinked, 0, `${id}: a source without a link`);
    assert.match(info.start, /^\.\.\/\?start=[a-z0-9-]+$/, `${id}: start link`);
    assert.ok(info.width <= g.viewportSize().width, `${id} overflows sideways on a phone`);
    assert.equal(info.edge, 0, `${id}: text touches the screen edge on a phone`);
    assert.equal(info.toggleShown, false, `${id}: the day/night button needs JavaScript, so it must stay hidden without it`);
    assert.equal(info.toolShown, false, `${id}: the on-page tool needs JavaScript, so it must stay hidden without it`);
    titles.add(info.title);
  }
  assert.equal(titles.size, pages.length, 'every guide needs its own title');
  assert.deepEqual(guideProblems, []);
  await g.goto(`${base}ar/butterfly-hug/`);
  await shot(g, 'web-guide-arabic-phone');
  await g.goto(`${base}butterfly-hug/`);
  await shot(g, 'web-guide-phone');
  await reader.close();
  step(`${pages.length} guide pages (${slugs.length} each in English, Arabic, Spanish and French): readable without JavaScript, unique titles, structured data, in the sitemap`);

  // A guide's button drops a new visitor into the matching exercise, via the safety check.
  const visitor = await browser.newContext({ viewport: { width: 1280, height: 820 } });
  const v = await visitor.newPage();
  await v.goto(`${base}butterfly-hug/`);
  await v.getByRole('link', { name: /Start the paced butterfly hug/ }).first().click();
  await v.getByRole('heading', { name: 'What this is, and is not' }).waitFor();
  assert.equal(new URL(v.url()).searchParams.has('start'), false, 'the ?start= marker should be tidied away');
  await v.getByRole('button', { name: 'Continue' }).click();
  await v.getByText('I understand this is a self-care tool').click();
  await v.getByRole('button', { name: 'Begin' }).click();
  await v.getByRole('heading', { name: 'Butterfly hug', level: 1 }).waitFor();
  await v.goto(`${base}?start=not-a-real-exercise`);
  await v.getByRole('navigation', { name: 'Main' }).waitFor();
  await visitor.close();

  // An Arabic guide opens the app in Arabic for a new visitor, and the choice sticks.
  const arVisitor = await browser.newContext({ viewport: { width: 1280, height: 820 } });
  const av = await arVisitor.newPage();
  await av.goto(`${base}ar/box-breathing/`);
  await av.getByRole('link', { name: /ابدأ مؤشّر التنفّس المربّع/ }).first().click();
  await av.getByRole('heading', { name: 'ما هو هذا التطبيق، وما ليس هو' }).waitFor();
  await av.getByRole('button', { name: 'متابعة' }).click();
  await av.getByText('أفهم أن هذه أداة للعناية الذاتية').click();
  await av.getByRole('button', { name: 'ابدأ', exact: true }).click();
  await av.getByRole('heading', { name: 'التنفّس المربّع', level: 1 }).waitFor();
  await av.goto(base);
  // The words of a language are fetched before the first screen is drawn, so wait for the screen.
  await av.getByRole('navigation').waitFor();
  assert.equal(await av.evaluate(() => document.documentElement.lang), 'ar', 'language from the guide link should be remembered');
  await arVisitor.close();
  step('a guide button leads through the safety check into its exercise; unknown links fall back to home');

  /* ================= Arabic ================= */
  // A browser set to Arabic gets Arabic without asking; the layout runs right to left.
  const arabic = await browser.newContext({ viewport: { width: 1280, height: 820 }, locale: 'ar', deviceScaleFactor: shots ? 2 : 1 });
  const a = await arabic.newPage();
  await a.goto(base);
  await a.getByRole('heading', { name: 'هدوء للعقل القلِق، بلا اشتراك.' }).waitFor();
  assert.deepEqual(await a.evaluate(() => [document.documentElement.lang, document.documentElement.dir]), ['ar', 'rtl']);
  await shot(a, 'web-arabic-front');
  await a.getByRole('button', { name: 'ابدأ الآن، مجانًا' }).first().click();
  await a.getByRole('button', { name: 'متابعة' }).click();
  await a.getByText('أفهم أن هذه أداة للعناية الذاتية').click();
  await a.getByRole('button', { name: 'ابدأ', exact: true }).click();
  const arNav = (name) => a.getByRole('navigation').getByRole('button', { name, exact: true });
  await arNav('الرئيسية').waitFor();
  await a.getByRole('radio', { name: '5', exact: true }).click();
  await shot(a, 'web-arabic-home');

  // Every screen, including one full exercise, with no text left in English.
  const latinLeft = async (where) => {
    const words = await a.evaluate(() => {
      const copy = document.body.cloneNode(true);
      copy.querySelectorAll('[lang="en"], .mono, .kbd, select, input, textarea, noscript, script, style').forEach((el) => el.remove());
      const allowed = new Set(['Calmtide', 'EMDR', 'SUD', 'VoC', 'CSV', 'BJPsych', 'Open', 'NICE', 'EMDRIA', 'Europe', 'English', 'calmtide', 'org', 'web', 'EFT', 'Apple', 'Intel']);
      return [...new Set((copy.innerText.replaceAll('hello@calmtide.org', ' ').replaceAll('Calmtide', ' ').match(/[A-Za-z]{3,}/g) ?? []).filter((w) => !allowed.has(w)))];
    });
    assert.deepEqual(words, [], `English text left on the Arabic ${where} screen`);
  };
  await latinLeft('home');
  for (const [name, where] of [['التمارين', 'exercises'], ['التقدّم', 'progress'], ['المعرفة والسلامة', 'learn'], ['عن Calmtide', 'about'], ['الإعدادات', 'settings'], ['مع معالجي', 'therapist gate'], ['تمرين حر', 'free practice intro']]) {
    await arNav(name).click();
    await a.waitForTimeout(120);
    await latinLeft(where);
  }
  await a.getByRole('button', { name: 'تخطَّ وابدأ' }).click();
  await latinLeft('free practice');
  await a.getByRole('button', { name: 'ابدأ', exact: true }).click();
  await a.waitForTimeout(500);
  await shot(a, 'web-arabic-practice');
  await a.keyboard.press('Escape');
  await a.getByRole('heading', { name: 'توقفتَ. قرار صائب.' }).waitFor();
  await latinLeft('grounding');
  await a.getByRole('button', { name: 'أشعر بثبات أكثر' }).click();

  await arNav('التمارين').click();
  await a.locator('.card', { hasText: 'المكان الهادئ' }).click();
  await latinLeft('exercise intro');
  await a.getByRole('button', { name: 'تخطَّ وابدأ' }).click();
  await latinLeft('exercise step');
  await a.getByRole('button', { name: 'متابعة' }).click();
  await a.getByPlaceholder('مثلًا: بستان الزيتون عند الغروب').fill('شاطئ البحر');
  await a.getByRole('button', { name: 'متابعة' }).click();
  await a.getByRole('heading', { name: 'ادخل إلى شاطئ البحر' }).waitFor();
  await shot(a, 'web-arabic-exercise');
  await a.getByRole('button', { name: 'إنهاء مبكر' }).click();
  await a.getByRole('button', { name: 'حفظ' }).click();
  await latinLeft('summary');
  await a.getByRole('button', { name: 'تم', exact: true }).click();

  assert.deepEqual(await a.evaluate(() => [...window.calmtideMissingText]), [], 'strings shown without an Arabic translation');
  // The choice can be changed, and an explicit ?lang= wins over the browser setting.
  await arNav('الإعدادات').click();
  await a.locator('main select').nth(1).selectOption('en');
  await a.getByRole('heading', { name: 'Settings' }).waitFor();
  assert.equal(await a.evaluate(() => document.documentElement.dir), 'ltr');
  await a.goto(`${base}?lang=ar`);
  await arNav('الرئيسية').waitFor();
  // Moving on from the older address must leave everything saved in place.
  await arNav('التقدّم').click();
  assert.equal(await a.locator('.history tbody tr').count(), 1, 'the saved session is still there');
  await a.goto(`${base}privacy-ar.html`);
  await a.getByRole('heading', { name: 'الخصوصية', level: 1 }).waitFor();
  await arabic.close();

  const arPhone = await browser.newContext({ ...devices['iPhone 13'], locale: 'ar' });
  const ap = await arPhone.newPage();
  await ap.goto(base);
  await ap.getByRole('heading', { name: 'هدوء للعقل القلِق، بلا اشتراك.' }).waitFor();
  assert.ok((await overflow(ap)) <= 0, 'Arabic front page overflows sideways on a phone');
  // Nothing may touch or cross the screen edges (in right-to-left, overflow runs off the left side).
  const edges = await ap.evaluate(() => {
    const w = window.innerWidth;
    return [...document.querySelectorAll('.about h1, .about .lead, .about-nav .btn.primary, .about-hero .btn')]
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width > 0 && (r.left < 8 || r.right > w - 8)).length;
  });
  assert.equal(edges, 0, 'Arabic front page content touches the screen edge on a phone');
  await shot(ap, 'web-arabic-phone');
  await arPhone.close();
  step('Arabic: chosen automatically, right-to-left, every screen and a full exercise translated, switchable');

  /* ================= phone ================= */
  const phone = await browser.newContext({ ...devices['iPhone 13'] });
  const m = await phone.newPage();
  await m.goto(base);
  assert.ok((await overflow(m)) <= 0, 'front page overflows sideways');
  // Sections must stack, never overlap (each starts at or below the end of the one before).
  const overlaps = await m.evaluate(() => {
    const boxes = [...document.querySelectorAll('.about > *')].map((el) => el.getBoundingClientRect());
    return boxes.filter((b, i) => i > 0 && b.top < boxes[i - 1].bottom - 1).length;
  });
  assert.equal(overlaps, 0, 'front page sections overlap on a phone');
  await shot(m, 'web-phone-front');
  // The contact address is on the front page and, for people who have been here before, on Home.
  const address = m.locator('a[href="mailto:hello@calmtide.org"]:visible');
  await m.locator('.about-facts').locator(address).waitFor();
  await onboard(m);
  await m.getByRole('button', { name: 'Menu' }).waitFor();
  await m.locator('.home-contact').locator(address).waitFor();
  // Language and day/night sit in the top bar, without opening the menu.
  const bar = m.locator('.topbar');
  assert.equal(await bar.getByRole('button', { name: 'Switch to day view' }).isVisible(), true);
  await bar.getByRole('combobox', { name: 'Language' }).selectOption('ar');
  await m.locator('html[dir=rtl]').waitFor();
  assert.equal(await m.evaluate(() => document.documentElement.dir), 'rtl');
  assert.ok((await overflow(m)) <= 0, 'top bar overflows sideways in Arabic');
  await shot(m, 'web-phone-topbar-arabic');
  await bar.locator('select.lang-select').selectOption('en');
  await m.locator('html[dir=ltr]').waitFor();
  assert.equal(await m.evaluate(() => document.documentElement.dir), 'ltr');
  await shot(m, 'web-phone-topbar');
  assert.equal(await nav(m, 'Progress').isVisible(), false);

  for (const name of ['Home', 'Exercises', 'Progress', 'Learn & safety', 'About', 'Settings']) {
    await m.getByRole('button', { name: 'Menu' }).click();
    if (name === 'Exercises') await shot(m, 'web-phone-menu');
    await nav(m, name).click();
    await m.waitForTimeout(150);
    assert.ok((await overflow(m)) <= 0, `${name} overflows sideways on a phone`);
    assert.equal(await nav(m, name).isVisible(), false, 'menu should close after choosing');
  }
  await m.getByRole('button', { name: 'Menu' }).click();
  await nav(m, 'Home').click();
  await m.getByRole('radio', { name: '5', exact: true }).click();
  await shot(m, 'web-phone-home');
  step('phone layout: menu opens and closes, and no screen scrolls sideways');

  // A guided exercise on the phone, then the window-filling stage with its own Stop button.
  await m.locator('.suggest .card', { hasText: 'Butterfly hug' }).click();
  await m.getByRole('button', { name: 'Skip and begin' }).click();
  assert.ok((await overflow(m)) <= 0, 'exercise text overflows sideways');
  await m.getByRole('button', { name: 'Continue' }).click();
  await m.getByRole('button', { name: 'Start' }).click();
  await m.waitForTimeout(900);
  assert.ok((await overflow(m)) <= 0, 'stage overflows sideways');
  await shot(m, 'web-phone-butterfly');
  await m.getByRole('button', { name: 'Full screen' }).click();
  const box = await m.locator('.stage').boundingBox();
  const view = m.viewportSize();
  assert.ok(box.width >= view.width - 1 && box.height >= view.height - 1, 'stage should fill the window');
  await m.getByRole('button', { name: 'Stop and ground' }).click();
  await m.getByRole('heading', { name: 'You stopped. Good call.' }).waitFor();
  assert.ok((await overflow(m)) <= 0, 'grounding overlay overflows sideways');
  await shot(m, 'web-phone-ground');
  await m.getByRole('button', { name: 'I feel steadier' }).click();
  await m.getByRole('button', { name: 'Save' }).click();
  await m.getByRole('button', { name: 'Done' }).click();
  step('guided exercise on a phone: stage fills the window and Stop & ground is reachable inside it');
  await phone.close();

  /* ================= phone held sideways ================= */
  const wide = await browser.newContext({ ...devices['iPhone 13 landscape'] });
  const l = await wide.newPage();
  await l.goto(base);
  await onboard(l);
  await l.getByRole('button', { name: 'Menu' }).click();
  await nav(l, 'Free practice').click();
  await l.getByRole('button', { name: 'Skip and begin' }).click();
  await l.getByRole('button', { name: 'Full screen' }).click();
  await l.getByRole('button', { name: 'Start' }).click();
  await l.waitForTimeout(450);
  await shot(l, 'web-phone-landscape-stage');
  assert.equal(await l.getByRole('button', { name: 'Stop and ground' }).isVisible(), true);
  step('sideways phone: the dot has the whole screen to travel');
  await wide.close();

  /* ================= recorded voice and music in box breathing ================= */
  for (const { code, voice, music, off, skip, next, begin, inhale, device } of [
    { code: 'en', voice: 'Voice', music: 'Music', off: 'off', skip: 'Skip the welcome', next: 'Continue', begin: 'Skip and begin', inhale: 'Breathe in', device: { viewport: { width: 1280, height: 820 } } },
    { code: 'ar', voice: 'الصوت:', music: 'الموسيقى', off: 'متوقف', skip: 'تخطّي الترحيب', next: 'متابعة', begin: 'تخطَّ وابدأ', inhale: 'شهيق', device: devices['iPhone 13'] },
    { code: 'es', music: 'Música', off: 'desactivada', next: 'Continuar', begin: 'Omitir y empezar', inhale: 'Inhala', device: devices['iPhone 13'] },
  ]) {
    const context = await browser.newContext({ ...device, locale: code, deviceScaleFactor: shots ? 2 : 1 });
    const b = await context.newPage();
    // Keep hold of the recordings, to see what is really playing.
    await b.addInitScript(() => {
      window.sounds = [];
      const Real = window.Audio;
      window.Audio = function (...args) {
        const el = new Real(...args);
        window.sounds.push(el);
        return el;
      };
    });
    const playing = () => b.evaluate(() => window.sounds.filter((el) => el.src && !el.paused).map((el) => ({ file: /box-[a-z]+(-[a-z]+)?/.exec(el.src)[0].replace(/-$/, ''), at: el.currentTime, muted: el.muted })));
    const find = async (name) => (await playing()).find((x) => x.file.startsWith(name));
    const button = (name) => b.getByRole('button', { name });
    await b.goto(`${base}?start=breath-box&lang=${code}`);
    const ui = code === 'en' ? null : JSON.parse(readFileSync(`src/i18n/${code}.json`, 'utf8'));
    const say = (text) => (ui ? ui[text] : text);
    const consent = 'I understand this is a self-care tool';
    await button(say('Continue')).click();
    await b.getByText(ui ? ui[Object.keys(ui).find((k) => k.startsWith(consent))] : consent).click();
    await b.getByRole('button', { name: say('Begin'), exact: true }).click();
    await button(begin).click();
    await b.getByRole('button', { name: next, exact: true }).click();
    const ring = b.locator('.breath-text strong');
    if (voice) {
      await ring.filter({ hasText: say('A quiet moment') }).waitFor();
      await b.waitForFunction(() => window.sounds.filter((el) => !el.paused && el.currentTime > 0.3).length === 2 || null);
      assert.match((await find('box-voice')).file, new RegExp(`^box-voice-${code}`), 'the voice speaks the language of the page');
      await shot(b, `web-box-${code}-welcome`);
      await button(skip).click();
      await ring.filter({ hasText: inhale }).waitFor();
      // Ten seconds of breathing: the picture, the voice and the music must tell the same time.
      await b.waitForTimeout(9000);
      assert.equal(await ring.innerText(), say('Breathe out'));
      const lead = { en: 17.45, ar: 19.28 }[code];
      const [v, m] = [await find('box-voice'), await find('box-music')];
      assert.ok(Math.abs(v.at - lead - 9.4) < 1.2, `voice at ${v.at - lead}s of the exercise`);
      assert.ok(Math.abs(v.at - lead - (m.at - 20)) < 0.35, `voice and music are ${v.at - lead - (m.at - 20)}s apart`);
      await button(voice).click();
      assert.deepEqual([(await find('box-voice')).muted, (await find('box-music')).muted], [true, false], 'each has its own switch');
    } else {
      await ring.filter({ hasText: inhale }).waitFor();
      await b.waitForFunction(() => window.sounds.some((el) => !el.paused && el.currentTime > 0) || null);
      assert.equal(await find('box-voice'), undefined, 'no voice in a language that has none yet');
      assert.equal(await b.locator('.breath-guide button').count(), 1);
    }
    assert.ok((await overflow(b)) <= 0, `${code}: box breathing overflows sideways`);
    await shot(b, `web-box-${code}`);
    await button(music).click();
    await b.locator('.breath-guide button').last().filter({ hasText: off }).waitFor();
    assert.equal((await find('box-music')).muted, true);
    if (voice) await button(voice).click();
    // Stop & ground silences them at once, and nothing plays on after leaving.
    await b.locator('.runner-top .btn.warn').click();
    await b.waitForTimeout(200);
    assert.deepEqual(await playing(), [], 'Stop & ground must silence the recordings');
    await b.locator('.overlay .btn.primary').click();
    await b.waitForTimeout(700);
    assert.deepEqual(await b.evaluate(() => window.sounds.filter((el) => el.src).length), 0, 'recordings are let go of');
    assert.deepEqual(await b.evaluate(() => [...window.calmtideMissingText]), [], `${code}: text left in English`);
    if (code === 'en') {
      // The choices are remembered. Without a connection, the exercise starts on its own instead of waiting for a voice.
      await b.waitForTimeout(500);
      await b.evaluate(() => navigator.serviceWorker.ready);
      await b.goto(`${base}?start=breath-box`);
      await context.setOffline(true);
      await button(begin).click();
      await b.getByRole('button', { name: next, exact: true }).click();
      await button('Music: off').waitFor();
      await button('Voice: on').waitFor();
      await ring.filter({ hasText: 'Hold' }).waitFor({ timeout: 12000 });
    }
    await context.close();
  }
  step('box breathing: voice and music play in time with the picture, switch off separately, stop with Stop & ground, and are not needed offline');

  /* ================= the cookie question ================= */
  // It is asked on calmtide.org only, so this browser is told that the test server is calmtide.org.
  const asLive = await chromium.launch({ args: [`--host-resolver-rules=MAP calmtide.org 127.0.0.1:${server.address().port}, MAP * ~NOTFOUND`, '--no-proxy-server'] });
  try {
    for (const code of ['en', ...OTHER]) {
      const ui = code === 'en' ? null : JSON.parse(readFileSync(`src/i18n/${code}.json`, 'utf8'));
      const say = (text) => (ui ? (ui[text] ?? ui[Object.keys(ui).find((k) => k.startsWith(text))]) : text);
      const small = await asLive.newContext({ ...devices['iPhone SE'], locale: code });
      const c = await small.newPage();
      const ask = c.locator('body > div[role=region]');
      // A normal click fails when something lies on top of the button, which is exactly what this looks for.
      const press = (name) => c.getByRole('button', { name: say(name), exact: true }).click({ timeout: 4000 });
      await c.goto(`http://calmtide.org/?lang=${code}`);
      await ask.waitFor();
      const front = await c.evaluate(() => {
        const page = document.querySelector('.about.is-landing');
        page.scrollTop = page.scrollHeight;
        return document.querySelector('body > div[role=region]').getBoundingClientRect().top - page.getBoundingClientRect().bottom;
      });
      assert.ok(front >= 0, `${code}: the question covers the end of the front page by ${-front}px`);
      await c.goto(`http://calmtide.org/?start=breath-box&lang=${code}`);
      await ask.waitFor();
      await press('Continue');
      await c.getByText(say('I understand this is a self-care tool')).click({ timeout: 4000 });
      if (code === 'ar') await shot(c, 'web-cookie-question');
      await press('Begin');
      await press('Skip and begin');
      await press('Continue');
      assert.equal(await ask.count(), 1, 'the question should still be open');
      await ask.getByRole('button').first().click();
      assert.equal(await c.evaluate(() => document.body.style.paddingBottom), '', 'the room is given back after the answer');
      // On a long page, the last line can still be read above the question.
      await c.evaluate(() => localStorage.removeItem('calmtide-analytics'));
      await c.goto(`http://calmtide.org/${code === 'en' ? '' : `${code}/`}box-breathing/`);
      await ask.waitFor();
      const gap = await c.evaluate(() => {
        window.scrollTo(0, document.documentElement.scrollHeight);
        const last = [...document.querySelectorAll('footer a, footer p')].at(-1).getBoundingClientRect();
        return document.querySelector('body > div[role=region]').getBoundingClientRect().top - last.bottom;
      });
      assert.ok(gap >= 0, `${code}: the question covers the end of a guide by ${-gap}px`);
      await small.close();
    }
  } finally {
    await asLive.close();
  }
  step('the cookie question never covers a button on a small phone, in any language');

  /* ================= a home page per language ================= */
  const homeTitles = new Set();
  const plain = await browser.newContext({ javaScriptEnabled: false });
  const h = await plain.newPage();
  for (const code of ['en', ...OTHER]) {
    // What a search engine reads before it runs any script.
    await h.goto(base + (code === 'en' ? '' : `${code}/`));
    const info = await h.evaluate(() => ({
      title: document.title,
      lang: document.documentElement.lang,
      dir: document.documentElement.dir || 'ltr',
      canonical: document.querySelector('link[rel=canonical]').href,
      description: document.querySelector('meta[name=description]').content,
      alternates: Object.fromEntries([...document.querySelectorAll('link[rel=alternate]')].map((l) => [l.hreflang, l.href])),
      headings: [...document.querySelectorAll('h1')].map((el) => el.textContent),
      guides: [...document.querySelectorAll('.opening a')].map((a) => a.href),
    }));
    const words = code === 'en' ? null : JSON.parse(readFileSync(`src/i18n/${code}.json`, 'utf8'));
    const main = 'Calm for an anxious mind, without a subscription.';
    assert.deepEqual(info.headings, [words ? words[main] : main], `home page in "${code}": one main heading, in its own language`);
    assert.ok(new Set(info.guides).size === slugs.length, `home page in "${code}": every guide is linked without JavaScript`);
    for (const link of info.guides) assert.equal((await fetch(link, { method: 'HEAD' })).status, 200, link);
    assert.ok(await h.locator('.opening noscript').isVisible(), `home page in "${code}": says that JavaScript is needed`);
    await h.waitForTimeout(1300); // it fades in
    await shot(h, `web-home-plain-${code}`);
    const home = (c) => `https://calmtide.org/${c === 'en' ? '' : `${c}/`}`;
    assert.deepEqual([info.lang, info.dir, info.canonical], [code, code === 'ar' ? 'rtl' : 'ltr', home(code)], `home page in "${code}"`);
    assert.match(sitemap, new RegExp(`<loc>${home(code)}</loc><lastmod>\\d{4}-\\d\\d-\\d\\d</lastmod>`), `home page in "${code}": sitemap date`);
    assert.deepEqual(info.alternates, { en: home('en'), ar: home('ar'), es: home('es'), fr: home('fr'), 'x-default': home('en') });
    homeTitles.add(info.title).add(info.description);
  }
  assert.equal(homeTitles.size, 8, 'every home page needs its own title and description');
  await plain.close();
  for (const code of OTHER) {
    const ui = JSON.parse(readFileSync(`src/i18n/${code}.json`, 'utf8'));
    // An English browser, like the one search engines use: the address alone decides.
    const context = await browser.newContext({ viewport: { width: 1280, height: 820 }, locale: 'en-US' });
    const p = await context.newPage();
    const broken = [];
    p.on('response', (r) => r.status() >= 400 && broken.push(`${r.status()} ${r.url()}`));
    const heading = p.locator('.about').getByRole('heading', { name: ui['Calm for an anxious mind, without a subscription.'] });
    await p.goto(`${base}${code}/`);
    await heading.waitFor();
    assert.equal(p.url(), `${base}${code}/`);
    assert.deepEqual(await p.evaluate(() => [...window.calmtideMissingText]), [], `${code}: text left in English`);
    // Everything the page points to on this site exists.
    const links = await p.evaluate(() => [...document.querySelectorAll('a[href], video')].flatMap((el) => (el.poster ? [el.src, el.poster] : [el.href])).filter((u) => u.startsWith(location.origin)));
    for (const slug of slugs) assert.ok(links.includes(`${base}${code}/${slug}/`), `${code}: the home page does not link to ${slug}`);
    for (const link of new Set(links)) assert.equal((await fetch(link, { method: 'HEAD' })).status, 200, link);
    await shot(p, `web-home-${code}`);
    // Older addresses move on to the language's own page and keep the exercise that was asked for.
    await p.goto(`${base}?lang=${code}`);
    await p.waitForURL(`${base}${code}/`);
    await heading.waitFor();
    await p.goto(`${base}?start=breath-box&lang=${code}`);
    await p.waitForURL(`${base}${code}/`);
    await p.getByRole('button', { name: ui['Continue'], exact: true }).waitFor();
    // Choosing another language changes the address too, so a reload stays in it.
    await p.goto(`${base}${code}/`);
    await p.locator('select.lang-select').first().selectOption('en');
    await p.waitForURL(base);
    await p.reload();
    await p.locator('html[lang=en]').waitFor();
    await p.locator('select.lang-select').first().selectOption(code);
    await p.waitForURL(`${base}${code}/`);
    await heading.waitFor();
    // It works with no connection, and there is only one offline worker, at the root of the site.
    assert.equal(await p.evaluate(async () => (await navigator.serviceWorker.ready).scope), base);
    await p.waitForFunction(async (url) => (await caches.match(url)) !== undefined, `${base}${code}/`);
    await context.setOffline(true);
    await p.reload();
    await heading.waitFor();
    await context.setOffline(false);
    assert.deepEqual(broken, [], `${code}: broken files`);
    await context.close();
  }
  step('each language has its own home page: own title and address, older ?lang= links move to it, works offline');

  /* ================= Spanish and French ================= */
  for (const code of ['es', 'fr']) {
    const ui = JSON.parse(readFileSync(`src/i18n/${code}.json`, 'utf8'));
    const agree = ui[Object.keys(ui).find((k) => k.startsWith('I understand this is a self-care tool'))];
    const other = await browser.newContext({ viewport: { width: 1280, height: 820 }, locale: code });
    const o = await other.newPage();
    // The browser's own language is enough: no address marker needed.
    await o.goto(base);
    await o.locator(`html[lang=${code}]`).waitFor();
    assert.match(await o.locator('video.about-video').getAttribute('src'), new RegExp(`calmtide-demo-${code}\\.mp4$`));
    assert.equal((await fetch(`${base}video/calmtide-demo-${code}.mp4`)).status, 200);
    await o.getByRole('button', { name: ui['Start now, it is free'] }).first().click();
    await o.getByRole('button', { name: ui['Continue'], exact: true }).click();
    await o.getByText(agree).click();
    await o.getByRole('button', { name: ui['Begin'], exact: true }).click();
    const item = (name) => o.getByRole('navigation').getByRole('button', { name: ui[name], exact: true });
    for (const name of ['Exercises', 'Free practice', 'Progress', 'With my therapist', 'Learn & safety', 'About', 'Settings', 'Home']) {
      await item(name).click();
      await o.waitForTimeout(120);
      assert.ok((await overflow(o)) <= 0, `${code}: ${name} overflows sideways`);
    }
    // One full exercise screen, so the exercise wording is loaded and shown too.
    await item('Exercises').click();
    await o.locator('.card').first().click();
    await o.waitForTimeout(300);
    assert.deepEqual(await o.evaluate(() => [...window.calmtideMissingText]), [], `${code}: text left in English`);
    // The guides of this language are linked from the app, and carry their own language menu.
    await o.goto(`${base}${code}/box-breathing/`);
    assert.equal(await o.evaluate(() => document.documentElement.lang), code);
    assert.equal(await o.locator('.langs a').count(), 3);
    await o.locator('.tool .btn').click();
    await o.waitForTimeout(500);
    assert.equal(await o.locator('.tool-ring-text strong').innerText(), ui['Breathe in']);
    await other.close();
  }
  step('Spanish and French: chosen from the browser language, every screen translated, own video and guides');

  /* ================= working tools on the guide pages ================= */
  const tools = await browser.newContext({ ...devices['iPhone 13'] });
  const w = await tools.newPage();
  const toolProblems = [];
  w.on('console', (m) => (m.type() === 'error' || /Content Security Policy/i.test(m.text())) && toolProblems.push(m.text()));
  w.on('pageerror', (e) => toolProblems.push(String(e)));
  await w.goto(`${base}box-breathing/`);
  const tool = w.locator('.tool');
  await tool.getByRole('button', { name: 'Start', exact: true }).click();
  await w.waitForTimeout(1300);
  assert.match(await tool.locator('.tool-count').innerText(), /^[1-4]$/);
  assert.notEqual(await tool.locator('.tool-orb').evaluate((n) => n.style.transform), 'scale(0.5)');
  await shot(w, 'web-tool-breathing');
  await tool.getByRole('button', { name: 'Pause' }).click();
  await tool.getByRole('button', { name: 'Resume' }).waitFor();
  assert.ok((await overflow(w)) <= 0, 'breathing tool overflows sideways on a phone');

  await w.goto(`${base}bilateral-stimulation/`);
  await tool.getByRole('button', { name: 'Start', exact: true }).click();
  await w.waitForTimeout(700);
  assert.equal(await tool.locator('.tool-msg').innerText(), 'Set 1 of 3');
  assert.notEqual(await tool.locator('.tool-dot').evaluate((n) => n.style.transform), 'translateX(0px)');
  await shot(w, 'web-tool-dot');
  await tool.getByRole('button', { name: 'Stop' }).click();
  await tool.getByRole('button', { name: 'Start', exact: true }).waitFor();
  assert.equal(Number(await tool.locator('input[type=range]').getAttribute('max')), 0.8, 'the page tool must keep to the slow self-guided limit');
  assert.ok((await overflow(w)) <= 0, 'left-right tool overflows sideways on a phone');

  await w.goto(`${base}bilateral-stimulation-music/`);
  assert.equal(await tool.locator('.tool-dot').isVisible(), false);

  await w.goto(`${base}ar/butterfly-hug/`);
  await tool.getByRole('button', { name: 'ابدأ', exact: true }).click();
  await tool.locator('.tool-pad.on').waitFor({ timeout: 3000 });
  await shot(w, 'web-tool-tap-arabic');
  assert.ok((await overflow(w)) <= 0, 'tapping tool overflows sideways on a phone');
  await w.goto(`${base}ar/4-7-8-breathing/`);
  await tool.getByRole('button', { name: 'ابدأ', exact: true }).click();
  await w.waitForTimeout(400);
  assert.match(await tool.locator('.tool-ring-text strong').innerText(), /[\u0600-\u06FF]/);
  assert.deepEqual(toolProblems, []);
  // Sharing a guide: no share sheet in this browser, so the link is copied and the button says so.
  await w.goto(`${base}grounding-techniques/`);
  await w.getByRole('button', { name: 'Share this guide' }).click();
  await w.getByRole('button', { name: 'Link copied' }).waitFor();
  // The page for therapists: its exercise links and handouts exist, and its button opens the in-session gate.
  await w.goto(`${base}for-therapists/`);
  const handouts = await w.locator('a[href*="flyer/"]').evaluateAll((links) => links.map((l) => l.href));
  assert.equal(handouts.length, 2);
  for (const url of handouts) assert.equal((await fetch(url)).status, 200, url);
  assert.equal(await w.locator('article a[href*="?start="]').count() >= 8, true);
  await w.locator('a.btn.big').first().click();
  await w.getByRole('button', { name: 'Continue' }).click();
  await w.getByText('I understand this is a self-care tool').click();
  await w.getByRole('button', { name: 'Begin' }).click();
  await w.getByRole('heading', { name: 'With my therapist' }).first().waitFor();
  step('guide pages carry a working tool: breathing timer, moving dot, tones and tapping, in both languages');
  await tools.close();

  /* ================= Calmtide for TV: everything by remote control ================= */
  const tvSet = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: shots ? 0.5 : 1 });
  const tv = await tvSet.newPage();
  await tv.clock.install();
  const tvProblems = [];
  tv.on('pageerror', (e) => tvProblems.push(String(e)));
  tv.on('console', (m) => m.type() === 'error' && tvProblems.push(m.text()));
  const press = async (k, wait = 80) => { await tv.keyboard.press(k); await tv.waitForTimeout(wait); };
  const tvText = (sel) => tv.locator(sel).first().innerText();
  await tv.goto(`${base}tv/`);
  await tv.getByText('Before you start').waitFor();
  await press('Enter');
  assert.equal(await tv.locator('.card').count(), 11, 'every guided exercise is on the TV');
  assert.equal(await tvText('.card.focus strong'), 'Calm place');
  await shot(tv, 'tv-home');
  // A guided exercise from start to stimulation: rating, reading, the name of the place, then Stop & ground.
  await press('Enter');
  await press('Digit4');
  await press('Enter');
  assert.equal(await tvText('.run-step'), 'Step 1 of 7');
  await press('Enter');
  await press('Enter');
  await tv.keyboard.type('the olive grove');
  await press('Enter');
  await press('Enter');
  assert.equal(await tvText('.stage h1'), 'Step into the olive grove', 'what the person typed is used in the next steps');
  await press('Enter');
  await press('Enter');
  await tv.clock.runFor(1200);
  assert.equal(await tvText('.msg'), 'Set 1 of 3');
  await press('Escape');
  await tv.getByRole('heading', { name: 'You stopped. Good call.' }).waitFor();
  await press('Enter');
  assert.equal(await tvText('.stage h1'), 'Let it settle in', 'after grounding, the person is back at the same step');
  await press('Escape');
  // A high rating before an imagery exercise suggests grounding or breathing first.
  await press('ArrowRight');
  await press('Enter');
  await press('Digit8');
  await press('Enter');
  assert.deepEqual(await tv.locator('.choice').allInnerTexts(), ['5-4-3-2-1 grounding', 'Cyclic sighing', 'Continue anyway']);
  await press('Escape');
  // The whole grounding exercise, a rating after it, and the session in Progress.
  await press('ArrowDown');
  await press('ArrowRight');
  await press('Enter');
  await press('Digit6');
  await press('Enter');
  for (let i = 0; i < 16; i++) await press('Enter', 30);
  await press('Enter');
  await tv.clock.runFor(200000);
  await press('Enter');
  await press('Digit2');
  await press('Enter');
  assert.equal(await tvText('.lead'), 'Your distress went from 6 to 2.');
  await press('Enter');
  await press('ArrowDown');
  await press('ArrowDown');
  assert.equal(await tvText('.pill.focus'), 'Progress');
  await press('Enter');
  assert.match(await tvText('.history-row'), /5-4-3-2-1 grounding[\s\S]*6 → 2/);
  await press('Escape');
  // Free practice stays within the slow, self-guided limit; the therapist screen sits behind a confirmation.
  await press('ArrowLeft');
  await press('ArrowLeft');
  await press('Enter');
  for (let i = 0; i < 12; i++) await press('ArrowRight', 20);
  assert.equal(await tvText('.setting .value'), '0.80 Hz');
  await shot(tv, 'tv-free-practice');
  await press('Escape');
  await press('ArrowRight');
  await press('Enter');
  assert.equal(await tvText('.choice.focus'), 'Free practice', 'the safer choice is highlighted first');
  await press('ArrowLeft');
  await press('ArrowLeft');
  await press('Enter');
  for (let i = 0; i < 25; i++) await press('ArrowRight', 20);
  assert.equal(await tvText('.setting .value'), '2.00 Hz');
  // Language is changed from the menu; Arabic flips the direction of the arrows too.
  await press('Escape');
  await press('ArrowRight');
  await press('ArrowRight');
  await press('ArrowRight');
  await press('Enter');
  assert.equal(await tv.evaluate(() => document.documentElement.dir), 'rtl');
  assert.match(await tv.locator('.card').first().innerText(), /[\u0600-\u06FF]/, 'the exercises are in Arabic too');
  await shot(tv, 'tv-home-arabic');
  // Written for old television browsers: nothing newer than 2015-era JavaScript in the file itself.
  const tvCode = await (await fetch(`${base}tv/tv.js`)).text();
  assert.equal(/\?\?|\?\.[a-zA-Z_(\[]|\basync\b|\bawait\b/.test(tvCode.replace(/"(?:[^"\\]|\\.)*"/g, '""')), false, 'tv.js uses syntax an old TV browser may not understand');
  assert.deepEqual(tvProblems, []);
  step('Calmtide for TV: guided exercises with ratings, Stop & ground, progress, free practice and the therapist screen, by remote');
  await tvSet.close();

  /* ================= the front page: feelings, the breathing moon, stillness ================= */
  const front = await browser.newContext({ viewport: { width: 1280, height: 820 } });
  const f = await front.newPage();
  const moving = () => f.evaluate(() => document.getAnimations().filter((x) => x.playState === 'running' && x.animationName).length);
  await f.goto(base);
  await f.getByRole('button', { name: 'Tap and take three slow breaths' }).click();
  await f.locator('.orb-text', { hasText: 'Breathe in' }).waitFor();
  await f.locator('.orb-text', { hasText: 'Breathe out' }).waitFor({ timeout: 8000 });
  assert.match(await f.locator('.orb-disc').evaluate((el) => el.style.transform), /^scale/);
  await f.getByRole('button', { name: 'Stop', exact: true }).click();
  await f.locator('.orb-text', { hasText: /^Breathe$/ }).waitFor();
  assert.equal(await f.locator('.scene-tide').first().evaluate((el) => el.style.transform), '', 'the water should settle again');
  assert.ok((await moving()) > 10);
  await f.getByRole('button', { name: 'Keep the water still' }).click();
  assert.equal(await moving(), 0, 'nothing on the front page may move once it is stilled');
  await f.reload();
  await f.getByRole('button', { name: 'Move the water' }).waitFor();
  assert.equal(await moving(), 0, 'stillness should be remembered');
  // A feeling leads to its exercise, but never around the safety check.
  await f.getByRole('button', { name: /Everything is too much/ }).click();
  await f.getByRole('heading', { name: 'What this is, and is not' }).waitFor();
  await f.getByRole('button', { name: 'Continue' }).click();
  await f.getByText('I understand this is a self-care tool').click();
  await f.getByRole('button', { name: 'Begin' }).click();
  await f.getByRole('heading', { name: '5-4-3-2-1 grounding', level: 1 }).waitFor();
  await front.close();

  // The guides share the scene, and the choice to keep it still. Their policy allows no inline styles.
  const guideFront = await browser.newContext({ viewport: { width: 1280, height: 820 } });
  const gf = await guideFront.newPage();
  const guideBlocked = [];
  gf.on('console', (m) => /Content Security Policy/i.test(m.text()) && guideBlocked.push(m.text()));
  const guideMoving = () => gf.evaluate(() => document.getAnimations().filter((x) => x.playState === 'running').length);
  await gf.goto(`${base}es/grounding-techniques/`);
  assert.ok((await guideMoving()) > 0);
  await gf.getByRole('button', { name: 'Detener el agua' }).click();
  assert.equal(await guideMoving(), 0);
  await gf.goto(base);
  await gf.getByRole('button', { name: 'Move the water' }).waitFor();
  assert.deepEqual(guideBlocked, []);
  await guideFront.close();

  const calm = await browser.newContext({ ...devices['iPhone 13'], reducedMotion: 'reduce' });
  const c = await calm.newPage();
  await c.goto(base);
  await c.getByRole('button', { name: 'Tap and take three slow breaths' }).click();
  await c.locator('.orb-text', { hasText: 'Breathe in' }).waitFor();
  assert.deepEqual(
    await c.evaluate(() => [document.getAnimations().filter((x) => x.animationName).length, document.querySelector('.orb-disc').style.transform]),
    [0, ''],
    'with reduced motion the pacer uses words and numbers only',
  );
  assert.equal(await c.locator('.motion-toggle').count(), 0);
  await calm.close();
  step('front page: a feeling leads to its exercise through the safety check; the moon paces breaths; everything can be stilled');

  /* ================= day view and night view ================= */
  const themed = await browser.newContext({ viewport: { width: 1280, height: 820 }, deviceScaleFactor: shots ? 2 : 1 });
  const d = await themed.newPage();
  const themeProblems = [];
  d.on('console', (m) => /Content Security Policy/i.test(m.text()) && themeProblems.push(m.text()));
  const theme = () => d.evaluate(() => [document.documentElement.dataset.theme, getComputedStyle(document.body).backgroundColor]);
  await d.goto(base);
  assert.deepEqual(await theme(), ['dark', 'rgb(16, 21, 28)']);
  await d.getByRole('button', { name: 'Switch to day view' }).click();
  assert.deepEqual(await theme(), ['light', 'rgb(244, 241, 234)']);
  await shot(d, 'web-desktop-front-day');
  await d.reload();
  await d.getByRole('button', { name: 'Switch to night view' }).waitFor();
  assert.deepEqual(await theme(), ['light', 'rgb(244, 241, 234)']);
  // The guide and privacy pages follow the same choice, and can change it.
  await d.goto(`${base}privacy.html`);
  assert.deepEqual(await theme(), ['light', 'rgb(244, 241, 234)']);
  await d.goto(`${base}butterfly-hug/`);
  assert.deepEqual(await theme(), ['light', 'rgb(244, 241, 234)']);
  await shot(d, 'web-guide-day');
  await d.getByRole('button', { name: 'Switch to night view' }).click();
  assert.deepEqual(await theme(), ['dark', 'rgb(16, 21, 28)']);
  await d.goto(`${base}ar/butterfly-hug/`);
  await d.getByRole('button', { name: 'التبديل إلى الوضع النهاري' }).waitFor();
  await d.goto(base);
  await d.getByRole('button', { name: 'Switch to day view' }).waitFor();
  assert.deepEqual(await theme(), ['dark', 'rgb(16, 21, 28)']);
  // Inside the app the button is in the side menu, and Settings shows the same choice.
  await onboard(d);
  await d.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'Switch to day view' }).click();
  await nav(d, 'Settings').click();
  assert.equal(await d.getByLabel('Theme').inputValue(), 'light');
  // The language button sits beside it, so neither needs a trip to Settings.
  await d.getByRole('navigation', { name: 'Main' }).getByRole('combobox', { name: 'Language' }).selectOption('ar');
  await d.locator('html[dir=rtl]').waitFor();
  assert.equal(await d.evaluate(() => document.documentElement.dir), 'rtl');
  await shot(d, 'web-desktop-settings-day-arabic');
  await d.getByRole('navigation').locator('select.lang-select').selectOption('en');
  await d.locator('html[dir=ltr]').waitFor();
  assert.equal(await d.evaluate(() => document.documentElement.dir), 'ltr');
  await shot(d, 'web-desktop-settings-day');
  assert.deepEqual(themeProblems, []);
  step('day and night view: one button on the front page, in the app and on the guides, sharing one choice');
  await themed.close();

  /* ================= a new release reaches a browser that already has the site ================= */
  const returning = await browser.newContext({ viewport: { width: 1280, height: 820 } });
  const r = await returning.newPage();
  await r.goto(base);
  await onboard(r);
  await r.evaluate(() => navigator.serviceWorker.ready);
  await r.reload();
  await nav(r, 'Free practice').click();
  await r.evaluate(() => (window.stillTheSamePage = true));
  release = 1;
  // Coming back to the tab is when the site asks whether there is something newer.
  await r.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await r.waitForFunction(async () => (await caches.keys()).includes('calmtide-release-1'), null, { timeout: 15000 });
  await r.waitForTimeout(600);
  assert.equal(await r.evaluate(() => window.stillTheSamePage), true, 'the page must not reload during practice');
  const reloaded = r.waitForEvent('load');
  await nav(r, 'Home').click();
  await reloaded;
  await nav(r, 'Home').waitFor();
  assert.equal(await r.evaluate(() => window.stillTheSamePage), undefined);
  assert.deepEqual(await r.evaluate(() => caches.keys()), ['calmtide-release-1']);
  step('a new release is picked up when the tab comes back, and loads once practice is over');
  await returning.close();

  console.log('All checks passed.');
} finally {
  await browser.close();
  server.close();
}
