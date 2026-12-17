import { useEffect } from 'react';
import { audio } from '../lib/audio';
import { BreathPacer } from './BreathPacer';
import { Icon } from './Icon';

/** Where to turn when self-help is not enough. No links: the app never opens the network. */
export function SupportInfo() {
  return (
    <div className="support">
      <h3>
        <Icon name="heart" /> If you need more than this app
      </h3>
      <ul>
        <li>
          <strong>In immediate danger, or thinking about ending your life:</strong> call your local emergency number now, or go to
          the nearest emergency department.
        </li>
        <li>
          <strong>To talk to someone today:</strong> search <span className="mono">findahelpline.com</span> on your phone for free
          crisis lines in your country and language.
        </li>
        <li>
          <strong>Tell one person you trust</strong> how you are feeling. You do not have to explain it well.
        </li>
        <li>
          <strong>For anxiety that keeps coming back, or anything linked to trauma:</strong> see a doctor or a licensed mental-health
          professional. Trained EMDR therapists are listed by EMDRIA (<span className="mono">emdria.org</span>) and EMDR Europe (
          <span className="mono">emdr-europe.org</span>).
        </li>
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
            <Icon name="anchor" size={22} /> You stopped. Good call.
          </h2>
          <p className="lead">Everything is off. There is nothing you need to do with what came up. Come back to the room.</p>
          <ol className="ground-steps">
            <li>Press both feet into the floor. Feel the chair holding you.</li>
            <li>Look around slowly and name five things you can see.</li>
            <li>Touch something near you. Notice its temperature and texture.</li>
            <li>Say today’s date and where you are, out loud if you can.</li>
            <li>Breathe out longer than you breathe in. Follow the circle.</li>
          </ol>
          <div className="row">
            <button className="btn primary" onClick={onClose} autoFocus>
              <Icon name="check" /> I feel steadier
            </button>
            <button className="btn" onClick={onSupport}>
              I need more support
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
          <button className="btn ghost icon" onClick={onClose} aria-label="Close">
            <Icon name="x" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
