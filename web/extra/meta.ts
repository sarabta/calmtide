import type { GuideMeta } from '../guide-list';

type Names = Record<'en' | 'ar' | 'es' | 'fr', { title: string; blurb: string }>;

/**
 * The short name and one-line blurb of every guide in this folder. They are kept apart from the guides themselves so that
 * the app's front page can list the guides without loading their full text. Same order as EXTRA_GUIDES in index.ts.
 */
export const EXTRA_META = {
  'panic-attack-symptoms': {
    en: { title: 'Panic attack symptoms', blurb: 'What a panic attack feels like, and when to get urgent help.' },
    ar: { title: 'أعراض نوبة الهلع', blurb: 'كيف تبدو نوبة الهلع، ومتى تطلب مساعدة طبية عاجلة.' },
    es: { title: 'Síntomas de un ataque de pánico', blurb: 'Cómo se siente un ataque de pánico y cuándo pedir ayuda urgente.' },
    fr: { title: "Symptômes d'une crise de panique", blurb: "Ce que l'on ressent pendant une crise de panique, et quand demander une aide urgente." },
  },
  'relaxation-techniques': {
    en: { title: "Relaxation techniques", blurb: "Six simple ways to relax body and mind after everyday stress." },
    ar: { title: "طرق الاسترخاء", blurb: "ست طرق بسيطة لإرخاء الجسم والذهن بعد ضغوط اليوم." },
    es: { title: "Técnicas de relajación", blurb: "Seis formas sencillas de relajar el cuerpo y la mente frente al estrés diario." },
    fr: { title: "Techniques de relaxation", blurb: "Six façons simples de détendre le corps et l'esprit face au stress du quotidien." },
  },
  'how-to-fall-asleep': {
    en: { title: "How to fall asleep", blurb: "What to do tonight when you cannot sleep, and habits that ease insomnia." },
    ar: { title: "كيف تنام بسرعة", blurb: "ماذا تفعل الليلة حين لا يأتيك النوم، وعادات تخفّف الأرق." },
    es: { title: "Cómo dormir rápido", blurb: "Qué hacer esta noche si no puedes dormir y hábitos que alivian el insomnio." },
    fr: { title: "Comment s'endormir", blurb: "Que faire ce soir quand le sommeil ne vient pas, et les habitudes qui apaisent l'insomnie." },
  },
  'social-anxiety': {
    en: { title: "Social anxiety", blurb: "What it is, what helps in the moment, and when to get help." },
    ar: { title: "الرهاب الاجتماعي", blurb: "ما هو، وما الذي يساعد في اللحظة، ومتى تطلب المساعدة." },
    es: { title: "Ansiedad social", blurb: "Qué es, qué ayuda en el momento y cuándo pedir ayuda." },
    fr: { title: "Anxiété sociale", blurb: "Ce que c'est, ce qui aide sur le moment, et quand demander de l'aide." },
  },
  'stress-relief': {
    en: { title: "How to relieve stress", blurb: "Signs of stress, quick ways to calm down, and when to get help." },
    ar: { title: "كيف تتخلص من التوتر", blurb: "علامات التوتر، وطرق سريعة للهدوء، ومتى تطلب المساعدة." },
    es: { title: "Cómo reducir el estrés", blurb: "Señales del estrés, formas rápidas de calmarte y cuándo pedir ayuda." },
    fr: { title: "Comment gérer le stress", blurb: "Les signes du stress, des moyens rapides de vous calmer, et quand demander de l'aide." },
  },
  'ptsd-and-emdr': {
    en: { title: 'PTSD and EMDR', blurb: 'The symptoms, the treatments that work, and what is safe to do meanwhile.' },
    ar: { title: 'اضطراب ما بعد الصدمة وEMDR', blurb: 'الأعراض، والعلاجات التي تنجح، وما الآمن فعله ريثما تبدأ العلاج.' },
    es: { title: 'Estrés postraumático y EMDR', blurb: 'Los síntomas, los tratamientos que funcionan y lo que es seguro hacer mientras tanto.' },
    fr: { title: 'Stress post-traumatique et EMDR', blurb: 'Les symptômes, les traitements qui marchent, et ce qui est sûr en attendant.' },
  },
  'nightmares': {
    en: { title: "Nightmares", blurb: "How to settle after a bad dream, and how to have fewer of them." },
    ar: { title: "الكوابيس", blurb: "كيف تهدأ بعد حلم مزعج، وكيف تقلّ الكوابيس مع الوقت." },
    es: { title: "Pesadillas", blurb: "Cómo calmarte después de un mal sueño y cómo tener menos." },
    fr: { title: "Cauchemars", blurb: "Comment s'apaiser après un mauvais rêve, et en faire moins souvent." },
  },
  'racing-heart-anxiety': {
    en: { title: "Racing heart from anxiety", blurb: "What to do when your heart pounds, and when to get it checked." },
    ar: { title: "خفقان القلب بسبب القلق", blurb: "ماذا تفعل حين يتسارع قلبك، ومتى يجب أن تفحصه." },
    es: { title: "Palpitaciones por ansiedad", blurb: "Qué hacer cuando el corazón se acelera y cuándo revisarlo." },
    fr: { title: "Palpitations et anxiété", blurb: "Que faire quand le cœur s'emballe, et quand le faire contrôler." },
  },
  'fear-of-death': {
    en: { title: "Fear of death", blurb: "What to do when the thought grips you, and what loosens it over time." },
    ar: { title: "الخوف من الموت", blurb: "ماذا تفعل حين تتملّكك الفكرة، وما الذي يخفّفها مع الوقت." },
    es: { title: "Miedo a la muerte", blurb: "Qué hacer cuando la idea te atrapa y qué la afloja con el tiempo." },
    fr: { title: "Peur de la mort", blurb: "Que faire quand la pensée vous saisit, et ce qui l'apaise avec le temps." },
  },
} satisfies Record<string, Names>;

/** These guides in one language, ready to add to the end of a list of guides. */
export const extraGuideList = (code: keyof Names): GuideMeta[] =>
  Object.entries(EXTRA_META).map(([slug, names]) => ({ slug, ...names[code] }));
