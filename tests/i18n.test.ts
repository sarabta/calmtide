import { describe, expect, it } from 'vitest';
// @ts-expect-error plain script without types
import { collectKeys } from '../scripts/i18n-keys.mjs';
import { EXERCISES } from '../src/content/exercises';
import { LANGS, type Pack } from '../src/lib/i18n';

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const count = (s: string, re: RegExp) => (s.match(re) ?? []).length;

/** Scripts a language must be written in; languages in Latin letters are checked by being different from English. */
const SCRIPT: Record<string, RegExp> = { ar: /[\u0600-\u06FF]/, ur: /[\u0600-\u06FF]/ };
/** Text that is legitimately the same in every language. */
const SAME = new Set(['Calmtide', 'Esc']);

const translated = LANGS.filter((l) => l.code !== 'en');
const packs = Object.fromEntries(
  await Promise.all(translated.map(async (l) => [l.code, ((await import(`../src/i18n/pack.${l.code}.ts`)) as { default: Pack }).default] as const)),
) as Record<string, Pack>;
const keys: string[] = collectKeys('src');

describe.each(translated.map((l) => [l.name, l.code] as const))('%s interface text', (_name, code) => {
  const ui = packs[code]!.ui;

  it('has a translation for every string the interface shows', () => {
    expect(keys.filter((k) => !(k in ui))).toEqual([]);
  });

  it('keeps placeholders and inline markup intact', () => {
    for (const [en, tr] of Object.entries(ui)) {
      expect(placeholders(tr), en).toEqual(placeholders(en));
      expect(count(tr, /\*\*/g), en).toBe(count(en, /\*\*/g));
      expect(count(tr, /`/g), en).toBe(count(en, /`/g));
      expect(tr.trim().length, en).toBeGreaterThan(0);
    }
  });

  it('is actually in that language, apart from names and codes', () => {
    const script = SCRIPT[code];
    const entries = Object.entries(ui).filter(([en]) => !SAME.has(en));
    if (script) {
      for (const [en, tr] of entries) expect(script.test(tr), `${en} → ${tr}`).toBe(true);
    } else {
      // A few short words are spelled the same in two languages; whole sentences never are.
      const untouched = entries.filter(([en, tr]) => en === tr);
      expect(untouched.filter(([en]) => en.split(' ').length > 2).map(([en]) => en)).toEqual([]);
      expect(untouched.length).toBeLessThan(entries.length * 0.05);
    }
  });
});

describe.each(translated.map((l) => [l.name, l.code] as const))('%s exercises', (_name, code) => {
  const words = packs[code]!.exercises;
  const script = SCRIPT[code];

  it('mirror the English exercises step for step', () => {
    expect(Object.keys(words).sort()).toEqual(EXERCISES.map((e) => e.id).sort());
    for (const ex of EXERCISES) {
      const tr = words[ex.id]!;
      expect(tr.steps.length, ex.id).toBe(ex.steps.length);
      ex.steps.forEach((step, i) => {
        const s = tr.steps[i]!;
        const where = `${ex.id} step ${i + 1}`;
        expect(s.body.length, where).toBe(step.body.length);
        expect(s.between !== undefined, where).toBe(step.kind === 'bls');
        expect(s.placeholder !== undefined, where).toBe(step.kind === 'input');
        const en = [step.title, ...step.body, step.kind === 'bls' ? step.between : ''].join(' ');
        const there = [s.title, ...s.body, s.between ?? ''].join(' ');
        expect([...new Set(placeholders(there))], where).toEqual([...new Set(placeholders(en))]);
        if (script) expect(script.test(there), where).toBe(true);
        else expect(there, where).not.toBe(en);
      });
    }
  });
});
