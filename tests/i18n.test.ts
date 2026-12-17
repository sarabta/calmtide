import { describe, expect, it } from 'vitest';
// @ts-expect-error plain script without types
import { collectKeys } from '../scripts/i18n-keys.mjs';
import { EXERCISES } from '../src/content/exercises';
import { EXERCISES_AR } from '../src/content/exercises.ar';
import { AR } from '../src/i18n/ar';

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const count = (s: string, re: RegExp) => (s.match(re) ?? []).length;

describe('Arabic interface text', () => {
  const keys: string[] = collectKeys('src');

  it('has a translation for every string the interface shows', () => {
    const missing = keys.filter((k) => !(k in AR));
    expect(missing).toEqual([]);
  });

  it('keeps placeholders and inline markup intact', () => {
    for (const [en, ar] of Object.entries(AR)) {
      expect(placeholders(ar), en).toEqual(placeholders(en));
      expect(count(ar, /\*\*/g), en).toBe(count(en, /\*\*/g));
      expect(count(ar, /`/g), en).toBe(count(en, /`/g));
      expect(ar.trim().length, en).toBeGreaterThan(0);
    }
  });

  it('is actually Arabic, apart from names and codes', () => {
    const allowed = new Set(['Calmtide', 'Esc']);
    for (const [en, ar] of Object.entries(AR)) {
      if (allowed.has(en)) continue;
      expect(/[\u0600-\u06FF]/.test(ar), `${en} → ${ar}`).toBe(true);
    }
  });
});

describe('Arabic exercises', () => {
  it('mirror the English exercises step for step', () => {
    expect(Object.keys(EXERCISES_AR).sort()).toEqual(EXERCISES.map((e) => e.id).sort());
    for (const ex of EXERCISES) {
      const ar = EXERCISES_AR[ex.id]!;
      expect(ar.steps.length, ex.id).toBe(ex.steps.length);
      ex.steps.forEach((step, i) => {
        const t = ar.steps[i]!;
        const where = `${ex.id} step ${i + 1}`;
        expect(t.body.length, where).toBe(step.body.length);
        expect(t.between !== undefined, where).toBe(step.kind === 'bls');
        expect(t.placeholder !== undefined, where).toBe(step.kind === 'input');
        const en = [step.title, ...step.body, step.kind === 'bls' ? step.between : ''].join(' ');
        const tr = [t.title, ...t.body, t.between ?? ''].join(' ');
        expect([...new Set(placeholders(tr))], where).toEqual([...new Set(placeholders(en))]);
        expect(/[\u0600-\u06FF]/.test(tr), where).toBe(true);
      });
    }
  });
});
