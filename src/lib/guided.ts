import musicSrc from '../assets/audio/box-music.mp3';
import voiceAr from '../assets/audio/box-voice-ar.mp3';
import voiceEn from '../assets/audio/box-voice-en.mp3';
import type { BreathPattern } from './breath';
import type { Lang } from './i18n';

/**
 * Recorded guidance for paced breathing: a voice and calm music, in separate files so each can be switched off.
 * Made by scripts/guide-audio/make.py. Every other sound in the app is synthesised (see audio.ts).
 */
export interface Recording {
  src: string;
  /** seconds in the file before the first breath: the welcome, for a voice */
  lead: number;
}

export interface Guide {
  music: Recording;
  /** null where the voice does not exist in this language yet */
  voice: Recording | null;
}

/** How long the breathing in the recordings lasts. An exercise of another length gets no recordings. */
export const GUIDE_SECONDS = 240;

const BOX_MUSIC: Recording = { src: musicSrc, lead: 20 };
const BOX_VOICE: Partial<Record<Lang, Recording>> = {
  en: { src: voiceEn, lead: 17.45 },
  ar: { src: voiceAr, lead: 19.28 },
};

export function guideFor(pattern: BreathPattern['id'], seconds: number, lang: Lang): Guide | null {
  if (pattern !== 'box' || seconds !== GUIDE_SECONDS) return null;
  return { music: BOX_MUSIC, voice: BOX_VOICE[lang] ?? null };
}

const STALL_MS = 5000;

/**
 * One recording that follows the exercise clock, where 0 is the first breath. Nothing is downloaded until it is
 * first switched on. After that, off means muted: it keeps its place, and phones let it be heard again later.
 */
export class Track {
  private el: HTMLAudioElement | null = null;
  private stalledSince = 0;
  private seekedAt = 0;
  private on = false;
  private paused = false;
  /** it could not be loaded (for example with no connection), so the exercise goes on without it */
  failed = false;

  constructor(
    private rec: Recording,
    private volume: number,
    private onBlocked: () => void,
  ) {}

  get active(): boolean {
    return this.on && !this.failed;
  }

  get lead(): number {
    return this.rec.lead;
  }

  start(at: number): void {
    this.on = true;
    this.stalledSince = 0;
    if (this.failed) {
      this.failed = false; // asked for again: give it another try
      this.drop();
    }
    if (!this.el) {
      const el = new Audio();
      el.preload = 'auto';
      el.volume = this.volume;
      el.onerror = () => {
        if (this.el === el) this.failed = true;
      };
      el.onloadedmetadata = () => this.follow(at, true);
      el.src = this.rec.src;
      this.el = el;
    }
    this.el.muted = false;
    this.seek(at);
    if (!this.paused) this.play();
  }

  mute(): void {
    this.on = false;
    if (this.el) this.el.muted = true;
  }

  setVolume(volume: number): void {
    this.volume = volume;
    if (this.el) this.el.volume = volume;
  }

  setPaused(paused: boolean): void {
    if (this.paused === paused) return;
    this.paused = paused;
    if (!this.el || this.failed) return;
    if (paused) this.el.pause();
    else if (!this.el.ended) this.play();
  }

  seek(at: number): void {
    if (!this.el) return;
    const to = Math.max(0, at + this.rec.lead);
    if (Math.abs(this.el.currentTime - to) > 0.05) this.el.currentTime = to;
    this.seekedAt = performance.now();
  }

  /** Bring the recording back in step with the clock if it has slipped. */
  follow(at: number, now = false): void {
    const el = this.el;
    if (!el || this.failed || el.ended || el.seeking) return;
    if (Math.abs(el.currentTime - at - this.rec.lead) < 0.3) return;
    if (now || (el.readyState >= 3 && performance.now() - this.seekedAt > 3000)) this.seek(at);
  }

  /** Where the recording is on the exercise clock; null while it is still loading. Gives up after a few seconds. */
  position(): number | null {
    const el = this.el;
    if (!el) return null;
    if (el.readyState >= 3 && !el.seeking && !el.paused) {
      this.stalledSince = 0;
      return el.currentTime - this.rec.lead;
    }
    const now = performance.now();
    this.stalledSince ||= now;
    if (now - this.stalledSince > STALL_MS) {
      this.failed = true;
      el.pause();
    }
    return null;
  }

  /** Fade away and let go of the file. */
  stop(): void {
    this.on = false;
    const el = this.el;
    this.el = null;
    if (!el) return;
    const from = el.volume;
    let left = 8;
    const timer = window.setInterval(() => {
      left -= 1;
      el.volume = (from * left) / 8;
      if (left > 0) return;
      window.clearInterval(timer);
      release(el);
    }, 50);
  }

  private drop(): void {
    if (this.el) release(this.el);
    this.el = null;
  }

  private play(): void {
    const el = this.el!;
    el.play().catch((e: unknown) => {
      if (this.el !== el) return;
      // Browsers may refuse sound that no tap asked for: show it as off, so that a tap turns it on.
      if (e instanceof DOMException && e.name === 'NotAllowedError') {
        this.on = false;
        el.muted = true;
        this.onBlocked();
      } else if (!(e instanceof DOMException && e.name === 'AbortError')) this.failed = true;
    });
  }
}

function release(el: HTMLAudioElement): void {
  el.onerror = null;
  el.onloadedmetadata = null;
  el.pause();
  el.removeAttribute('src');
  el.load();
}
