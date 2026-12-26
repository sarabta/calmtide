# Calmtide

**Free for everyone, at [calmtide.org](https://calmtide.org).** No subscription, no account, no adverts. Made for people who
cannot pay for tools like this, and for the therapists and community workers who support them.

A private, offline app (website and desktop) that uses the **stabilisation side of EMDR** to help ease anxiety: slow left-right (bilateral)
stimulation paired with calming imagery, plus paced breathing and grounding.

It is a self-care tool. **It is not EMDR therapy, not a medical device, and does not treat any condition.** It never asks you to bring
up a distressing memory. See [docs/RESEARCH.md](docs/RESEARCH.md) for the evidence and how it shaped the design.

![Home](docs/screenshots/03-home.png)

## What is in it

| | |
|---|---|
| **Check-in** | Rate distress 0 to 10; the app suggests where to start. High distress gets grounding and breathing first, not imagery. |
| **11 guided exercises** | Calm place, butterfly hug, container, light stream, inner strength, four elements, 5-4-3-2-1 grounding, cyclic sighing, coherent breathing, box breathing, 4-7-8 breathing. |
| **Free practice** | Slow, short sets with your own settings. Capped at 0.8 Hz and 16 passes. |
| **Three channels** | A moving dot (6 paths, 3 shapes), stereo tones (4 timbres, alternating or gliding), and game-controller pulses. Optional background waves. |
| **Stop & ground** | Always one click or `Esc` away. Silences everything and walks you back to the room. |
| **With my therapist** | Gated screen with reprocessing speeds (up to 2 Hz, 24+ passes) and a SUD / VoC log, for sessions led by a trained EMDR clinician. |
| **Progress** | Before / after chart, history, streak. Export to CSV or JSON. Erase everything in one click. |
| **Privacy** | No account, no adverts. The desktop app makes no network connections at all; the website uses Google Analytics for visit statistics (see below). Nothing you enter is ever sent. Data is encrypted at rest where the OS keychain is available. |

Keyboard: `Space` start / pause · `Esc` stop & ground.

## Run it

Requires [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm start          # build and launch
npm run dev        # launch with hot reload
```

## Web version

The same code builds as a website that also works on phones, can be installed to the home screen, and keeps working offline
after the first visit. Data stays in the visitor's own browser.

```bash
npm run build:web      # output in dist-web/
npm run preview:web    # try it at http://localhost:4173
npm run test:web       # desktop, phone and sideways-phone checks, including offline
```

To publish, upload the **contents** of `dist-web/` to the web root of any static host. HTTPS is required for offline support.

- **Apache hosting (GoDaddy cPanel and similar):** upload into `public_html`. The included `.htaccess` forces HTTPS and sets
  caching and security headers. It is a hidden file, so make sure your upload tool includes it.
- **GitHub Pages, Cloudflare Pages, Netlify:** publish the folder as it is. `_headers` is read by Cloudflare Pages and Netlify.

### Visit statistics

The website uses Google Analytics 4 (property "Calmtide", measurement ID `G-EMF60QHHQW`). `web/public/analytics.js` loads
Google's tag only on `calmtide.org` and only after the visitor accepts it in a small consent banner (four languages; the
answer is kept in localStorage and can be changed from the privacy page), so local copies, tests and the desktop app send nothing, and skips it when the browser sends
Do Not Track or Global Privacy Control. Google signals and ad personalisation are off. The content policy of the web build, the
guides and the privacy pages allows Google's tag and collection hosts and nothing else; the desktop build still allows no
network access at all.

### Languages

The interface is in English and Arabic (right-to-left). Arabic is chosen automatically for browsers set to Arabic,
at its own address `/ar/`, or under Settings. Components keep their English wording wrapped in `t('...')`; Arabic lives in
`src/i18n/ar.json`, keyed by the English text, and the exercise scripts are in `src/content/exercises.ar.ts`. Unit tests fail
if any string lacks a translation, and the web test walks every screen in Arabic looking for leftover English.

### Search visibility

The web build also writes nineteen static guide pages in English (`/butterfly-hug/`, `/box-breathing/`, `/what-is-emdr/` and so
on) and the same nineteen in Arabic under `/ar/`, each answering one group of real searches and linking into the matching
exercise with `/?start=<exercise id>` (`/ar/?start=<exercise id>` in Arabic). Their text lives in `web/guides.ts` and `web/guides.ar.ts`; the lists are in
`web/guide-list.ts`. The home page exists once per language, at `/`, `/ar/`, `/es/` and `/fr/`, each with its own title and
description (`web/home-pages.ts`); older `/?lang=ar` links move on to these. The build also writes `sitemap.xml`, and fails if a guide is too thin or its
description is too long for a search snippet. Guide pages contain no JavaScript.

Guides added later have a file each in `web/extra/`, with their names for the guide lists in `web/extra/meta.ts`.

Each guide shows when its text last changed. After editing a guide or a home page, run `npm run dates`: it dates only the pages that
changed, in `web/page-dates.json`, and `npm test` fails if it was forgotten. Every source needs a link in
`web/source-links.ts`.

Differences from the desktop app: data is kept in browser storage (not an encrypted file), the address and sharing details in
`vite.config.ts` point at `https://calmtide.org/`, and on iPhone the stage fills the window instead of using true full screen.

## Build an installer

Run this on the operating system you are building for:

```bash
npm run dist       # Windows → .exe installer, macOS → .dmg, Linux → .AppImage (in release/)
```

Or push the project to GitHub and run the **Build installers** workflow (`.github/workflows/release.yml`), which builds all three.

Installers are not code-signed. Windows SmartScreen and macOS Gatekeeper will warn on first launch until you add your own signing
certificate (see the electron-builder docs on code signing).

## Test

```bash
npm run typecheck
npm test               # 23 unit tests: timing engine, breathing, content safety limits, stored data
npm run test:e2e       # drives the real app; on Linux without a display: xvfb-run -a npm run test:e2e
```

The end-to-end run checks, in the real Electron app: sandboxing and the IPC surface, onboarding, check-in suggestions, a full guided
exercise, dot motion and pause, automatic set ends, stop & ground, breathing, the speed cap, the therapist gate, history, persistence
across a restart, erase, and that **no network request is ever made**, by the page or by the browser engine underneath it
(checked against Chromium's own network log). The end-to-end test needs Playwright (`npm i -D playwright`) if it
is not already available on your machine.

## How it is built

- **Electron 45 · React 19 · TypeScript · Vite 8.** No UI library, no runtime dependencies beyond React.
- `electron/main.ts`: window, hardening, encrypted storage (`safeStorage`), serialized atomic writes, display wake-lock.
- `electron/preload.ts`: the whole bridge to the OS, eight functions.
- `src/lib/bls.ts`: the stimulation engine. Pure functions and a small state machine, fully unit-tested.
- `src/lib/audio.ts`: sounds synthesised with Web Audio.
- `src/lib/guided.ts`: the recorded voice (English, Arabic) and music of box breathing, built by `scripts/guide-audio/make.py`. They stream
  when switched on and are not stored for offline use; without a connection the exercise runs with its tones only.
- `src/lib/breath.ts`: breathing patterns as data.
- `src/content/exercises.ts`: every exercise script, as data. Edit or translate here.
- `src/components/BlsStage.tsx`: the canvas, audio and haptics for one run of stimulation.
- `src/views/`: Home, exercise runner, free practice / therapist screen, progress, learn, settings.
- `web/`: what only the website needs: offline worker template, manifest, icons, privacy page, hosting headers.

### Security

Context isolation on, renderer sandboxed, Node integration off, strict Content-Security-Policy, every navigation, new window,
permission request and non-local network request denied, Chromium's background networking and spell-check
dictionary download switched off, IPC arguments validated and
accepted only from the app's own window.

### Safety rules enforced in code

- Self-guided stimulation is never faster than 0.8 Hz, longer than 12 passes or more than 4 sets in an exercise (a unit test enforces this).
- Stimulation is only ever paired with calm or positive material; every resource exercise states the stop rule.
- People who report seizures or light sensitivity start with the moving dot switched off.
- A session that ends with higher distress, or at 7 or above, shows support options.

## If you are struggling

In immediate danger or thinking about ending your life: call your local emergency number. To find a free crisis line in your country,
search **findahelpline.com**. For anxiety that keeps returning or anything linked to trauma, see a doctor or licensed mental-health
professional; EMDR therapists are listed at emdria.org and emdr-europe.org.

## Licence

MIT
