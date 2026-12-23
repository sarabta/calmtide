import type { ExtraGuide } from './types';

export const GUIDE: ExtraGuide = {
  slug: 'nightmares',
  sources: {
    aasmNightmares:
      'Morgenthaler T. et al. (2018). Position paper for the treatment of nightmare disorder in adults: an American Academy of Sleep Medicine position paper. Journal of Clinical Sleep Medicine, 14(6).',
    mayoNightmares: 'Mayo Clinic. Nightmare disorder: symptoms and causes. mayoclinic.org.',
  },
  meta: {
    en: { title: "Nightmares", blurb: "How to settle after a bad dream, and how to have fewer of them." },
    ar: { title: "الكوابيس", blurb: "كيف تهدأ بعد حلم مزعج، وكيف تقلّ الكوابيس مع الوقت." },
    es: { title: "Pesadillas", blurb: "Cómo calmarte después de un mal sueño y cómo tener menos." },
    fr: { title: "Cauchemars", blurb: "Comment s'apaiser après un mauvais rêve, et en faire moins souvent." },
  },
  pages: {
    en: {
      metaTitle: "Nightmares: how to calm down after one and have fewer",
      description: "What to do when a nightmare wakes you, why nightmares happen, a simple way to rewrite a bad dream while awake, and when to see a doctor.",
      h1: "Nightmares: what to do tonight, and how to have fewer",
      lead: "A nightmare can leave you wide awake with a pounding heart, even when you know it was only a dream. Here is how to settle now, why nightmares happen, and a method that sleep specialists recommend when they keep coming back.",
      start: "grounding",
      startLabel: "Start guided grounding now",
      sections: [
        { h: "If a nightmare has just woken you", html: `<ol>
<li><strong>Turn on a soft light and look around.</strong> Say where you are and what day it is. This tells your body that the danger was in the dream.</li>
<li><strong>Feel something solid.</strong> Press your feet into the floor, or hold the edge of the blanket. The <a href="../5-4-3-2-1-grounding/">5-4-3-2-1 exercise</a> gives you five small steps to follow.</li>
<li><strong>Breathe out slowly.</strong> Breathe in gently, then make the out-breath longer than the in-breath, for a minute or two. The timer above can set the pace.</li>
<li><strong>Do not go back over the dream now.</strong> The middle of the night is the hardest time to think about it. Leave it for the daytime.</li>
<li><strong>Go back to bed when you feel sleepy.</strong> If you are still tense after about twenty minutes, sit somewhere dim and do something quiet first.</li>
</ol>` },
        { h: "Why nightmares happen", html: `<p>Nightmares are very common, and an occasional one is usually nothing to worry about. They tend to come in the second half of the night, during the stage of sleep with the most vivid dreams. These things can make them more likely:</p>
<ul>
<li><strong>Stress and worry,</strong> including big changes, a loss, or a hard period at work or home.</li>
<li><strong>Too little sleep,</strong> or sleeping at irregular hours.</li>
<li><strong>Frightening films, books or news</strong> close to bedtime.</li>
<li><strong>Some medicines,</strong> including certain antidepressants and blood pressure medicines, and alcohol or drugs, or stopping them. Do not stop a medicine on your own; ask your doctor or pharmacist.</li>
<li><strong>Something frightening that happened to you.</strong> Nightmares are common after trauma.</li>
</ul>
<p>People have always looked for messages in dreams. From a health point of view, a nightmare is not a sign that something bad is about to happen. It often says more about how tense or tired you have been.</p>` },
        { h: "Rewrite the dream while you are awake", html: `<p>This method is called imagery rehearsal. It is the treatment that the American Academy of Sleep Medicine recommends for adults with repeated nightmares. In studies it is usually taught by a professional, but the idea is simple enough to try with a mild bad dream:</p>
<ol>
<li><strong>Choose a mild dream,</strong> in the daytime. Not the worst one, and not one about something that really happened to you.</li>
<li><strong>Change it any way you like.</strong> A different ending, a different place, someone who helps. It does not need to make sense.</li>
<li><strong>Write down the new version</strong> in a few lines.</li>
<li><strong>Picture the new version</strong> for ten minutes or so each day, while awake. You rehearse only the new dream, not the old one.</li>
</ol>
<p><strong>If your nightmares are about something that really happened,</strong> do this with a therapist, not alone. The method does not help everyone, and a few people in the studies felt worse. Stop if it upsets you.</p>` },
        { h: "Habits for calmer nights", html: `<ul>
<li><strong>Keep the last hour gentle.</strong> No frightening films and no news. Dim the lights.</li>
<li><strong>Put the day's worries on paper</strong> early in the evening, so that they are not waiting for you in bed. See <a href="../anxiety-at-night/">anxiety at night</a>.</li>
<li><strong>Keep regular hours</strong> and give yourself enough time to sleep.</li>
<li><strong>End the day with a calm picture.</strong> The <a href="../calm-place-exercise/">calm place exercise</a> gives your mind somewhere pleasant to go before you fall asleep.</li>
<li><strong>Loosen your body.</strong> <a href="../progressive-muscle-relaxation/">Progressive muscle relaxation</a> works well in bed.</li>
</ul>` },
        { h: "When to see a doctor", html: `<p>See a doctor if nightmares come often, if you have become afraid to sleep, if they leave you tired or low in the day, or if they began after a new medicine. See one too if you shout, hit or get out of bed while dreaming. If they began after a frightening event, read <a href="../ptsd-and-emdr/">PTSD and EMDR</a>: treatment can help, even years later.</p>
<p>Calmtide can help you settle after a nightmare. It is not a treatment for nightmare disorder or for trauma. If you ever have thoughts of harming yourself, call your local emergency number or a crisis line, or wake someone you trust.</p>` },
      ],
      faq: [
        { q: "Why do I have nightmares every night?", a: "Stress, too little sleep, some medicines and frightening past events are common reasons. If nightmares come on most nights or make you afraid to sleep, see a doctor. Frequent nightmares can be treated." },
        { q: "How do I get back to sleep after a nightmare?", a: "Turn on a soft light, name where you are, and breathe out slowly for a minute or two. Leave the dream for the daytime, and go back to bed when you feel sleepy." },
        { q: "Are nightmares normal in children?", a: "Yes. They often begin between the ages of three and six and usually become less frequent with age. Comfort your child and stay a little while. See a doctor if they come often or make your child afraid of sleep." },
      ],
      sources: ['aasmNightmares', 'mayoNightmares', 'bootzin'],
    },
    ar: {
      metaTitle: "الكوابيس: كيف تهدأ بعد الكابوس وكيف تتخلص من تكراره",
      description: "ماذا تفعل حين يوقظك كابوس، وما أسباب الكوابيس والأحلام المزعجة، وطريقة بسيطة لإعادة كتابة الحلم وأنت مستيقظ، ومتى تراجع الطبيب.",
      h1: "الكوابيس: ماذا تفعل الليلة، وكيف تقلّ مع الوقت",
      lead: "قد يتركك الكابوس مستيقظًا تمامًا وقلبك يخفق بقوة، حتى وأنت تعرف أنه مجرد حلم. إليك كيف تهدأ الآن، ولماذا تحدث الكوابيس، وطريقة يوصي بها أطباء النوم حين تتكرر.",
      start: "grounding",
      startLabel: "ابدأ تمرين التأريض الآن",
      sections: [
        { h: "إن أيقظك كابوس الآن", html: `<ol>
<li><strong>أشعل ضوءًا خافتًا وانظر حولك.</strong> قل أين أنت وما هو اليوم. بهذا يفهم جسدك أن الخطر كان في الحلم.</li>
<li><strong>المس شيئًا ثابتًا.</strong> اضغط بقدميك على الأرض، أو أمسك بطرف الغطاء. ويعطيك <a href="../5-4-3-2-1-grounding/">تمرين الحواس الخمس</a> خمس خطوات صغيرة تتبعها.</li>
<li><strong>ازفر ببطء.</strong> خذ شهيقًا هادئًا، ثم اجعل الزفير أطول من الشهيق، لدقيقة أو دقيقتين. والمؤقّت أعلاه يضبط لك الإيقاع.</li>
<li><strong>لا تُعِد الحلم في ذهنك الآن.</strong> منتصف الليل هو أصعب وقت للتفكير فيه. اتركه للنهار.</li>
<li><strong>عُد إلى السرير حين تشعر بالنعاس.</strong> وإن بقيت متوترًا بعد نحو عشرين دقيقة، فاجلس أولًا في مكان خافت الإضاءة وافعل شيئًا هادئًا.</li>
</ol>` },
        { h: "ما أسباب الكوابيس", html: `<p>الكوابيس شائعة جدًا، والكابوس العابر لا يدعو عادةً إلى القلق. وهي تأتي غالبًا في النصف الثاني من الليل، في مرحلة النوم التي تكون فيها الأحلام أوضح. وهذه الأمور قد تزيدها:</p>
<ul>
<li><strong>الضغط والهموم،</strong> ومنها التغيّرات الكبيرة، أو فقد عزيز، أو فترة صعبة في العمل أو البيت.</li>
<li><strong>قلة النوم،</strong> أو النوم في أوقات غير منتظمة.</li>
<li><strong>الأفلام أو الكتب أو الأخبار المخيفة</strong> قبيل النوم.</li>
<li><strong>بعض الأدوية،</strong> ومنها أنواع من مضادات الاكتئاب وأدوية ضغط الدم، وكذلك الكحول أو المخدرات أو التوقف عنها. لا توقف دواءك من تلقاء نفسك، بل اسأل الطبيب أو الصيدلي.</li>
<li><strong>حدث مخيف مررت به.</strong> فالكوابيس شائعة بعد الصدمات.</li>
</ul>
<p>بحث الناس دائمًا عن رسائل في أحلامهم. أما من الناحية الصحية، فالكابوس ليس علامة على أن سوءًا سيقع. وكثيرًا ما يدل على مقدار ما كنت فيه من توتر أو تعب.</p>` },
        { h: "أعد كتابة الحلم وأنت مستيقظ", html: `<p>تُسمّى هذه الطريقة «التدرّب على الصور الذهنية»، وهي العلاج الذي توصي به الأكاديمية الأمريكية لطب النوم للبالغين الذين تتكرر كوابيسهم. في الدراسات يعلّمها عادةً مختص، لكن فكرتها بسيطة ويمكنك أن تجرّبها مع حلم مزعج خفيف:</p>
<ol>
<li><strong>اختر حلمًا خفيفًا،</strong> وفي النهار. لا تختر أسوأ أحلامك، ولا حلمًا عن شيء حدث لك فعلًا.</li>
<li><strong>غيّره كما تشاء.</strong> نهاية أخرى، أو مكان آخر، أو شخص يأتي للمساعدة. ليس من الضروري أن يكون منطقيًا.</li>
<li><strong>اكتب النسخة الجديدة</strong> في بضعة أسطر.</li>
<li><strong>تخيّل النسخة الجديدة</strong> نحو عشر دقائق كل يوم وأنت مستيقظ. تتدرّب على الحلم الجديد فقط، لا على القديم.</li>
</ol>
<p><strong>إن كانت كوابيسك عن شيء حدث لك فعلًا،</strong> فافعل ذلك مع معالج نفسي، لا وحدك. هذه الطريقة لا تنفع الجميع، وقد شعر عدد قليل من المشاركين في الدراسات بأن حالهم ساءت. توقف إن أزعجتك.</p>` },
        { h: "عادات لليالٍ أهدأ", html: `<ul>
<li><strong>اجعل الساعة الأخيرة هادئة.</strong> بلا أفلام مخيفة ولا أخبار، وبأضواء خافتة.</li>
<li><strong>اكتب هموم اليوم على ورقة</strong> في أول المساء، كي لا تنتظرك في السرير. انظر <a href="../anxiety-at-night/">القلق في الليل</a>.</li>
<li><strong>حافظ على مواعيد منتظمة</strong> وامنح نفسك وقتًا كافيًا للنوم.</li>
<li><strong>اختم يومك بصورة هادئة.</strong> يعطي <a href="../calm-place-exercise/">تمرين المكان الهادئ</a> ذهنك مكانًا مريحًا يذهب إليه قبل أن تنام.</li>
<li><strong>أرخِ جسدك.</strong> <a href="../progressive-muscle-relaxation/">الاسترخاء العضلي التدريجي</a> مناسب جدًا وأنت في السرير.</li>
</ul>` },
        { h: "متى تراجع الطبيب", html: `<p>راجع طبيبًا إذا كثرت الكوابيس، أو صرت تخاف من النوم، أو كانت تتركك متعبًا أو حزينًا في النهار، أو إذا بدأت بعد دواء جديد. وراجعه أيضًا إن كنت تصرخ أو تضرب أو تنهض من السرير وأنت تحلم. وإن بدأت بعد حدث مخيف فاقرأ <a href="../ptsd-and-emdr/">اضطراب ما بعد الصدمة وEMDR</a>: قد يساعدك العلاج حتى بعد سنوات.</p>
<p>يمكن لتمارين Calmtide أن تساعدك على الهدوء بعد الكابوس، لكنها ليست علاجًا لاضطراب الكوابيس ولا للصدمة. وإن راودتك أفكار عن إيذاء نفسك، فاتصل برقم الطوارئ في بلدك أو بخط دعم نفسي، أو أيقظ شخصًا تثق به.</p>` },
      ],
      faq: [
        { q: "لماذا أرى كوابيس كل ليلة؟", a: "من الأسباب الشائعة الضغط النفسي، وقلة النوم، وبعض الأدوية، وأحداث مخيفة مررت بها. إن كانت الكوابيس تأتيك معظم الليالي أو تجعلك تخاف من النوم فراجع طبيبًا. الكوابيس المتكررة يمكن علاجها." },
        { q: "كيف أعود إلى النوم بعد الكابوس؟", a: "أشعل ضوءًا خافتًا، وقل أين أنت، وازفر ببطء لدقيقة أو دقيقتين. اترك الحلم للنهار، وعُد إلى السرير حين تشعر بالنعاس." },
        { q: "هل الكوابيس طبيعية عند الأطفال؟", a: "نعم. تبدأ غالبًا بين الثالثة والسادسة من العمر، وتقلّ عادةً مع التقدّم في السن. طمئن طفلك وابقَ معه قليلًا. وراجع طبيبًا إن كثرت أو جعلته يخاف من النوم." },
      ],
      sources: ['aasmNightmares', 'mayoNightmares', 'bootzin'],
    },
    es: {
      metaTitle: "Pesadillas: cómo calmarte después y cómo tener menos",
      description: "Qué hacer cuando te despierta una pesadilla, por qué ocurren, una forma sencilla de reescribir el sueño estando despierto y cuándo ir al médico.",
      h1: "Pesadillas: qué hacer esta noche y cómo tener menos",
      lead: "Una pesadilla puede dejarte completamente despierto y con el corazón a mil, aunque sepas que solo era un sueño. Aquí verás cómo calmarte ahora, por qué ocurren y un método que recomiendan los especialistas del sueño cuando se repiten.",
      start: "grounding",
      startLabel: "Empezar el anclaje guiado",
      sections: [
        { h: "Si una pesadilla acaba de despertarte", html: `<ol>
<li><strong>Enciende una luz suave y mira a tu alrededor.</strong> Di dónde estás y qué día es. Así tu cuerpo entiende que el peligro estaba en el sueño.</li>
<li><strong>Toca algo firme.</strong> Apoya los pies en el suelo o agarra el borde de la manta. El <a href="../5-4-3-2-1-grounding/">ejercicio 5-4-3-2-1</a> te da cinco pasos pequeños que seguir.</li>
<li><strong>Suelta el aire despacio.</strong> Inhala con suavidad y haz que la exhalación dure más que la inhalación, durante uno o dos minutos. El temporizador de arriba puede marcarte el ritmo.</li>
<li><strong>No repases el sueño ahora.</strong> La mitad de la noche es el peor momento para pensar en él. Déjalo para el día.</li>
<li><strong>Vuelve a la cama cuando tengas sueño.</strong> Si sigues tenso después de unos veinte minutos, siéntate antes en un sitio con poca luz y haz algo tranquilo.</li>
</ol>` },
        { h: "Por qué ocurren las pesadillas", html: `<p>Las pesadillas son muy frecuentes, y tener una de vez en cuando no suele ser motivo de preocupación. Suelen llegar en la segunda mitad de la noche, en la fase del sueño con los sueños más vívidos. Estas cosas pueden hacerlas más probables:</p>
<ul>
<li><strong>El estrés y las preocupaciones,</strong> como los grandes cambios, una pérdida o una mala época en el trabajo o en casa.</li>
<li><strong>Dormir poco,</strong> o dormir a horas irregulares.</li>
<li><strong>Las películas, los libros o las noticias que dan miedo</strong> justo antes de acostarte.</li>
<li><strong>Algunos medicamentos,</strong> como ciertos antidepresivos y fármacos para la tensión, y también el alcohol o las drogas, o dejar de tomarlos. No dejes un medicamento por tu cuenta; pregunta a tu médico o farmacéutico.</li>
<li><strong>Algo aterrador que te ocurrió.</strong> Las pesadillas son frecuentes después de un trauma.</li>
</ul>
<p>La gente siempre ha buscado mensajes en los sueños. Desde el punto de vista de la salud, una pesadilla no es señal de que vaya a pasar algo malo. A menudo dice más de lo tenso o cansado que has estado.</p>` },
        { h: "Reescribe el sueño mientras estás despierto", html: `<p>Este método se llama ensayo en imaginación. Es el tratamiento que la Academia Estadounidense de Medicina del Sueño recomienda para adultos con pesadillas repetidas. En los estudios suele enseñarlo un profesional, pero la idea es lo bastante sencilla para probarla con un mal sueño leve:</p>
<ol>
<li><strong>Elige un sueño leve,</strong> y hazlo de día. Que no sea el peor, ni uno sobre algo que te ocurrió de verdad.</li>
<li><strong>Cámbialo como quieras.</strong> Otro final, otro lugar, alguien que ayuda. No hace falta que tenga sentido.</li>
<li><strong>Escribe la nueva versión</strong> en unas pocas líneas.</li>
<li><strong>Imagina la nueva versión</strong> unos diez minutos al día, despierto. Solo ensayas el sueño nuevo, no el antiguo.</li>
</ol>
<p><strong>Si tus pesadillas tratan de algo que ocurrió de verdad,</strong> hazlo con un terapeuta, no a solas. El método no ayuda a todo el mundo, y unas pocas personas en los estudios se sintieron peor. Para si te altera.</p>` },
        { h: "Hábitos para noches más tranquilas", html: `<ul>
<li><strong>Haz que la última hora sea tranquila.</strong> Sin películas de miedo ni noticias, y con luces bajas.</li>
<li><strong>Pon en papel las preocupaciones del día</strong> a primera hora de la noche, para que no te esperen en la cama. Consulta <a href="../anxiety-at-night/">ansiedad por la noche</a>.</li>
<li><strong>Mantén horarios regulares</strong> y date tiempo suficiente para dormir.</li>
<li><strong>Termina el día con una imagen tranquila.</strong> El <a href="../calm-place-exercise/">ejercicio del lugar tranquilo</a> le da a tu mente un sitio agradable al que ir antes de dormirte.</li>
<li><strong>Afloja el cuerpo.</strong> La <a href="../progressive-muscle-relaxation/">relajación muscular progresiva</a> va muy bien en la cama.</li>
</ul>` },
        { h: "Cuándo acudir al médico", html: `<p>Acude a un médico si las pesadillas son frecuentes, si has empezado a tener miedo de dormir, si te dejan cansado o decaído durante el día, o si empezaron con un medicamento nuevo. Acude también si gritas, das golpes o te levantas de la cama mientras sueñas. Si empezaron después de un hecho aterrador, lee <a href="../ptsd-and-emdr/">estrés postraumático y EMDR</a>: el tratamiento puede ayudar, incluso años después.</p>
<p>Calmtide puede ayudarte a calmarte después de una pesadilla. No es un tratamiento para el trastorno de pesadillas ni para el trauma. Si alguna vez piensas en hacerte daño, llama a tu número local de emergencias o a una línea de ayuda, o despierta a alguien de confianza.</p>` },
      ],
      faq: [
        { q: "¿Por qué tengo pesadillas todas las noches?", a: "El estrés, dormir poco, algunos medicamentos y los hechos aterradores del pasado son motivos frecuentes. Si las tienes casi todas las noches o te dan miedo de dormir, acude a un médico. Las pesadillas frecuentes se pueden tratar." },
        { q: "¿Cómo vuelvo a dormirme después de una pesadilla?", a: "Enciende una luz suave, di dónde estás y suelta el aire despacio durante uno o dos minutos. Deja el sueño para el día y vuelve a la cama cuando tengas sueño." },
        { q: "¿Son normales las pesadillas en los niños?", a: "Sí. Suelen empezar entre los tres y los seis años y normalmente disminuyen con la edad. Consuela a tu hijo y quédate un rato con él. Acude a un médico si son frecuentes o le dan miedo de dormir." },
      ],
      sources: ['aasmNightmares', 'mayoNightmares', 'bootzin'],
    },
    fr: {
      metaTitle: "Cauchemars : comment se calmer après, et en faire moins",
      description: "Que faire quand un cauchemar vous réveille, pourquoi on en fait, une façon simple de réécrire le rêve une fois éveillé, et quand consulter.",
      h1: "Cauchemars : que faire cette nuit, et comment en faire moins",
      lead: "Un cauchemar peut vous laisser bien réveillé, le cœur battant, même quand vous savez que ce n'était qu'un rêve. Voici comment vous apaiser maintenant, pourquoi les cauchemars surviennent, et une méthode que les spécialistes du sommeil recommandent quand ils se répètent.",
      start: "grounding",
      startLabel: "Lancer l'ancrage guidé",
      sections: [
        { h: "Si un cauchemar vient de vous réveiller", html: `<ol>
<li><strong>Allumez une lumière douce et regardez autour de vous.</strong> Dites où vous êtes et quel jour on est. Votre corps comprend ainsi que le danger était dans le rêve.</li>
<li><strong>Touchez quelque chose de solide.</strong> Appuyez vos pieds au sol ou tenez le bord de la couverture. L'<a href="../5-4-3-2-1-grounding/">exercice 5-4-3-2-1</a> vous donne cinq petites étapes à suivre.</li>
<li><strong>Expirez lentement.</strong> Inspirez doucement, puis faites durer l'expiration plus longtemps que l'inspiration, pendant une ou deux minutes. Le minuteur ci-dessus peut donner le rythme.</li>
<li><strong>Ne repassez pas le rêve maintenant.</strong> Le milieu de la nuit est le pire moment pour y penser. Laissez-le pour la journée.</li>
<li><strong>Retournez au lit quand vous avez sommeil.</strong> Si vous êtes encore tendu après une vingtaine de minutes, asseyez-vous d'abord dans un endroit peu éclairé et faites quelque chose de calme.</li>
</ol>` },
        { h: "Pourquoi fait-on des cauchemars ?", html: `<p>Les cauchemars sont très fréquents, et en faire un de temps en temps n'a en général rien d'inquiétant. Ils viennent plutôt dans la seconde moitié de la nuit, pendant la phase de sommeil où les rêves sont les plus vifs. Voici ce qui peut les favoriser :</p>
<ul>
<li><strong>Le stress et les soucis,</strong> dont les grands changements, un deuil, ou une période difficile au travail ou à la maison.</li>
<li><strong>Le manque de sommeil,</strong> ou des horaires irréguliers.</li>
<li><strong>Les films, les livres ou les informations effrayants</strong> juste avant de dormir.</li>
<li><strong>Certains médicaments,</strong> dont des antidépresseurs et des traitements de la tension, ainsi que l'alcool ou les drogues, ou leur arrêt. N'arrêtez pas un médicament de vous-même ; demandez à votre médecin ou à votre pharmacien.</li>
<li><strong>Un événement effrayant que vous avez vécu.</strong> Les cauchemars sont fréquents après un traumatisme.</li>
</ul>
<p>On a toujours cherché des messages dans les rêves. Du point de vue de la santé, un cauchemar n'annonce pas un malheur. Il en dit souvent plus sur votre tension ou votre fatigue des derniers jours.</p>` },
        { h: "Réécrire le rêve une fois éveillé", html: `<p>Cette méthode s'appelle la répétition par imagerie mentale. C'est le traitement que l'Académie américaine de médecine du sommeil recommande aux adultes qui font des cauchemars répétés. Dans les études, un professionnel l'enseigne le plus souvent, mais l'idée est assez simple pour l'essayer avec un mauvais rêve léger :</p>
<ol>
<li><strong>Choisissez un rêve léger,</strong> en pleine journée. Ni le pire, ni un rêve sur quelque chose que vous avez réellement vécu.</li>
<li><strong>Changez-le comme vous voulez.</strong> Une autre fin, un autre lieu, quelqu'un qui vient aider. Il n'a pas besoin d'être logique.</li>
<li><strong>Écrivez la nouvelle version</strong> en quelques lignes.</li>
<li><strong>Imaginez la nouvelle version</strong> une dizaine de minutes par jour, éveillé. Vous ne répétez que le nouveau rêve, pas l'ancien.</li>
</ol>
<p><strong>Si vos cauchemars portent sur un événement réel,</strong> faites-le avec un thérapeute, pas seul. La méthode n'aide pas tout le monde, et quelques personnes se sont senties plus mal dans les études. Arrêtez si cela vous bouleverse.</p>` },
        { h: "Des habitudes pour des nuits plus calmes", html: `<ul>
<li><strong>Gardez la dernière heure paisible.</strong> Pas de film effrayant, pas d'informations, et des lumières tamisées.</li>
<li><strong>Couchez les soucis du jour sur le papier</strong> en début de soirée, pour qu'ils ne vous attendent pas au lit. Voir <a href="../anxiety-at-night/">l'anxiété la nuit</a>.</li>
<li><strong>Gardez des horaires réguliers</strong> et donnez-vous assez de temps pour dormir.</li>
<li><strong>Terminez la journée sur une image calme.</strong> L'<a href="../calm-place-exercise/">exercice du lieu calme</a> offre à votre esprit un endroit agréable où aller avant de vous endormir.</li>
<li><strong>Détendez votre corps.</strong> La <a href="../progressive-muscle-relaxation/">relaxation musculaire progressive</a> convient très bien au lit.</li>
</ul>` },
        { h: "Quand consulter un médecin", html: `<p>Consultez un médecin si les cauchemars sont fréquents, si vous avez maintenant peur de dormir, s'ils vous laissent fatigué ou abattu dans la journée, ou s'ils ont commencé avec un nouveau médicament. Consultez aussi si vous criez, donnez des coups ou quittez le lit en rêvant. S'ils ont commencé après un événement effrayant, lisez <a href="../ptsd-and-emdr/">stress post-traumatique et EMDR</a> : un traitement peut aider, même des années plus tard.</p>
<p>Calmtide peut vous aider à vous apaiser après un cauchemar. Ce n'est pas un traitement du trouble des cauchemars ni d'un traumatisme. Si vous avez un jour des pensées de vous faire du mal, appelez votre numéro d'urgence local ou une ligne d'écoute, ou réveillez une personne de confiance.</p>` },
      ],
      faq: [
        { q: "Pourquoi est-ce que je fais des cauchemars toutes les nuits ?", a: "Le stress, le manque de sommeil, certains médicaments et des événements effrayants du passé sont des raisons fréquentes. S'ils viennent presque chaque nuit ou vous font craindre de dormir, consultez un médecin. Les cauchemars fréquents se soignent." },
        { q: "Comment me rendormir après un cauchemar ?", a: "Allumez une lumière douce, dites où vous êtes et expirez lentement pendant une ou deux minutes. Laissez le rêve pour la journée, et retournez au lit quand vous avez sommeil." },
        { q: "Les cauchemars sont-ils normaux chez l'enfant ?", a: "Oui. Ils commencent souvent entre trois et six ans et deviennent en général moins fréquents avec l'âge. Rassurez votre enfant et restez un moment avec lui. Consultez s'ils sont fréquents ou lui font peur de dormir." },
      ],
      sources: ['aasmNightmares', 'mayoNightmares', 'bootzin'],
    },
  },
};
