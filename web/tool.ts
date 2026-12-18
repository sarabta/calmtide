/* The small working tools at the top of some guide pages: a breathing pacer and a left-right pacer.
 *
 * Plain script, no framework, so the page stays light. Timing comes from the same engine as the app
 * (src/lib), and the same limits apply: slow speed only, short sets with a rest between them.
 * Wording is written into the page by the build, in the page's own language.
 */
import { audio } from '../src/lib/audio';
import { BlsRunner } from '../src/lib/bls';
import { BREATH_PATTERNS, breathStateAt, type BreathPattern } from '../src/lib/breath';
import { CALM_PLAN, SELF_GUIDED_MAX_HZ } from '../src/lib/types';

export type ToolSpec = { kind: 'breath'; pattern: BreathPattern['id'] } | { kind: 'bls'; mode: 'dot' | 'sound' | 'tap' };

type Text = Record<string, string>;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

function check(label: string, on: boolean, change: (on: boolean) => void): HTMLLabelElement {
  const wrap = el('label', 'tool-check');
  const box = el('input');
  box.type = 'checkbox';
  box.checked = on;
  box.addEventListener('change', () => change(box.checked));
  wrap.append(box, el('span', '', label));
  return wrap;
}

/** Keeps the screen on while a tool is running, where the browser allows it. */
const awake = {
  lock: null as { release(): Promise<void> } | null,
  async on() {
    try {
      this.lock = await (navigator as unknown as { wakeLock?: { request(kind: 'screen'): Promise<{ release(): Promise<void> }> } }).wakeLock?.request('screen') ?? null;
    } catch {
      this.lock = null;
    }
  },
  off() {
    void this.lock?.release().catch(() => undefined);
    this.lock = null;
  },
};

function breath(root: HTMLElement, pattern: BreathPattern['id'], T: Text): void {
  const p = BREATH_PATTERNS[pattern];
  const tr = (s: string) => T[s] ?? s;
  let minutes = 2;
  let sound = false;
  let state: 'ready' | 'running' | 'paused' | 'done' = 'ready';
  let elapsed = 0;
  let last = 0;
  let seen = -1;
  let raf = 0;

  const ring = el('div', 'tool-ring');
  const orb = el('div', 'tool-orb');
  const label = el('strong');
  const count = el('span', 'tool-count');
  const hint = el('span', 'tool-hint');
  const text = el('div', 'tool-ring-text');
  text.setAttribute('aria-live', 'polite');
  text.append(label, count, hint);
  ring.append(orb, text);

  const go = el('button', 'btn');
  go.type = 'button';
  const stop = el('button', 'tool-plain', T.stop);
  stop.type = 'button';
  const lengths = el('div', 'tool-seg');
  lengths.setAttribute('role', 'group');
  lengths.setAttribute('aria-label', T.length ?? '');
  for (const m of [1, 2, 5]) {
    const b = el('button', '', (T.minutes ?? '').replace('{n}', String(m)));
    b.type = 'button';
    b.dataset.minutes = String(m);
    b.addEventListener('click', () => {
      minutes = m;
      paint();
    });
    lengths.append(b);
  }
  const row = el('div', 'tool-row');
  row.append(go, stop, lengths, check(T.sound ?? '', sound, (on) => (sound = on)));
  root.append(ring, row);

  function paint(): void {
    go.textContent = state === 'running' ? (T.pause ?? '') : state === 'paused' ? (T.resume ?? '') : state === 'done' ? (T.again ?? '') : (T.start ?? '');
    stop.hidden = state === 'ready' || state === 'done';
    lengths.hidden = state === 'running' || state === 'paused';
    for (const b of lengths.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.minutes === String(minutes)));
    root.dataset.state = state;
    if (state === 'ready') {
      label.textContent = tr(p.phases[0]!.label);
      hint.textContent = tr(p.phases[0]!.hint);
      count.textContent = '';
      orb.style.transform = 'scale(0.5)';
    } else if (state === 'done') {
      label.textContent = T.normal ?? '';
      hint.textContent = T.notice ?? '';
      count.textContent = '';
      orb.style.transform = 'scale(0.5)';
    }
  }

  function frame(now: number): void {
    if (state !== 'running') return;
    elapsed += Math.min(100, now - last) / 1000;
    last = now;
    const st = breathStateAt(p, elapsed);
    // Finish on a completed out-breath once the time is up, never mid-breath.
    if (elapsed >= minutes * 60 && st.phaseIndex === 0 && st.progress < 0.1) {
      state = 'done';
      awake.off();
      paint();
      return;
    }
    const key = st.breaths * p.phases.length + st.phaseIndex;
    if (key !== seen) {
      seen = key;
      if (sound) audio.breathCue(st.phase.kind, 0.6);
      label.textContent = tr(st.phase.label);
      hint.textContent = tr(st.phase.hint);
    }
    count.textContent = String(st.secondsLeft);
    orb.style.transform = `scale(${(0.5 + 0.5 * st.fill).toFixed(4)})`;
    raf = requestAnimationFrame(frame);
  }

  function run(): void {
    state = 'running';
    last = performance.now();
    void awake.on();
    paint();
    raf = requestAnimationFrame(frame);
  }

  go.addEventListener('click', () => {
    if (state === 'running') {
      state = 'paused';
      cancelAnimationFrame(raf);
      awake.off();
      paint();
      return;
    }
    if (state !== 'paused') {
      elapsed = 0;
      seen = -1;
    }
    run();
  });
  stop.addEventListener('click', () => {
    cancelAnimationFrame(raf);
    awake.off();
    state = 'ready';
    paint();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && state === 'running') go.click();
  });
  paint();
}

function bls(root: HTMLElement, mode: 'dot' | 'sound' | 'tap', T: Text): void {
  const SETS = 3;
  const plan = { ...CALM_PLAN, sets: SETS };
  let runner = new BlsRunner(plan);
  let visual = mode !== 'sound';
  let sound = mode !== 'dot';
  let running = false;
  let last = 0;
  let raf = 0;

  // The stage is always dark and always left-to-right, whatever the page's language or view.
  const stage = el("div", `tool-stage is-${mode}`);
  stage.dir = 'ltr';
  const dot = el('div', 'tool-dot');
  const left = el('div', 'tool-pad', T.left);
  const right = el('div', 'tool-pad', T.right);
  const msg = el('div', 'tool-msg');
  msg.setAttribute('aria-live', 'polite');
  // The message reads in the page's own direction; the left-right track never flips.
  msg.dir = document.documentElement.dir || 'ltr';
  const track = el('div', 'tool-track');
  if (mode === 'tap') track.append(left, right);
  else track.append(dot);
  stage.append(track, msg);

  const go = el('button', 'btn');
  go.type = 'button';
  const speed = el('input');
  speed.type = 'range';
  speed.min = '0.3';
  speed.max = String(SELF_GUIDED_MAX_HZ);
  speed.step = '0.05';
  speed.value = String(plan.speedHz);
  speed.addEventListener('input', () => (plan.speedHz = Math.min(SELF_GUIDED_MAX_HZ, Number(speed.value))));
  const speedWrap = el('label', 'tool-speed');
  speedWrap.append(el('span', '', T.speed), speed);
  const row = el('div', 'tool-row');
  row.append(go, speedWrap, check(T.tones ?? '', sound, (on) => (sound = on)));
  if (mode !== 'tap') {
    row.append(
      check(T.dot ?? '', visual, (on) => {
        visual = on;
        paint();
      }),
    );
  }
  root.append(stage, row, el('p', 'tool-safe', T.safe));

  const idle = mode === 'tap' ? T.tapHow : mode === 'sound' ? T.soundHow : T.dotHow;

  function paint(): void {
    go.textContent = running ? (T.stop ?? '') : runner.state === 'done' ? (T.again ?? '') : (T.start ?? '');
    dot.hidden = !visual;
    root.dataset.state = running ? 'running' : runner.state === 'done' ? 'done' : 'ready';
    if (!running) {
      msg.textContent = runner.state === 'done' ? (T.done ?? '') : (idle ?? '');
      dot.style.transform = 'translateX(0)';
      left.classList.remove('on');
      right.classList.remove('on');
    }
  }

  function frame(now: number): void {
    if (!running) return;
    const events = runner.advance(Math.min(100, now - last));
    last = now;
    for (const e of events) {
      if (e.type === 'side') {
        if (sound) audio.tick(e.side, 'soft', 0.6);
        left.classList.toggle('on', e.side === 'left');
        right.classList.toggle('on', e.side === 'right');
      } else if (e.type === 'set-end') {
        left.classList.remove('on');
        right.classList.remove('on');
      } else if (e.type === 'done') {
        running = false;
        awake.off();
        paint();
        return;
      }
    }
    if (runner.state === 'running') {
      const reach = Math.max(0, track.clientWidth / 2 - 30);
      dot.style.transform = `translateX(${(runner.position('horizontal', 'smooth').x * reach).toFixed(1)}px)`;
      msg.textContent = (T.set ?? '').replace('{n}', String(runner.setsDone + 1)).replace('{total}', String(SETS));
    } else if (runner.state === 'resting') {
      dot.style.transform = 'translateX(0)';
      msg.textContent = (T.rest ?? '').replace('{n}', String(Math.max(1, Math.ceil(runner.restLeftMs / 1000))));
    }
    raf = requestAnimationFrame(frame);
  }

  function halt(): void {
    running = false;
    cancelAnimationFrame(raf);
    audio.silence();
    awake.off();
    runner = new BlsRunner(plan);
    paint();
  }

  go.addEventListener('click', () => {
    if (running) return halt();
    runner = new BlsRunner(plan);
    runner.start();
    running = true;
    last = performance.now();
    void awake.on();
    paint();
    raf = requestAnimationFrame(frame);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && running) halt();
  });
  paint();
}

for (const root of document.querySelectorAll<HTMLElement>('.tool[data-tool]')) {
  try {
    const spec = JSON.parse(root.dataset.tool ?? '') as ToolSpec;
    const T = JSON.parse(document.getElementById('tool-text')?.textContent ?? '{}') as Text;
    if (spec.kind === 'breath') breath(root, spec.pattern, T);
    else bls(root, spec.mode, T);
    root.hidden = false;
  } catch {
    // Leave the page as a plain guide: the button below still opens the full tool.
  }
}
