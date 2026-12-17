import { useEffect } from 'react';
import { audio } from '../lib/audio';
import { t } from '../lib/i18n';
import { BreathPacer } from './BreathPacer';
import { Icon } from './Icon';
import { Rich } from './Rich';

const SUPPORT_LINES = [
  '**In immediate danger, or thinking about ending your life:** call your local emergency number now, or go to the nearest emergency department.',
  '**To talk to someone today:** search `findahelpline.com` on your phone for free crisis lines in your country and language.',
  '**Tell one person you trust** how you are feeling. You do not have to explain it well.',
  '**For anxiety that keeps coming back, or anything linked to trauma:** see a doctor or a licensed mental-health professional. Trained EMDR therapists are listed by EMDRIA (`emdria.org`) and EMDR Europe (`emdr-europe.org`).',
];

const GROUND_STEPS = [
  'Press both feet into the floor. Feel the chair holding you.',
  'Look around slowly and name five things you can see.',
  'Touch something near you. Notice its temperature and texture.',
  'Say today’s date and where you are, out loud if you can.',
  'Breathe out longer than you breathe in. Follow the circle.',
];

/** Where to turn when self-help is not enough. No links: the app never opens the network. */
export function SupportInfo() {
  return (
    <div className="support">
      <h3>
        <Icon name="heart" /> {t('If you need more than this app')}
      </h3>
      <ul>
        {SUPPORT_LINES.map((line) => (
          <li key={line}>
            <Rich text={t(line)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Shown the moment someone presses Stop & ground. All stimulation is already off;
 * this brings attention back to the room and offers a slow exhale.
 */
export function GroundingOverlay({ onClose, onSupport }: { onClose(): void; onSupport(): void }) {
  useEffect(() => {
    audio.silence();
  }, []);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="ground-title">
      <div className="overlay-card ground">
        <div>
          <h2 id="ground-title">
            <Icon name="anchor" size={22} /> {t('You stopped. Good call.')}
          </h2>
          <p className="lead">{t('Everything is off. There is nothing you need to do with what came up. Come back to the room.')}</p>
          <ol className="ground-steps">
            {GROUND_STEPS.map((line) => (
              <li key={line}>{t(line)}</li>
            ))}
          </ol>
          <div className="row">
            <button className="btn primary" onClick={onClose} autoFocus>
              <Icon name="check" /> {t('I feel steadier')}
            </button>
            <button className="btn" onClick={onSupport}>
              {t('I need more support')}
            </button>
          </div>
        </div>
        <BreathPacer pattern="long-exhale" seconds={600} sound={false} volume={0} compact />
      </div>
    </div>
  );
}

export function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose(): void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="overlay-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="btn ghost icon" onClick={onClose} aria-label={t('Close')}>
            <Icon name="x" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
