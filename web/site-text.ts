/** The fixed wording of the guide pages (web/build-guides.ts) and of the tools on them (web/tool.ts), per language. */

export interface SiteText {
  open: string;
  openShort: string;
  share: string;
  copied: string;
  eyebrow: string;
  note: string;
  faq: string;
  tryNow: string;
  tryText: string;
  more: string;
  sources: string;
  /** words before the date a guide was last changed */
  updated: string;
  disclaimer: string;
  privacy: string;
  /** words before the email address in the footer */
  contact: string;
  source: string;
  languages: string;
  day: string;
  night: string;
  arrow: string;
}

export interface ToolText {
  start: string;
  stop: string;
  pause: string;
  resume: string;
  again: string;
  sound: string;
  length: string;
  minutes: string;
  normal: string;
  notice: string;
  speed: string;
  tones: string;
  dot: string;
  left: string;
  right: string;
  set: string;
  rest: string;
  done: string;
  dotHow: string;
  soundHow: string;
  tapHow: string;
  safe: string;
}

export const SITE_TEXT_EN: SiteText = {
  open: 'Open the free tool',
  openShort: 'Open',
  share: 'Share this guide',
  copied: 'Link copied',
  eyebrow: 'Free for everyone',
  note: 'No sign-up, no subscription, no adverts. Works on phone and computer.',
  faq: 'Common questions',
  tryNow: 'Try it now',
  tryText: 'Calmtide is free for everyone. Nothing to install, and nothing you enter leaves your device.',
  more: 'More guides',
  sources: 'Sources',
  updated: 'Updated',
  disclaimer:
    'Calmtide is a self-care tool, not therapy or medical care. It does not diagnose, treat or cure any condition. If you are in danger or thinking about ending your life, call your local emergency number now.',
  privacy: 'Privacy',
  contact: 'Contact:',
  source: 'Source',
  languages: 'Language',
  day: 'Switch to day view',
  night: 'Switch to night view',
  arrow: '&rarr;',
};

export const SITE_TEXT_AR: SiteText = {
  open: 'افتح الأداة المجانية',
  openShort: 'افتح',
  share: 'شارك هذا الدليل',
  copied: 'تم نسخ الرابط',
  eyebrow: 'مجاني للجميع',
  note: 'بلا تسجيل، بلا اشتراك، بلا إعلانات. يعمل على الهاتف والحاسوب.',
  faq: 'أسئلة شائعة',
  tryNow: 'جرّبه الآن',
  tryText: 'Calmtide مجاني للجميع. لا شيء تثبّته، ولا شيء مما تدخله يغادر جهازك.',
  more: 'أدلّة أخرى',
  sources: 'المصادر',
  updated: 'آخر تحديث:',
  disclaimer:
    'Calmtide أداة للعناية الذاتية، وليس علاجًا ولا رعاية طبية. لا يشخّص أي حالة ولا يعالجها ولا يشفيها. إذا كنت في خطر أو تفكّر في إنهاء حياتك، اتصل برقم الطوارئ المحلي الآن.',
  privacy: 'الخصوصية',
  contact: 'تواصل معنا:',
  source: 'المصدر',
  languages: 'اللغة',
  day: 'التبديل إلى الوضع النهاري',
  night: 'التبديل إلى الوضع الليلي',
  arrow: '&larr;',
};

export const TOOL_TEXT_EN: ToolText = {
  start: 'Start',
  stop: 'Stop',
  pause: 'Pause',
  resume: 'Resume',
  again: 'Start again',
  sound: 'Soft sound cue',
  length: 'How long',
  minutes: '{n} min',
  normal: 'Breathe normally',
  notice: 'Notice how you feel',
  speed: 'Speed',
  tones: 'Left-right tones (headphones)',
  dot: 'Moving dot',
  left: 'Left',
  right: 'Right',
  set: 'Set {n} of {total}',
  rest: 'Rest. Next set in {n}',
  done: 'Done. Take a slow breath and notice how you feel.',
  dotHow: 'Keep your head still and follow the dot with your eyes.',
  soundHow: 'Put headphones on and let the tone move from side to side.',
  tapHow: 'Tap the side that lights up: left hand, right hand, slowly.',
  safe: 'Three short, slow sets with a rest between them. If you have epilepsy or are sensitive to moving light, switch the dot off and use the tones. Stop if you feel worse.',
};

export const TOOL_TEXT_AR: ToolText = {
  start: 'ابدأ',
  stop: 'إيقاف',
  pause: 'إيقاف مؤقت',
  resume: 'متابعة',
  again: 'ابدأ من جديد',
  sound: 'إشارة صوتية هادئة',
  length: 'المدة',
  minutes: '{n} د',
  normal: 'تنفّس بشكل طبيعي',
  notice: 'لاحظ كيف تشعر',
  speed: 'السرعة',
  tones: 'نغمات يمين-يسار (بسماعات)',
  dot: 'النقطة المتحركة',
  left: 'يسار',
  right: 'يمين',
  set: 'المجموعة {n} من {total}',
  rest: 'استرح. المجموعة التالية بعد {n}',
  done: 'انتهى. خذ نفسًا بطيئًا ولاحظ كيف تشعر.',
  dotHow: 'أبقِ رأسك ثابتًا وتابع النقطة بعينيك.',
  soundHow: 'ضع السماعات ودع النغمة تنتقل من جانب إلى آخر.',
  tapHow: 'اربت على الجانب الذي يضيء: اليد اليسرى ثم اليمنى، ببطء.',
  safe: 'ثلاث مجموعات قصيرة وبطيئة بينها استراحة. إذا كنت مصابًا بالصرع أو تتحسس من الضوء المتحرك فأوقف النقطة واستخدم النغمات. توقّف إذا شعرت بأنك أسوأ.',
};
