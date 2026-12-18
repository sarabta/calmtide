import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { EXERCISES, SENSES, type ExerciseText } from '../src/content/exercises';
import { EXERCISES_AR } from '../src/content/exercises.ar';
import { EXERCISES_ES } from '../src/content/exercises.es';
import { EXERCISES_FR } from '../src/content/exercises.fr';
import { BREATH_PATTERNS } from '../src/lib/breath';
import logo from '../src/lib/logo.json';
import { SITE_LANGS, type SiteLang } from './langs';

/**
 * Builds Calmtide for television into <outDir>/tv/: one page, one script, one stylesheet.
 * The same files, plus a config.xml, are what gets packaged for Samsung televisions
 * (scripts/make-tizen.mjs). All wording comes from here, in every language:
 *   - the guided exercises, exactly as in the app, already translated;
 *   - interface phrases reused from the app's translations (looked up by their English text);
 *   - a few lines that exist only on television (which remote key does what).
 */

const EXERCISE_WORDS: Record<string, Record<string, ExerciseText>> = { ar: EXERCISES_AR, es: EXERCISES_ES, fr: EXERCISES_FR };

/** Phrases taken from the app's own translations. The value is the English text, or its unique beginning. */
const FROM_APP: Record<string, string> = {
  'cat.resource': 'Resource',
  'cat.breath': 'Breathing',
  'cat.ground': 'Grounding',
  free: 'Free practice',
  therapist: 'With my therapist',
  progress: 'Progress',
  sound: 'Sound',
  language: 'Language',
  sud0: '0 · calm, at ease',
  sud10: '10 · the worst it could be',
  ground1: 'Press both feet into the floor',
  ground2: 'Look around slowly and name five',
  ground3: 'Touch something near you',
  ground4: 'Say today',
  ground5: 'Breathe out longer than you breathe in',
  steadier: 'I feel steadier',
  stopped: 'You stopped. Good call.',
  stoppedLead: 'Everything is off.',
  aboutMinutes: 'About {n} minutes.',
  sudBefore: 'How distressed do you feel right now?',
  sudAfter: 'How distressed do you feel now?',
  tooHigh: 'That is high. Imagery works best',
  stepOf: 'Step {n} of {m}',
  continue: 'Continue',
  takeTime: 'Take your time · {n}s',
  whenReady: 'Whenever you are ready',
  idleTap: 'Cross your arms over your chest. Start when you are ready.',
  idleDot: 'Keep your head still and let only your eyes move.',
  breathNormally: 'Breathe normally',
  noticeFeel: 'Notice how you feel',
  minutesLeft: '{time} left',
  senseCount: '{sense}: {k} of {n}',
  niceDone: 'Nicely done.',
  wentDown: 'Your distress went from {a} to {b}.',
  stayed: 'Your distress stayed at',
  wentUp: 'Your distress went from {a} up to',
  rateHelps: 'Rating before and after',
  worse: 'If you feel worse than when you started',
  done: 'Done',
  saved: 'Saved',
  speed: 'Speed',
  passes: 'Passes per set',
  rest: 'Rest between sets',
  seconds: '{n} s',
  path: 'Path',
  'path.horizontal': 'Side to side',
  'path.diagonal-up': 'Diagonal ↗',
  'path.diagonal-down': 'Diagonal ↘',
  'path.vertical': 'Up and down',
  'path.arc': 'Arc',
  'path.infinity': 'Figure eight',
  start: 'Start',
  freeIntro: 'Slow, short sets of left-right',
  bringCalm: 'Bring something calm to mind, then start.',
  breatheNotice: 'Take a breath. Notice what is there.',
  sudNow: 'Distress now (SUD)',
  afterSet: 'after set',
  therapistTitle: 'Session with my therapist',
  therapistWarn: 'Reprocessing can bring up',
  therapistWhat: 'This screen offers',
  therapistHow: 'Typical use:',
  confirmClinician: 'I am using this in a session',
  therapistIntro: 'Start each set when your therapist says so.',
  progressLead: 'What you have practised',
  endedEarly: '· ended early',
  'fallback.calmPlace': 'your calm place',
  'fallback.cueWord': 'calm',
  'fallback.container': 'your container',
  'fallback.strength': 'that strength',
};

/** The few lines that exist only on television. */
const TV_TEXT: Record<string, Record<string, string>> = {
  en: {
    before: 'Before you start',
    accept: 'OK: I understand',
    safeLight: 'If you have epilepsy or are sensitive to moving light, use the tapping or breathing exercises rather than the moving dot. Stop if you feel worse.',
    hintHome: 'Arrows: choose · OK: start · Back: close',
    minutes: '{n} min',
    on: 'On',
    off: 'Off',
    hintSud: 'Left and right (or the number keys): choose · OK: confirm · Down: skip',
    continueAnyway: 'Continue anyway',
    hintRead: 'OK: continue · Back: menu',
    keyboardTip: 'Press OK to type with the on-screen keyboard. Or move down and continue: a general wording is used instead.',
    hintInput: 'OK: type · Down: continue · Back: menu',
    hintPause: 'OK: continue when you are ready · Back: menu',
    hintBlsStart: 'OK: start · Back: menu',
    hintBlsRunning: 'Back or the red button: stop & ground',
    hintBlsNext: 'OK: next set · Back: menu',
    hintBreathStart: 'OK: start · Back: menu',
    hintBreathRunning: 'OK: pause · Back: menu',
    hintBreathPaused: 'OK: continue · Back: menu',
    hintSenses: 'OK: each time you find one · Back: menu',
    mode: 'Mode',
    modeDot: 'Moving dot',
    modeTap: 'Tapping',
    hintSettings: 'Up and down: choose · Left and right: change · OK on Start: begin',
    setNumber: 'Set {n}',
    hintRate: 'Left and right: rating · OK: log it · Down: skip',
    therapistNext: 'Ready for the next set when your therapist says so.',
    hintBack: 'Back: menu',
    noSessions: 'Nothing yet. Exercises you do here are listed, with your ratings.',
  },
  ar: {
    before: 'قبل أن تبدأ',
    accept: 'OK: فهمت',
    safeLight: 'إذا كنت مصابًا بالصرع أو تتحسس من الضوء المتحرك فاستخدم تمارين الربت أو التنفّس بدل النقطة المتحركة. توقّف إذا شعرت بأنك أسوأ.',
    hintHome: 'الأسهم: اختيار · OK: بدء · رجوع: إغلاق',
    minutes: '{n} د',
    on: 'تشغيل',
    off: 'إيقاف',
    hintSud: 'يمين ويسار (أو أزرار الأرقام): اختيار · OK: تأكيد · أسفل: تخطٍّ',
    continueAnyway: 'المتابعة على أي حال',
    hintRead: 'OK: متابعة · رجوع: القائمة',
    keyboardTip: 'اضغط OK للكتابة بلوحة المفاتيح على الشاشة. أو انزل وتابع: ستُستخدم صيغة عامة بدلًا منها.',
    hintInput: 'OK: كتابة · أسفل: متابعة · رجوع: القائمة',
    hintPause: 'OK: تابع حين تكون مستعدًا · رجوع: القائمة',
    hintBlsStart: 'OK: بدء · رجوع: القائمة',
    hintBlsRunning: 'رجوع أو الزر الأحمر: إيقاف وتأريض',
    hintBlsNext: 'OK: المجموعة التالية · رجوع: القائمة',
    hintBreathStart: 'OK: بدء · رجوع: القائمة',
    hintBreathRunning: 'OK: إيقاف مؤقت · رجوع: القائمة',
    hintBreathPaused: 'OK: متابعة · رجوع: القائمة',
    hintSenses: 'OK: كلما وجدت واحدًا · رجوع: القائمة',
    mode: 'النمط',
    modeDot: 'النقطة المتحركة',
    modeTap: 'الربت',
    hintSettings: 'أعلى وأسفل: اختيار · يمين ويسار: تغيير · OK على «ابدأ»: بدء',
    setNumber: 'المجموعة {n}',
    hintRate: 'يمين ويسار: التقييم · OK: تسجيله · أسفل: تخطٍّ',
    therapistNext: 'جاهز للمجموعة التالية حين يطلب معالجك.',
    hintBack: 'رجوع: القائمة',
    noSessions: 'لا شيء بعد. التمارين التي تؤديها هنا تُسجَّل مع تقييماتك.',
  },
  es: {
    before: 'Antes de empezar',
    accept: 'OK: entendido',
    safeLight: 'Si tienes epilepsia o te afecta la luz en movimiento, usa los ejercicios de toques o de respiración en lugar del punto en movimiento. Para si te sientes peor.',
    hintHome: 'Flechas: elegir · OK: empezar · Atrás: cerrar',
    minutes: '{n} min',
    on: 'Sí',
    off: 'No',
    hintSud: 'Izquierda y derecha (o los números): elegir · OK: confirmar · Abajo: omitir',
    continueAnyway: 'Continuar de todos modos',
    hintRead: 'OK: continuar · Atrás: menú',
    keyboardTip: 'Pulsa OK para escribir con el teclado en pantalla. O baja y continúa: se usará una expresión general.',
    hintInput: 'OK: escribir · Abajo: continuar · Atrás: menú',
    hintPause: 'OK: continúa cuando quieras · Atrás: menú',
    hintBlsStart: 'OK: empezar · Atrás: menú',
    hintBlsRunning: 'Atrás o el botón rojo: parar y anclarme',
    hintBlsNext: 'OK: siguiente serie · Atrás: menú',
    hintBreathStart: 'OK: empezar · Atrás: menú',
    hintBreathRunning: 'OK: pausa · Atrás: menú',
    hintBreathPaused: 'OK: continuar · Atrás: menú',
    hintSenses: 'OK: cada vez que encuentres uno · Atrás: menú',
    mode: 'Modo',
    modeDot: 'Punto en movimiento',
    modeTap: 'Toques',
    hintSettings: 'Arriba y abajo: elegir · Izquierda y derecha: cambiar · OK en «Empezar»: comenzar',
    setNumber: 'Serie {n}',
    hintRate: 'Izquierda y derecha: valoración · OK: anotarla · Abajo: omitir',
    therapistNext: 'Lista la siguiente serie cuando tu terapeuta lo indique.',
    hintBack: 'Atrás: menú',
    noSessions: 'Aún nada. Los ejercicios que hagas aquí aparecerán con tus valoraciones.',
  },
  fr: {
    before: 'Avant de commencer',
    accept: 'OK : j\u2019ai compris',
    safeLight: 'Si vous êtes épileptique ou sensible aux lumières en mouvement, choisissez les tapotements ou la respiration plutôt que le point en mouvement. Arrêtez si vous vous sentez moins bien.',
    hintHome: 'Flèches : choisir · OK : commencer · Retour : fermer',
    minutes: '{n} min',
    on: 'Activé',
    off: 'Désactivé',
    hintSud: 'Gauche et droite (ou les chiffres) : choisir · OK : valider · Bas : passer',
    continueAnyway: 'Continuer quand même',
    hintRead: 'OK : continuer · Retour : menu',
    keyboardTip: 'Appuyez sur OK pour écrire avec le clavier à l\u2019écran. Ou descendez et continuez : une formulation générale sera utilisée.',
    hintInput: 'OK : écrire · Bas : continuer · Retour : menu',
    hintPause: 'OK : continuez quand vous êtes prêt · Retour : menu',
    hintBlsStart: 'OK : commencer · Retour : menu',
    hintBlsRunning: 'Retour ou le bouton rouge : arrêter et m\u2019ancrer',
    hintBlsNext: 'OK : série suivante · Retour : menu',
    hintBreathStart: 'OK : commencer · Retour : menu',
    hintBreathRunning: 'OK : pause · Retour : menu',
    hintBreathPaused: 'OK : continuer · Retour : menu',
    hintSenses: 'OK : à chaque fois que vous en trouvez un · Retour : menu',
    mode: 'Mode',
    modeDot: 'Point en mouvement',
    modeTap: 'Tapotements',
    hintSettings: 'Haut et bas : choisir · Gauche et droite : modifier · OK sur « Commencer » : lancer',
    setNumber: 'Série {n}',
    hintRate: 'Gauche et droite : évaluation · OK : l\u2019enregistrer · Bas : passer',
    therapistNext: 'Prêt pour la série suivante quand votre thérapeute le dira.',
    hintBack: 'Retour : menu',
    noSessions: 'Rien pour l\u2019instant. Les exercices faits ici s\u2019affichent avec vos évaluations.',
  },
};

/** Finds an app phrase by its English text or the unique beginning of it. */
function appKey(english: string, keys: string[]): string {
  if (keys.includes(english)) return english;
  const found = keys.filter((k) => k.startsWith(english));
  if (found.length !== 1) throw new Error(`Calmtide for TV: "${english}" matches ${found.length} app phrases`);
  return found[0]!;
}

function wording(L: SiteLang, englishKeys: string[]): Record<string, string> {
  const own = TV_TEXT[L.code];
  if (!own) throw new Error(`Calmtide for TV has no wording in ${L.name}`);
  const text: Record<string, string> = { ...own };
  const ui = (english: string): string => {
    if (!L.ui) return english;
    const words = L.ui[english];
    if (!words) throw new Error(`No ${L.name} for "${english}" (needed by Calmtide for TV)`);
    return words;
  };
  for (const [alias, english] of Object.entries(FROM_APP)) text[alias] = ui(appKey(english, englishKeys));
  for (const p of Object.values(BREATH_PATTERNS)) for (const ph of p.phases) text[`breath.${ph.label}`] = ui(ph.label);
  Object.assign(text, {
    eyebrow: L.text.eyebrow,
    disclaimer: L.text.disclaimer,
    left: L.tool.left,
    right: L.tool.right,
    setOf: L.tool.set,
    restIn: L.tool.rest,
  });
  return text;
}

/** The app's exercises in one language: the same steps, timing and structure, translated words. */
function exercisesIn(code: string): unknown[] {
  const words = EXERCISE_WORDS[code];
  return EXERCISES.map((ex) => {
    const w = words ? words[ex.id] : undefined;
    if (words && !w) throw new Error(`No ${code} words for the exercise "${ex.id}"`);
    return {
      id: ex.id,
      title: w ? w.title : ex.title,
      category: ex.category,
      minutes: ex.minutes,
      tagline: w ? w.tagline : ex.tagline,
      steps: ex.steps.map((step, i) => ({ ...step, ...(w ? w.steps[i] : {}) })),
    };
  });
}

export function tvBundle(only?: string[]): unknown {
  const langs = SITE_LANGS.filter((L) => !only || only.includes(L.code));
  const englishKeys = Object.keys(JSON.parse(readFileSync('src/i18n/ar.json', 'utf8')) as Record<string, string>);
  const text: Record<string, Record<string, string>> = {};
  const exercises: Record<string, unknown[]> = {};
  const senses: Record<string, { count: number; sense: string; hint: string }[]> = {};
  for (const L of langs) {
    text[L.code] = wording(L, englishKeys);
    exercises[L.code] = exercisesIn(L.code);
    const ui = (english: string): string => (L.ui ? (L.ui[english] ?? english) : english);
    senses[L.code] = SENSES.map((s) => ({ count: s.count, sense: ui(s.sense), hint: ui(s.hint) }));
  }
  return { langs: langs.map((L) => ({ code: L.code, name: L.name, rtl: L.rtl })), text, exercises, senses };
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
