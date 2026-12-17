/** Paced-breathing patterns as pure data plus a pure "where are we now" function. */

export type BreathKind = 'in' | 'top-up' | 'hold' | 'out';

export interface BreathPhase {
  kind: BreathKind;
  label: string;
  hint: string;
  seconds: number;
  /** lung fill at the start and end of the phase, 0 – 1 */
  from: number;
  to: number;
}

export interface BreathPattern {
  id: 'coherent' | 'sigh' | 'box' | 'long-exhale' | '478';
  name: string;
  summary: string;
  phases: BreathPhase[];
}

export const BREATH_PATTERNS: Record<BreathPattern['id'], BreathPattern> = {
  coherent: {
    id: 'coherent',
    name: 'Coherent breathing',
    summary: 'Even, slow breaths at about 5½ a minute.',
    phases: [
      { kind: 'in', label: 'Breathe in', hint: 'through your nose', seconds: 5.5, from: 0, to: 1 },
      { kind: 'out', label: 'Breathe out', hint: 'slow and easy', seconds: 5.5, from: 1, to: 0 },
    ],
  },
  sigh: {
    id: 'sigh',
    name: 'Cyclic sighing',
    summary: 'Two inhales through the nose, one long exhale through the mouth.',
    phases: [
      { kind: 'in', label: 'Breathe in', hint: 'through your nose', seconds: 2.5, from: 0, to: 0.8 },
      { kind: 'top-up', label: 'Sip a little more', hint: 'a second short inhale', seconds: 1, from: 0.8, to: 1 },
      { kind: 'out', label: 'Long breath out', hint: 'through your mouth, all the way', seconds: 6.5, from: 1, to: 0 },
    ],
  },
  box: {
    id: 'box',
    name: 'Box breathing',
    summary: 'In, hold, out, hold: four counts each.',
    phases: [
      { kind: 'in', label: 'Breathe in', hint: 'count of four', seconds: 4, from: 0, to: 1 },
      { kind: 'hold', label: 'Hold', hint: 'softly, no strain', seconds: 4, from: 1, to: 1 },
      { kind: 'out', label: 'Breathe out', hint: 'count of four', seconds: 4, from: 1, to: 0 },
      { kind: 'hold', label: 'Rest', hint: 'lungs empty, relaxed', seconds: 4, from: 0, to: 0 },
    ],
  },
  '478': {
    id: '478',
    name: '4-7-8 breathing',
    summary: 'In for four, hold for seven, out for eight.',
    phases: [
      { kind: 'in', label: 'Breathe in', hint: 'quietly through your nose', seconds: 4, from: 0, to: 1 },
      { kind: 'hold', label: 'Hold', hint: 'softly, no strain', seconds: 7, from: 1, to: 1 },
      { kind: 'out', label: 'Breathe out', hint: 'slowly through your mouth', seconds: 8, from: 1, to: 0 },
    ],
  },
  'long-exhale': {
    id: 'long-exhale',
    name: 'Longer exhale',
    summary: 'In for four, out for six.',
    phases: [
      { kind: 'in', label: 'Breathe in', hint: 'through your nose', seconds: 4, from: 0, to: 1 },
      { kind: 'out', label: 'Breathe out', hint: 'longer than the in-breath', seconds: 6, from: 1, to: 0 },
    ],
  },
};

export function cycleSeconds(p: BreathPattern): number {
  return p.phases.reduce((sum, ph) => sum + ph.seconds, 0);
}

export function breathsPerMinute(p: BreathPattern): number {
  return 60 / cycleSeconds(p);
}

export interface BreathState {
  phaseIndex: number;
  phase: BreathPhase;
  /** 0 – 1 through the current phase */
  progress: number;
  /** 0 – 1 lung fill, eased */
  fill: number;
  /** whole breaths completed */
  breaths: number;
  /** whole seconds left in this phase, at least 1 */
  secondsLeft: number;
}

const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

export function breathStateAt(p: BreathPattern, elapsedSec: number): BreathState {
  const total = cycleSeconds(p);
  const t = Math.max(0, elapsedSec);
  const breaths = Math.floor(t / total);
  let into = t - breaths * total;
  for (let i = 0; i < p.phases.length; i++) {
    const ph = p.phases[i]!;
    if (into < ph.seconds || i === p.phases.length - 1) {
      const progress = Math.min(1, into / ph.seconds);
      return {
        phaseIndex: i,
        phase: ph,
        progress,
        fill: ph.from + (ph.to - ph.from) * ease(progress),
        breaths,
        secondsLeft: Math.max(1, Math.ceil(ph.seconds - into)),
      };
    }
    into -= ph.seconds;
  }
  throw new Error('unreachable');
}
