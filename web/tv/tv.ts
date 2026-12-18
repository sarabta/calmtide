/* Calmtide for television: the guided EMDR-informed exercises, free practice and the
 * therapist screen, driven entirely by a remote control.
 *
 * Arrows move, OK chooses, Back returns, and Back during left-right stimulation stops it
 * and opens Stop & ground (the red button does the same). Written plainly so that it also
 * runs on television browsers that are many years old.
 *
 * The exercises are the same as the app's (src/content/exercises.ts): the build puts them,
 * already translated, into the page (web/build-tv.ts). Timing comes from the app's engine
 * (src/lib), with the same limits: slow, short sets on every self-guided screen, and the
 * faster settings only behind the therapist screen's confirmation.
 */
import { audio } from '../../src/lib/audio';
import { BlsRunner, positionAt } from '../../src/lib/bls';
import { BREATH_PATTERNS, breathStateAt, type BreathPattern } from '../../src/lib/breath';
import type { BlsPlan, PathKind } from '../../src/lib/types';

/* ---------------- what the build puts in the page ---------------- */

type Step =
  | { kind: 'read'; title: string; body: string[] }
  | { kind: 'input'; title: string; body: string[]; field: string; placeholder: string }
  | { kind: 'pause'; title: string; body: string[]; seconds: number }
  | { kind: 'bls'; title: string; body: string[]; sets: number; passes: number; speedHz: number; between: string; butterfly?: boolean }
  | { kind: 'breath'; title: string; body: string[]; pattern: BreathPattern['id']; seconds: number }
  | { kind: 'senses'; title: string; body: string[] };

interface Exercise {
  id: string;
  title: string;
  category: 'resource' | 'breath' | 'ground';
  minutes: number;
  tagline: string;
  steps: Step[];
}
interface Lang {
  code: string;
  name: string;
  rtl: boolean;
}
interface Bundle {
  langs: Lang[];
  text: Record<string, Record<string, string>>;
  exercises: Record<string, Exercise[]>;
  senses: Record<string, { count: number; sense: string; hint: string }[]>;
}

const bundle = JSON.parse((document.getElementById('tv-text') as HTMLElement).textContent || '{}') as Bundle;

/* ---------------- remote keys ---------------- */

const KEY = { left: 37, up: 38, right: 39, down: 40, ok: 13, back: 10009, esc: 27, backspace: 8, space: 32, red: 403, imeDone: 65376, imeCancel: 65385 };

type TizenLike = {
  tvinputdevice?: { registerKey(name: string): void };
  application?: { getCurrentApplication(): { exit(): void } };
};
function tizen(): TizenLike | null {
  const w = window as unknown as { tizen?: TizenLike };
  return w.tizen || null;
}
(function registerKeys() {
  const t = tizen();
  if (!t || !t.tvinputdevice) return;
  const names = ['ColorF0Red', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  for (let i = 0; i < names.length; i++) {
    try {
      t.tvinputdevice.registerKey(names[i]);
    } catch (e) {
      /* not every remote has every key */
    }
  }
})();

function leaveApp(): void {
  try {
    const t = tizen();
    if (t && t.application) t.application.getCurrentApplication().exit();
  } catch (e) {
    /* in an ordinary browser Back simply does nothing more on the first screen */
  }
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
    /* not a Samsung television: nothing to do */
  }
}

/* ---------------- storage: everything stays on this television ---------------- */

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
    /* storage can be unavailable; then nothing is kept after this visit */
  }
}
function readJson<T>(name: string, fallback: T): T {
  try {
    const raw = read(name);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch (e) {
    return fallback;
  }
}

interface Session {
  at: number;
  title: string;
  before: number | null;
  after: number | null;
  done: boolean;
}
interface Settings {
  speed: number;
  passes: number;
  rest: number;
  path: PathKind;
  tap: boolean;
}

let resources: Record<string, string> = readJson('calmtide-tv-resources', {});
let sound = read('calmtide-tv-sound') !== 'off';
const freeSettings: Settings = readJson('calmtide-tv-free', { speed: 0.5, passes: 8, rest: 10, path: 'horizontal', tap: false });
const therapistSettings: Settings = readJson('calmtide-tv-therapist', { speed: 1.1, passes: 24, rest: 0, path: 'horizontal', tap: false });

/* ---------------- language ---------------- */

function startLang(): string {
  const asked = /[?&]lang=([a-z]{2})/.exec(window.location.search);
  const wanted = [asked ? asked[1] : null, read('calmtide-tv-lang'), (navigator.language || 'en').slice(0, 2).toLowerCase()];
  for (let i = 0; i < wanted.length; i++) {
    for (let j = 0; j < bundle.langs.length; j++) if (bundle.langs[j].code === wanted[i]) return bundle.langs[j].code;
  }
  return bundle.langs[0].code;
}
let lang = startLang();
let T: Record<string, string> = bundle.text[lang];

function rtl(): boolean {
  for (let i = 0; i < bundle.langs.length; i++) if (bundle.langs[i].code === lang) return bundle.langs[i].rtl;
  return false;
}
function applyLang(): void {
  T = bundle.text[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl() ? 'rtl' : 'ltr';
}
function tx(key: string, vars?: Record<string, string | number>): string {
  let out = T[key];
  if (out === undefined) out = bundle.text[bundle.langs[0].code][key] || key;
  if (vars) for (const k in vars) out = out.split('{' + k + '}').join(String(vars[k]));
  return out;
}
/** Fill {calmPlace}-style placeholders from what the person has saved, or a general wording. */
function fillIn(text: string): string {
  return text.replace(/\{(\w+)\}/g, function (whole, key: string) {
    const own = resources[key];
    if (own && own.trim()) return own.trim();
    const fallback = T['fallback.' + key];
    return fallback !== undefined ? fallback : whole;
  });
}

/* ---------------- drawing helpers ---------------- */

const root = document.getElementById('tv') as HTMLElement;
const LOGO =
  '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="moon" d="__MOON__"/><g class="waves"><path d="__WAVE__"/><path class="far" d="__WAVE2__"/></g></svg>';

function el(tag: string, cls?: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}
function add(parent: HTMLElement, children: (HTMLElement | null)[]): HTMLElement {
  for (let i = 0; i < children.length; i++) if (children[i]) parent.appendChild(children[i] as HTMLElement);
  return parent;
}
function brand(): HTMLElement {
  const b = el('div', 'brand');
  b.innerHTML = LOGO + '<span>Calmtide</span>';
  return b;
}
function paras(lines: string[]): HTMLElement {
  const box = el('div', 'body');
  for (let i = 0; i < lines.length; i++) box.appendChild(el('p', '', fillIn(lines[i])));
  return box;
}

let onKey: (code: number) => void = function () {};
let stopCurrent: () => void = function () {};

function show(children: (HTMLElement | null)[]): void {
  stopCurrent();
  stopCurrent = function () {};
  while (root.firstChild) root.removeChild(root.firstChild);
  add(root, children);
}

/**
 * A list of things the highlight can rest on, moved by the arrows. Items in the same row sit
 * side by side; up and down move between rows. Pointing with the remote moves it too.
 */
function focusGrid(rows: HTMLElement[][], startRow: number, startCol: number, onBack: () => void): (code: number) => boolean {
  let row = startRow;
  let col = startCol;
  function clamp(): void {
    row = Math.max(0, Math.min(rows.length - 1, row));
    col = Math.max(0, Math.min(rows[row].length - 1, col));
  }
  function paint(): void {
    for (let r = 0; r < rows.length; r++)
      for (let c = 0; c < rows[r].length; c++) {
        const node = rows[r][c];
        node.className = node.className.replace(/ ?\bfocus\b/g, '') + (r === row && c === col ? ' focus' : '');
      }
    const current = rows[row][col];
    if (current.scrollIntoView) current.scrollIntoView({ block: 'nearest' } as ScrollIntoViewOptions);
  }
  rows.forEach(function (list, r) {
    list.forEach(function (node, c) {
      node.onmouseenter = function () {
        row = r;
        col = c;
        paint();
      };
    });
  });
  clamp();
  paint();
  return function (code: number): boolean {
    const step = rtl() ? -1 : 1;
    if (code === KEY.left) col -= step;
    else if (code === KEY.right) col += step;
    else if (code === KEY.up) {
      row -= 1;
      if (row >= 0) col = Math.min(col, rows[row].length - 1);
    } else if (code === KEY.down) {
      row += 1;
      if (row < rows.length) col = Math.min(col, rows[row].length - 1);
    } else if (code === KEY.ok || code === KEY.space) {
      rows[row][col].click();
      return true;
    } else if (code === KEY.back || code === KEY.esc || code === KEY.backspace) {
      onBack();
      return true;
    } else return false;
    clamp();
    paint();
    return true;
  };
}

function button(text: string, cls: string, action: () => void): HTMLElement {
  const b = el('button', cls, text);
  b.onclick = action;
  return b;
}

/* ---------------- first screen: what this is ---------------- */

function notice(): void {
  const card = add(el('div', 'notice'), [brand(), el('h1', '', tx('before')), el('p', '', tx('disclaimer')), el('p', '', tx('safeLight'))]);
  const ok = button(tx('accept'), 'choice focus', accept);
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

/* ---------------- home ---------------- */

function exercises(): Exercise[] {
  return bundle.exercises[lang];
}

/** Row of the home screen that holds free practice, the therapist screen and progress. */
function actionsRow(): number {
  return Math.ceil(exercises().length / 4);
}

function home(row: number, col: number): void {
  const list = exercises();
  const PER_ROW = 4;
  const rows: HTMLElement[][] = [];
  const grid = el('div', 'grid');
  list.forEach(function (ex, i) {
    const tag = el('span', 'tag tag-' + ex.category, tx('cat.' + ex.category));
    const card = add(el('button', 'card'), [tag, el('strong', '', ex.title), el('span', 'sub', ex.tagline), el('span', 'min', tx('minutes', { n: ex.minutes }))]);
    card.onclick = function () {
      startExercise(ex);
    };
    if (i % PER_ROW === 0) rows.push([]);
    rows[rows.length - 1].push(card);
    grid.appendChild(card);
  });

  const free = button(tx('free'), 'pill big', function () {
    practice(false);
  });
  const therapist = button(tx('therapist'), 'pill big', function () {
    therapistGate();
  });
  const progress = button(tx('progress'), 'pill big', function () {
    progressScreen();
  });
  const soundBtn = button(tx('sound') + ': ' + (sound ? tx('on') : tx('off')), 'pill', function () {
    sound = !sound;
    write('calmtide-tv-sound', sound ? 'on' : 'off');
    home(actionsRow(), 3);
  });
  const actions: HTMLElement[] = [free, therapist, progress, soundBtn];
  if (bundle.langs.length > 1) {
    let name = lang;
    for (let i = 0; i < bundle.langs.length; i++) if (bundle.langs[i].code === lang) name = bundle.langs[i].name;
    actions.push(
      button(tx('language') + ': ' + name, 'pill', function () {
        let at = 0;
        for (let i = 0; i < bundle.langs.length; i++) if (bundle.langs[i].code === lang) at = i;
        lang = bundle.langs[(at + 1) % bundle.langs.length].code;
        write('calmtide-tv-lang', lang);
        applyLang();
        home(actionsRow(), 4);
      }),
    );
  }
  rows.push(actions);

  show([add(el('div', 'top'), [brand(), el('p', 'tagline', tx('eyebrow'))]), grid, add(el('div', 'pills'), actions), el('p', 'hint', tx('hintHome'))]);
  onKey = focusGrid(rows, row, col, leaveApp) as unknown as (code: number) => void;
}

function homeAt(ex: Exercise | null): void {
  if (!ex) return home(0, 0);
  const i = exercises().map(function (e) {
    return e.id;
  }).indexOf(ex.id);
  home(Math.floor(i / 4), i % 4);
}

/* ---------------- the distress scale (0 to 10) ---------------- */

function sudPicker(label: string, start: number | null, onDone: (value: number | null) => void, onBack: () => void, extra?: HTMLElement): void {
  let value = start === null ? 3 : start;
  const cells: HTMLElement[] = [];
  const row = el('div', 'sud');
  row.dir = 'ltr';
  for (let i = 0; i <= 10; i++) {
    const c = el('span', 'sud-cell', String(i));
    cells.push(c);
    row.appendChild(c);
  }
  const ends = el('div', 'sud-ends');
  ends.dir = 'ltr';
  add(ends, [el('span', '', tx('sud0')), el('span', '', tx('sud10'))]);
  function paint(): void {
    for (let i = 0; i <= 10; i++) cells[i].className = 'sud-cell' + (i === value ? ' on' : '');
  }
  show([add(el('div', 'stage'), [el('h1', '', label), extra || null, row, ends, el('p', 'hint', tx('hintSud'))])]);
  paint();
  onKey = function (code) {
    if (code === KEY.left) value = Math.max(0, value - 1);
    else if (code === KEY.right) value = Math.min(10, value + 1);
    else if (code >= 48 && code <= 57) value = code - 48;
    else if (code === KEY.ok || code === KEY.space) return onDone(value);
    else if (code === KEY.down) return onDone(null);
    else if (code === KEY.back || code === KEY.esc || code === KEY.backspace) return onBack();
    paint();
  };
}

/* ---------------- Stop & ground ---------------- */

function stopAndGround(after: () => void): void {
  audio.silence();
  keepAwake(false);
  const steps = el('ol', 'ground');
  for (let i = 1; i <= 5; i++) steps.appendChild(el('li', '', tx('ground' + i)));
  const ok = button(tx('steadier'), 'choice focus', after);
  show([add(el('div', 'stage wide'), [el('h1', '', tx('stopped')), el('p', 'lead', tx('stoppedLead')), steps, ok])]);
  onKey = function (code) {
    if (code === KEY.ok || code === KEY.space || code === KEY.back || code === KEY.esc || code === KEY.backspace) after();
  };
}

/* ---------------- a guided exercise ---------------- */

interface Run {
  ex: Exercise;
  before: number | null;
  at: number;
}

function startExercise(ex: Exercise): void {
  const intro = el('p', 'lead', tx('aboutMinutes', { n: ex.minutes }));
  sudPicker(
    tx('sudBefore'),
    null,
    function (before) {
      const run: Run = { ex: ex, before: before, at: 0 };
      if (before !== null && before >= 7 && ex.category === 'resource') return tooHigh(run);
      step(run);
    },
    function () {
      homeAt(ex);
    },
    add(el('div', ''), [el('h2', 'ex-title', ex.title), intro]),
  );
}

/** Imagery works best a little steadier: offer grounding or slow breathing first. */
function tooHigh(run: Run): void {
  const find = function (id: string): Exercise | null {
    const list = exercises();
    for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  };
  const grounding = find('grounding');
  const sigh = find('breath-sigh');
  const choices: HTMLElement[] = [];
  if (grounding)
    choices.push(
      button(grounding.title, 'choice', function () {
        step({ ex: grounding, before: run.before, at: 0 });
      }),
    );
  if (sigh)
    choices.push(
      button(sigh.title, 'choice', function () {
        step({ ex: sigh, before: run.before, at: 0 });
      }),
    );
  choices.push(
    button(tx('continueAnyway'), 'choice', function () {
      step(run);
    }),
  );
  show([add(el('div', 'stage'), [el('h1', '', run.ex.title), el('p', 'lead', tx('tooHigh')), add(el('div', 'choices'), choices)])]);
  onKey = focusGrid([choices], 0, 0, function () {
    homeAt(run.ex);
  }) as unknown as (code: number) => void;
}

function frame(run: Run, s: Step, content: (HTMLElement | null)[], hint: HTMLElement): void {
  const dots = el('div', 'steps');
  dots.dir = 'ltr';
  for (let i = 0; i < run.ex.steps.length; i++) dots.appendChild(el('i', i < run.at ? 'done' : i === run.at ? 'on' : ''));
  const head = add(el('div', 'run-head'), [el('span', 'run-ex', run.ex.title), el('span', 'run-step', tx('stepOf', { n: run.at + 1, m: run.ex.steps.length })), dots]);
  show([head, add(el('div', 'stage wide'), ([el('h1', '', fillIn(s.title))] as (HTMLElement | null)[]).concat(content).concat([hint]))]);
}

function next(run: Run): void {
  run.at += 1;
  if (run.at >= run.ex.steps.length) return finish(run, true);
  step(run);
}
function leave(run: Run): void {
  // Leaving part-way is recorded, so the person can see it in Progress, but asks nothing more.
  saveSession(run, null, false);
  homeAt(run.ex);
}

function step(run: Run): void {
  const s = run.ex.steps[run.at];
  if (s.kind === 'read') return readStep(run, s);
  if (s.kind === 'input') return inputStep(run, s);
  if (s.kind === 'pause') return pauseStep(run, s);
  if (s.kind === 'bls') return blsStep(run, s);
  if (s.kind === 'breath') return breathStep(run, s);
  return sensesStep(run, s);
}

function readStep(run: Run, s: { title: string; body: string[] }): void {
  frame(run, s as Step, [paras(s.body)], el('p', 'hint', tx('hintRead')));
  onKey = function (code) {
    if (code === KEY.ok || code === KEY.space || code === KEY.right) next(run);
    else if (code === KEY.back || code === KEY.esc || code === KEY.backspace) leave(run);
  };
}

function inputStep(run: Run, s: { title: string; body: string[]; field: string; placeholder: string }): void {
  const input = el('input', 'field') as HTMLInputElement;
  input.type = 'text';
  input.value = resources[s.field] || '';
  input.placeholder = s.placeholder;
  input.maxLength = 60;
  const go = button(tx('continue'), 'choice', save);
  const rows = [[input], [go]];
  frame(run, s as Step, [paras(s.body), input, el('p', 'note', tx('keyboardTip')), go], el('p', 'hint', tx('hintInput')));
  function save(): void {
    resources[s.field] = input.value.trim();
    write('calmtide-tv-resources', JSON.stringify(resources));
    next(run);
  }
  input.onclick = function () {
    input.focus();
  };
  const move = focusGrid(rows, input.value ? 1 : 0, 0, function () {
    leave(run);
  });
  onKey = function (code) {
    if (document.activeElement === input) {
      // The television's own keyboard is open: let it work, and only listen for "done".
      if (code === KEY.ok || code === KEY.imeDone || code === KEY.imeCancel || code === KEY.down) {
        input.blur();
        move(KEY.down);
      }
      return;
    }
    move(code);
  };
}

function pauseStep(run: Run, s: { title: string; body: string[]; seconds: number }): void {
  const clock = el('p', 'clock', tx('takeTime', { n: s.seconds }));
  frame(run, s as Step, [paras(s.body), clock], el('p', 'hint', tx('hintPause')));
  let left = s.seconds;
  const timer = window.setInterval(function () {
    left -= 1;
    clock.textContent = left > 0 ? tx('takeTime', { n: left }) : tx('whenReady');
    if (left <= 0) {
      window.clearInterval(timer);
      if (sound) audio.bell(0.35);
    }
  }, 1000);
  stopCurrent = function () {
    window.clearInterval(timer);
  };
  onKey = function (code) {
    if (code === KEY.ok || code === KEY.space) next(run);
    else if (code === KEY.back || code === KEY.esc || code === KEY.backspace) leave(run);
  };
}

/* ---------------- left-right stimulation ---------------- */

interface Stage {
  node: HTMLElement;
  move(x: number, y: number): void;
  side(side: 'left' | 'right' | null): void;
}

function makeStage(tap: boolean): Stage {
  const node = el('div', 'track' + (tap ? ' tap' : ''));
  node.dir = 'ltr'; // left is always left, whatever the language
  const dot = el('div', 'dot');
  const left = el('div', 'pad', tx('left'));
  const right = el('div', 'pad', tx('right'));
  if (tap) add(node, [left, right]);
  else node.appendChild(dot);
  return {
    node: node,
    move: function (x, y) {
      if (tap) return;
      const rx = Math.max(0, node.clientWidth / 2 - dot.offsetWidth);
      const ry = Math.max(0, node.clientHeight / 2 - dot.offsetHeight / 1.2);
      dot.style.transform = 'translate(' + (x * rx).toFixed(1) + 'px,' + (y * ry).toFixed(1) + 'px)';
    },
    side: function (s) {
      left.className = 'pad' + (s === 'left' ? ' on' : '');
      right.className = 'pad' + (s === 'right' ? ' on' : '');
    },
  };
}

/**
 * Runs sets of left-right stimulation on a stage. The callbacks report each change of state,
 * so the screen around it can say what is happening.
 */
function stimulation(
  stage: Stage,
  plan: BlsPlan,
  path: PathKind,
  hooks: { running(set: number): void; resting(set: number, secondsLeft: number | null): void; done(): void },
): { start(): void; nextSet(): void; stop(): void; state(): string } {
  let runner = new BlsRunner(plan);
  let raf = 0;
  let last = 0;
  let lastRestShown = -1;
  function loop(now: number): void {
    const events = runner.advance(Math.min(100, now - last));
    last = now;
    for (let i = 0; i < events.length; i++) {
      const e = events[i];
      if (e.type === 'side') {
        if (sound) audio.tick(e.side, 'soft', 0.6);
        stage.side(e.side);
      } else if (e.type === 'set-start') {
        hooks.running(e.set);
      } else if (e.type === 'set-end') {
        stage.side(null);
        stage.move(0, 0);
      } else if (e.type === 'done') {
        stage.side(null);
        stage.move(0, 0);
        keepAwake(false);
        hooks.done();
        return;
      }
    }
    if (runner.state === 'running') {
      const p = positionAt(runner.cycle, path, 'smooth');
      stage.move(p.x, p.y);
    } else if (runner.state === 'resting') {
      const secs = plan.autoContinue ? Math.max(1, Math.ceil(runner.restLeftMs / 1000)) : null;
      if (secs !== lastRestShown) {
        lastRestShown = secs === null ? -2 : secs;
        hooks.resting(runner.setsDone, secs);
      }
      if (!plan.autoContinue) return; // waits for nextSet()
    }
    raf = window.requestAnimationFrame(loop);
  }
  function go(events: { type: string; set?: number }[]): void {
    for (let i = 0; i < events.length; i++) if (events[i].type === 'set-start') hooks.running(events[i].set || 1);
    last = window.performance.now();
    lastRestShown = -1;
    keepAwake(true);
    window.cancelAnimationFrame(raf);
    raf = window.requestAnimationFrame(loop);
  }
  return {
    start: function () {
      runner = new BlsRunner(plan);
      go(runner.start());
    },
    nextSet: function () {
      go(runner.nextSet());
    },
    stop: function () {
      window.cancelAnimationFrame(raf);
      audio.silence();
      keepAwake(false);
      stage.side(null);
      stage.move(0, 0);
      runner = new BlsRunner(plan);
    },
    state: function () {
      return runner.state;
    },
  };
}

function blsStep(run: Run, s: { title: string; body: string[]; sets: number; passes: number; speedHz: number; between: string; butterfly?: boolean }): void {
  const tap = !!s.butterfly;
  const stage = makeStage(tap);
  const msg = el('p', 'msg', tap ? tx('idleTap') : tx('idleDot'));
  const hint = el('p', 'hint', tx('hintBlsStart'));
  frame(run, s as Step, [paras(s.body), stage.node, msg], hint);
  let phase: 'idle' | 'running' | 'resting' | 'done' = 'idle';
  const plan: BlsPlan = { speedHz: Math.min(0.8, s.speedHz), passesPerSet: s.passes, sets: s.sets, restSec: 10, autoContinue: tap };
  const stim = stimulation(stage, plan, 'horizontal', {
    running: function (set) {
      phase = 'running';
      msg.textContent = tx('setOf', { n: set, total: s.sets });
      hint.textContent = tx('hintBlsRunning');
    },
    resting: function (_done, secs) {
      phase = 'resting';
      msg.textContent = fillIn(s.between) + (secs !== null ? '  ·  ' + tx('restIn', { n: secs }) : '');
      hint.textContent = secs !== null ? tx('hintBlsRunning') : tx('hintBlsNext');
    },
    done: function () {
      phase = 'done';
      msg.textContent = fillIn(s.between);
      hint.textContent = tx('hintRead');
    },
  });
  stopCurrent = function () {
    stim.stop();
  };
  onKey = function (code) {
    const isBack = code === KEY.back || code === KEY.esc || code === KEY.backspace || code === KEY.red;
    if (isBack && (phase === 'running' || (phase === 'resting' && plan.autoContinue))) {
      stim.stop();
      return stopAndGround(function () {
        step(run);
      });
    }
    if (isBack) return leave(run);
    if (code !== KEY.ok && code !== KEY.space) return;
    if (phase === 'idle') stim.start();
    else if (phase === 'resting' && !plan.autoContinue) stim.nextSet();
    else if (phase === 'done') next(run);
  };
}

/* ---------------- breathing ---------------- */

function breathStep(run: Run, s: { title: string; body: string[]; pattern: BreathPattern['id']; seconds: number }): void {
  const p = BREATH_PATTERNS[s.pattern];
  const orb = el('div', 'orb');
  const label = el('strong');
  const count = el('span', 'count');
  const ring = add(el('div', 'ring'), [orb, add(el('div', 'ring-text'), [label, count])]);
  const clock = el('p', 'clock', tx('minutesLeft', { time: clockText(s.seconds) }));
  const hint = el('p', 'hint', tx('hintBreathStart'));
  frame(run, s as Step, [paras(s.body), ring, clock], hint);
  let state: 'ready' | 'running' | 'paused' | 'done' = 'ready';
  let elapsed = 0;
  let last = 0;
  let seen = -1;
  let raf = 0;
  label.textContent = tx('breath.' + p.phases[0].label);
  function loop(now: number): void {
    if (state !== 'running') return;
    elapsed += Math.min(100, now - last) / 1000;
    last = now;
    const st = breathStateAt(p, elapsed);
    // Finish on a completed out-breath once the time is up, never mid-breath.
    if (elapsed >= s.seconds && st.phaseIndex === 0 && st.progress < 0.1) {
      state = 'done';
      keepAwake(false);
      label.textContent = tx('breathNormally');
      count.textContent = '';
      clock.textContent = tx('noticeFeel');
      orb.style.transform = 'scale(0.5)';
      hint.textContent = tx('hintRead');
      return;
    }
    const key = st.breaths * p.phases.length + st.phaseIndex;
    if (key !== seen) {
      seen = key;
      if (sound) audio.breathCue(st.phase.kind, 0.6);
      label.textContent = tx('breath.' + st.phase.label);
    }
    count.textContent = String(st.secondsLeft);
    clock.textContent = tx('minutesLeft', { time: clockText(Math.max(0, s.seconds - elapsed)) });
    orb.style.transform = 'scale(' + (0.5 + 0.5 * st.fill).toFixed(4) + ')';
    raf = window.requestAnimationFrame(loop);
  }
  stopCurrent = function () {
    window.cancelAnimationFrame(raf);
    keepAwake(false);
  };
  onKey = function (code) {
    if (code === KEY.back || code === KEY.esc || code === KEY.backspace) return leave(run);
    if (code !== KEY.ok && code !== KEY.space) return;
    if (state === 'done') return next(run);
    if (state === 'running') {
      state = 'paused';
      window.cancelAnimationFrame(raf);
      keepAwake(false);
      hint.textContent = tx('hintBreathPaused');
      return;
    }
    state = 'running';
    last = window.performance.now();
    keepAwake(true);
    hint.textContent = tx('hintBreathRunning');
    raf = window.requestAnimationFrame(loop);
  };
}
function clockText(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
}

/* ---------------- 5-4-3-2-1 ---------------- */

function sensesStep(run: Run, s: { title: string; body: string[] }): void {
  const senses = bundle.senses[lang];
  const number = el('div', 'number');
  const what = el('h2');
  const tip = el('p', 'msg');
  const counter = el('p', 'clock');
  const hint = el('p', 'hint', tx('hintSenses'));
  frame(run, s as Step, [paras(s.body), number, what, tip, counter], hint);
  let at = 0;
  let found = 0;
  function paint(): void {
    if (at >= senses.length) {
      number.textContent = '';
      what.textContent = tx('breathNormally');
      tip.textContent = tx('noticeFeel');
      counter.textContent = '';
      hint.textContent = tx('hintRead');
      return;
    }
    number.textContent = String(senses[at].count);
    what.textContent = senses[at].sense;
    tip.textContent = senses[at].hint;
    counter.textContent = tx('senseCount', { sense: senses[at].sense, k: found, n: senses[at].count });
  }
  paint();
  onKey = function (code) {
    if (code === KEY.back || code === KEY.esc || code === KEY.backspace) return leave(run);
    if (code !== KEY.ok && code !== KEY.space && code !== KEY.right) return;
    if (at >= senses.length) return next(run);
    found += 1;
    if (found >= senses[at].count) {
      at += 1;
      found = 0;
      if (sound) audio.bell(0.3);
    }
    paint();
  };
}

/* ---------------- the end of an exercise ---------------- */

function finish(run: Run, done: boolean): void {
  sudPicker(
    tx('sudAfter'),
    run.before,
    function (after) {
      saveSession(run, after, done);
      summary(run, after);
    },
    function () {
      saveSession(run, null, done);
      homeAt(run.ex);
    },
    el('h2', 'ex-title', tx('niceDone')),
  );
}

function saveSession(run: Run, after: number | null, done: boolean): void {
  const list = readJson<Session[]>('calmtide-tv-sessions', []);
  list.unshift({ at: Date.now(), title: run.ex.title, before: run.before, after: after, done: done });
  write('calmtide-tv-sessions', JSON.stringify(list.slice(0, 60)));
}

function summary(run: Run, after: number | null): void {
  const lines: HTMLElement[] = [];
  const b = run.before;
  if (b !== null && after !== null) {
    if (after < b) lines.push(el('p', 'lead', tx('wentDown', { a: b, b: after })));
    else if (after === b) lines.push(el('p', 'lead', tx('stayed', { b: after })));
    else lines.push(el('p', 'lead', tx('wentUp', { a: b, b: after })));
  } else lines.push(el('p', 'lead', tx('rateHelps')));
  const worse = b !== null && after !== null && after > b;
  if (worse) lines.push(el('p', 'callout', tx('worse')));
  const choices: HTMLElement[] = [];
  if (worse) {
    const g = exercises().filter(function (e) {
      return e.id === 'grounding';
    })[0];
    if (g && run.ex.id !== 'grounding')
      choices.push(
        button(g.title, 'choice', function () {
          step({ ex: g, before: after, at: 0 });
        }),
      );
  }
  choices.push(
    button(tx('done'), 'choice', function () {
      homeAt(run.ex);
    }),
  );
  show([add(el('div', 'stage'), ([el('h1', '', tx('saved'))] as (HTMLElement | null)[]).concat(lines).concat([add(el('div', 'choices'), choices)]))]);
  onKey = focusGrid([choices], 0, 0, function () {
    homeAt(run.ex);
  }) as unknown as (code: number) => void;
}

/* ---------------- free practice and the therapist screen ---------------- */

const PATHS: PathKind[] = ['horizontal', 'diagonal-up', 'diagonal-down', 'vertical', 'arc', 'infinity'];

function practice(clinician: boolean): void {
  const cfg = clinician ? therapistSettings : freeSettings;
  const maxHz = clinician ? 2 : 0.8;
  const maxPasses = clinician ? 60 : 24;
  const rowsSpec: { label: string; value(): string; change(dir: number): void }[] = [
    {
      label: tx('speed'),
      value: function () {
        return cfg.speed.toFixed(2) + ' Hz';
      },
      change: function (d) {
        cfg.speed = Math.round(Math.max(0.3, Math.min(maxHz, cfg.speed + d * 0.05)) * 100) / 100;
      },
    },
    {
      label: tx('passes'),
      value: function () {
        return String(cfg.passes);
      },
      change: function (d) {
        cfg.passes = Math.max(4, Math.min(maxPasses, cfg.passes + d * (clinician ? 4 : 2)));
      },
    },
    {
      label: tx('path'),
      value: function () {
        return tx('path.' + cfg.path);
      },
      change: function (d) {
        cfg.path = PATHS[(PATHS.indexOf(cfg.path) + d + PATHS.length) % PATHS.length];
      },
    },
    {
      label: tx('mode'),
      value: function () {
        return cfg.tap ? tx('modeTap') : tx('modeDot');
      },
      change: function () {
        cfg.tap = !cfg.tap;
      },
    },
    {
      label: tx('sound'),
      value: function () {
        return sound ? tx('on') : tx('off');
      },
      change: function () {
        sound = !sound;
        write('calmtide-tv-sound', sound ? 'on' : 'off');
      },
    },
  ];
  if (!clinician)
    rowsSpec.splice(2, 0, {
      label: tx('rest'),
      value: function () {
        return tx('seconds', { n: cfg.rest });
      },
      change: function (d) {
        cfg.rest = Math.max(0, Math.min(30, cfg.rest + d * 5));
      },
    });

  let at = 0;
  const rowNodes: HTMLElement[] = [];
  const valueNodes: HTMLElement[] = [];
  const list = el('div', 'settings');
  rowsSpec.forEach(function (r) {
    const v = el('span', 'value', r.value());
    const node = add(el('div', 'setting'), [el('span', 'label', r.label), add(el('span', 'adjust'), [el('span', 'arrow', '‹'), v, el('span', 'arrow', '›')])]);
    rowNodes.push(node);
    valueNodes.push(v);
    list.appendChild(node);
  });
  const startBtn = el('button', 'setting start', tx('start'));
  rowNodes.push(startBtn);
  list.appendChild(startBtn);
  const intro = clinician ? tx('therapistIntro') : tx('freeIntro');
  show([add(el('div', 'stage wide'), [el('h1', '', clinician ? tx('therapist') : tx('free')), el('p', 'lead', intro), list, el('p', 'hint', tx('hintSettings'))])]);
  function paint(): void {
    for (let i = 0; i < rowNodes.length; i++) rowNodes[i].className = rowNodes[i].className.replace(/ ?\bfocus\b/g, '') + (i === at ? ' focus' : '');
    for (let i = 0; i < rowsSpec.length; i++) valueNodes[i].textContent = rowsSpec[i].value();
  }
  function save(): void {
    write(clinician ? 'calmtide-tv-therapist' : 'calmtide-tv-free', JSON.stringify(cfg));
  }
  paint();
  onKey = function (code) {
    const dir = rtl() ? -1 : 1;
    if (code === KEY.up) at = Math.max(0, at - 1);
    else if (code === KEY.down) at = Math.min(rowNodes.length - 1, at + 1);
    else if ((code === KEY.left || code === KEY.right) && at < rowsSpec.length) {
      rowsSpec[at].change(code === KEY.right ? dir : -dir);
      save();
    } else if (code === KEY.ok || code === KEY.space) {
      if (at === rowNodes.length - 1) return practiceStage(clinician, cfg);
      rowsSpec[at].change(1);
      save();
    } else if (code === KEY.back || code === KEY.esc || code === KEY.backspace) return home(actionsRow(), clinician ? 1 : 0);
    paint();
  };
}

function practiceStage(clinician: boolean, cfg: Settings): void {
  const stage = makeStage(cfg.tap);
  const msg = el('p', 'msg', tx('bringCalm'));
  const hint = el('p', 'hint', tx('hintBlsStart'));
  const log = el('div', 'log');
  const readings: string[] = [];
  show([add(el('div', 'stage full'), [stage.node, msg, log, hint])]);
  let phase: 'idle' | 'running' | 'resting' | 'rating' = 'idle';
  const plan: BlsPlan = { speedHz: cfg.speed, passesPerSet: cfg.passes, sets: 0, restSec: clinician ? 0 : cfg.rest, autoContinue: !clinician };
  let setNo = 0;
  const stim = stimulation(stage, plan, cfg.path, {
    running: function (set) {
      phase = 'running';
      setNo = set;
      msg.textContent = tx('setNumber', { n: set });
      hint.textContent = tx('hintBlsRunning');
    },
    resting: function (done, secs) {
      if (clinician) {
        phase = 'rating';
        return rate(done);
      }
      phase = 'resting';
      msg.textContent = tx('breatheNotice') + (secs !== null ? '  ·  ' + tx('restIn', { n: secs }) : '');
    },
    done: function () {
      phase = 'idle';
    },
  });
  // Between therapist-led sets, the distress rating can be logged with the arrows (or skipped).
  let rating = 3;
  function rate(done: number): void {
    msg.textContent = tx('sudNow') + ':  ' + rating;
    hint.textContent = tx('hintRate');
    setNo = done;
  }
  function paintLog(): void {
    log.textContent = readings.join('   ·   ');
  }
  stopCurrent = function () {
    stim.stop();
  };
  onKey = function (code) {
    const isBack = code === KEY.back || code === KEY.esc || code === KEY.backspace || code === KEY.red;
    if (isBack) {
      if (phase === 'running' || phase === 'resting') {
        stim.stop();
        return stopAndGround(function () {
          practice(clinician);
        });
      }
      stim.stop();
      return practice(clinician);
    }
    if (phase === 'rating') {
      if (code === KEY.left) rating = Math.max(0, rating - 1);
      else if (code === KEY.right) rating = Math.min(10, rating + 1);
      else if (code >= 48 && code <= 57) rating = code - 48;
      else if (code === KEY.ok || code === KEY.space || code === KEY.down) {
        if (code !== KEY.down) readings.push(tx('afterSet') + ' ' + setNo + ': ' + rating);
        paintLog();
        phase = 'idle';
        msg.textContent = tx('therapistNext');
        hint.textContent = tx('hintBlsStart');
        return;
      }
      msg.textContent = tx('sudNow') + ':  ' + rating;
      return;
    }
    if (code !== KEY.ok && code !== KEY.space) return;
    if (phase === 'idle') {
      if (clinician && setNo > 0) stim.nextSet();
      else stim.start();
    } else if (phase === 'running' || phase === 'resting') {
      stim.stop();
      phase = 'idle';
      setNo = 0;
      msg.textContent = tx('bringCalm');
      hint.textContent = tx('hintBlsStart');
    }
  };
}

function therapistGate(): void {
  const ok = button(tx('confirmClinician'), 'choice', function () {
    practice(true);
  });
  const instead = button(tx('free'), 'choice', function () {
    practice(false);
  });
  const choices = [ok, instead];
  show([add(el('div', 'stage wide'), [el('h1', '', tx('therapistTitle')), el('p', 'lead', tx('therapistWarn')), el('p', '', tx('therapistWhat')), el('p', '', tx('therapistHow')), add(el('div', 'choices'), choices)])]);
  onKey = focusGrid([choices], 0, 1, function () {
    home(actionsRow(), 1);
  }) as unknown as (code: number) => void;
}

/* ---------------- progress ---------------- */

function progressScreen(): void {
  const list = readJson<Session[]>('calmtide-tv-sessions', []);
  const table = el('div', 'history');
  if (!list.length) table.appendChild(el('p', 'note', tx('noSessions')));
  for (let i = 0; i < Math.min(12, list.length); i++) {
    const s = list[i];
    const d = new Date(s.at);
    const when = d.getDate() + '/' + (d.getMonth() + 1) + ' ' + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes();
    const change = s.before !== null && s.after !== null ? s.before + ' → ' + s.after : s.before !== null ? String(s.before) : '–';
    const row = add(el('div', 'history-row'), [el('span', 'when', when), el('span', 'what', s.title + (s.done ? '' : ' ' + tx('endedEarly'))), el('span', 'change', change)]);
    table.appendChild(row);
  }
  show([add(el('div', 'stage wide'), [el('h1', '', tx('progress')), el('p', 'lead', tx('progressLead')), table, el('p', 'hint', tx('hintBack'))])]);
  onKey = function (code) {
    if (code === KEY.back || code === KEY.esc || code === KEY.backspace || code === KEY.ok) home(actionsRow(), 2);
  };
}

/* ---------------- start ---------------- */

document.addEventListener('keydown', function (event) {
  const code = event.keyCode;
  const typing = document.activeElement && document.activeElement.tagName === 'INPUT';
  if (!typing && (code === KEY.left || code === KEY.right || code === KEY.up || code === KEY.down || code === KEY.ok || code === KEY.back || code === KEY.space || code === KEY.backspace)) event.preventDefault();
  onKey(code);
});
document.addEventListener('visibilitychange', function () {
  if (document.hidden) {
    stopCurrent();
    stopCurrent = function () {};
    audio.silence();
  }
});

applyLang();
if (read('calmtide-tv-ok')) home(0, 0);
else notice();
