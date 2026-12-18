import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { SENSES } from '../src/content/exercises';
import logo from '../src/lib/logo.json';
import { SITE_LANGS } from './langs';

/**
 * Builds Calmtide for television into <outDir>/tv/: one page, one script, one stylesheet.
 * The same three files, plus a config.xml, are what gets packaged for Samsung televisions
 * (scripts/make-tizen.mjs). Wording is collected here from the existing translations.
 */

/** The few lines that exist only on television: which remote key does what, and the menu cards. */
const TV_TEXT: Record<string, Record<string, string>> = {
  en: {
    before: 'Before you start', accept: 'OK: I understand', hintHome: 'Arrows: choose · OK: start', hintStart: 'OK: start · Back: menu', hintRun: 'OK: pause · Back: menu',
    hintPaused: 'OK: continue · Back: menu', hintStop: 'OK: stop · Back: menu', hintNext: 'OK: next · Back: menu', hintAgain: 'OK: again · Back: menu',
    safe: 'If you have epilepsy or are sensitive to moving light, choose the breathing exercises, not the moving dot. Stop if you feel worse.',
    on: 'On', off: 'Off', more: 'More on your phone or computer: calmtide.org', minutes: '3 minutes',
    tideTitle: 'Slow breathing', tideSub: 'In for 4, out for 6', boxSub: 'Four equal counts', b478Sub: 'In 4, hold 7, out 8',
    dotTitle: 'Follow the dot', dotSub: 'Slow left-right eye movement', hugSub: 'Slow alternating taps', groundSub: 'Come back to the present',
  },
  ar: {
    before: 'قبل أن تبدأ', accept: 'OK: فهمت', hintHome: 'الأسهم: اختيار · OK: بدء', hintStart: 'OK: بدء · رجوع: القائمة', hintRun: 'OK: إيقاف مؤقت · رجوع: القائمة',
    hintPaused: 'OK: متابعة · رجوع: القائمة', hintStop: 'OK: إيقاف · رجوع: القائمة', hintNext: 'OK: التالي · رجوع: القائمة', hintAgain: 'OK: مرة أخرى · رجوع: القائمة',
    safe: 'إذا كنت مصابًا بالصرع أو تتحسس من الضوء المتحرك فاختر تمارين التنفّس لا النقطة المتحركة. توقّف إذا شعرت بأنك أسوأ.',
    on: 'تشغيل', off: 'إيقاف', more: 'المزيد على هاتفك أو حاسوبك: calmtide.org', minutes: '3 دقائق',
    tideTitle: 'تنفّس بطيء', tideSub: 'شهيق 4، زفير 6', boxSub: 'أربع عدّات متساوية', b478Sub: 'شهيق 4، حبس 7، زفير 8',
    dotTitle: 'تابع النقطة', dotSub: 'حركة بطيئة للعينين يمينًا ويسارًا', hugSub: 'ربتات بطيئة متناوبة', groundSub: 'عُد إلى الحاضر',
  },
  es: {
    before: 'Antes de empezar', accept: 'OK: entendido', hintHome: 'Flechas: elegir · OK: empezar', hintStart: 'OK: empezar · Atrás: menú', hintRun: 'OK: pausa · Atrás: menú',
    hintPaused: 'OK: continuar · Atrás: menú', hintStop: 'OK: parar · Atrás: menú', hintNext: 'OK: siguiente · Atrás: menú', hintAgain: 'OK: otra vez · Atrás: menú',
    safe: 'Si tienes epilepsia o te afecta la luz en movimiento, elige los ejercicios de respiración y no el punto en movimiento. Para si te sientes peor.',
    on: 'Sí', off: 'No', more: 'Más en tu teléfono o computadora: calmtide.org', minutes: '3 minutos',
    tideTitle: 'Respiración lenta', tideSub: 'Inhala 4, exhala 6', boxSub: 'Cuatro tiempos iguales', b478Sub: 'Inhala 4, mantén 7, exhala 8',
    dotTitle: 'Sigue el punto', dotSub: 'Movimiento lento de los ojos de lado a lado', hugSub: 'Toques alternos y lentos', groundSub: 'Vuelve al presente',
  },
  fr: {
    before: 'Avant de commencer', accept: 'OK : j\u2019ai compris', hintHome: 'Flèches : choisir · OK : commencer', hintStart: 'OK : commencer · Retour : menu', hintRun: 'OK : pause · Retour : menu',
    hintPaused: 'OK : continuer · Retour : menu', hintStop: 'OK : arrêter · Retour : menu', hintNext: 'OK : suivant · Retour : menu', hintAgain: 'OK : recommencer · Retour : menu',
    safe: 'Si vous êtes épileptique ou sensible aux lumières en mouvement, choisissez les exercices de respiration plutôt que le point en mouvement. Arrêtez si vous vous sentez moins bien.',
    on: 'Activé', off: 'Désactivé', more: 'Plus sur votre téléphone ou ordinateur : calmtide.org', minutes: '3 minutes',
    tideTitle: 'Respiration lente', tideSub: 'Inspirez 4, expirez 6', boxSub: 'Quatre temps égaux', b478Sub: 'Inspirez 4, retenez 7, expirez 8',
    dotTitle: 'Suivez le point', dotSub: 'Mouvement lent des yeux de gauche à droite', hugSub: 'Tapotements lents et alternés', groundSub: 'Revenez au présent',
  },
};

/** Interface words reused as they are from the app's translations (the key is the English). */
const FROM_APP = ['Breathe in', 'Breathe out', 'Hold', 'Rest'];

export function tvBundle(): unknown {
  const words: Record<string, Record<string, string>> = {};
  const senses: Record<string, { count: number; sense: string; hint: string }[]> = {};
  for (const L of SITE_LANGS) {
    const own = TV_TEXT[L.code];
    if (!own) throw new Error(`Calmtide for TV has no wording in ${L.name}`);
    const ui = (key: string): string => {
      const text = L.ui ? L.ui[key] : key;
      if (!text) throw new Error(`No ${L.name} for "${key}" (needed by Calmtide for TV)`);
      return text;
    };
    const guide = (slug: string): string => {
      const found = L.guides.find((g) => g.slug === slug);
      if (!found) throw new Error(`No ${L.name} title for the guide "${slug}"`);
      return found.title;
    };
    const w: Record<string, string> = {
      ...own,
      language: ui('Language'),
      soundLabel: ui('Sound'),
      normal: ui('Breathe normally'),
      notice: ui('Notice how you feel'),
      boxTitle: ui('Box breathing'),
      b478Title: ui('4-7-8 breathing'),
      groundTitle: ui('5-4-3-2-1 grounding'),
      hugTitle: guide('butterfly-hug'),
      eyebrow: L.text.eyebrow,
      disclaimer: L.text.disclaimer,
      set: L.tool.set,
      rest: L.tool.rest,
      done: L.tool.done,
      dotHow: L.tool.dotHow,
      tapHow: L.tool.tapHow,
      left: L.tool.left,
      right: L.tool.right,
    };
    for (const key of FROM_APP) w[key] = ui(key);
    words[L.code] = w;
    senses[L.code] = SENSES.map((s) => ({ count: s.count, sense: ui(s.sense), hint: ui(s.hint) }));
  }
  return { langs: SITE_LANGS.map((L) => ({ code: L.code, name: L.name, rtl: L.rtl })), words, senses };
}

export function buildTv(outDir: string): void {
  const dir = path.join(outDir, 'tv');
  mkdirSync(dir, { recursive: true });
  // Plain, old-fashioned JavaScript: television browsers can be many years behind.
  const built = buildSync({ entryPoints: ['web/tv/tv.ts'], bundle: true, minify: true, format: 'iife', target: 'es2015', banner: { js: '"use strict";' }, write: false });
  const code = built.outputFiles[0]!.text.replace('__MOON__', logo.moon).replace('__WAVE__', logo.wave).replace('__WAVE2__', logo.wave2);
  writeFileSync(path.join(dir, 'tv.js'), code);
  writeFileSync(path.join(dir, 'tv.css'), readFileSync('web/tv/tv.css', 'utf8'));
  const text = JSON.stringify(tvBundle()).replace(/</g, '\\u003c');
  writeFileSync(path.join(dir, 'index.html'), readFileSync('web/tv/index.html', 'utf8').replace('__TEXT__', () => text));
}
