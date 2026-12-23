import type { ExtraGuide } from './types';

export const GUIDE: ExtraGuide = {
  slug: 'racing-heart-anxiety',
  sources: {
    nhsPalpitations: 'NHS. Heart palpitations. nhs.uk.',
  },
  meta: {
    en: { title: "Racing heart from anxiety", blurb: "What to do when your heart pounds, and when to get it checked." },
    ar: { title: "خفقان القلب بسبب القلق", blurb: "ماذا تفعل حين يتسارع قلبك، ومتى يجب أن تفحصه." },
    es: { title: "Palpitaciones por ansiedad", blurb: "Qué hacer cuando el corazón se acelera y cuándo revisarlo." },
    fr: { title: "Palpitations et anxiété", blurb: "Que faire quand le cœur s'emballe, et quand le faire contrôler." },
  },
  pages: {
    en: {
      metaTitle: "Heart palpitations from anxiety: what to do and when to worry",
      description: "Why anxiety makes your heart race or pound, five steps to calm it now, other common causes, and the warning signs that need urgent medical help.",
      h1: "Racing heart from anxiety: how to calm it",
      lead: "Anxiety can make your heart race, pound or seem to skip a beat. It is frightening, and it is usually harmless. Here is when to get help first, then what to do now and how to have fewer episodes.",
      start: "breath-coherent",
      startLabel: "Start the slow breathing pacer",
      sections: [
        { h: "First: when to get help now", html: `<p><strong>Call your local emergency number</strong> if a racing or pounding heart does not settle, or if it comes with chest pain or pressure, shortness of breath, or fainting or feeling that you will faint. Do not drive yourself. You cannot tell for certain on your own whether it is anxiety, so if you are in doubt, get checked.</p>` },
        { h: "Why anxiety makes your heart race", html: `<p>When you feel threatened, your body releases adrenaline. Your heart beats faster and harder to send blood to your muscles. This happens in the same way when the threat is a thought, a memory or a worry. It can feel like racing, pounding, fluttering or a missed beat, in your chest, neck or throat.</p>
<p>Then a loop can start. You notice your heartbeat, you worry about it, and the worry releases more adrenaline. The more closely you listen, the louder it seems. The steps below are meant to break that loop.</p>` },
        { h: "What to do now", html: `<ol>
<li><strong>Sit down and loosen what is tight.</strong> Drop your shoulders and unclench your jaw.</li>
<li><strong>Slow your breathing.</strong> Breathe in gently for about five seconds and out for about five. Use the timer above. Keep the breaths soft, not deep, and stop if you feel dizzy.</li>
<li><strong>Say what is happening.</strong> For example: my heart is fast because my body thinks there is danger, and it will slow down.</li>
<li><strong>Move your attention outward.</strong> Name things that you can see and hear around you. <a href="../grounding-techniques/">Grounding techniques</a> has ten ways to do this.</li>
<li><strong>Stop checking your pulse.</strong> Checking again and again keeps your attention on your heart. Give it a few minutes instead.</li>
</ol>
<p>Your heart may take several minutes to slow down, because adrenaline needs time to clear. If fear rises very fast along with other symptoms, see <a href="../panic-attack-grounding/">what to do in a panic attack</a>.</p>` },
        { h: "It is not always anxiety", html: `<p>Many things can make you notice your heartbeat, and several can happen at once:</p>
<ul>
<li><strong>Coffee, energy drinks, nicotine, alcohol or drugs.</strong></li>
<li><strong>Too little sleep, or hard exercise.</strong></li>
<li><strong>Some medicines.</strong> Ask your doctor or pharmacist before you change anything.</li>
<li><strong>Pregnancy or the menopause.</strong></li>
<li><strong>Health conditions,</strong> such as anaemia from low iron, an overactive thyroid or a heart rhythm problem.</li>
</ul>
<p>This is why a check-up is worth it if you have never had one for this. A doctor can listen to your heart and may record it with a quick, painless test called an ECG. Knowing the result can also make the next episode less frightening.</p>` },
        { h: "How to have fewer episodes", html: `<ul>
<li><strong>Cut down on caffeine, nicotine and alcohol</strong> for two weeks and see if anything changes.</li>
<li><strong>Practise slow breathing on ordinary days.</strong> A few minutes a day makes it easier to use when you need it. See <a href="../breathing-exercises-for-anxiety/">breathing exercises for anxiety</a>.</li>
<li><strong>Note when it happens.</strong> Time, place, what you had to drink, what was on your mind. A pattern often appears, and the notes help your doctor.</li>
<li><strong>Protect your sleep.</strong> If it happens mostly in bed, see <a href="../anxiety-at-night/">anxiety at night</a>.</li>
<li><strong>Keep moving,</strong> once a doctor has told you that your heart is fine. Avoiding all effort out of fear can make the fear grow.</li>
</ul>` },
        { h: "When to see a doctor", html: `<p>Make an appointment if the palpitations keep coming back or are getting more frequent, if they last longer than a few minutes, or if you have a heart condition or heart problems run in your family. See a doctor too if worry about your heart is taking over your days, even after normal tests. That worry can be treated.</p>
<p>Calmtide's exercises can help with the anxiety. They cannot tell you whether your heart is healthy, and they do not replace a medical check.</p>` },
      ],
      faq: [
        { q: "How long do palpitations from anxiety last?", a: "They can last for seconds or minutes, and sometimes longer. They usually ease as the anxiety does. If they do not settle, or you have chest pain, breathlessness or faintness, get emergency help." },
        { q: "How do I know if it is anxiety or my heart?", a: "You cannot be sure on your own. Palpitations that come with worry and pass as you calm down are often anxiety, but a doctor should check palpitations that are new, frequent or long-lasting." },
        { q: "Does breathing slow a racing heart?", a: "Slow breathing supports the part of the nervous system that calms the heart, and many people feel steadier within minutes. Your heart rate may take a little longer to come down." },
      ],
      sources: ['nhsPalpitations', 'laborde', 'fincham'],
    },
    ar: {
      metaTitle: "خفقان القلب بسبب القلق: ماذا تفعل ومتى يكون خطيرًا",
      description: "لماذا يسبّب القلق والخوف تسارع ضربات القلب، وخمس خطوات لتهدئته الآن، وأسباب شائعة أخرى للخفقان، والعلامات التي تحتاج إلى مساعدة طبية عاجلة.",
      h1: "خفقان القلب بسبب القلق: كيف تهدّئه",
      lead: "قد يجعل القلق قلبك يتسارع أو يخفق بقوة أو كأنه يفوّت نبضة. الأمر مخيف، لكنه غير ضار في الغالب. إليك أولًا متى تطلب المساعدة، ثم ماذا تفعل الآن، وكيف تقلّ هذه النوبات.",
      start: "breath-coherent",
      startLabel: "ابدأ مؤشّر التنفّس البطيء",
      sections: [
        { h: "أولًا: متى تطلب المساعدة فورًا", html: `<p><strong>اتصل برقم الطوارئ في بلدك</strong> إذا لم يهدأ تسارع القلب أو خفقانه، أو إذا رافقه ألم أو ضغط في الصدر، أو ضيق في النفَس، أو إغماء أو شعور بقرب الإغماء. ولا تَقُد السيارة بنفسك. لا يمكنك أن تتأكد وحدك من أن السبب هو القلق، فإن كان لديك شك فاطلب الفحص.</p>` },
        { h: "لماذا يسرّع القلق ضربات القلب", html: `<p>حين تشعر بالتهديد يفرز جسدك الأدرينالين، فينبض القلب أسرع وأقوى ليرسل الدم إلى العضلات. ويحدث الأمر نفسه حين يكون التهديد فكرة أو ذكرى أو همًّا. وقد تحسّه تسارعًا أو خفقانًا أو رفرفة أو نبضة ناقصة، في الصدر أو الرقبة أو الحلق.</p>
<p>ثم قد تبدأ حلقة مفرغة: تنتبه إلى نبضك فتقلق منه، والقلق يفرز مزيدًا من الأدرينالين. وكلما أصغيت إليه أكثر بدا أعلى. والخطوات التالية غايتها كسر هذه الحلقة.</p>` },
        { h: "ماذا تفعل الآن", html: `<ol>
<li><strong>اجلس وأرخِ ما هو مشدود.</strong> أنزل كتفيك وأرخِ فكّك.</li>
<li><strong>أبطئ تنفّسك.</strong> خذ شهيقًا هادئًا نحو خمس ثوانٍ، وازفر نحو خمس. استخدم المؤقّت أعلاه. اجعل أنفاسك ناعمة لا عميقة، وتوقف إن شعرت بدوار.</li>
<li><strong>قل لنفسك ما يحدث.</strong> مثلًا: قلبي سريع لأن جسدي يظن أن هناك خطرًا، وسوف يهدأ.</li>
<li><strong>انقل انتباهك إلى الخارج.</strong> سمِّ أشياء تراها وتسمعها من حولك. تجد في <a href="../grounding-techniques/">تقنيات التأريض</a> عشر طرق لذلك.</li>
<li><strong>توقف عن قياس نبضك.</strong> تكرار القياس يُبقي انتباهك على قلبك. أمهله بضع دقائق بدلًا من ذلك.</li>
</ol>
<p>قد يحتاج قلبك إلى عدة دقائق حتى يهدأ، لأن أثر الأدرينالين لا يزول فورًا. وإن تصاعد الخوف بسرعة كبيرة مع أعراض أخرى، فانظر <a href="../panic-attack-grounding/">ماذا تفعل في نوبة الهلع</a>.</p>` },
        { h: "ليس القلق هو السبب دائمًا", html: `<p>أمور كثيرة قد تجعلك تنتبه إلى نبض قلبك، وقد يجتمع أكثر من سبب:</p>
<ul>
<li><strong>القهوة ومشروبات الطاقة والنيكوتين والكحول والمخدرات.</strong></li>
<li><strong>قلة النوم، أو الجهد البدني الشديد.</strong></li>
<li><strong>بعض الأدوية.</strong> اسأل الطبيب أو الصيدلي قبل أن تغيّر أي شيء.</li>
<li><strong>الحمل أو سنّ انقطاع الطمث.</strong></li>
<li><strong>حالات صحية،</strong> مثل فقر الدم الناتج عن نقص الحديد، أو فرط نشاط الغدة الدرقية، أو اضطراب في نظم القلب.</li>
</ul>
<p>لهذا يستحق الأمر فحصًا إن لم تكن قد فحصته من قبل. يستمع الطبيب إلى قلبك، وقد يجري لك تخطيطًا للقلب، وهو فحص سريع لا يؤلم. ومعرفة النتيجة قد تجعل المرة القادمة أقل إخافة.</p>` },
        { h: "كيف تقلّ هذه النوبات", html: `<ul>
<li><strong>خفّف الكافيين والنيكوتين والكحول</strong> أسبوعين، وانظر هل يتغيّر شيء.</li>
<li><strong>تدرّب على التنفّس البطيء في الأيام العادية.</strong> بضع دقائق كل يوم تجعل استخدامه أسهل حين تحتاج إليه. انظر <a href="../breathing-exercises-for-anxiety/">تمارين التنفس للقلق</a>.</li>
<li><strong>سجّل متى يحدث.</strong> الوقت، والمكان، وما شربته، وما كان يشغل بالك. كثيرًا ما يظهر نمط واضح، وهذه الملاحظات تفيد طبيبك.</li>
<li><strong>حافظ على نومك.</strong> وإن كان يحدث غالبًا في السرير فانظر <a href="../anxiety-at-night/">القلق في الليل</a>.</li>
<li><strong>واصل الحركة،</strong> بعد أن يطمئنك الطبيب إلى أن قلبك سليم. فتجنّب كل جهد بدافع الخوف قد يزيد الخوف.</li>
</ul>` },
        { h: "متى تراجع الطبيب", html: `<p>احجز موعدًا إذا كان الخفقان يعود أو يزداد تكرارًا، أو يستمر أكثر من بضع دقائق، أو إذا كنت مصابًا بمرض في القلب أو في عائلتك أمراض قلب. وراجعه أيضًا إن صار القلق على قلبك يملأ أيامك حتى بعد فحوص سليمة. فهذا القلق يمكن علاجه.</p>
<p>قد تساعدك تمارين Calmtide على تخفيف القلق. لكنها لا تستطيع أن تخبرك هل قلبك سليم، ولا تغني عن الفحص الطبي.</p>` },
      ],
      faq: [
        { q: "كم يستمر خفقان القلب بسبب القلق؟", a: "قد يستمر ثواني أو دقائق، وأحيانًا أطول، ويخفّ عادةً حين يخفّ القلق. إن لم يهدأ، أو رافقه ألم في الصدر أو ضيق نفَس أو شعور بالإغماء، فاطلب مساعدة طارئة." },
        { q: "كيف أعرف إن كان الخفقان من القلق أم من القلب؟", a: "لا يمكنك أن تتأكد وحدك. الخفقان الذي يأتي مع القلق ويزول حين تهدأ يكون سببه القلق في كثير من الأحيان، لكن الخفقان الجديد أو المتكرر أو الطويل يجب أن يفحصه طبيب." },
        { q: "هل يهدّئ التنفّس تسارع القلب؟", a: "التنفّس البطيء يدعم الجزء من الجهاز العصبي الذي يهدّئ القلب، ويشعر كثيرون بثبات أكبر خلال دقائق. وقد يحتاج النبض نفسه إلى وقت أطول قليلًا حتى ينخفض." },
      ],
      sources: ['nhsPalpitations', 'laborde', 'fincham'],
    },
    es: {
      metaTitle: "Palpitaciones por ansiedad: qué hacer y cuándo preocuparse",
      description: "Por qué la ansiedad acelera el corazón, cinco pasos para calmarlo ahora, otras causas frecuentes y las señales que necesitan atención urgente.",
      h1: "Palpitaciones por ansiedad: cómo calmarlas",
      lead: "La ansiedad puede hacer que el corazón se acelere, lata con fuerza o parezca saltarse un latido. Asusta, y normalmente es inofensivo. Aquí verás primero cuándo pedir ayuda, y después qué hacer ahora y cómo tener menos episodios.",
      start: "breath-coherent",
      startLabel: "Empezar la guía de respiración lenta",
      sections: [
        { h: "Primero: cuándo pedir ayuda ya", html: `<p><strong>Llama a tu número local de emergencias</strong> si el corazón acelerado o fuerte no se calma, o si viene con dolor o presión en el pecho, falta de aire, desmayo o sensación de que vas a desmayarte. No conduzcas tú. No puedes saber con certeza por tu cuenta si es ansiedad, así que ante la duda, haz que te revisen.</p>` },
        { h: "Por qué la ansiedad acelera el corazón", html: `<p>Cuando te sientes amenazado, el cuerpo libera adrenalina. El corazón late más rápido y más fuerte para enviar sangre a los músculos. Ocurre igual cuando la amenaza es un pensamiento, un recuerdo o una preocupación. Puedes notarlo como aceleración, golpes, aleteo o un latido que falta, en el pecho, el cuello o la garganta.</p>
<p>Entonces puede empezar un círculo. Notas el latido, te preocupas por él, y la preocupación libera más adrenalina. Cuanto más lo escuchas, más fuerte parece. Los pasos siguientes buscan romper ese círculo.</p>` },
        { h: "Qué hacer ahora", html: `<ol>
<li><strong>Siéntate y afloja lo que esté tenso.</strong> Baja los hombros y suelta la mandíbula.</li>
<li><strong>Respira más despacio.</strong> Inhala con suavidad unos cinco segundos y exhala otros cinco. Usa el temporizador de arriba. Que las respiraciones sean suaves, no profundas, y para si te mareas.</li>
<li><strong>Di lo que está pasando.</strong> Por ejemplo: mi corazón va rápido porque mi cuerpo cree que hay peligro, y se calmará.</li>
<li><strong>Lleva la atención hacia fuera.</strong> Nombra cosas que veas y oigas a tu alrededor. En <a href="../grounding-techniques/">técnicas de anclaje</a> tienes diez formas de hacerlo.</li>
<li><strong>Deja de tomarte el pulso.</strong> Comprobarlo una y otra vez mantiene la atención en el corazón. Dale unos minutos.</li>
</ol>
<p>El corazón puede tardar varios minutos en bajar el ritmo, porque la adrenalina necesita tiempo para irse. Si el miedo sube muy rápido junto con otros síntomas, consulta <a href="../panic-attack-grounding/">qué hacer en un ataque de pánico</a>.</p>` },
        { h: "No siempre es ansiedad", html: `<p>Muchas cosas pueden hacer que notes el latido, y pueden coincidir varias:</p>
<ul>
<li><strong>El café, las bebidas energéticas, la nicotina, el alcohol o las drogas.</strong></li>
<li><strong>Dormir poco, o el ejercicio intenso.</strong></li>
<li><strong>Algunos medicamentos.</strong> Pregunta a tu médico o farmacéutico antes de cambiar nada.</li>
<li><strong>El embarazo o la menopausia.</strong></li>
<li><strong>Problemas de salud,</strong> como la anemia por falta de hierro, el hipertiroidismo o una alteración del ritmo cardiaco.</li>
</ul>
<p>Por eso merece la pena una revisión si nunca te la has hecho por esto. El médico puede escuchar tu corazón y quizá registrarlo con una prueba rápida e indolora, el electrocardiograma. Conocer el resultado también puede hacer que el próximo episodio asuste menos.</p>` },
        { h: "Cómo tener menos episodios", html: `<ul>
<li><strong>Reduce la cafeína, la nicotina y el alcohol</strong> durante dos semanas y mira si algo cambia.</li>
<li><strong>Practica la respiración lenta en días normales.</strong> Unos minutos al día hacen que sea más fácil usarla cuando la necesites. Consulta <a href="../breathing-exercises-for-anxiety/">ejercicios de respiración para la ansiedad</a>.</li>
<li><strong>Anota cuándo ocurre.</strong> La hora, el lugar, qué habías bebido, qué te rondaba la cabeza. A menudo aparece un patrón, y las notas ayudan a tu médico.</li>
<li><strong>Cuida el sueño.</strong> Si te pasa sobre todo en la cama, consulta <a href="../anxiety-at-night/">ansiedad por la noche</a>.</li>
<li><strong>Sigue moviéndote,</strong> una vez que un médico te haya dicho que tu corazón está bien. Evitar todo esfuerzo por miedo puede hacer crecer el miedo.</li>
</ul>` },
        { h: "Cuándo acudir al médico", html: `<p>Pide cita si las palpitaciones vuelven o son cada vez más frecuentes, si duran más de unos minutos, o si tienes una enfermedad del corazón o hay problemas cardiacos en tu familia. Acude también si la preocupación por el corazón ocupa tus días, incluso con pruebas normales. Esa preocupación se puede tratar.</p>
<p>Los ejercicios de Calmtide pueden ayudar con la ansiedad. No pueden decirte si tu corazón está sano y no sustituyen una revisión médica.</p>` },
      ],
      faq: [
        { q: "¿Cuánto duran las palpitaciones por ansiedad?", a: "Pueden durar segundos o minutos, y a veces más. Suelen ceder cuando baja la ansiedad. Si no se calman, o tienes dolor en el pecho, falta de aire o sensación de desmayo, pide ayuda de emergencia." },
        { q: "¿Cómo sé si es ansiedad o el corazón?", a: "No puedes estar seguro por tu cuenta. Las palpitaciones que llegan con la preocupación y pasan al calmarte suelen ser ansiedad, pero un médico debe revisar las que son nuevas, frecuentes o duraderas." },
        { q: "¿La respiración calma el corazón acelerado?", a: "La respiración lenta favorece la parte del sistema nervioso que calma el corazón, y muchas personas se sienten más firmes en unos minutos. El pulso puede tardar un poco más en bajar." },
      ],
      sources: ['nhsPalpitations', 'laborde', 'fincham'],
    },
    fr: {
      metaTitle: "Palpitations et anxiété : que faire et quand s'inquiéter",
      description: "Pourquoi l'anxiété fait battre le cœur plus vite, cinq étapes pour le calmer, les autres causes fréquentes, et les signes qui demandent une aide urgente.",
      h1: "Palpitations dues à l'anxiété : comment les calmer",
      lead: "L'anxiété peut faire battre le cœur plus vite, plus fort, ou donner l'impression qu'il saute un battement. C'est effrayant, et le plus souvent sans gravité. Voici d'abord quand demander de l'aide, puis quoi faire maintenant et comment avoir moins d'épisodes.",
      start: "breath-coherent",
      startLabel: "Lancer le guide de respiration lente",
      sections: [
        { h: "D'abord : quand demander de l'aide tout de suite", html: `<p><strong>Appelez votre numéro d'urgence local</strong> si le cœur qui s'emballe ou cogne ne se calme pas, ou s'il s'accompagne d'une douleur ou d'une pression dans la poitrine, d'un essoufflement, d'un évanouissement ou de l'impression que vous allez vous évanouir. Ne conduisez pas vous-même. Vous ne pouvez pas savoir avec certitude, seul, si c'est l'anxiété : dans le doute, faites-vous examiner.</p>` },
        { h: "Pourquoi l'anxiété accélère le cœur", html: `<p>Quand vous vous sentez menacé, votre corps libère de l'adrénaline. Le cœur bat plus vite et plus fort pour envoyer du sang aux muscles. Il se passe la même chose quand la menace est une pensée, un souvenir ou un souci. Vous pouvez le ressentir comme un emballement, des coups, un flottement ou un battement manqué, dans la poitrine, le cou ou la gorge.</p>
<p>Un cercle peut alors se former. Vous remarquez votre cœur, vous vous inquiétez, et l'inquiétude libère encore de l'adrénaline. Plus vous l'écoutez, plus il semble fort. Les étapes qui suivent servent à briser ce cercle.</p>` },
        { h: "Que faire maintenant", html: `<ol>
<li><strong>Asseyez-vous et relâchez ce qui est tendu.</strong> Baissez les épaules et desserrez la mâchoire.</li>
<li><strong>Ralentissez votre respiration.</strong> Inspirez doucement pendant environ cinq secondes et expirez pendant environ cinq. Utilisez le minuteur ci-dessus. Gardez des respirations douces, pas profondes, et arrêtez si la tête vous tourne.</li>
<li><strong>Dites ce qui se passe.</strong> Par exemple : mon cœur bat vite parce que mon corps croit à un danger, et il va ralentir.</li>
<li><strong>Portez votre attention vers l'extérieur.</strong> Nommez des choses que vous voyez et entendez autour de vous. Les <a href="../grounding-techniques/">techniques d'ancrage</a> proposent dix façons de le faire.</li>
<li><strong>Arrêtez de prendre votre pouls.</strong> Le vérifier sans cesse garde votre attention sur votre cœur. Laissez-lui plutôt quelques minutes.</li>
</ol>
<p>Le cœur peut mettre plusieurs minutes à ralentir, car l'adrénaline met du temps à s'éliminer. Si la peur monte très vite avec d'autres symptômes, voyez <a href="../panic-attack-grounding/">que faire pendant une crise de panique</a>.</p>` },
        { h: "Ce n'est pas toujours l'anxiété", html: `<p>Beaucoup de choses peuvent vous faire remarquer votre cœur, et plusieurs peuvent se combiner :</p>
<ul>
<li><strong>Le café, les boissons énergisantes, la nicotine, l'alcool ou les drogues.</strong></li>
<li><strong>Le manque de sommeil, ou un effort intense.</strong></li>
<li><strong>Certains médicaments.</strong> Demandez à votre médecin ou à votre pharmacien avant de changer quoi que ce soit.</li>
<li><strong>La grossesse ou la ménopause.</strong></li>
<li><strong>Des problèmes de santé,</strong> comme une anémie par manque de fer, une hyperthyroïdie ou un trouble du rythme cardiaque.</li>
</ul>
<p>C'est pourquoi un contrôle vaut la peine si vous n'en avez jamais eu pour cela. Le médecin peut écouter votre cœur et peut-être l'enregistrer avec un examen rapide et indolore, l'électrocardiogramme. Connaître le résultat peut aussi rendre le prochain épisode moins effrayant.</p>` },
        { h: "Comment avoir moins d'épisodes", html: `<ul>
<li><strong>Réduisez la caféine, la nicotine et l'alcool</strong> pendant deux semaines et voyez si quelque chose change.</li>
<li><strong>Entraînez-vous à respirer lentement les jours ordinaires.</strong> Quelques minutes par jour rendent l'exercice plus facile le moment venu. Voir <a href="../breathing-exercises-for-anxiety/">les exercices de respiration contre l'anxiété</a>.</li>
<li><strong>Notez quand cela arrive.</strong> L'heure, le lieu, ce que vous aviez bu, ce qui vous préoccupait. Un schéma apparaît souvent, et ces notes aident votre médecin.</li>
<li><strong>Protégez votre sommeil.</strong> Si cela arrive surtout au lit, voyez <a href="../anxiety-at-night/">l'anxiété la nuit</a>.</li>
<li><strong>Continuez à bouger,</strong> une fois qu'un médecin vous a dit que votre cœur va bien. Éviter tout effort par peur peut faire grandir la peur.</li>
</ul>` },
        { h: "Quand consulter un médecin", html: `<p>Prenez rendez-vous si les palpitations reviennent ou deviennent plus fréquentes, si elles durent plus de quelques minutes, ou si vous avez une maladie du cœur ou des problèmes cardiaques dans votre famille. Consultez aussi si l'inquiétude pour votre cœur envahit vos journées, même après des examens normaux. Cette inquiétude se soigne.</p>
<p>Les exercices de Calmtide peuvent aider contre l'anxiété. Ils ne peuvent pas vous dire si votre cœur est en bonne santé et ne remplacent pas un examen médical.</p>` },
      ],
      faq: [
        { q: "Combien de temps durent les palpitations dues à l'anxiété ?", a: "Quelques secondes ou quelques minutes, parfois plus. Elles s'apaisent en général avec l'anxiété. Si elles ne se calment pas, ou en cas de douleur dans la poitrine, d'essoufflement ou de malaise, appelez les urgences." },
        { q: "Comment savoir si c'est l'anxiété ou le cœur ?", a: "Vous ne pouvez pas en être sûr seul. Des palpitations qui viennent avec l'inquiétude et passent quand vous vous calmez sont souvent dues à l'anxiété, mais un médecin doit examiner celles qui sont nouvelles, fréquentes ou longues." },
        { q: "La respiration calme-t-elle un cœur qui s'emballe ?", a: "La respiration lente soutient la partie du système nerveux qui apaise le cœur, et beaucoup de gens se sentent plus stables en quelques minutes. Le pouls peut mettre un peu plus de temps à redescendre." },
      ],
      sources: ['nhsPalpitations', 'laborde', 'fincham'],
    },
  },
};
