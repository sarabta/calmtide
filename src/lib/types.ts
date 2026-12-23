import type { Lang } from './i18n';

export type PathKind = 'horizontal' | 'diagonal-up' | 'diagonal-down' | 'vertical' | 'arc' | 'infinity';
export type Easing = 'smooth' | 'linear';
export type ShapeKind = 'orb' | 'ring' | 'dot';
export type ToneKind = 'soft' | 'chime' | 'drop' | 'wood';
export type AudioMode = 'alternate' | 'glide';
export type AmbientKind = 'off' | 'ocean' | 'brown';
export type ThemeKind = 'dark' | 'light' | 'system';
export type Side = 'left' | 'right';

/** How the stimulation looks, sounds and feels. Timing lives in BlsPlan. */
export interface BlsLook {
  visual: boolean;
  audio: boolean;
  haptic: boolean;
  path: PathKind;
  easing: Easing;
  shape: ShapeKind;
  color: string;
  background: string;
  /** dot diameter in px */
  size: number;
  /** 0.4 – 1: how much of the window width the dot travels */
  travel: number;
  trail: boolean;
  tone: ToneKind;
  audioMode: AudioMode;
  /** 0 – 1 */
  volume: number;
  ambient: AmbientKind;
  /** 0 – 1 */
  ambientVolume: number;
}

/** Timing of a run of bilateral stimulation. One pass = left → right → left. */
export interface BlsPlan {
  /** full passes per second */
  speedHz: number;
  /** 0 = continuous, no sets */
  passesPerSet: number;
  /** 0 = keep offering sets until stopped */
  sets: number;
  /** seconds of rest between sets when autoContinue is on */
  restSec: number;
  /** false = wait for the person to start the next set */
  autoContinue: boolean;
}

export interface Settings {
  /** interface language; null = follow the browser */
  lang: Lang | null;
  theme: ThemeKind;
  look: BlsLook;
  /** recorded voice and music in breathing exercises; null = follow the Sound switch */
  guide: { voice: boolean | null; music: boolean | null };
  /** free-practice timing the person last used */
  freePlan: BlsPlan;
  /** clinician-session timing the person last used */
  clinicianPlan: BlsPlan;
  /** show guidance text in a larger size */
  largeText: boolean;
}

export interface SafetyProfile {
  /** epilepsy, seizures or sensitivity to moving / flashing light */
  photosensitive: boolean;
  /** trauma history, dissociation, or currently in crisis: reported during the self-check */
  needsSupport: boolean;
}

export interface Resources {
  calmPlace: string;
  cueWord: string;
  container: string;
  strength: string;
}

export interface SessionRecord {
  id: string;
  /** exercise id, 'free' or 'clinician' */
  kind: string;
  title: string;
  startedAt: string;
  durationSec: number;
  sudBefore: number | null;
  sudAfter: number | null;
  sets: number;
  completed: boolean;
  note: string;
  /** clinician sessions: readings taken between sets */
  readings?: { at: number; set: number; sud: number | null; voc: number | null; note: string }[];
}

export interface AppData {
  v: 1;
  onboardedAt: string | null;
  clinicianAck: boolean;
  safety: SafetyProfile;
  settings: Settings;
  resources: Resources;
  sessions: SessionRecord[];
}

export const SELF_GUIDED_MAX_HZ = 0.8;
export const CLINICIAN_MAX_HZ = 2;

export const CALM_PLAN: BlsPlan = { speedHz: 0.5, passesPerSet: 8, sets: 0, restSec: 10, autoContinue: true };
export const PROCESSING_PLAN: BlsPlan = { speedHz: 1.1, passesPerSet: 24, sets: 0, restSec: 0, autoContinue: false };

export const DEFAULT_LOOK: BlsLook = {
  visual: true,
  audio: true,
  haptic: false,
  path: 'horizontal',
  easing: 'smooth',
  shape: 'orb',
  color: '#7fd1c7',
  background: '#0d1218',
  size: 44,
  travel: 0.86,
  trail: false,
  tone: 'soft',
  audioMode: 'alternate',
  volume: 0.5,
  ambient: 'off',
  ambientVolume: 0.35,
};

export function defaultData(): AppData {
  return {
    v: 1,
    onboardedAt: null,
    clinicianAck: false,
    safety: { photosensitive: false, needsSupport: false },
    settings: {
      lang: null,
      theme: 'dark',
      look: { ...DEFAULT_LOOK },
      guide: { voice: null, music: null },
      freePlan: { ...CALM_PLAN },
      clinicianPlan: { ...PROCESSING_PLAN },
      largeText: false,
    },
    resources: { calmPlace: '', cueWord: '', container: '', strength: '' },
    sessions: [],
  };
}
