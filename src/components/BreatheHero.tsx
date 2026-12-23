import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BREATH_PATTERNS, breathStateAt } from '../lib/breath';
import { t } from '../lib/i18n';
import { motionOff, prefersStill, setMotion } from '../lib/motion';
import { Icon } from './Icon';
import { Scene } from './Scene';

const PATTERN = BREATH_PATTERNS['long-exhale'];
const BREATHS = 3;

type Phase = { state: 'idle' | 'done' } | { state: 'on'; label: string; count: number };

/**
 * The opening picture of the front page. The moon (the sun, in day view) is a button: tap it and it paces
 * three slow breaths, while the water rises and falls with them.
 */
export function BreatheHero({ nav, children }: { nav?: ReactNode; children: ReactNode }) {
  const orb = useRef<HTMLSpanElement>(null);
  const tide = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<Phase>({ state: 'idle' });
  const [still, setStill] = useState(motionOff);
  const on = view.state === 'on';

  useEffect(() => setMotion(!still), [still]);

  useEffect(() => {
    if (!on) return;
    const steady = prefersStill(); // words and numbers only
    let raf = 0;
    const from = performance.now();
    const frame = (now: number) => {
      const st = breathStateAt(PATTERN, (now - from) / 1000);
      if (st.breaths >= BREATHS) {
        setView({ state: 'done' });
        return;
      }
      if (!steady) {
        if (orb.current) orb.current.style.transform = `scale(${(0.82 + 0.36 * st.fill).toFixed(4)})`;
        if (tide.current) tide.current.style.transform = `translateY(${(-44 * st.fill).toFixed(2)}px)`;
      }
      setView((v) =>
        v.state === 'on' && v.label === st.phase.label && v.count === st.secondsLeft ? v : { state: 'on', label: st.phase.label, count: st.secondsLeft },
      );
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const moved = [orb.current, tide.current];
    return () => {
      cancelAnimationFrame(raf);
      for (const el of moved) if (el) el.style.transform = '';
    };
  }, [on]);

  return (
    <div className={`about-top ${on ? 'is-breathing' : ''}`}>
      <Scene tide={tide} boat />
      {nav}
      <section className="about-hero">
        {children}
        <div className="orb-wrap">
          <button
            className="orb"
            aria-label={on ? t('Stop') : t('Tap and take three slow breaths')}
            onClick={() => setView(on ? { state: 'idle' } : { state: 'on', label: PATTERN.phases[0]!.label, count: PATTERN.phases[0]!.seconds })}
          >
            <span className="orb-disc" ref={orb} />
            <span className="orb-text" aria-hidden="true">
              {view.state === 'on' ? (
                <>
                  <strong>{t(view.label)}</strong>
                  <b>{view.count}</b>
                </>
              ) : (
                <strong>{view.state === 'done' ? t('Once more?') : t('Breathe')}</strong>
              )}
            </span>
          </button>
          <p className="orb-note" aria-live="polite">
            {view.state === 'on' ? (
              <span className="sr-only">{t(view.label)}</span>
            ) : view.state === 'done' ? (
              t('Three slow breaths. That is a good start.')
            ) : (
              t('Tap and take three slow breaths')
            )}
          </p>
        </div>
      </section>
      {!prefersStill() && (
        <button className="motion-toggle" onClick={() => setStill(!still)}>
          <Icon name={still ? 'play' : 'pause'} size={14} /> {still ? t('Move the water') : t('Keep the water still')}
        </button>
      )}
    </div>
  );
}
