import { describe, expect, it } from 'vitest';
import { EXERCISES, exerciseById, fill, suggestFor } from '../src/content/exercises';
import { BREATH_PATTERNS } from '../src/lib/breath';
import { computeStats, migrate, toCsv } from '../src/lib/data';
import { defaultData, SELF_GUIDED_MAX_HZ, type SessionRecord } from '../src/lib/types';

const session = (over: Partial<SessionRecord>): SessionRecord => ({
  id: Math.random().toString(36),
  kind: 'calm-place',
  title: 'Calm place',
  startedAt: new Date().toISOString(),
  durationSec: 300,
  sudBefore: 6,
  sudAfter: 3,
  sets: 6,
  completed: true,
  note: '',
  ...over,
});

describe('exercise content', () => {
  it('has unique ids and at least one step each', () => {
    const ids = EXERCISES.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of EXERCISES) expect(e.steps.length).toBeGreaterThan(0);
  });

  it('keeps every self-guided stimulation step slow and short', () => {
    for (const e of EXERCISES) {
      for (const s of e.steps) {
        if (s.kind !== 'bls') continue;
        expect(s.speedHz).toBeLessThanOrEqual(SELF_GUIDED_MAX_HZ);
        expect(s.passes).toBeLessThanOrEqual(12);
        expect(s.sets).toBeLessThanOrEqual(4);
      }
    }
  });

  it('only refers to breathing patterns and placeholders that exist', () => {
    const allowed = new Set(['calmPlace', 'cueWord', 'container', 'strength']);
    for (const e of EXERCISES) {
      for (const s of e.steps) {
        if (s.kind === 'breath') expect(BREATH_PATTERNS[s.pattern]).toBeDefined();
        const text = [s.title, ...s.body, s.kind === 'bls' ? s.between : ''].join(' ');
        for (const m of text.matchAll(/\{(\w+)\}/g)) expect(allowed.has(m[1]!)).toBe(true);
      }
    }
  });

  it('fills placeholders, falling back when nothing is saved yet', () => {
    const r = defaultData().resources;
    expect(fill('Go to {calmPlace}.', r)).toBe('Go to your calm place.');
    expect(fill('Go to {calmPlace}.', { ...r, calmPlace: 'the lake' })).toBe('Go to the lake.');
  });

  it('suggests grounding and breathing, not imagery, when distress is high', () => {
    const high = suggestFor(8).ids.map((id) => exerciseById(id)!);
    expect(high.every((e) => e.category !== 'resource' || e.id === 'butterfly-hug')).toBe(true);
    expect(high[0]!.id).toBe('grounding');
    for (const n of [0, 3, 4, 6, 7, 10]) for (const id of suggestFor(n).ids) expect(exerciseById(id)).toBeDefined();
  });
});

describe('stored data', () => {
  it('fills in defaults for missing or damaged data', () => {
    expect(migrate(null)).toEqual(defaultData());
    expect(migrate('nonsense')).toEqual(defaultData());
    const partial = migrate({ onboardedAt: '2026-01-01T00:00:00Z', settings: { look: { color: '#ffffff' } }, sessions: [{ id: 'a' }, null] });
    expect(partial.onboardedAt).toBe('2026-01-01T00:00:00Z');
    expect(partial.settings.look.color).toBe('#ffffff');
    expect(partial.settings.look.size).toBe(defaultData().settings.look.size);
    expect(partial.sessions).toHaveLength(1);
  });

  it('summarises sessions', () => {
    const now = new Date('2026-12-17T12:00:00');
    const day = (offset: number) => new Date(now.getTime() - offset * 86_400_000).toISOString();
    const stats = computeStats(
      [
        session({ startedAt: day(0), sudBefore: 6, sudAfter: 3 }),
        session({ startedAt: day(1), sudBefore: 5, sudAfter: 4 }),
        session({ startedAt: day(2), sudBefore: null, sudAfter: null }),
        session({ startedAt: day(5) }),
      ],
      now,
    );
    expect(stats.count).toBe(4);
    expect(stats.minutes).toBe(20);
    expect(stats.streak).toBe(3);
    expect(stats.rated).toBe(3);
    expect(stats.avgDrop).toBeCloseTo((3 + 1 + 3) / 3);
  });

  it('keeps a streak alive until the end of the next day', () => {
    const now = new Date('2026-12-17T08:00:00');
    const yesterday = new Date('2026-12-16T21:00:00').toISOString();
    expect(computeStats([session({ startedAt: yesterday })], now).streak).toBe(1);
    expect(computeStats([], now).streak).toBe(0);
  });

  it('escapes notes in CSV', () => {
    const csv = toCsv([session({ note: 'felt "lighter", slept well' })]);
    expect(csv.split('\n')).toHaveLength(2);
    expect(csv).toContain('"felt ""lighter"", slept well"');
  });
});
