import { useCallback, useEffect, useRef, useState } from 'react';
import type { Go } from '../App';
import { BlsStage, type BlsStageHandle } from '../components/BlsStage';
import { BreathPacer } from '../components/BreathPacer';
import { ShareButton } from '../components/ShareButton';
import { Icon } from '../components/Icon';
import { Sud } from '../components/Sud';
import { GroundingOverlay, Modal, SupportInfo } from '../components/Support';
import { exerciseById, fill, SENSES, type Step } from '../content/exercises';
import { audio } from '../lib/audio';
import { guideFor } from '../lib/guided';
import { bridge } from '../lib/bridge';
import { addSession, newId, update, useData } from '../lib/store';
import { SELF_GUIDED_MAX_HZ, type BlsLook, type Resources, type Settings } from '../lib/types';
import { getLang, t } from '../lib/i18n';

type Phase = 'before' | 'steps' | 'after' | 'summary';

/** Runs one guided exercise: check in, step through, check out, save. */
export function Runner({ id, go }: { id: string; go: Go }) {
  const ex = exerciseById(id);
  const data = useData();
  const [phase, setPhase] = useState<Phase>('before');
  const [index, setIndex] = useState(0);
  const [before, setBefore] = useState<number | null>(null);
  const [after, setAfter] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [completed, setCompleted] = useState(false);
  const [grounding, setGrounding] = useState(false);
  const [support, setSupport] = useState(false);
  const startedAt = useRef(new Date());
  const sets = useRef(0);
  const stage = useRef<BlsStageHandle>(null);

  const stopAndGround = useCallback(() => {
    stage.current?.pause();
    audio.silence();
    void bridge.setFullscreen(false);
    setGrounding(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase === 'steps' && !grounding && !support) stopAndGround();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, grounding, support, stopAndGround]);

  if (!ex) return null;

  const next = () => {
    if (index + 1 < ex.steps.length) setIndex(index + 1);
    else {
      setCompleted(true);
      setPhase('after');
    }
  };

  const save = () => {
    addSession({
      id: newId(),
      kind: ex.id,
      title: ex.title,
      startedAt: startedAt.current.toISOString(),
      durationSec: Math.round((Date.now() - startedAt.current.getTime()) / 1000),
      sudBefore: before,
      sudAfter: after,
      sets: sets.current,
      completed,
      note: note.trim(),
    });
    setPhase('summary');
  };

  const worse = after !== null && (after >= 7 || (before !== null && after > before));

  return (
    <div className={`runner ${data.settings.largeText ? 'large-text' : ''}`}>
      <header className="runner-top">
        <button className="btn ghost" onClick={() => (phase === 'steps' ? setPhase('after') : go({ name: 'exercises' }))}>
          <Icon name="x" /> {phase === 'steps' ? t('End early') : t('Close')}
        </button>
        <div className="runner-title">
          <strong>{ex.title}</strong>
          {phase === 'steps' && (
            <div className="dots" aria-label={t('Step {n} of {m}', { n: index + 1, m: ex.steps.length })}>
              {ex.steps.map((_, i) => (
                <span key={i} className={i < index ? 'done' : i === index ? 'on' : ''} />
              ))}
            </div>
          )}
        </div>
        {phase === 'steps' ? (
          <button className="btn warn" onClick={stopAndGround} title={t('Esc')}>
            <Icon name="anchor" />{' '}{t('Stop & ground')}
          </button>
        ) : (
          <span className="runner-spacer" />
        )}
      </header>

      {phase === 'before' && (
        <div className="runner-card">
          <h1>{ex.title}</h1>
          <p className="lead">{ex.goodFor}</p>
          <p className="hint">{t('About {n} minutes. Sit comfortably, about an arm’s length from the screen. Headphones help.', { n: ex.minutes })}</p>
          <Sud value={before} onChange={setBefore} />
          {before !== null && before >= 7 && ex.category === 'resource' && (
            <p className="callout">
              {t('That is high. Imagery works best when you are a little steadier. Try one of these first:')}{' '}
              <button className="link" onClick={() => go({ name: 'run', id: 'grounding' })}>
                {t('grounding')}
              </button>{' '}
              {t('or')}{' '}
              <button className="link" onClick={() => go({ name: 'run', id: 'breath-sigh' })}>
                {t('cyclic sighing')}
              </button>{' '}
            </p>
          )}
          <div className="row end">
            <button
              className="btn primary big"
              onClick={() => {
                startedAt.current = new Date();
                setPhase('steps');
              }}
            >
              {before === null ? t('Skip and begin') : t('Begin')} <Icon name="arrow" />
            </button>
          </div>
        </div>
      )}

      {phase === 'steps' && (
        <StepView
          key={index}
          step={ex.steps[index]!}
          resources={data.resources}
          look={data.settings.look}
          guideOn={data.settings.guide}
          held={grounding}
          last={index === ex.steps.length - 1}
          stageRef={stage}
          onSet={() => (sets.current += 1)}
          onNext={next}
          onStop={stopAndGround}
        />
      )}

      {phase === 'after' && (
        <div className="runner-card">
          <h1>{completed ? t('Nicely done.') : t('Checking in')}</h1>
          <Sud value={after} onChange={setAfter} label={t('How distressed do you feel now?')} />
          <label className="field">
            <span className="field-label">{t('Anything you want to remember? (optional, stays on {place})', { place: t(bridge.place) })}</span>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={1000} />
          </label>
          <div className="row end">
            <button className="btn primary big" onClick={save}>
              {t('Save')}{' '}<Icon name="check" />
            </button>
          </div>
        </div>
      )}

      {phase === 'summary' && (
        <div className="runner-card">
          <h1>{t('Saved')}</h1>
          {before !== null && after !== null ? (
            <p className="lead">
              {after < before && t('Your distress went from {a} to {b}.', { a: before, b: after })}
              {after === before && t('Your distress stayed at {b}. That happens; the effect often builds with practice.', { b: after })}
              {after > before && t('Your distress went from {a} up to {b}.', { a: before, b: after })}
            </p>
          ) : (
            <p className="lead">{t('Rating before and after helps you see what works for you.')}</p>
          )}
          {worse && (
            <>
              <p className="callout">
                {t('If you feel worse than when you started, be gentle with yourself and do not push on. Ground yourself, do something ordinary and physical, and consider talking this through with a professional.')}
              </p>
              <SupportInfo />
            </>
          )}
          {!worse && (
            <p className="share-note">
              {t('If this helped, someone you know might need it too.')} <ShareButton className="link" label={t('Share Calmtide')} />
            </p>
          )}
          <div className="row end">
            {worse && id !== 'grounding' && (
              <button className="btn" onClick={() => go({ name: 'run', id: 'grounding' })}>
                <Icon name="anchor" />{' '}{t('Ground now')}
              </button>
            )}
            <button className="btn primary" onClick={() => go({ name: 'home' })}>
              {t('Done')}
            </button>
          </div>
        </div>
      )}

      {grounding && (
        <GroundingOverlay
          onClose={() => {
            setGrounding(false);
            setPhase('after');
          }}
          onSupport={() => setSupport(true)}
        />
      )}
      {support && (
        <Modal title={t('Support')} onClose={() => setSupport(false)}>
          <SupportInfo />
        </Modal>
      )}
    </div>
  );
}

/* ---------- one step ---------- */

interface StepProps {
  step: Step;
  resources: Resources;
  look: BlsLook;
  guideOn: Settings['guide'];
  /** the grounding screen is on top */
  held: boolean;
  last: boolean;
  stageRef: React.RefObject<BlsStageHandle | null>;
  onSet(): void;
  onNext(): void;
  onStop(): void;
}

function StepView({ step, resources, look, guideOn, held, last, stageRef, onSet, onNext, onStop }: StepProps) {
  const f = (s: string) => fill(s, resources);
  const nextLabel = last ? t('Finish') : t('Continue');
  const [done, setDone] = useState(false);
  const [hz, setHz] = useState(step.kind === 'bls' ? step.speedHz : 0.5);

  const head = (
    <div className="step-head">
      <h1>{f(step.title)}</h1>
      {step.body.map((p, i) => (
        <p key={i}>{f(p)}</p>
      ))}
    </div>
  );

  const nextBtn = (primary: boolean, label = nextLabel) => (
    <button className={`btn ${primary ? 'primary' : ''}`} onClick={onNext}>
      {label} <Icon name="arrow" />
    </button>
  );

  switch (step.kind) {
    case 'read':
      return (
        <div className="runner-card">
          {head}
          <div className="row end">{nextBtn(true)}</div>
        </div>
      );

    case 'input':
      return (
        <div className="runner-card">
          {head}
          <input
            className="text-input"
            autoFocus
            value={resources[step.field]}
            placeholder={step.placeholder}
            maxLength={80}
            onChange={(e) => update((d) => ({ ...d, resources: { ...d.resources, [step.field]: e.target.value } }))}
            onKeyDown={(e) => e.key === 'Enter' && onNext()}
          />
          <div className="row end">{nextBtn(true)}</div>
        </div>
      );

    case 'pause':
      return (
        <div className="runner-card">
          {head}
          <Countdown seconds={step.seconds} sound={look.audio ? look.volume : 0} onDone={() => setDone(true)} />
          <div className="row end">{nextBtn(done, done ? nextLabel : t('Continue when ready'))}</div>
        </div>
      );

    case 'breath':
      return (
        <div className="runner-wide">
          {head}
          <BreathPacer
            pattern={step.pattern}
            seconds={step.seconds}
            sound={look.audio}
            volume={look.volume}
            guide={guideFor(step.pattern, step.seconds, getLang())}
            voiceOn={guideOn.voice ?? look.audio}
            musicOn={guideOn.music ?? look.audio}
            onVoice={(voice) => update((d) => ({ ...d, settings: { ...d.settings, guide: { ...d.settings.guide, voice } } }))}
            onMusic={(music) => update((d) => ({ ...d, settings: { ...d.settings, guide: { ...d.settings.guide, music } } }))}
            held={held}
            onDone={() => setDone(true)}
          />
          <div className="row end">{nextBtn(done, done ? nextLabel : t('Skip'))}</div>
        </div>
      );

    case 'senses':
      return <Senses head={head} nextLabel={nextLabel} onNext={onNext} />;

    case 'bls':
      return (
        <div className="runner-wide grow">
          {head}
          <BlsStage
            ref={stageRef}
            plan={{ speedHz: hz, passesPerSet: step.passes, sets: step.sets, restSec: 10, autoContinue: !!step.butterfly }}
            look={look}
            maxHz={SELF_GUIDED_MAX_HZ}
            butterfly={step.butterfly}
            restText={f(step.between)}
            idleText={step.butterfly ? t('Cross your arms over your chest. Start when you are ready.') : t('Keep your head still and let only your eyes move.')}
            onSpeedChange={setHz}
            onSetEnd={onSet}
            onDone={() => setDone(true)}
            onStop={onStop}
            extra={nextBtn(done, done ? nextLabel : t('Skip'))}
          />
        </div>
      );
  }
}

function Countdown({ seconds, sound, onDone }: { seconds: number; sound: number; onDone(): void }) {
  const [left, setLeft] = useState(seconds);
  const cb = useRef(onDone);
  cb.current = onDone;
  useEffect(() => {
    const end = Date.now() + seconds * 1000;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) {
        window.clearInterval(timer);
        audio.bell(sound);
        cb.current();
      }
    }, 250);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="countdown" role="timer" aria-label={t('{n} seconds left', { n: left })}>
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={r} className="countdown-track" />
        <circle
          cx="32"
          cy="32"
          r={r}
          className="countdown-fill"
          strokeDasharray={c}
          strokeDashoffset={c * (left / seconds)}
          transform="rotate(-90 32 32)"
        />
      </svg>
      <span>{left > 0 ? t('Take your time · {n}s', { n: left }) : t('Whenever you are ready')}</span>
    </div>
  );
}

function Senses({ head, nextLabel, onNext }: { head: React.ReactNode; nextLabel: string; onNext(): void }) {
  const [found, setFound] = useState<number[]>(SENSES.map(() => 0));
  const row = found.findIndex((n, i) => n < SENSES[i]!.count);
  const allDone = row === -1;
  return (
    <div className="runner-card">
      {head}
      <div className="senses">
        {SENSES.map((s, i) => (
          <div key={s.sense} className={`sense ${i === row ? 'on' : ''} ${found[i]! >= s.count ? 'done' : ''}`}>
            <div>
              <strong>
                {s.count} {t(s.sense)}
              </strong>
              <span className="hint">{t(s.hint)}</span>
            </div>
            <div className="sense-dots">
              {Array.from({ length: s.count }, (_, k) => (
                <button
                  key={k}
                  className={`sense-dot ${k < found[i]! ? 'on' : ''}`}
                  aria-label={t('{sense}: {k} of {n}', { sense: t(s.sense), k: k + 1, n: s.count })}
                  aria-pressed={k < found[i]!}
                  disabled={i !== row || k !== found[i]}
                  onClick={() => setFound(found.map((n, j) => (j === i ? n + 1 : n)))}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="row end">
        <button className={`btn ${allDone ? 'primary' : ''}`} onClick={onNext}>
          {allDone ? nextLabel : t('Skip')} <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
