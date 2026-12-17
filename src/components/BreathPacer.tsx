import { useEffect, useRef, useState } from 'react';
import { audio } from '../lib/audio';
import { BREATH_PATTERNS, breathStateAt, type BreathPattern } from '../lib/breath';
import { bridge } from '../lib/bridge';
import { Icon } from './Icon';
import { t } from '../lib/i18n';

interface Props {
  pattern: BreathPattern['id'];
  seconds: number;
  /** soft rising / falling tone at each phase, so it works with eyes closed */
  sound: boolean;
  volume: number;
  compact?: boolean;
  onDone?(): void;
}

function clock(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** A circle that grows as you breathe in and shrinks as you breathe out. */
export function BreathPacer({ pattern, seconds, sound, volume, compact, onDone }: Props) {
  const p = BREATH_PATTERNS[pattern];
  const orbRef = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const live = useRef({ sound, volume, onDone });
  live.current = { sound, volume, onDone };
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;
  const [view, setView] = useState({ label: p.phases[0]!.label, hint: p.phases[0]!.hint, count: 0, left: seconds, done: false });

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let phaseSeen = -1;
    let finished = false;
    elapsed.current = 0;
    void bridge.keepAwake(true);

    const frame = (now: number) => {
      const dt = Math.min(100, now - last) / 1000;
      last = now;
      if (!pausedRef.current && !finished) elapsed.current += dt;
      const st = breathStateAt(p, elapsed.current);

      // Finish on a completed out-breath once the time is up, never mid-breath.
      if (!finished && elapsed.current >= seconds && st.phaseIndex === 0 && st.progress < 0.1) {
        finished = true;
        live.current.onDone?.();
      }

      const key = st.breaths * p.phases.length + st.phaseIndex;
      if (key !== phaseSeen && !finished) {
        phaseSeen = key;
        if (live.current.sound) audio.breathCue(st.phase.kind, live.current.volume);
      }

      if (orbRef.current) {
        const fill = finished ? 0 : st.fill;
        orbRef.current.style.transform = `scale(${(0.5 + 0.5 * fill).toFixed(4)})`;
      }
      setView((v) => {
        const next = finished
          ? { label: 'Breathe normally', hint: 'Notice how you feel', count: 0, left: 0, done: true }
          : { label: st.phase.label, hint: st.phase.hint, count: st.secondsLeft, left: seconds - elapsed.current, done: false };
        return v.label === next.label && v.count === next.count && Math.ceil(v.left) === Math.ceil(next.left) && v.done === next.done
          ? v
          : next;
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      void bridge.keepAwake(false);
    };
  }, [p, seconds]);

  return (
    <div className={`breath ${compact ? 'compact' : ''}`}>
      <div className="breath-ring">
        <div className="breath-orb" ref={orbRef} />
        <div className="breath-text" aria-live="polite">
          <strong>{t(view.label)}</strong>
          {!view.done && <span className="breath-count">{view.count}</span>}
          <span className="hint">{t(view.hint)}</span>
        </div>
      </div>
      {!compact && !view.done && (
        <div className="breath-foot">
          <button className="btn ghost" onClick={() => setPaused(!paused)}>
            <Icon name={paused ? 'play' : 'pause'} /> {paused ? t('Resume') : t('Pause')}
          </button>
          <span className="hint">{t('{time} left', { time: clock(view.left) })}</span>
        </div>
      )}
    </div>
  );
}
