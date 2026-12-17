import { useState } from 'react';
import { bridge } from '../lib/bridge';
import { update } from '../lib/store';
import { Icon } from './Icon';

/** First-run: what this is, what it is not, and a short self-check that shapes the defaults. */
export function Onboarding({ startPage = 0 }: { startPage?: number }) {
  const [page, setPage] = useState(startPage);
  const [photosensitive, setPhotosensitive] = useState(false);
  const [needsSupport, setNeedsSupport] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const finish = () =>
    update((d) => ({
      ...d,
      onboardedAt: new Date().toISOString(),
      safety: { photosensitive, needsSupport },
      settings: {
        ...d.settings,
        // With a seizure or light-sensitivity history, start with no moving visual target.
        look: photosensitive ? { ...d.settings.look, visual: false, audio: true } : d.settings.look,
      },
    }));

  return (
    <div className="onboard">
      <div className="onboard-card">
        <div className="onboard-dots" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className={i === page ? 'on' : ''} />
          ))}
        </div>

        {page === 0 && (
          <>
            <h1>Calmtide</h1>
            <p className="lead">
              Slow left-right stimulation, calming imagery and paced breathing, drawn from the stabilisation exercises EMDR therapists
              teach their clients.
            </p>
            <ul className="plain">
              <li>
                <Icon name="sway" /> A slow moving dot, stereo tones or self-tapping, paired with something calm.
              </li>
              <li>
                <Icon name="wind" /> Breathing and grounding for when anxiety spikes.
              </li>
              <li>
                <Icon name="lock" /> Private. Works offline. Nothing leaves {bridge.place}.
              </li>
              <li>
                <Icon name="heart" /> Free for everyone. No subscription, no account, no adverts.
              </li>
            </ul>
            <div className="row end">
              <button className="btn primary" onClick={() => setPage(1)} autoFocus>
                Continue <Icon name="arrow" />
              </button>
            </div>
          </>
        )}

        {page === 1 && (
          <>
            <h1>What this is, and is not</h1>
            <p>
              EMDR therapy is an eight-phase treatment delivered by a trained clinician. Its strongest evidence is for post-traumatic
              stress; for anxiety the research is promising but less certain.
            </p>
            <p>
              <strong>This app is not EMDR therapy.</strong> It offers the calming and resource-building parts only. It never asks you
              to bring up a distressing memory, and you should not use it to work through trauma on your own. That work belongs with a
              therapist.
            </p>
            <p>
              One rule runs through every exercise: <strong>if something upsetting comes up, stop.</strong> The{' '}
              <span className="kbd">Stop &amp; ground</span> button (or <span className="kbd">Esc</span>) is always there.
            </p>
            <div className="row between">
              <button className="btn ghost" onClick={() => setPage(0)}>
                <Icon name="back" /> Back
              </button>
              <button className="btn primary" onClick={() => setPage(2)} autoFocus>
                Continue <Icon name="arrow" />
              </button>
            </div>
          </>
        )}

        {page === 2 && (
          <>
            <h1>A quick self-check</h1>
            <p className="hint">Tick anything that applies. It stays on {bridge.place} and only changes the app’s defaults.</p>
            <label className="check">
              <input type="checkbox" checked={photosensitive} onChange={(e) => setPhotosensitive(e.target.checked)} />
              <span>
                I have epilepsy or a history of seizures, or moving lights give me migraines or dizziness.
                {photosensitive && (
                  <em>The moving dot will start switched off. You can use sound and self-tapping instead. Check with your doctor first.</em>
                )}
              </span>
            </label>
            <label className="check">
              <input type="checkbox" checked={needsSupport} onChange={(e) => setNeedsSupport(e.target.checked)} />
              <span>
                I live with trauma that still intrudes (flashbacks, nightmares), I sometimes “space out” or lose time, or I am in a
                crisis right now.
                {needsSupport && (
                  <em>
                    Please use this alongside a professional, not instead of one. Start with grounding and breathing, keep sessions
                    short, and stop at the first sign of distress. Support options are under Learn &amp; safety.
                  </em>
                )}
              </span>
            </label>
            <label className="check">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
              <span>I understand this is a self-care tool, not medical care or therapy, and I will stop if I feel worse.</span>
            </label>
            <p className="hint">Tip: wear headphones. The left-right sound only works in stereo.</p>
            <div className="row between">
              <button className="btn ghost" onClick={() => setPage(1)}>
                <Icon name="back" /> Back
              </button>
              <button className="btn primary" disabled={!agreed} onClick={finish}>
                Begin <Icon name="arrow" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
