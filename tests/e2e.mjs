// End-to-end check of the real Electron app, driven with Playwright.
//   npm run test:e2e            (Linux without a display: xvfb-run -a npm run test:e2e)
// Set CALMTIDE_SHOTS=<dir> to also save screenshots there.
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { _electron: electron } = require('playwright');

const userData = mkdtempSync(path.join(tmpdir(), 'calmtide-e2e-'));
const shots = process.env.CALMTIDE_SHOTS;
if (shots) mkdirSync(shots, { recursive: true });

// CALMTIDE_EXE=<path to a packaged build> runs the same checks against the packaged app.
const exe = process.env.CALMTIDE_EXE;
const args = exe ? [] : ['.'];
// Chromium's sandbox cannot start as root (CI containers); everywhere else it stays on.
if (process.getuid?.() === 0) args.push('--no-sandbox');
if (process.env.CALMTIDE_SCALE) args.push(`--force-device-scale-factor=${process.env.CALMTIDE_SCALE}`);

// Chromium records every network request the whole process makes, not only the page's.
const netLog = path.join(userData, 'netlog.json');

const launch = async (extra = []) => {
  const app = await electron.launch({ executablePath: exe ?? require('electron'), args: [...args, ...extra], env: { ...process.env, CALMTIDE_USER_DATA: userData } });
  const page = await app.firstWindow();
  await page.waitForLoadState('domcontentloaded');
  return { app, page };
};
const shot = async (page, name) => shots && page.screenshot({ path: path.join(shots, `${name}.png`) });
const nav = (page, name) => page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name, exact: true });
const step = (msg) => console.log(`  ✓ ${msg}`);

/** Where the brightest column of the stage canvas is, as a 0 – 1 fraction of its width. */
const targetX = (page) =>
  page.evaluate(() => {
    const c = document.querySelector('.stage canvas');
    const ctx = c.getContext('2d');
    const y = Math.round(c.height / 2 - 20 * devicePixelRatio);
    const row = ctx.getImageData(0, y, c.width, 1).data;
    let best = 0;
    let bestX = -1;
    for (let x = 0; x < c.width; x++) {
      const v = row[x * 4] + row[x * 4 + 1] + row[x * 4 + 2];
      if (v > best) {
        best = v;
        bestX = x;
      }
    }
    return bestX / c.width;
  });

let { app, page } = await launch([`--log-net-log=${netLog}`]);
const external = [];
page.on('request', (r) => {
  if (!r.url().startsWith('file://') && !r.url().startsWith('data:')) external.push(r.url());
});

try {
  console.log('Calmtide end-to-end');

  /* ---- hardening ---- */
  const exposure = await page.evaluate(() => ({
    require: typeof window.require,
    process: typeof window.process,
    bridge: Object.keys(window.calmtide ?? {}).sort(),
    csp: document.querySelector('meta[http-equiv="Content-Security-Policy"]')?.content ?? '',
  }));
  assert.equal(exposure.require, 'undefined');
  assert.equal(exposure.process, 'undefined');
  assert.deepEqual(exposure.bridge, [
    'clearData', 'exportData', 'info', 'keepAwake', 'loadData', 'onFullscreenChanged', 'saveData', 'setFullscreen',
  ]);
  assert.match(exposure.csp, /connect-src 'none'/);
  const prefs = await app.evaluate(({ BrowserWindow }) => {
    const p = BrowserWindow.getAllWindows()[0].webContents.getLastWebPreferences();
    return { contextIsolation: p.contextIsolation, nodeIntegration: p.nodeIntegration, sandbox: p.sandbox };
  });
  assert.deepEqual(prefs, { contextIsolation: true, nodeIntegration: false, sandbox: true });
  step('renderer is sandboxed, isolated, CSP-locked, with an 8-function bridge');

  /* ---- onboarding ---- */
  await page.getByRole('heading', { name: 'Calmtide' }).waitFor();
  await shot(page, '01-welcome');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  assert.equal(await page.getByRole('button', { name: 'Begin' }).isDisabled(), true);
  await shot(page, '02-self-check');
  await page.getByText('I understand this is a self-care tool').click();
  await page.getByRole('button', { name: 'Begin' }).click();
  await page.getByRole('navigation', { name: 'Main' }).waitFor();
  step('onboarding requires the acknowledgement, then opens the app');

  /* ---- home: check-in drives suggestions ---- */
  await page.getByRole('radio', { name: '8', exact: true }).click();
  await page.getByText('Start by coming back to the room').waitFor();
  assert.equal(await page.locator('.suggest .card strong').first().innerText(), '5-4-3-2-1 grounding');
  await page.getByRole('radio', { name: '2', exact: true }).click();
  assert.equal(await page.locator('.suggest .card strong').first().innerText(), 'Calm place');
  await shot(page, '03-home');
  step('high distress suggests grounding first; low distress suggests resource building');

  /* ---- a guided exercise, start to finish ---- */
  await page.locator('.suggest .card', { hasText: 'Calm place' }).click();
  await page.getByRole('radio', { name: '6', exact: true }).click();
  await page.getByRole('button', { name: 'Begin' }).click();
  await page.getByRole('button', { name: 'Continue' }).click(); // intro
  await page.getByPlaceholder('e.g. the olive grove at dusk').fill('the lake at dawn');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { name: 'Step into the lake at dawn' }).waitFor();
  await shot(page, '04-imagery');
  await page.getByRole('button', { name: /Continue/ }).click();

  await page.getByRole('button', { name: 'Start' }).click();
  // 0.5 Hz: right edge at 0.5 s, back through the centre at 1 s, left edge at 1.5 s.
  await page.waitForTimeout(120);
  const a = await targetX(page);
  await page.waitForTimeout(250);
  const b = await targetX(page);
  await page.waitForTimeout(900);
  const c = await targetX(page);
  await shot(page, '05-stimulation');
  assert.ok(a > 0.5 && b > a, `target should move right first (${a.toFixed(2)} → ${b.toFixed(2)})`);
  assert.ok(c < 0.5, `target should cross to the left (${b.toFixed(2)} → ${c.toFixed(2)})`);
  step(`the dot starts at the centre, moves right, then returns (${a.toFixed(2)} → ${b.toFixed(2)} → ${c.toFixed(2)})`);

  // Pause freezes it.
  await page.keyboard.press('Space');
  const p1 = await targetX(page);
  await page.waitForTimeout(400);
  assert.equal(await targetX(page), p1);
  await page.keyboard.press('Space');
  step('Space pauses and resumes');

  // One set is 6 passes at 0.5 Hz = 12 s; it should stop itself and wait.
  await page.getByRole('button', { name: 'Next set' }).waitFor({ timeout: 15_000 });
  await shot(page, '06-between-sets');
  step('a set ends by itself after 6 slow passes and waits for the person');

  /* ---- stop & ground ---- */
  await page.getByRole('button', { name: 'Next set' }).click();
  await page.waitForTimeout(300);
  await page.keyboard.press('Escape');
  await page.getByRole('heading', { name: 'You stopped. Good call.' }).waitFor();
  await shot(page, '07-stop-and-ground');
  await page.getByRole('button', { name: 'I feel steadier' }).click();
  await page.getByRole('radio', { name: '3', exact: true }).click();
  await page.locator('textarea').fill('Shoulders dropped after the second set.');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByText('Your distress went from 6 to 3.').waitFor();
  await page.getByRole('button', { name: 'Done' }).click();
  step('Esc stops everything, grounds, and the session is still saved (6 → 3)');

  /* ---- breathing ---- */
  await nav(page, 'Exercises').click();
  await shot(page, '08-exercises');
  await page.locator('.card', { hasText: 'Cyclic sighing' }).click();
  await page.getByRole('button', { name: 'Skip and begin' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator('.breath-text strong', { hasText: 'Breathe in' }).waitFor();
  await page.locator('.breath-text strong', { hasText: 'Long breath out' }).waitFor({ timeout: 6000 });
  await shot(page, '09-breathing');
  await page.getByRole('button', { name: 'End early' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Done' }).click();
  step('breathing pacer moves from inhale to the long exhale');

  /* ---- free practice keeps self-guided speed capped ---- */
  await nav(page, 'Free practice').click();
  await page.getByRole('button', { name: 'Skip and begin' }).click();
  const maxSelf = await page.locator('.practice-side input[type=range]').first().getAttribute('max');
  assert.equal(maxSelf, '0.8');
  await page.getByRole('tab', { name: 'Look & sound' }).click();
  await page.locator('main').getByRole('combobox').first().selectOption('infinity');
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(900);
  await shot(page, '10-free-practice');
  await page.getByRole('button', { name: 'End & save' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
  step('free practice is capped at 0.8 Hz and saves to history');

  /* ---- therapist screen is gated ---- */
  await nav(page, 'With my therapist').click();
  await page.getByText('Please do not use these settings on your own.').waitFor();
  await shot(page, '11-therapist-gate');
  await page.getByRole('button', { name: 'I am using this in a session with a trained EMDR clinician' }).click();
  assert.equal(await page.locator('.practice-side input[type=range]').first().getAttribute('max'), '2');
  await page.getByRole('tab', { name: 'Log' }).click();
  await page.getByRole('radio', { name: '5', exact: true }).first().click();
  await page.getByRole('button', { name: 'Add reading' }).click();
  await page.getByText('SUD 5').waitFor();
  await shot(page, '12-therapist-session');
  step('therapist screen asks for confirmation, then unlocks 2 Hz and the SUD / VoC log');

  /* ---- progress, learn, settings ---- */
  await nav(page, 'Progress').click();
  assert.equal(await page.locator('.history tbody tr').count(), 3);
  await page.locator('.chart svg circle').first().waitFor();
  await shot(page, '13-progress');
  await nav(page, 'Learn & safety').click();
  await page.getByRole('heading', { name: 'How strong is the evidence?' }).waitFor();
  await shot(page, '14-learn');
  await nav(page, 'Settings').click();
  await page.locator('main').getByRole('combobox').first().selectOption('light');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'light');
  await shot(page, '15-settings-light');
  await page.locator('main').getByRole('combobox').first().selectOption('dark');
  step('progress lists 3 sessions with a chart; learn and settings render; theme switches');

  /* ---- persistence across a restart ---- */
  await page.waitForTimeout(500);
  await app.close();
  // The whole process, engine included, must have stayed off the network (text boxes were used above,
  // which is what would trigger a spell-check dictionary download).
  const logText = readFileSync(netLog, 'utf8').trim();
  let log;
  try {
    log = JSON.parse(logText);
  } catch {
    // The log is left unterminated if the process is killed rather than closed.
    log = JSON.parse(`${logText.replace(/,\s*$/, '')}]}`);
  }
  const contacted = [
    ...new Set(
      log.events
        .map((e) => e.params?.url)
        .filter((u) => typeof u === 'string' && /^(https?|wss?):/.test(u)),
    ),
  ];
  assert.deepEqual(contacted, [], 'the app process must not make any network request');
  step(`engine-level network log is clean (${log.events.length} events, no remote requests)`);

  const files = readdirSync(userData).filter((f) => f.startsWith('calmtide-data'));
  assert.equal(files.length, 1, `expected one data file, found ${files.join(', ') || 'none'}`);
  ({ app, page } = await launch());
  await page.getByRole('navigation', { name: 'Main' }).waitFor();
  await page.getByText('Calm place · the lake at dawn').waitFor();
  await nav(page, 'Progress').click();
  assert.equal(await page.locator('.history tbody tr').count(), 3);
  step(`data survives a restart (${files[0]})`);

  /* ---- erase ---- */
  await nav(page, 'Settings').click();
  await page.getByRole('button', { name: 'Erase all my data' }).click();
  await page.getByRole('button', { name: 'Erase', exact: true }).click();
  await page.getByRole('heading', { name: 'Calmtide' }).waitFor();
  assert.equal(readdirSync(userData).filter((f) => f.startsWith('calmtide-data')).length, 0);
  step('erase removes the data file and returns to first run');

  assert.deepEqual(external, [], 'the app must never touch the network');
  step('no network requests were made');
  console.log('All checks passed.');
} finally {
  await app.close().catch(() => undefined);
  rmSync(userData, { recursive: true, force: true });
}
