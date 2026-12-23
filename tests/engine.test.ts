import { describe, expect, it } from 'vitest';
import { BlsRunner, extremesReached, positionAt, setSeconds, sideOfExtreme, triangle, type BlsEvent } from '../src/lib/bls';
import { EXERCISES } from '../src/content/exercises';
import { GUIDE_SECONDS, guideFor } from '../src/lib/guided';
import { BREATH_PATTERNS, breathStateAt, breathsPerMinute, cycleSeconds } from '../src/lib/breath';
import type { BlsPlan } from '../src/lib/types';

const plan = (over: Partial<BlsPlan> = {}): BlsPlan => ({
  speedHz: 0.5,
  passesPerSet: 4,
  sets: 2,
  restSec: 3,
  autoContinue: true,
  ...over,
});

/** Run the engine at 60 fps for `seconds` and collect what it emitted. */
function run(r: BlsRunner, seconds: number): BlsEvent[] {
  const out: BlsEvent[] = [];
  for (let i = 0; i < seconds * 60; i++) out.push(...r.advance(1000 / 60));
  return out;
}

describe('geometry', () => {
  it('starts at the centre and moves right first', () => {
    expect(positionAt(0, 'horizontal', 'smooth')).toEqual({ x: 0, y: 0 });
    expect(positionAt(0.1, 'horizontal', 'smooth').x).toBeGreaterThan(0);
    expect(positionAt(0.25, 'horizontal', 'smooth').x).toBeCloseTo(1);
    expect(positionAt(0.75, 'horizontal', 'smooth').x).toBeCloseTo(-1);
  });

  it('triangle wave matches the sine at its landmarks', () => {
    expect(triangle(0)).toBe(0);
    expect(triangle(0.25)).toBe(1);
    expect(triangle(0.5)).toBe(0);
    expect(triangle(0.75)).toBe(-1);
    expect(triangle(1.25)).toBe(1);
  });

  it('never leaves the unit square on any path', () => {
    for (const path of ['horizontal', 'vertical', 'diagonal-up', 'diagonal-down', 'arc', 'infinity'] as const) {
      for (const easing of ['smooth', 'linear'] as const) {
        for (let c = 0; c < 3; c += 0.013) {
          const p = positionAt(c, path, easing);
          expect(Math.abs(p.x)).toBeLessThanOrEqual(1.0001);
          expect(Math.abs(p.y)).toBeLessThanOrEqual(1.0001);
        }
      }
    }
  });

  it('counts extremes and alternates sides', () => {
    expect(extremesReached(0.2)).toBe(0);
    expect(extremesReached(0.25)).toBe(1);
    expect(extremesReached(0.8)).toBe(2);
    expect(sideOfExtreme(1)).toBe('right');
    expect(sideOfExtreme(2)).toBe('left');
  });
});

describe('runner', () => {
  it('emits two alternating side cues per pass and ends the set on time', () => {
    const r = new BlsRunner(plan({ sets: 1 }));
    r.start();
    const events = run(r, 9);
    const sides = events.filter((e) => e.type === 'side').map((e) => (e as { side: string }).side);
    expect(sides).toEqual(['right', 'left', 'right', 'left', 'right', 'left', 'right', 'left']);
    expect(events.at(-1)).toEqual({ type: 'done' });
    expect(r.state).toBe('done');
    expect(r.totalPasses).toBe(4);
    expect(setSeconds(r.plan)).toBe(8);
  });

  it('rests between sets and then continues by itself', () => {
    const r = new BlsRunner(plan());
    r.start();
    run(r, 8.1);
    expect(r.state).toBe('resting');
    expect(r.position('horizontal', 'smooth')).toEqual({ x: 0, y: 0 });
    run(r, 3.1);
    expect(r.state).toBe('running');
    expect(r.setsDone).toBe(1);
    run(r, 8.1);
    expect(r.state).toBe('done');
    expect(r.setsDone).toBe(2);
  });

  it('waits for the person when auto-continue is off', () => {
    const r = new BlsRunner(plan({ autoContinue: false }));
    r.start();
    run(r, 8.1);
    run(r, 60);
    expect(r.state).toBe('resting');
    expect(r.nextSet()).toEqual([{ type: 'set-start', set: 2 }]);
    expect(r.state).toBe('running');
  });

  it('runs continuously when there are no sets', () => {
    const r = new BlsRunner(plan({ passesPerSet: 0, sets: 0 }));
    r.start();
    const events = run(r, 30.1);
    expect(r.state).toBe('running');
    expect(events.some((e) => e.type === 'set-end')).toBe(false);
    expect(r.totalPasses).toBe(15);
  });

  it('survives a long stalled frame without skipping side cues', () => {
    const r = new BlsRunner(plan({ sets: 1 }));
    r.start();
    const events = r.advance(3000); // 1.5 passes in one step
    expect(events.filter((e) => e.type === 'side')).toHaveLength(3);
  });

  it('follows a speed change mid-set', () => {
    const r = new BlsRunner(plan({ sets: 1 }));
    r.start();
    run(r, 2); // one pass at 0.5 Hz
    r.plan = { ...r.plan, speedHz: 1 };
    run(r, 3.05); // three more at 1 Hz
    expect(r.state).toBe('done');
  });
});

describe('recorded guidance', () => {
  it('covers box breathing as long as the exercise lasts, with a voice in English and Arabic', () => {
    const step = EXERCISES.find((e) => e.id === 'breath-box')!.steps.find((s) => s.kind === 'breath')!;
    if (step.kind !== 'breath') throw new Error('unreachable');
    for (const lang of ['en', 'ar'] as const) expect(guideFor(step.pattern, step.seconds, lang)?.voice).toBeTruthy();
    for (const lang of ['es', 'fr'] as const) {
      expect(guideFor(step.pattern, step.seconds, lang)?.voice).toBeNull();
      expect(guideFor(step.pattern, step.seconds, lang)?.music).toBeTruthy();
    }
    expect(GUIDE_SECONDS % cycleSeconds(BREATH_PATTERNS.box)).toBe(0);
    expect(guideFor('478', 240, 'en')).toBeNull();
    expect(guideFor('box', 60, 'en')).toBeNull();
  });
});

describe('breathing', () => {
  it('has sensible rates', () => {
    expect(cycleSeconds(BREATH_PATTERNS.coherent)).toBe(11);
    expect(breathsPerMinute(BREATH_PATTERNS.coherent)).toBeCloseTo(5.45, 1);
    expect(breathsPerMinute(BREATH_PATTERNS['long-exhale'])).toBe(6);
    expect(cycleSeconds(BREATH_PATTERNS.box)).toBe(16);
  });

  it('makes the exhale the longest part of a cyclic sigh', () => {
    const [inhale, topUp, exhale] = BREATH_PATTERNS.sigh.phases;
    expect(exhale!.seconds).toBeGreaterThan(inhale!.seconds + topUp!.seconds);
  });

  it('walks through phases and counts breaths', () => {
    const p = BREATH_PATTERNS.box;
    expect(breathStateAt(p, 0).phase.kind).toBe('in');
    expect(breathStateAt(p, 2).fill).toBeCloseTo(0.5);
    expect(breathStateAt(p, 5).phase.label).toBe('Hold');
    expect(breathStateAt(p, 5).fill).toBe(1);
    expect(breathStateAt(p, 9).phase.kind).toBe('out');
    expect(breathStateAt(p, 13).phase.label).toBe('Rest');
    expect(breathStateAt(p, 16.5).breaths).toBe(1);
    expect(breathStateAt(p, 3.2).secondsLeft).toBe(1);
  });

  it('keeps lung fill continuous across every phase boundary', () => {
    for (const p of Object.values(BREATH_PATTERNS)) {
      let prev = breathStateAt(p, 0).fill;
      for (let t = 0.02; t < cycleSeconds(p) * 2; t += 0.02) {
        const fill = breathStateAt(p, t).fill;
        expect(Math.abs(fill - prev)).toBeLessThan(0.05);
        prev = fill;
      }
    }
  });
});
