import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react';
import { audio } from '../lib/audio';
import { BlsRunner, clamp, type RunnerState } from '../lib/bls';
import { bridge } from '../lib/bridge';
import { pulse } from '../lib/haptics';
import type { BlsLook, BlsPlan } from '../lib/types';
import { Icon } from './Icon';
import { t } from '../lib/i18n';

export interface BlsStageHandle {
  pause(): void;
  /** sets completed so far */
  setsDone(): number;
}

interface Props {
  ref?: Ref<BlsStageHandle>;
  plan: BlsPlan;
  look: BlsLook;
  /** highest speed the person may pick here */
  maxHz: number;
  /** self-tapping pacer instead of the moving dot */
  butterfly?: boolean;
  /** shown while resting between sets */
  restText?: string;
  /** shown before the first set starts */
  idleText?: string;
  onSpeedChange?(hz: number): void;
  onSetEnd?(set: number): void;
  onDone?(): void;
  /** Stop & ground: shown inside the stage while it fills the window, where the page's own button is covered */
  onStop?(): void;
  /** extra buttons on the right of the control bar */
  extra?: ReactNode;
}

interface Status {
  state: RunnerState;
  setsDone: number;
  restLeft: number;
  paused: boolean;
}

/**
 * The stimulation surface: a canvas with one slow-moving target, optional stereo tones
 * and controller pulses, and a control bar. Motion is continuous (never flashing) and
 * always starts and ends at rest in the centre.
 */
export function BlsStage(props: Props) {
  const { plan, look, maxHz, butterfly = false } = props;
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runnerRef = useRef<BlsRunner>(null);
  if (!runnerRef.current) runnerRef.current = new BlsRunner(plan);
  const runner = runnerRef.current;
  runner.plan = plan;

  // The animation loop reads the latest props through this ref instead of re-subscribing.
  const live = useRef(props);
  live.current = props;
  const pausedRef = useRef(false);
  const trail = useRef<{ x: number; y: number }[]>([]);

  const [status, setStatus] = useState<Status>({ state: 'idle', setsDone: 0, restLeft: 0, paused: false });
  const [fullscreen, setFullscreen] = useState(false);

  const sync = () => {
    const next: Status = {
      state: runner.state,
      setsDone: runner.setsDone,
      restLeft: Math.ceil(runner.restLeftMs / 1000),
      paused: pausedRef.current,
    };
    setStatus((prev) =>
      prev.state === next.state &&
      prev.setsDone === next.setsDone &&
      prev.restLeft === next.restLeft &&
      prev.paused === next.paused
        ? prev
        : next,
    );
  };

  const setPaused = (p: boolean) => {
    pausedRef.current = p;
    if (p) audio.setGlide(null, 0);
    sync();
  };

  const begin = () => {
    pausedRef.current = false;
    if (runner.state === 'idle' || runner.state === 'done') runner.start();
    else runner.nextSet();
    sync();
  };

  useImperativeHandle(props.ref, () => ({
    pause: () => {
      setPaused(true);
      setFullscreen(false);
    },
    setsDone: () => runner.setsDone,
  }));

  /* ---------- animation loop ---------- */
  useEffect(() => {
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;
    let last = performance.now();
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const frame = (now: number) => {
      // Cap the step so a stalled frame never makes the target leap across the screen.
      const dt = Math.min(100, now - last);
      last = now;
      const p = live.current;
      const lk = p.look;

      if (!pausedRef.current) {
        for (const ev of runner.advance(dt)) {
          if (ev.type === 'side') {
            if (lk.audio && (lk.audioMode === 'alternate' || p.butterfly)) audio.tick(ev.side, lk.tone, lk.volume);
            if (lk.haptic) pulse(ev.side);
          } else if (ev.type === 'set-end') {
            audio.setGlide(null, 0);
            trail.current = [];
            p.onSetEnd?.(ev.set);
          } else if (ev.type === 'done') {
            p.onDone?.();
          }
        }
      }

      const running = runner.state === 'running' && !pausedRef.current;
      const pos = runner.position(lk.path, lk.easing);
      if (lk.audio && lk.audioMode === 'glide' && !p.butterfly) audio.setGlide(running ? pos.x : null, lk.volume);

      ctx.fillStyle = lk.background;
      ctx.fillRect(0, 0, w, h);
      if (p.butterfly) drawButterfly(ctx, w, h, runner.state === 'running' ? pos.x : 0, lk.color, t('tap left'), t('tap right'));
      else if (lk.visual) drawTarget(ctx, w, h, pos, lk, trail.current, running);

      sync();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- side effects tied to the stage's lifetime ---------- */
  useEffect(() => {
    void bridge.keepAwake(true);
    // Leaving native full screen (Esc, system gesture) also leaves the window-filling layout.
    const off = bridge.onFullscreenChanged((on) => !on && setFullscreen(false));
    return () => {
      off();
      audio.silence();
      void bridge.keepAwake(false);
      void bridge.setFullscreen(false);
    };
  }, []);

  useEffect(() => {
    audio.setAmbient(look.ambient, look.ambientVolume);
  }, [look.ambient, look.ambientVolume]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName ?? '';
      if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(tag)) return;
      if (e.key === ' ') {
        e.preventDefault();
        if (runner.state === 'running') setPaused(!pausedRef.current);
        else begin();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { state, setsDone, restLeft, paused } = status;
  const running = state === 'running' && !paused;
  const totalSets = plan.sets > 0 ? plan.sets : null;
  const stepHz = (delta: number) => props.onSpeedChange?.(Math.round(clamp(plan.speedHz + delta, 0.2, maxHz) * 20) / 20);
  const eyesResting = !look.visual && !butterfly;

  return (
    <div className={`stage ${running ? 'is-running' : ''} ${fullscreen ? 'is-fullscreen' : ''}`} ref={wrapRef} style={{ background: look.background }}>
      <canvas ref={canvasRef} aria-hidden="true" />

      {eyesResting && state === 'running' && (
        <div className="stage-note">
          {t('Eyes resting.')}{' '}{look.audio ? t('Follow the sound from side to side.') : t('Tap your knees slowly, left then right.')}
        </div>
      )}

      {state === 'idle' && (
        <div className="stage-overlay">
          {props.idleText && <p>{props.idleText}</p>}
          <button className="btn primary big" onClick={begin} autoFocus>
            <Icon name="play" />{' '}{t('Start')}
          </button>
          <span className="hint keys-hint">{t('Space starts and pauses')}</span>
          {look.visual && !butterfly && <span className="hint rotate-hint">{t('Turn your phone sideways for a wider sweep.')}</span>}
        </div>
      )}

      {state === 'resting' && (
        <div className="stage-overlay" role="status">
          <p>{props.restText ?? t('Take a breath. What do you notice?')}</p>
          <button className="btn primary big" onClick={begin}>
            {plan.autoContinue ? t('Next set in {n}s · go now', { n: restLeft }) : t('Next set')}
          </button>
        </div>
      )}

      {state === 'running' && paused && (
        <div className="stage-overlay">
          <p>{t('Paused')}</p>
          <button className="btn primary big" onClick={() => setPaused(false)}>
            <Icon name="play" />{' '}{t('Resume')}
          </button>
        </div>
      )}

      {state === 'done' && (
        <div className="stage-overlay" role="status">
          <p>{t('Well done. Let your eyes rest.')}</p>
        </div>
      )}

      <div className="stage-bar">
        <div className="stage-bar-group">
          {state === 'running' && (
            <button className="btn ghost" onClick={() => setPaused(!paused)} aria-label={paused ? t('Resume') : t('Pause')}>
              <Icon name={paused ? 'play' : 'pause'} /> {paused ? t('Resume') : t('Pause')}
            </button>
          )}
          <span className="stage-count" aria-live="polite">
            {totalSets ? t('Set {n} of {m}', { n: Math.min(setsDone + (state === 'running' ? 1 : 0), totalSets), m: totalSets }) : setsDone === 1 ? t('1 set done') : t('{n} sets done', { n: setsDone })}
          </span>
        </div>
        <div className="stage-bar-group">
          {props.onSpeedChange && (
            <div className="stepper" role="group" aria-label={t('Speed')}>
              <button className="btn ghost icon" onClick={() => stepHz(-0.05)} disabled={plan.speedHz <= 0.2} aria-label={t('Slower')}>
                −
              </button>
              <span>{plan.speedHz.toFixed(2)}{' '}{t('Hz')}</span>
              <button className="btn ghost icon" onClick={() => stepHz(0.05)} disabled={plan.speedHz >= maxHz} aria-label={t('Faster')}>
                +
              </button>
            </div>
          )}
          {props.extra}
          {fullscreen && props.onStop && (
            <button className="btn warn" onClick={props.onStop} aria-label={t('Stop and ground')}>
              <Icon name="anchor" />{' '}{t('Stop')}
            </button>
          )}
          <button
            className="btn ghost icon"
            onClick={() => {
              // The stage fills the window through CSS straight away; real full screen is a bonus
              // where the platform offers it (it does not on iPhone browsers).
              setFullscreen(!fullscreen);
              void bridge.setFullscreen(!fullscreen);
            }}
            aria-label={fullscreen ? t('Leave full screen') : t('Full screen')}
            title={fullscreen ? t('Leave full screen') : t('Full screen')}
          >
            <Icon name={fullscreen ? 'shrink' : 'expand'} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- drawing ---------- */

function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return [127, 209, 199];
  const n = parseInt(m[1]!, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function drawTarget(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  pos: { x: number; y: number },
  look: BlsLook,
  trail: { x: number; y: number }[],
  running: boolean,
): void {
  const r = look.size / 2;
  const margin = r * 2.2 + 12;
  const ampX = Math.max(0, (w / 2 - margin) * look.travel);
  const ampY = Math.max(0, (h / 2 - margin - 40) * look.travel);
  const x = w / 2 + pos.x * ampX;
  const y = h / 2 - 20 + pos.y * ampY;
  const [cr, cg, cb] = hexToRgb(look.color);
  const rgba = (a: number) => `rgba(${cr},${cg},${cb},${a})`;

  if (look.trail && running) {
    trail.push({ x, y });
    if (trail.length > 14) trail.shift();
    trail.forEach((t, i) => {
      ctx.beginPath();
      ctx.fillStyle = rgba(0.035 * (i + 1));
      ctx.arc(t.x, t.y, r * (0.5 + (0.5 * i) / trail.length), 0, Math.PI * 2);
      ctx.fill();
    });
  }

  if (look.shape === 'orb') {
    const glow = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.2);
    glow.addColorStop(0, rgba(0.35));
    glow.addColorStop(1, rgba(0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (look.shape === 'ring') {
    ctx.lineWidth = Math.max(3, r * 0.22);
    ctx.strokeStyle = rgba(1);
    ctx.stroke();
  } else {
    ctx.fillStyle = rgba(1);
    ctx.fill();
  }
}

/** Two wings that swell in turn: the cue for alternating self-taps. u in [-1, 1]. */
function drawButterfly(ctx: CanvasRenderingContext2D, w: number, h: number, u: number, color: string, leftLabel: string, rightLabel: string): void {
  const [cr, cg, cb] = hexToRgb(color);
  const cx = w / 2;
  const cy = h / 2 - 24;
  const s = Math.min(w, h) * 0.2;
  const leftOn = Math.max(0, -u);
  const rightOn = Math.max(0, u);

  const wing = (dir: -1 | 1, on: number) => {
    const scale = 1 + 0.1 * on;
    ctx.save();
    ctx.translate(cx + dir * s * 0.62, cy);
    ctx.rotate(dir * -0.32);
    ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.22 + 0.68 * on})`;
    ctx.beginPath();
    ctx.ellipse(0, -s * 0.22, s * 0.56 * scale, s * 0.72 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-dir * s * 0.08, s * 0.5, s * 0.36 * scale, s * 0.42 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  wing(-1, leftOn);
  wing(1, rightOn);

  ctx.fillStyle = `rgba(${cr},${cg},${cb},0.85)`;
  ctx.beginPath();
  ctx.ellipse(cx, cy + s * 0.08, s * 0.07, s * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '600 14px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.35 + 0.65 * leftOn})`;
  ctx.fillText(leftLabel, cx - s * 1.5, cy + s * 1.25);
  ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.35 + 0.65 * rightOn})`;
  ctx.fillText(rightLabel, cx + s * 1.5, cy + s * 1.25);
}
