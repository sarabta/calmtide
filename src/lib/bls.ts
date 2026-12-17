import type { BlsPlan, Easing, PathKind, Side } from './types';

/**
 * Bilateral stimulation engine: pure timing and geometry, no DOM.
 *
 * A "pass" is one full left → right → left sweep. `cycle` counts passes as a real
 * number, starting at the centre and moving right first, so a set begins and ends
 * at rest in the middle instead of jumping in from an edge.
 */

const TAU = Math.PI * 2;

/** Triangle wave with the same zero-crossings and extremes as sin(2πc). */
export function triangle(c: number): number {
  const p = ((c % 1) + 1) % 1;
  if (p < 0.25) return p * 4;
  if (p < 0.75) return 2 - p * 4;
  return p * 4 - 4;
}

/** Position in a unit square: x and y in [-1, 1]. */
export function positionAt(cycle: number, path: PathKind, easing: Easing): { x: number; y: number } {
  const u = easing === 'smooth' ? Math.sin(TAU * cycle) : triangle(cycle);
  switch (path) {
    case 'horizontal':
      return { x: u, y: 0 };
    case 'vertical':
      return { x: 0, y: u };
    case 'diagonal-up':
      return { x: u, y: -u * 0.6 };
    case 'diagonal-down':
      return { x: u, y: u * 0.6 };
    case 'arc':
      return { x: u, y: 0.25 - 0.5 * (1 - u * u) };
    case 'infinity':
      return { x: Math.sin(TAU * cycle), y: 0.45 * Math.sin(2 * TAU * cycle) };
  }
}

/** Number of left/right extremes reached after `cycle` passes. */
export function extremesReached(cycle: number): number {
  return Math.max(0, Math.floor(2 * cycle + 0.5));
}

/** The k-th extreme (1-based) is on the right when k is odd. */
export function sideOfExtreme(k: number): Side {
  return k % 2 === 1 ? 'right' : 'left';
}

export type RunnerState = 'idle' | 'running' | 'resting' | 'done';

export type BlsEvent =
  | { type: 'side'; side: Side }
  | { type: 'set-start'; set: number }
  | { type: 'set-end'; set: number }
  | { type: 'done' };

export class BlsRunner {
  state: RunnerState = 'idle';
  /** sets completed so far */
  setsDone = 0;
  /** passes into the current set */
  cycle = 0;
  /** passes completed across the whole run */
  totalPasses = 0;
  restLeftMs = 0;
  private extremes = 0;

  constructor(public plan: BlsPlan) {}

  start(): BlsEvent[] {
    if (this.state === 'done') this.setsDone = 0;
    return this.beginSet();
  }

  /** Begin the next set now, skipping any remaining rest. */
  nextSet(): BlsEvent[] {
    if (this.state !== 'resting' && this.state !== 'idle') return [];
    return this.beginSet();
  }

  /** End the current set early, at the next opportunity (used by "finish set"). */
  stop(): void {
    this.state = 'done';
  }

  private beginSet(): BlsEvent[] {
    this.state = 'running';
    this.cycle = 0;
    this.extremes = 0;
    return [{ type: 'set-start', set: this.setsDone + 1 }];
  }

  /** Advance the clock. Call once per animation frame with the elapsed milliseconds. */
  advance(dtMs: number): BlsEvent[] {
    const events: BlsEvent[] = [];
    if (dtMs <= 0) return events;

    if (this.state === 'resting') {
      if (!this.plan.autoContinue) return events;
      this.restLeftMs -= dtMs;
      if (this.restLeftMs <= 0) events.push(...this.beginSet());
      return events;
    }

    if (this.state !== 'running') return events;

    const { passesPerSet, sets, speedHz } = this.plan;
    const before = this.cycle;
    let next = before + (dtMs / 1000) * speedHz;
    const finishesSet = passesPerSet > 0 && next >= passesPerSet;
    if (finishesSet) next = passesPerSet;
    this.cycle = next;
    this.totalPasses += Math.floor(next) - Math.floor(before);

    const reached = extremesReached(next);
    while (this.extremes < reached) {
      this.extremes += 1;
      events.push({ type: 'side', side: sideOfExtreme(this.extremes) });
    }

    if (finishesSet) {
      this.setsDone += 1;
      events.push({ type: 'set-end', set: this.setsDone });
      if (sets > 0 && this.setsDone >= sets) {
        this.state = 'done';
        events.push({ type: 'done' });
      } else {
        this.state = 'resting';
        this.restLeftMs = Math.max(0, this.plan.restSec) * 1000;
        this.cycle = 0;
        this.extremes = 0;
      }
    }
    return events;
  }

  position(path: PathKind, easing: Easing): { x: number; y: number } {
    if (this.state !== 'running') return { x: 0, y: 0 };
    return positionAt(this.cycle, path, easing);
  }
}

/** Seconds one set takes, for display. */
export function setSeconds(plan: BlsPlan): number {
  return plan.passesPerSet > 0 && plan.speedHz > 0 ? plan.passesPerSet / plan.speedHz : 0;
}

export function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}
