import { useCallback, useEffect, useRef, useState } from 'react';
import type { Go } from '../App';
import { BlsStage, type BlsStageHandle } from '../components/BlsStage';
import { Icon } from '../components/Icon';
import { Rich } from '../components/Rich';
import { LookPanel, Range, Toggle } from '../components/LookPanel';
import { Sud, Voc } from '../components/Sud';
import { GroundingOverlay, Modal, SupportInfo } from '../components/Support';
import { fill } from '../content/exercises';
import { audio } from '../lib/audio';
import { setSeconds } from '../lib/bls';
import { bridge } from '../lib/bridge';
import { addSession, newId, update, useData } from '../lib/store';
import { t } from '../lib/i18n';
import {
  CALM_PLAN,
  CLINICIAN_MAX_HZ,
  PROCESSING_PLAN,
  SELF_GUIDED_MAX_HZ,
  type BlsLook,
  type BlsPlan,
  type SessionRecord,
} from '../lib/types';

type Mode = 'self' | 'clinician';
type Reading = NonNullable<SessionRecord['readings']>[number];

/**
 * Open-ended bilateral stimulation.
 *  - self: slow, short sets only, for pairing with something calm.
 *  - clinician: the full range, with SUD / VoC logging, for use in a session led by a trained EMDR therapist.
 */
export function Practice({ mode, go }: { mode: Mode; go: Go }) {
  const data = useData();
  const clinician = mode === 'clinician';
  const plan = clinician ? data.settings.clinicianPlan : data.settings.freePlan;
  const look = data.settings.look;
  const maxHz = clinician ? CLINICIAN_MAX_HZ : SELF_GUIDED_MAX_HZ;

  const [started, setStarted] = useState(clinician);
  const [before, setBefore] = useState<number | null>(null);
  const [tab, setTab] = useState<'timing' | 'look' | 'log'>('timing');
  const [ending, setEnding] = useState(false);
  const [after, setAfter] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [grounding, setGrounding] = useState(false);
  const [support, setSupport] = useState(false);
  const [readings, setReadings] = useState<Reading[]>([]);
  const [sud, setSud] = useState<number | null>(null);
  const [voc, setVoc] = useState<number | null>(null);
  const [readingNote, setReadingNote] = useState('');
  const startedAt = useRef(new Date());
  const stage = useRef<BlsStageHandle>(null);

  const setPlan = (p: BlsPlan) =>
    update((d) => ({ ...d, settings: { ...d.settings, [clinician ? 'clinicianPlan' : 'freePlan']: p } }));
  const setLook = (l: BlsLook) => update((d) => ({ ...d, settings: { ...d.settings, look: l } }));

  const stopAndGround = useCallback(() => {
    stage.current?.pause();
    audio.silence();
    void bridge.setFullscreen(false);
    setGrounding(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && started && !grounding && !support && !ending) stopAndGround();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [started, grounding, support, ending, stopAndGround]);

  const finish = () => {
    const sets = stage.current?.setsDone() ?? 0;
    const firstSud = readings.find((r) => r.sud !== null)?.sud ?? null;
    const lastSud = [...readings].reverse().find((r) => r.sud !== null)?.sud ?? null;
    addSession({
      id: newId(),
      kind: clinician ? 'clinician' : 'free',
      title: clinician ? t('Session with my therapist') : t('Free practice'),
      startedAt: startedAt.current.toISOString(),
      durationSec: Math.round((Date.now() - startedAt.current.getTime()) / 1000),
      sudBefore: clinician ? firstSud : before,
      sudAfter: clinician ? lastSud : after,
      sets,
      completed: true,
      note: note.trim(),
      ...(clinician ? { readings } : {}),
    });
    go({ name: 'progress' });
  };

  /* ---------- gates ---------- */

  if (clinician && !data.clinicianAck) {
    return (
      <div className="page narrow">
        <h1>{t('With my therapist')}</h1>
        <p className="lead">
          {t('This screen offers the faster speeds and longer sets used for memory reprocessing in EMDR therapy, with a log for the ratings your therapist asks for between sets.')}
        </p>
        <p className="callout">
          {t('Reprocessing can bring up strong emotion and unexpected material. It is designed to be done with a trained EMDR clinician who prepares you first, watches how you respond and helps you close the session safely. Please do not use these settings on your own.')}
        </p>
        <p>{t('Typical use: you share your screen or sit together, and your therapist tells you when to start and stop each set.')}</p>
        <div className="row">
          <button className="btn primary" onClick={() => update((d) => ({ ...d, clinicianAck: true }))}>
            {t('I am using this in a session with a trained EMDR clinician')}
          </button>
          <button className="btn ghost" onClick={() => go({ name: 'free' })}>
            {t('Take me to free practice instead')}
          </button>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="page narrow">
        <h1>{t('Free practice')}</h1>
        <p className="lead">{t('Slow, short sets of left-right stimulation. Pair them with something that feels good.')}</p>
        <ul className="plain">
          <li>
            <Icon name="check" /> {t('Hold {place}, a good memory, or simply your breath.', { place: fill('{calmPlace}', data.resources) })}
          </li>
          <li>
            <Icon name="check" />{' '}{t('After each set, breathe and notice. Continue only while it stays pleasant or neutral.')}
          </li>
          <li>
            <Icon name="anchor" />
            <span>
              <Rich text={t('If something upsetting comes up, press `Esc` to stop and ground.')} />
            </span>
          </li>
        </ul>
        <Sud value={before} onChange={setBefore} />
        <div className="row end">
          <button
            className="btn primary big"
            onClick={() => {
              startedAt.current = new Date();
              setStarted(true);
            }}
          >
            {before === null ? t('Skip and begin') : t('Begin')} <Icon name="arrow" />
          </button>
        </div>
      </div>
    );
  }

  /* ---------- main ---------- */

  const secs = setSeconds(plan);

  return (
    <div className="practice">
      <div className="practice-main">
        <header className="practice-top">
          <div>
            <h1>{clinician ? t('With my therapist') : t('Free practice')}</h1>
            <span className="hint">
              {plan.passesPerSet > 0
                ? t('{n} passes at {hz} Hz · about {s} s a set', { n: plan.passesPerSet, hz: plan.speedHz.toFixed(2), s: Math.round(secs) })
                : t('Continuous at {hz} Hz', { hz: plan.speedHz.toFixed(2) })}
            </span>
          </div>
          <div className="row">
            <button className="btn warn" onClick={stopAndGround} title={t('Esc')}>
              <Icon name="anchor" />{' '}{t('Stop & ground')}
            </button>
            <button className="btn" onClick={() => (clinician ? finish() : setEnding(true))}>
              {t('End & save')}
            </button>
          </div>
        </header>
        <BlsStage
          ref={stage}
          plan={plan}
          look={look}
          maxHz={maxHz}
          idleText={clinician ? t('Start each set when your therapist says so.') : t('Bring something calm to mind, then start.')}
          restText={clinician ? t('Take a breath. What do you notice now?') : t('Take a breath. Notice what is there. Go on if it feels good.')}
          onSpeedChange={(hz) => setPlan({ ...plan, speedHz: hz })}
          onStop={stopAndGround}
        />
      </div>

      <aside className="practice-side">
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'timing'} className={tab === 'timing' ? 'on' : ''} onClick={() => setTab('timing')}>
            {t('Timing')}
          </button>
          <button role="tab" aria-selected={tab === 'look'} className={tab === 'look' ? 'on' : ''} onClick={() => setTab('look')}>
            {t('Look & sound')}
          </button>
          {clinician && (
            <button role="tab" aria-selected={tab === 'log'} className={tab === 'log' ? 'on' : ''} onClick={() => setTab('log')}>
              {t('Log')}{readings.length ? ` (${readings.length})` : ''}
            </button>
          )}
        </div>

        {tab === 'timing' && (
          <div className="panel-sections">
            <section>
              {clinician && (
                <div className="row wrap">
                  <button className="btn small" onClick={() => setPlan({ ...PROCESSING_PLAN })}>
                    {t('Reprocessing preset')}
                  </button>
                  <button className="btn small" onClick={() => setPlan({ ...CALM_PLAN, autoContinue: false })}>
                    {t('Resourcing preset')}
                  </button>
                </div>
              )}
              <Range
                label={t('Speed')}
                value={plan.speedHz}
                min={0.2}
                max={maxHz}
                step={0.05}
                format={(v) => t('{hz} Hz · {n} passes/min', { hz: v.toFixed(2), n: Math.round(v * 60) })}
                onChange={(v) => setPlan({ ...plan, speedHz: v })}
              />
              {clinician && (
                <Toggle
                  label={t('Continuous (no sets)')}
                  checked={plan.passesPerSet === 0}
                  onChange={(v) => setPlan({ ...plan, passesPerSet: v ? 0 : 24 })}
                />
              )}
              {plan.passesPerSet > 0 && (
                <Range
                  label={t('Passes per set')}
                  value={plan.passesPerSet}
                  min={4}
                  max={clinician ? 60 : 16}
                  step={1}
                  format={(v) => `${v}`}
                  onChange={(v) => setPlan({ ...plan, passesPerSet: v })}
                />
              )}
              <Toggle
                label={t('Start the next set automatically')}
                checked={plan.autoContinue}
                onChange={(v) => setPlan({ ...plan, autoContinue: v })}
              />
              {plan.autoContinue && (
                <Range
                  label={t('Rest between sets')}
                  value={plan.restSec}
                  min={5}
                  max={45}
                  step={1}
                  format={(v) => t('{n} s', { n: v })}
                  onChange={(v) => setPlan({ ...plan, restSec: v })}
                />
              )}
            </section>
            {!clinician && (
              <p className="hint">
                {t('Slow and short is deliberate. Calming and resource work uses gentle sets of roughly 4 to 12 passes; the fast, long sets used for reprocessing memories belong in therapy.')}
              </p>
            )}
          </div>
        )}

        {tab === 'look' && <LookPanel look={look} onChange={setLook} photosensitive={data.safety.photosensitive} />}

        {tab === 'log' && clinician && (
          <div className="panel-sections">
            <section>
              <Sud value={sud} onChange={setSud} label={t('Distress now (SUD)')} />
              <Voc value={voc} onChange={setVoc} />
              <label className="field">
                <span className="field-label">{t('What came up (optional)')}</span>
                <input className="text-input" value={readingNote} maxLength={200} onChange={(e) => setReadingNote(e.target.value)} />
              </label>
              <button
                className="btn primary"
                disabled={sud === null && voc === null && !readingNote.trim()}
                onClick={() => {
                  setReadings([
                    ...readings,
                    {
                      at: Math.round((Date.now() - startedAt.current.getTime()) / 1000),
                      set: stage.current?.setsDone() ?? 0,
                      sud,
                      voc,
                      note: readingNote.trim(),
                    },
                  ]);
                  setSud(null);
                  setVoc(null);
                  setReadingNote('');
                }}
              >
                {t('Add reading')}
              </button>
            </section>
            <section>
              <h4>{t('This session')}</h4>
              {readings.length === 0 && <p className="hint">{t('No readings yet.')}</p>}
              <ul className="readings">
                {readings.map((r, i) => (
                  <li key={i}>
                    <span className="mono">{t('after set')}{' '}{r.set}</span>
                    <span>
                      {r.sud !== null && `SUD ${r.sud}`} {r.voc !== null && `· VoC ${r.voc}`}
                    </span>
                    {r.note && <em>{r.note}</em>}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </aside>

      {ending && (
        <Modal title={t('How are you now?')} onClose={() => setEnding(false)}>
          <Sud value={after} onChange={setAfter} label={t('How distressed do you feel now?')} />
          <label className="field">
            <span className="field-label">{t('Note (optional)')}</span>
            <textarea value={note} rows={3} maxLength={1000} onChange={(e) => setNote(e.target.value)} />
          </label>
          {after !== null && (after >= 7 || (before !== null && after > before)) && (
            <p className="callout">{t('You are feeling worse than when you began. Ground yourself now, and see Learn & safety for support.')}</p>
          )}
          <div className="row end">
            <button className="btn primary" onClick={finish}>
              {t('Save')}{' '}<Icon name="check" />
            </button>
          </div>
        </Modal>
      )}
      {grounding && <GroundingOverlay onClose={() => setGrounding(false)} onSupport={() => setSupport(true)} />}
      {support && (
        <Modal title={t('Support')} onClose={() => setSupport(false)}>
          <SupportInfo />
        </Modal>
      )}
    </div>
  );
}
