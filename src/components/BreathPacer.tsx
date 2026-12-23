import { useEffect, useRef, useState } from 'react';
import { audio } from '../lib/audio';
import { BREATH_PATTERNS, breathStateAt, type BreathPattern } from '../lib/breath';
import { bridge } from '../lib/bridge';
import { Track, type Guide } from '../lib/guided';
import { Icon } from './Icon';
import { t } from '../lib/i18n';

interface Props {
  pattern: BreathPattern['id'];
  seconds: number;
  /** soft rising / falling tone at each phase, so it works with eyes closed */
  sound: boolean;
  volume: number;
  compact?: boolean;
  /** recorded voice and music, where the exercise has them */
  guide?: Guide | null;
  voiceOn?: boolean;
  musicOn?: boolean;
  onVoice?(on: boolean): void;
  onMusic?(on: boolean): void;
  /** hold everything still, for example while another screen lies on top */
  held?: boolean;
  onDone?(): void;
}

/** Default volume (half) plays the recordings as they were mixed. */
const recordingVolume = (volume: number) => Math.max(0, Math.min(1, volume * 2));
/** The breath tones step back when a voice or music is playing. */
const CUE_UNDER_GUIDE = 0.25;

function clock(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** A circle that grows as you breathe in and shrinks as you breathe out. */
export function BreathPacer({ pattern, seconds, sound, volume, compact, onDone, guide = null, voiceOn = false, musicOn = false, onVoice, onMusic, held = false }: Props) {
  const p = BREATH_PATTERNS[pattern];
  const orbRef = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const live = useRef({ sound, volume, onDone });
  live.current = { sound, volume, onDone };
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused || held;
  const [blocked, setBlocked] = useState({ voice: false, music: false });
  const voice = useRef<Track | null>(null);
  const music = useRef<Track | null>(null);
  const hasVoice = !!guide?.voice;
  const voiceShown = voiceOn && hasVoice && !blocked.voice;
  const musicShown = musicOn && !!guide && !blocked.music;
  const [view, setView] = useState({ label: p.phases[0]!.label, hint: p.phases[0]!.hint, count: 0, left: seconds, done: false, welcome: false });

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let phaseSeen = -1;
    let finished = false;
    const level = recordingVolume(live.current.volume);
    const v = guide?.voice ? new Track(guide.voice, level, () => setBlocked((b) => ({ ...b, voice: true }))) : null;
    const m = guide ? new Track(guide.music, level, () => setBlocked((b) => ({ ...b, music: true }))) : null;
    voice.current = v;
    music.current = m;
    // With a voice, the clock starts below zero: the welcome comes before the first breath.
    elapsed.current = v && voiceOn ? -v.lead : 0;
    if (v && voiceOn) v.start(elapsed.current);
    if (m && musicOn) m.start(elapsed.current);
    void bridge.keepAwake(true);

    const frame = (now: number) => {
      const dt = Math.min(100, now - last) / 1000;
      last = now;
      v?.setPaused(pausedRef.current);
      m?.setPaused(pausedRef.current);
      if (!pausedRef.current && !finished) {
        // The voice leads and the picture follows it, so the words always fall on the right breath.
        const at = v?.active ? v.position() : null;
        if (at === null) {
          if (!v?.active) elapsed.current = Math.max(0, elapsed.current + dt); // no voice, so no welcome to wait for
        } else {
          elapsed.current += dt;
          if (Math.abs(at - elapsed.current) > 0.2) elapsed.current = Math.min(at, seconds);
        }
        m?.follow(elapsed.current);
      }
      const st = breathStateAt(p, elapsed.current);

      // Finish on a completed out-breath once the time is up, never mid-breath.
      if (!finished && elapsed.current >= seconds && st.phaseIndex === 0 && st.progress < 0.1) {
        finished = true;
        live.current.onDone?.();
      }

      const key = st.breaths * p.phases.length + st.phaseIndex;
      const welcome = elapsed.current < 0;
      if (key !== phaseSeen && !finished && !welcome) {
        phaseSeen = key;
        if (live.current.sound) audio.breathCue(st.phase.kind, live.current.volume * (v?.active || m?.active ? CUE_UNDER_GUIDE : 1));
      }

      if (orbRef.current) {
        const fill = finished ? 0 : st.fill;
        orbRef.current.style.transform = `scale(${(0.5 + 0.5 * fill).toFixed(4)})`;
      }
      setView((v) => {
        const next = finished
          ? { label: 'Breathe normally', hint: 'Notice how you feel', count: 0, left: 0, done: true, welcome: false }
          : welcome
            ? { label: 'A quiet moment', hint: 'The breathing starts shortly', count: 0, left: seconds, done: false, welcome }
            : { label: st.phase.label, hint: st.phase.hint, count: st.secondsLeft, left: seconds - elapsed.current, done: false, welcome };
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
      v?.stop();
      m?.stop();
      voice.current = null;
      music.current = null;
    };
    // The on/off choices are read once here; after that the buttons act on the recordings directly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p, seconds, guide?.voice, guide?.music]);

  useEffect(() => {
    voice.current?.setVolume(recordingVolume(volume));
    music.current?.setVolume(recordingVolume(volume));
  }, [volume]);

  const begin = () => {
    elapsed.current = 0;
    voice.current?.seek(0);
    music.current?.seek(0);
  };
  const toggleVoice = () => {
    const on = !voiceShown;
    setBlocked((b) => ({ ...b, voice: false }));
    if (on) voice.current?.start(elapsed.current);
    else {
      voice.current?.mute();
      if (elapsed.current < 0) begin();
    }
    onVoice?.(on);
  };
  const toggleMusic = () => {
    const on = !musicShown;
    setBlocked((b) => ({ ...b, music: false }));
    if (on) music.current?.start(elapsed.current);
    else music.current?.mute();
    onMusic?.(on);
  };

  return (
    <div className={`breath ${compact ? 'compact' : ''}`}>
      <div className="breath-ring">
        <div className="breath-orb" ref={orbRef} />
        <div className="breath-text" aria-live="polite">
          <strong>{t(view.label)}</strong>
          {!view.done && !view.welcome && <span className="breath-count">{view.count}</span>}
          <span className="hint">{t(view.hint)}</span>
        </div>
      </div>
      {!compact && !view.done && (
        <div className="breath-foot">
          <button className="btn ghost" onClick={() => setPaused(!paused)}>
            <Icon name={paused ? 'play' : 'pause'} /> {paused ? t('Resume') : t('Pause')}
          </button>
          {view.welcome ? (
            <button className="btn ghost" onClick={begin}>
              {t('Skip the welcome')}
            </button>
          ) : (
            <span className="hint">{t('{time} left', { time: clock(view.left) })}</span>
          )}
        </div>
      )}
      {!compact && guide && (
        <div className="breath-guide">
          {hasVoice && (
            <button className={`btn ${voiceShown ? 'on' : ''}`} onClick={toggleVoice}>
              <Icon name="voice" /> {voiceShown ? t('Voice: on') : t('Voice: off')}
            </button>
          )}
          <button className={`btn ${musicShown ? 'on' : ''}`} onClick={toggleMusic}>
            <Icon name="music" /> {musicShown ? t('Music: on') : t('Music: off')}
          </button>
        </div>
      )}
    </div>
  );
}
