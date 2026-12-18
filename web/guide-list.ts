/** The guide pages of the website: one per group of things people search for. Shared by the build and the app. */
export interface GuideMeta {
  slug: string;
  /** short name used in lists and links */
  title: string;
  blurb: string;
}

export const GUIDES: GuideMeta[] = [
  { slug: 'bilateral-stimulation', title: 'Bilateral stimulation', blurb: 'What it is, the three kinds, and how to try it free.' },
  { slug: 'bilateral-stimulation-music', title: 'Bilateral stimulation music and sounds', blurb: 'Left-right audio for calming, and why you need headphones.' },
  { slug: 'butterfly-hug', title: 'The butterfly hug', blurb: 'Step-by-step instructions and a free paced exercise.' },
  { slug: 'emdr-tapping', title: 'EMDR tapping', blurb: 'How tapping works in EMDR, and how it differs from EFT.' },
  { slug: 'what-is-emdr', title: 'What is EMDR?', blurb: 'The therapy explained in plain language.' },
  { slug: 'emdr-for-anxiety', title: 'EMDR for anxiety', blurb: 'What the research says, and what you can do yourself.' },
  { slug: 'free-online-emdr-tool', title: 'Free online EMDR tool', blurb: 'A free tool for the calming side of EMDR, with no sign-up.' },
  { slug: 'emdr-light-bar', title: 'Online EMDR light bar', blurb: 'A free on-screen alternative to a light bar.' },
  { slug: 'self-emdr-at-home', title: 'Can you do EMDR on yourself?', blurb: 'What is safe to do at home, and what is not.' },
  { slug: 'box-breathing', title: 'Box breathing', blurb: 'Four equal counts, with a free guided pacer.' },
  { slug: 'cyclic-sighing', title: 'Cyclic sighing', blurb: 'The double-inhale, long-exhale breathing technique.' },
  { slug: '5-4-3-2-1-grounding', title: '5-4-3-2-1 grounding', blurb: 'Use your five senses to come back to the present.' },
  { slug: 'calm-place-exercise', title: 'Calm place exercise', blurb: 'Build a mental place you can return to.' },
  { slug: 'container-exercise', title: 'Container exercise', blurb: 'Set worries aside until a better time.' },
  { slug: 'calming-exercises-for-anxiety', title: 'Calming exercises for anxiety', blurb: 'Nine exercises, and what each is best for.' },
  { slug: 'panic-attack-grounding', title: 'Panic attack: what to do now', blurb: 'Steps that help in the moment, and when to get help.' },
  { slug: '4-7-8-breathing', title: '4-7-8 breathing', blurb: 'A slow pattern for winding down, with a pacer.' },
  { slug: 'light-stream-exercise', title: 'Light stream exercise', blurb: 'A soothing image for tension in the body.' },
  { slug: 'emdr-resourcing', title: 'EMDR resourcing', blurb: 'Strengthen calm, courage and other inner resources.' },
  { slug: "find-emdr-therapist", title: "How to find an EMDR therapist", blurb: "Where to look, what training to check, and what to do while you wait." },
  { slug: "breathing-exercises-for-anxiety", title: "Breathing exercises for anxiety", blurb: "Five slow breathing exercises, with a free timer." },
  { slug: "grounding-techniques", title: "Grounding techniques", blurb: "Ten ways to come back to the present when anxiety takes over." },
  { slug: "how-to-stop-overthinking", title: "How to stop overthinking", blurb: "Six things that help when your mind will not let go." },
  { slug: "anxiety-at-night", title: "Anxiety at night", blurb: "How to calm racing thoughts and get back to sleep." },
  { slug: "test-anxiety", title: "Test anxiety", blurb: "Calm exam nerves before the test and during it." },
  { slug: "progressive-muscle-relaxation", title: "Progressive muscle relaxation", blurb: "A step-by-step script for releasing tension." },
  { slug: "vagus-nerve-exercises", title: "Vagus nerve exercises", blurb: "What the research supports, and what is hype." },
  { slug: "for-therapists", title: "For therapists", blurb: "A free tool to give clients for preparation and stabilisation." },
  { slug: "how-it-works", title: "How Calmtide works", blurb: "A one-minute video tour of the tool." },
];

/** Arabic names for the same guides, in the same order. Their pages live under /ar/. */
export const GUIDES_AR: GuideMeta[] = [
  { slug: 'bilateral-stimulation', title: 'التحفيز الثنائي', blurb: 'ما هو، وأنواعه الثلاثة، وكيف تجرّبه مجانًا.' },
  { slug: 'bilateral-stimulation-music', title: 'موسيقى وأصوات التحفيز الثنائي', blurb: 'صوت يتنقل بين الأذنين للتهدئة، ولماذا تحتاج إلى سماعات.' },
  { slug: 'butterfly-hug', title: 'عناق الفراشة', blurb: 'خطوات واضحة وتمرين مجاني بإيقاع مضبوط.' },
  { slug: 'emdr-tapping', title: 'الربت في EMDR', blurb: 'كيف يعمل الربت، وبماذا يختلف عن تقنية EFT.' },
  { slug: 'what-is-emdr', title: 'ما هو علاج EMDR؟', blurb: 'شرح مبسّط للعلاج بحركات العين.' },
  { slug: 'emdr-for-anxiety', title: 'علاج القلق بـ EMDR', blurb: 'ماذا تقول الأبحاث، وما الذي يمكنك فعله بنفسك.' },
  { slug: 'free-online-emdr-tool', title: 'أداة EMDR مجانية على الإنترنت', blurb: 'أداة مجانية للجانب المهدّئ من EMDR، بلا تسجيل.' },
  { slug: 'emdr-light-bar', title: 'شريط ضوء EMDR على الشاشة', blurb: 'بديل مجاني على الشاشة لشريط الضوء.' },
  { slug: 'self-emdr-at-home', title: 'هل يمكن تطبيق EMDR على نفسك؟', blurb: 'ما الآمن فعله في البيت، وما ليس كذلك.' },
  { slug: 'box-breathing', title: 'تمارين التنفس: التنفّس المربّع', blurb: 'أربع عدّات متساوية، مع مؤشّر إيقاع مجاني.' },
  { slug: 'cyclic-sighing', title: 'تمارين التنفس العميق: التنهّد الدوري', blurb: 'شهيق مزدوج ثم زفير طويل.' },
  { slug: '5-4-3-2-1-grounding', title: 'تمرين التأريض ⁦5-4-3-2-1⁩', blurb: 'استخدم حواسك الخمس لتعود إلى الحاضر.' },
  { slug: 'calm-place-exercise', title: 'تمرين المكان الهادئ', blurb: 'ابنِ مكانًا في ذهنك تعود إليه.' },
  { slug: 'container-exercise', title: 'تمرين الحاوية', blurb: 'ضع الهموم جانبًا إلى وقت أنسب.' },
  { slug: 'calming-exercises-for-anxiety', title: 'تمارين الاسترخاء وتخفيف القلق', blurb: 'تسعة تمارين، ومتى يناسبك كل منها.' },
  { slug: 'panic-attack-grounding', title: 'نوبة الهلع: ماذا تفعل الآن', blurb: 'خطوات تساعد في اللحظة، ومتى تطلب المساعدة.' },
  { slug: '4-7-8-breathing', title: 'تمرين التنفّس ⁦4-7-8⁩', blurb: 'نمط بطيء للاسترخاء، مع مؤشّر إيقاع.' },
  { slug: 'light-stream-exercise', title: 'تمرين تيار الضوء', blurb: 'صورة مهدّئة للتوتر في الجسد.' },
  { slug: 'emdr-resourcing', title: 'بناء الموارد في EMDR', blurb: 'قوِّ الهدوء والشجاعة وموارد داخلية أخرى.' },
  { slug: 'find-emdr-therapist', title: 'كيف تجد معالج EMDR', blurb: 'أين تبحث، وأي تدريب تتحقق منه، وماذا تفعل ريثما تنتظر.' },
  { slug: 'breathing-exercises-for-anxiety', title: 'تمارين التنفس للقلق', blurb: 'خمسة تمارين تنفّس بطيء، مع مؤقّت مجاني.' },
  { slug: 'grounding-techniques', title: 'تقنيات التأريض', blurb: 'عشر طرق تعيدك إلى الحاضر حين يستولي عليك القلق.' },
  { slug: 'how-to-stop-overthinking', title: 'كيف تتوقف عن كثرة التفكير', blurb: 'ستة أشياء تساعد حين لا يكفّ ذهنك عن الدوران.' },
  { slug: 'anxiety-at-night', title: 'القلق في الليل', blurb: 'كيف تهدّئ الأفكار المتسارعة وتعود إلى النوم.' },
  { slug: 'test-anxiety', title: 'قلق الامتحانات', blurb: 'هدّئ توتر الامتحان قبله وأثناءه.' },
  { slug: 'progressive-muscle-relaxation', title: 'الاسترخاء العضلي التدريجي', blurb: 'خطوات مفصّلة لإرخاء توتر الجسد.' },
  { slug: 'vagus-nerve-exercises', title: 'تمارين العصب الحائر', blurb: 'ما تدعمه الأبحاث، وما هو مبالغة.' },
  { slug: "for-therapists", title: "للمعالجين", blurb: "أداة مجانية تعطيها لمراجعيك للتحضير والتثبيت." },
  { slug: "how-it-works", title: "كيف يعمل Calmtide", blurb: "جولة بالفيديو في دقيقة واحدة." },
];
