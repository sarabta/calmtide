/* Calmtide for television: a few calming exercises driven entirely by a remote control.
 *
 * Arrows move, OK chooses, Back returns. It is a separate, small program rather than the full app,
 * written plainly so that it also runs on television browsers that are many years old. Timing comes
 * from the same engine as the app (src/lib), with the same limits: slow speed, short sets, rests.
 * The words arrive with the page, in every language, from the build (web/build-tv.ts).
 */
import { audio } from '../../src/lib/audio';
import { BlsRunner } from '../../src/lib/bls';
import { BREATH_PATTERNS, breathStateAt, type BreathPattern } from '../../src/lib/breath';
import { CALM_PLAN } from '../../src/lib/types';

type Words = Record<string, string>;
interface Bundle {
  langs: { code: string; name: string; rtl: boolean }[];
  words: Record<string, Words>;
  senses: Record<string, { count: number; sense: string; hint: string }[]>;
}
type Kind = 'tide' | 'box' | 'b478' | 'dot' | 'hug' | 'ground';

const bundle = JSON.parse((document.getElementById('tv-text') as HTMLElement).textContent || '{}') as Bundle;
const KEY = { left: 37, up: 38, right: 39, down: 40, ok: 13, back: 10009, esc: 27, backspace: 8, space: 32 };
const BREATH: Record<string, BreathPattern['id']> = { tide: 'long-exhale', box: 'box', b478: '478' };
const BREATH_SECONDS = 180;
const SETS = 3;

function read(name: string): string | null {
  try {
    return window.localStorage.getItem(name);
  } catch (e) {
    return null;
  }
}
function write(name: string, value: string): void {
  try {
    window.localStorage.setItem(name, value);
  } catch (e) {
    /* storage can be unavailable; the choice then lasts for this visit only */
  }
}

function startLang(): string {
  const asked = /[?&]lang=([a-z]{2})/.exec(window.location.search);
  const wanted = [asked ? asked[1] : null, read('calmtide-tv-lang'), (navigator.language || 'en').slice(0, 2).toLowerCase()];
  for (let i = 0; i < wanted.length; i++) {
    for (let j = 0; j < bundle.langs.length; j++) if (bundle.langs[j].code === wanted[i]) return bundle.langs[j].code;
  }
  return 'en';
}

let lang = startLang();
let sound = read('calmtide-tv-sound') !== 'off';
let T: Words = bundle.words[lang];
const root = document.getElementById('tv') as HTMLElement;

function el(tag: string, cls?: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}
function add(parent: HTMLElement, children: (HTMLElement | null)[]): HTMLElement {
  for (let i = 0; i < children.length; i++) if (children[i]) parent.appendChild(children[i] as HTMLElement);
  return parent;
}
function fill(text: string, vars: Record<string, string | number>): string {
  let out = text;
  for (const k in vars) out = out.replace('{' + k + '}', String(vars[k]));
  return out;
}
function rtl(): boolean {
  for (let i = 0; i < bundle.langs.length; i++) if (bundle.langs[i].code === lang) return bundle.langs[i].rtl;
  return false;
}
function applyLang(): void {
  T = bundle.words[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl() ? 'rtl' : 'ltr';
}

/** Keeps the television from dimming or starting its screensaver while an exercise runs. */
function keepAwake(on: boolean): void {
  try {
    const w = window as unknown as { webapis?: { appcommon?: { setScreenSaver(state: unknown): void; AppCommonScreenSaverState: { SCREEN_SAVER_OFF: unknown; SCREEN_SAVER_ON: unknown } } } };
    if (w.webapis && w.webapis.appcommon) {
      const s = w.webapis.appcommon.AppCommonScreenSaverState;
      w.webapis.appcommon.setScreenSaver(on ? s.SCREEN_SAVER_OFF : s.SCREEN_SAVER_ON);
    }
  } catch (e) {
    /* not a Samsung television, or not allowed: nothing to do */
  }
}

function leaveApp(): void {
  try {
    (window as unknown as { tizen: { application: { getCurrentApplication(): { exit(): void } } } }).tizen.application.getCurrentApplication().exit();
  } catch (e) {
    /* in an ordinary browser Back simply does nothing more on the first screen */
  }
}

const LOGO =
  '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="moon" d="__MOON__"/><g class="waves"><path d="__WAVE__"/><path class="far" d="__WAVE2__"/></g></svg>';

let onKey: (code: number) => void = function () {};
let stopCurrent: () => void = function () {};

function show(children: (HTMLElement | null)[]): void {
  stopCurrent();
  stopCurrent = function () {};
  while (root.firstChild) root.removeChild(root.firstChild);
  add(root, children);
}

function brand(): HTMLElement {
  const b = el('div', 'brand');
  b.innerHTML = LOGO + '<span>Calmtide</span>';
  return b;
}
function hint(text: string): HTMLElement {
  return el('p', 'hint', text);
}

/* ---------- first screen: what this is ---------- */
function notice(): void {
  const card = add(el('div', 'notice'), [brand(), el('h1', '', T.before), el('p', '', T.disclaimer), el('p', '', T.safe)]);
  const ok = el('button', 'choice focus', T.accept);
  ok.onclick = accept;
  show([add(card, [ok])]);
  function accept(): void {
    write('calmtide-tv-ok', '1');
    home(0, 0);
  }
  onKey = function (code) {
    if (code === KEY.ok || code === KEY.space) accept();
    else if (code === KEY.back || code === KEY.esc) leaveApp();
  };
}

/* ---------- menu ---------- */
function home(row: number, col: number): void {
  const cards: { kind: Kind; title: string; sub: string }[] = [
    { kind: 'tide', title: T.tideTitle, sub: T.tideSub },
    { kind: 'box', title: T.boxTitle, sub: T.boxSub },
    { kind: 'b478', title: T.b478Title, sub: T.b478Sub },
    { kind: 'dot', title: T.dotTitle, sub: T.dotSub },
    { kind: 'hug', title: T.hugTitle, sub: T.hugSub },
    { kind: 'ground', title: T.groundTitle, sub: T.groundSub },
  ];
  const rows: HTMLElement[][] = [[], [], []];
  const grid = el('div', 'grid');
  cards.forEach(function (c, i) {
    const card = add(el('button', 'card'), [el('strong', '', c.title), el('span', '', c.sub)]);
    card.onclick = function () {
      exercise(c.kind);
    };
    rows[i < 3 ? 0 : 1].push(card);
    grid.appendChild(card);
  });
  let name = lang;
  for (let i = 0; i < bundle.langs.length; i++) if (bundle.langs[i].code === lang) name = bundle.langs[i].name;
  const langBtn = el('button', 'pill', T.language + ': ' + name);
  langBtn.onclick = nextLang;
  const soundBtn = el('button', 'pill', T.soundLabel + ': ' + (sound ? T.on : T.off));
  soundBtn.onclick = toggleSound;
  // With a single language there is nothing to choose, so the button is left out.
  const many = bundle.langs.length > 1;
  if (many) rows[2].push(langBtn);
  rows[2].push(soundBtn);

  const top = add(el('div', 'top'), [brand(), el('p', 'tagline', T.eyebrow)]);
  show([top, grid, add(el('div', 'pills'), [many ? langBtn : null, soundBtn]), hint(T.hintHome), el('p', 'more', T.more)]);

  function paint(): void {
    for (let r = 0; r < rows.length; r++) for (let c = 0; c < rows[r].length; c++) rows[r][c].className = rows[r][c].className.replace(' focus', '') + (r === row && c === col ? ' focus' : '');
  }
  function nextLang(): void {
    let at = 0;
    for (let i = 0; i < bundle.langs.length; i++) if (bundle.langs[i].code === lang) at = i;
    lang = bundle.langs[(at + 1) % bundle.langs.length].code;
    write('calmtide-tv-lang', lang);
    applyLang();
    home(2, 0);
  }
  function toggleSound(): void {
    sound = !sound;
    write('calmtide-tv-sound', sound ? 'on' : 'off');
    home(2, many ? 1 : 0);
  }
  // Pointing with the remote (or a mouse) moves the highlight too.
  rows.forEach(function (list, r) {
    list.forEach(function (node, c) {
      node.onmouseenter = function () {
        row = r;
        col = c;
        paint();
      };
    });
  });
  onKey = function (code) {
    const step = rtl() ? -1 : 1;
    if (code === KEY.left) col -= step;
    else if (code === KEY.right) col += step;
    else if (code === KEY.up) row -= 1;
    else if (code === KEY.down) row += 1;
    else if (code === KEY.ok || code === KEY.space) return rows[row][col].click();
    else if (code === KEY.back || code === KEY.esc) return leaveApp();
    row = Math.max(0, Math.min(rows.length - 1, row));
    col = Math.max(0, Math.min(rows[row].length - 1, col));
    paint();
  };
  row = Math.max(0, Math.min(rows.length - 1, row));
  col = Math.max(0, Math.min(rows[row].length - 1, col));
  paint();
}

function exercise(kind: Kind): void {
  if (kind === 'ground') return ground();
  if (kind === 'dot' || kind === 'hug') return leftRight(kind);
  breath(kind);
}
function back(kind: Kind): void {
  const order: Kind[] = ['tide', 'box', 'b478', 'dot', 'hug', 'ground'];
  const i = order.indexOf(kind);
  home(i < 3 ? 0 : 1, i % 3);
}

/* ---------- breathing ---------- */
function breath(kind: Kind): void {
  const p = BREATH_PATTERNS[BREATH[kind]];
  const title = kind === 'tide' ? T.tideTitle : kind === 'box' ? T.boxTitle : T.b478Title;
  const orb = el('div', 'orb');
  const label = el('strong');
  const count = el('span', 'count');
  const ring = add(el('div', 'ring'), [orb, add(el('div', 'ring-text'), [label, count])]);
  const clock = el('p', 'clock');
  const help = hint(T.hintStart);
  show([add(el('div', 'stage'), [el('h1', '', title), ring, clock, help])]);

  let state: 'ready' | 'running' | 'paused' | 'done' = 'ready';
  let elapsed = 0;
  let last = 0;
  let seen = -1;
  let raf = 0;

  function paint(): void {
    help.textContent = state === 'running' ? T.hintRun : state === 'paused' ? T.hintPaused : state === 'done' ? T.hintAgain : T.hintStart;
    if (state === 'ready') {
      label.textContent = T[p.phases[0].label] || p.phases[0].label;
      count.textContent = '';
      clock.textContent = T.minutes;
      orb.style.transform = 'scale(0.5)';
    } else if (state === 'done') {
      label.textContent = T.normal;
      count.textContent = '';
      clock.textContent = T.notice;
      orb.style.transform = 'scale(0.5)';
    }
  }
  function frame(now: number): void {
    if (state !== 'running') return;
    elapsed += Math.min(100, now - last) / 1000;
    last = now;
    const st = breathStateAt(p, elapsed);
    // Finish on a completed out-breath once the time is up, never mid-breath.
    if (elapsed >= BREATH_SECONDS && st.phaseIndex === 0 && st.progress < 0.1) {
      state = 'done';
      keepAwake(false);
      paint();
      return;
    }
    const key = st.breaths * p.phases.length + st.phaseIndex;
    if (key !== seen) {
      seen = key;
      if (sound) audio.breathCue(st.phase.kind, 0.6);
      label.textContent = T[st.phase.label] || st.phase.label;
    }
    count.textContent = String(st.secondsLeft);
    const left = Math.max(0, Math.ceil(BREATH_SECONDS - elapsed));
    clock.textContent = Math.floor(left / 60) + ':' + (left % 60 < 10 ? '0' : '') + (left % 60);
    orb.style.transform = 'scale(' + (0.5 + 0.5 * st.fill).toFixed(4) + ')';
    raf = window.requestAnimationFrame(frame);
  }
  function go(): void {
    if (state === 'running') {
      state = 'paused';
      window.cancelAnimationFrame(raf);
      keepAwake(false);
      return paint();
    }
    if (state !== 'paused') {
      elapsed = 0;
      seen = -1;
    }
    state = 'running';
    last = window.performance.now();
    keepAwake(true);
    paint();
    raf = window.requestAnimationFrame(frame);
  }
  stopCurrent = function () {
    window.cancelAnimationFrame(raf);
    keepAwake(false);
  };
  ring.onclick = go;
  onKey = function (code) {
    if (code === KEY.ok || code === KEY.space) go();
    else if (code === KEY.back || code === KEY.esc || code === KEY.backspace) back(kind);
  };
  paint();
}

/* ---------- the moving dot, and the butterfly hug ---------- */
function leftRight(kind: 'dot' | 'hug'): void {
  const plan = { speedHz: CALM_PLAN.speedHz, passesPerSet: CALM_PLAN.passesPerSet, sets: SETS, restSec: CALM_PLAN.restSec, autoContinue: true };
  let runner = new BlsRunner(plan);
  const track = el('div', 'track');
  track.dir = 'ltr'; // left is always left, whatever the language
  const dot = el('div', 'dot');
  const left = el('div', 'pad', T.left);
  const right = el('div', 'pad', T.right);
  if (kind === 'dot') track.appendChild(dot);
  else add(track, [left, right]);
  const msg = el('p', 'msg', kind === 'dot' ? T.dotHow : T.tapHow);
  const safe = el('p', 'safe', T.safe);
  const help = hint(T.hintStart);
  show([add(el('div', 'stage wide'), [el('h1', '', kind === 'dot' ? T.dotTitle : T.hugTitle), track, msg, safe, help])]);

  let running = false;
  let last = 0;
  let raf = 0;

  function rest(): void {
    dot.style.transform = 'translateX(0)';
    left.className = 'pad';
    right.className = 'pad';
  }
  function paint(): void {
    help.textContent = running ? T.hintStop : runner.state === 'done' ? T.hintAgain : T.hintStart;
    safe.style.visibility = running ? 'hidden' : 'visible';
    if (!running) {
      msg.textContent = runner.state === 'done' ? T.done : kind === 'dot' ? T.dotHow : T.tapHow;
      rest();
    }
  }
  function frame(now: number): void {
    if (!running) return;
    const events = runner.advance(Math.min(100, now - last));
    last = now;
    for (let i = 0; i < events.length; i++) {
      const e = events[i];
      if (e.type === 'side') {
        if (sound) audio.tick(e.side, 'soft', 0.6);
        left.className = 'pad' + (e.side === 'left' ? ' on' : '');
        right.className = 'pad' + (e.side === 'right' ? ' on' : '');
      } else if (e.type === 'set-end') {
        rest();
      } else if (e.type === 'done') {
        running = false;
        keepAwake(false);
        return paint();
      }
    }
    if (runner.state === 'running') {
      const reach = Math.max(0, track.clientWidth / 2 - dot.offsetWidth);
      dot.style.transform = 'translateX(' + (runner.position('horizontal', 'smooth').x * reach).toFixed(1) + 'px)';
      msg.textContent = fill(T.set, { n: runner.setsDone + 1, total: SETS });
    } else if (runner.state === 'resting') {
      rest();
      msg.textContent = fill(T.rest, { n: Math.max(1, Math.ceil(runner.restLeftMs / 1000)) });
    }
    raf = window.requestAnimationFrame(frame);
  }
  function halt(): void {
    running = false;
    window.cancelAnimationFrame(raf);
    audio.silence();
    keepAwake(false);
    runner = new BlsRunner(plan);
    paint();
  }
  function go(): void {
    if (running) return halt();
    runner = new BlsRunner(plan);
    runner.start();
    running = true;
    last = window.performance.now();
    keepAwake(true);
    paint();
    raf = window.requestAnimationFrame(frame);
  }
  stopCurrent = function () {
    window.cancelAnimationFrame(raf);
    audio.silence();
    keepAwake(false);
  };
  track.onclick = go;
  onKey = function (code) {
    if (code === KEY.ok || code === KEY.space) go();
    else if (code === KEY.back || code === KEY.esc || code === KEY.backspace) back(kind);
  };
  paint();
}

/* ---------- grounding: five senses, one at a time ---------- */
function ground(): void {
  const senses = bundle.senses[lang];
  const number = el('div', 'number');
  const what = el('h2');
  const tip = el('p', 'msg');
  const dots = el('div', 'steps');
  const help = hint(T.hintNext);
  show([add(el('div', 'stage'), [el('h1', '', T.groundTitle), number, what, tip, dots, help])]);
  let at = 0;
  function paint(): void {
    while (dots.firstChild) dots.removeChild(dots.firstChild);
    for (let i = 0; i < senses.length; i++) dots.appendChild(el('i', i < at ? 'done' : i === at ? 'on' : ''));
    if (at >= senses.length) {
      number.textContent = '';
      what.textContent = T.normal;
      tip.textContent = T.notice;
      help.textContent = T.hintAgain;
      return;
    }
    number.textContent = String(senses[at].count);
    what.textContent = senses[at].sense;
    tip.textContent = senses[at].hint;
    help.textContent = T.hintNext;
    if (sound) audio.bell(0.35);
  }
  function next(): void {
    at = at >= senses.length ? 0 : at + 1;
    paint();
  }
  number.onclick = next;
  onKey = function (code) {
    if (code === KEY.ok || code === KEY.space || code === KEY.right || code === KEY.down) next();
    else if (code === KEY.back || code === KEY.esc || code === KEY.backspace) back('ground');
  };
  paint();
}

document.addEventListener('keydown', function (event) {
  const code = event.keyCode;
  if (code === KEY.left || code === KEY.right || code === KEY.up || code === KEY.down || code === KEY.ok || code === KEY.back || code === KEY.space) event.preventDefault();
  onKey(code);
});
document.addEventListener('visibilitychange', function () {
  if (document.hidden) {
    stopCurrent();
    audio.silence();
  }
});

applyLang();
if (read('calmtide-tv-ok')) home(0, 0);
else notice();
