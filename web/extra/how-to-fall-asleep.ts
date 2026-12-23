import type { ExtraGuide } from './types';

export const GUIDE: ExtraGuide = {
  slug: 'how-to-fall-asleep',
  sources: {},
  meta: {
    en: { title: "How to fall asleep", blurb: "What to do tonight when you cannot sleep, and habits that ease insomnia." },
    ar: { title: "كيف تنام بسرعة", blurb: "ماذا تفعل الليلة حين لا يأتيك النوم، وعادات تخفّف الأرق." },
    es: { title: "Cómo dormir rápido", blurb: "Qué hacer esta noche si no puedes dormir y hábitos que alivian el insomnio." },
    fr: { title: "Comment s'endormir", blurb: "Que faire ce soir quand le sommeil ne vient pas, et les habitudes qui apaisent l'insomnie." },
  },
  pages: {
    en: {
      metaTitle: "How to fall asleep fast: what to do when you can't sleep",
      description: "Can't sleep? Practical steps for tonight: a wind-down routine, slow breathing, the 20-minute rule, plus daily habits that ease insomnia over time.",
      h1: "How to fall asleep when you can't sleep",
      lead: "Lying awake while the hours pass is exhausting and frustrating. There is no switch that turns sleep on, but there are steps that make it more likely tonight, and habits that make it easier over the coming weeks.",
      start: "breath-478",
      startLabel: "Start the 4-7-8 pacer",
      sections: [
        { h: "In the hour before bed", html: `<ul>
<li><strong>Wind down on purpose.</strong> For the last half hour to an hour, dim the lights and switch to something calm: a book, a shower, quiet music. No work and no news.</li>
<li><strong>Put the phone away,</strong> or at least out of reach of the bed. Scrolling keeps the mind busy just when it needs to slow down.</li>
<li><strong>Empty your head onto paper.</strong> Write down what is on your mind and one next step for each thing. A list is easier to leave until morning than a loose worry.</li>
<li><strong>Go to bed when you feel sleepy,</strong> not just because it is a certain time.</li>
</ul>` },
        { h: "In bed, if sleep does not come", html: `<ol>
<li><strong>Slow your breathing.</strong> Breathe in gently through your nose and let the out-breath be longer than the in-breath. The timer above paces 4-7-8 breathing: in for four, hold for seven, out for eight. A simple in for four, out for six works too.</li>
<li><strong>Relax your body in turn.</strong> Tense one muscle group for a few seconds, then let it go, from your feet up to your face. <a href="../progressive-muscle-relaxation/">Progressive muscle relaxation</a> takes you through it step by step.</li>
<li><strong>Turn the clock away.</strong> Checking the time adds a second worry: how few hours are left.</li>
<li><strong>Write down any thought that keeps returning,</strong> on paper by the bed, then let it wait.</li>
<li><strong>Use the twenty-minute rule.</strong> If you have been awake for what feels like about twenty minutes, get up, sit somewhere dim and do something quiet. Go back to bed only when you feel sleepy. Repeat if needed. This keeps your bed linked with sleep rather than with lying awake.</li>
</ol>` },
        { h: "Why trying hard to sleep backfires", html: `<p>Sleep is one of the few things that effort makes worse. The harder you try, the more alert you become: you watch for signs of sleep, check the time, and worry about tomorrow. That alertness is exactly what keeps sleep away.</p>
<p>So change the goal. Instead of trying to fall asleep, aim to rest comfortably and let sleep arrive when it is ready. Many people find that sleep comes more easily once they stop chasing it. If racing thoughts are the main problem, see <a href="../anxiety-at-night/">anxiety at night</a> and <a href="../how-to-stop-overthinking/">how to stop overthinking</a>.</p>` },
        { h: "Habits for the next few weeks", html: `<ul>
<li><strong>Get up at the same time every day,</strong> including weekends and after a bad night. This is the anchor that sets your body clock.</li>
<li><strong>Get daylight in the morning.</strong> Go outside or sit by a window soon after waking.</li>
<li><strong>Watch caffeine.</strong> It can stay active for many hours; try none after midday.</li>
<li><strong>Keep the bed for sleep.</strong> Avoid working, scrolling or watching shows in bed, so your body learns that bed means sleep.</li>
<li><strong>Keep daytime naps short,</strong> or skip them, so you are sleepy enough at night.</li>
</ul>
<p>These changes take a few weeks to show their effect. Keep them up even when a single night goes badly.</p>` },
        { h: "When to see a doctor", html: `<p>See a doctor if you have trouble sleeping on most nights for several weeks and it affects how you feel or function during the day. Also see one if someone notices loud snoring or pauses in your breathing during sleep, or if poor sleep comes with low mood or loss of interest in things. Insomnia is common and treatable, and a doctor can check for other causes and suggest options that suit you.</p>` },
      ],
      faq: [
        { q: "How can I fall asleep fast?", a: "There is no guaranteed fast method. Slow breathing, relaxing your muscles and putting the clock out of sight help many people, and so does getting up for a while if you stay awake." },
        { q: "What should I do if I can't sleep at all?", a: "Get up after about twenty minutes, do something calm in dim light, and return to bed when sleepy. Keep your usual getting-up time the next morning." },
        { q: "Is one bad night harmful?", a: "An occasional bad night is normal and you will usually cope the next day. Worrying about it tends to do more harm than the lost sleep itself." },
      ],
      sources: ["bootzin", "harvey", "toussaint"],
    },
    ar: {
      metaTitle: "كيف أنام بسرعة؟ علاج الأرق بخطوات بسيطة",
      description: "لا تستطيع النوم؟ خطوات عملية لليلة: روتين للاسترخاء قبل النوم، وتنفّس بطيء، وقاعدة العشرين دقيقة، وعادات يومية تخفّف الأرق مع الوقت.",
      h1: "كيف تنام حين يجافيك النوم",
      lead: "أن تبقى مستيقظًا والساعات تمضي أمر مرهق ومحبط. لا يوجد زر يشغّل النوم، لكن هناك خطوات تجعله أقرب الليلة، وعادات تجعله أسهل في الأسابيع القادمة.",
      start: "breath-478",
      startLabel: "ابدأ مؤشّر التنفّس البطيء",
      sections: [
        { h: "في الساعة التي تسبق النوم", html: `<ul>
<li><strong>هدّئ إيقاعك عن قصد.</strong> في آخر نصف ساعة إلى ساعة، اخفض الأضواء وانتقل إلى شيء هادئ: كتاب، أو حمّام دافئ، أو موسيقى هادئة. لا عمل ولا أخبار.</li>
<li><strong>ضع الهاتف جانبًا،</strong> أو على الأقل بعيدًا عن متناول السرير. التصفّح يُبقي الذهن مشغولًا في الوقت الذي يحتاج فيه إلى الهدوء.</li>
<li><strong>أفرغ ما في رأسك على الورق.</strong> اكتب ما يشغل بالك وخطوة تالية واحدة لكل أمر. القائمة أسهل تأجيلًا إلى الصباح من همّ مبعثر.</li>
<li><strong>اذهب إلى السرير حين تشعر بالنعاس،</strong> لا لمجرد أن الساعة بلغت وقتًا معيّنًا.</li>
</ul>` },
        { h: "في السرير، إن لم يأتِ النوم", html: `<ol>
<li><strong>أبطئ تنفّسك.</strong> خذ شهيقًا لطيفًا من الأنف واجعل الزفير أطول من الشهيق. المؤقّت أعلاه يضبط إيقاع تنفّس بطيء: شهيق لأربع، وحبس للنفَس لسبع، وزفير لثمانٍ. ويكفي أيضًا شهيق لأربع وزفير لست.</li>
<li><strong>أرخِ جسدك جزءًا بعد جزء.</strong> شدّ مجموعة من العضلات بضع ثوانٍ ثم أرخِها، من قدميك صعودًا إلى وجهك. <a href="../progressive-muscle-relaxation/">الاسترخاء العضلي التدريجي</a> يرشدك خطوة بخطوة.</li>
<li><strong>أدِر الساعة إلى الجهة الأخرى.</strong> النظر إلى الوقت يضيف همًّا ثانيًا: كم بقي من الساعات قليل.</li>
<li><strong>اكتب أي فكرة تعود إليك مرة بعد مرة،</strong> على ورقة قرب السرير، ثم دعها تنتظر.</li>
<li><strong>طبّق قاعدة العشرين دقيقة.</strong> إن شعرت أنك مستيقظ منذ نحو عشرين دقيقة، فانهض واجلس في مكان خافت الإضاءة وافعل شيئًا هادئًا. لا تعُد إلى السرير إلا حين تشعر بالنعاس، وكرّر ذلك إن لزم. بهذا يبقى سريرك مرتبطًا بالنوم لا بالأرق.</li>
</ol>` },
        { h: "لماذا يأتي الإلحاح على النوم بنتيجة عكسية", html: `<p>النوم من الأشياء القليلة التي يزيدها الجهد سوءًا. كلما حاولت أكثر صرت أكثر تيقّظًا: تترقّب علامات النعاس، وتنظر إلى الساعة، وتقلق بشأن الغد. وهذا التيقّظ بالذات هو ما يُبعد النوم.</p>
<p>لذلك غيّر الهدف. بدل أن تحاول أن تنام، اجعل هدفك أن تستريح في وضع مريح، ودع النوم يأتي حين يكون جاهزًا. كثيرون يجدون أن النوم يأتي أسهل حين يكفّون عن مطاردته. وإن كانت الأفكار المتسارعة هي المشكلة الأساسية، فانظر <a href="../anxiety-at-night/">القلق في الليل</a> و<a href="../how-to-stop-overthinking/">كيف تتوقف عن كثرة التفكير</a>.</p>` },
        { h: "عادات للأسابيع القادمة", html: `<ul>
<li><strong>استيقظ في الوقت نفسه كل يوم،</strong> بما في ذلك أيام العطلة وبعد ليلة سيئة. هذا هو المرتكز الذي يضبط ساعتك البيولوجية.</li>
<li><strong>تعرّض لضوء النهار في الصباح.</strong> اخرج أو اجلس قرب نافذة بعد الاستيقاظ بقليل.</li>
<li><strong>انتبه للكافيين.</strong> قد يبقى مفعوله ساعات طويلة؛ جرّب الامتناع عنه بعد منتصف النهار.</li>
<li><strong>اجعل السرير للنوم.</strong> تجنّب العمل أو التصفّح أو مشاهدة المسلسلات في السرير، ليتعلّم جسدك أن السرير يعني النوم.</li>
<li><strong>اجعل قيلولة النهار قصيرة،</strong> أو استغنِ عنها، لتكون ناعسًا بما يكفي في الليل.</li>
</ul>
<p>تحتاج هذه التغييرات إلى بضعة أسابيع ليظهر أثرها. واظب عليها حتى حين تسوء ليلة واحدة.</p>` },
        { h: "متى تراجع الطبيب", html: `<p>راجع طبيبًا إذا كنت تجد صعوبة في النوم معظم الليالي لعدة أسابيع، وأثّر ذلك في شعورك أو في قدرتك على أداء أمورك في النهار. وراجعه أيضًا إن لاحظ أحد أنك تشخر بصوت عالٍ أو يتوقف تنفّسك أثناء النوم، أو إذا رافق قلةَ النوم انخفاضٌ في المزاج أو فقدان للاهتمام بالأشياء. الأرق شائع ويمكن علاجه، والطبيب يستطيع أن يتحقق من الأسباب الأخرى ويقترح ما يناسبك.</p>` },
      ],
      faq: [
        { q: "كيف أنام بسرعة؟", a: "لا توجد طريقة سريعة مضمونة. التنفّس البطيء وإرخاء العضلات وإبعاد الساعة عن نظرك أمور تساعد كثيرين، وكذلك النهوض قليلًا إن بقيت مستيقظًا." },
        { q: "ماذا أفعل إن لم أستطع النوم أبدًا؟", a: "انهض بعد نحو عشرين دقيقة، وافعل شيئًا هادئًا في ضوء خافت، وعُد إلى السرير حين تشعر بالنعاس. وحافظ على موعد استيقاظك المعتاد في الصباح التالي." },
        { q: "هل تضرّ ليلة سيئة واحدة؟", a: "الليلة السيئة من حين لآخر أمر طبيعي، وستتدبّر أمرك في اليوم التالي عادةً. والقلق بشأنها يضرّ في الغالب أكثر من النوم الضائع نفسه." },
      ],
      sources: ["bootzin", "harvey", "toussaint"],
    },
    es: {
      metaTitle: "Cómo dormir rápido: qué hacer si no puedes dormir",
      description: "¿No puedes dormir? Pasos prácticos para esta noche: una rutina para relajarte, respiración lenta, la regla de los 20 minutos y hábitos contra el insomnio.",
      h1: "Cómo dormirte cuando no puedes dormir",
      lead: "Estar despierto mientras pasan las horas agota y frustra. No hay un interruptor que encienda el sueño, pero sí pasos que lo hacen más probable esta noche y hábitos que lo facilitan en las próximas semanas.",
      start: "breath-478",
      startLabel: "Empezar la guía de respiración 4-7-8",
      sections: [
        { h: "En la hora antes de acostarte", html: `<ul>
<li><strong>Baja el ritmo a propósito.</strong> En la última media hora o la última hora, atenúa las luces y pasa a algo tranquilo: un libro, una ducha, música suave. Nada de trabajo ni de noticias.</li>
<li><strong>Deja el móvil a un lado,</strong> o por lo menos lejos de la cama. Deslizar la pantalla mantiene la mente ocupada justo cuando necesita frenar.</li>
<li><strong>Vacía la cabeza en un papel.</strong> Anota lo que te ronda y un siguiente paso para cada cosa. Una lista es más fácil de dejar para mañana que una preocupación suelta.</li>
<li><strong>Acuéstate cuando tengas sueño,</strong> no solo porque sea cierta hora.</li>
</ul>` },
        { h: "En la cama, si el sueño no llega", html: `<ol>
<li><strong>Respira más despacio.</strong> Inhala con suavidad por la nariz y deja que la exhalación sea más larga que la inhalación. El temporizador de arriba marca el ritmo de la respiración 4-7-8: inhala en cuatro, retén en siete, exhala en ocho. También sirve inhalar en cuatro y exhalar en seis.</li>
<li><strong>Relaja el cuerpo por partes.</strong> Tensa un grupo de músculos unos segundos y luego suéltalo, desde los pies hasta la cara. La <a href="../progressive-muscle-relaxation/">relajación muscular progresiva</a> te guía paso a paso.</li>
<li><strong>Dale la vuelta al reloj.</strong> Mirar la hora añade una segunda preocupación: las pocas horas que quedan.</li>
<li><strong>Anota cualquier pensamiento que vuelva una y otra vez,</strong> en un papel junto a la cama, y deja que espere.</li>
<li><strong>Usa la regla de los veinte minutos.</strong> Si te parece que llevas unos veinte minutos despierto, levántate, siéntate en un lugar con poca luz y haz algo tranquilo. Vuelve a la cama solo cuando tengas sueño. Repite si hace falta. Así tu cama sigue asociada al sueño y no a estar en vela.</li>
</ol>` },
        { h: "Por qué esforzarte por dormir sale al revés", html: `<p>El sueño es una de las pocas cosas que empeoran con el esfuerzo. Cuanto más lo intentas, más alerta estás: buscas señales de sueño, miras la hora y te preocupas por mañana. Esa alerta es justo lo que mantiene el sueño lejos.</p>
<p>Así que cambia el objetivo. En lugar de intentar dormirte, proponte descansar con comodidad y deja que el sueño llegue cuando esté listo. A muchas personas el sueño les llega con más facilidad cuando dejan de perseguirlo. Si el problema principal son los pensamientos acelerados, consulta <a href="../anxiety-at-night/">ansiedad por la noche</a> y <a href="../how-to-stop-overthinking/">cómo dejar de pensar demasiado</a>.</p>` },
        { h: "Hábitos para las próximas semanas", html: `<ul>
<li><strong>Levántate a la misma hora todos los días,</strong> también los fines de semana y después de una mala noche. Es el ancla que ajusta tu reloj interno.</li>
<li><strong>Busca luz natural por la mañana.</strong> Sal a la calle o siéntate junto a una ventana poco después de despertarte.</li>
<li><strong>Cuidado con la cafeína.</strong> Puede seguir activa muchas horas; prueba a no tomarla después del mediodía.</li>
<li><strong>Usa la cama solo para dormir.</strong> Evita trabajar, mirar el móvil o ver series en la cama, para que tu cuerpo aprenda que cama significa sueño.</li>
<li><strong>Haz siestas cortas,</strong> o sáltatelas, para tener suficiente sueño por la noche.</li>
</ul>
<p>Estos cambios tardan unas semanas en notarse. Mantenlos incluso cuando una noche salga mal.</p>` },
        { h: "Cuándo acudir al médico", html: `<p>Acude a un médico si te cuesta dormir la mayoría de las noches durante varias semanas y eso afecta a cómo te sientes o te desenvuelves durante el día. Acude también si alguien nota que roncas fuerte o que dejas de respirar a ratos mientras duermes, o si el mal dormir viene con ánimo bajo o pérdida de interés por las cosas. El insomnio es frecuente y tiene tratamiento, y un médico puede descartar otras causas y proponerte opciones que te encajen.</p>` },
      ],
      faq: [
        { q: "¿Cómo puedo dormirme rápido?", a: "No hay un método rápido garantizado. Respirar despacio, relajar los músculos y no ver el reloj ayudan a muchas personas, igual que levantarte un rato si sigues despierto." },
        { q: "¿Qué hago si no puedo dormir nada?", a: "Levántate tras unos veinte minutos, haz algo tranquilo con poca luz y vuelve a la cama cuando tengas sueño. A la mañana siguiente, mantén tu hora habitual de levantarte." },
        { q: "¿Es perjudicial una mala noche?", a: "Una mala noche de vez en cuando es normal y lo habitual es que al día siguiente puedas arreglártelas. Preocuparte por ella suele hacer más daño que el sueño perdido." },
      ],
      sources: ["bootzin", "harvey", "toussaint"],
    },
    fr: {
      metaTitle: "Comment s'endormir rapidement quand on n'arrive pas à dormir",
      description: "Insomnie ? Des étapes concrètes pour ce soir : routine pour décompresser, respiration lente, règle des 20 minutes, et des habitudes qui aident sur la durée.",
      h1: "Comment s'endormir quand le sommeil ne vient pas",
      lead: "Rester éveillé pendant que les heures passent est épuisant et frustrant. Il n'existe pas d'interrupteur du sommeil, mais certaines étapes le rendent plus probable ce soir, et certaines habitudes le facilitent dans les semaines qui viennent.",
      start: "breath-478",
      startLabel: "Lancer le guide de respiration 4-7-8",
      sections: [
        { h: "Dans l'heure qui précède le coucher", html: `<ul>
<li><strong>Ralentissez volontairement.</strong> Pendant la dernière demi-heure ou la dernière heure, baissez les lumières et passez à quelque chose de calme : un livre, une douche, une musique douce. Pas de travail, pas d'actualités.</li>
<li><strong>Rangez le téléphone,</strong> ou au moins posez-le hors de portée du lit. Faire défiler l'écran occupe l'esprit au moment même où il a besoin de ralentir.</li>
<li><strong>Videz votre tête sur le papier.</strong> Notez ce qui vous préoccupe et une prochaine étape pour chaque point. Une liste se laisse plus facilement de côté jusqu'au matin qu'une inquiétude diffuse.</li>
<li><strong>Couchez-vous quand vous avez sommeil,</strong> et pas seulement parce qu'il est une certaine heure.</li>
</ul>` },
        { h: "Au lit, si le sommeil ne vient pas", html: `<ol>
<li><strong>Ralentissez votre respiration.</strong> Inspirez doucement par le nez et laissez l'expiration durer plus longtemps que l'inspiration. Le minuteur ci-dessus rythme la respiration 4-7-8 : inspirez sur quatre temps, retenez sur sept, expirez sur huit. Inspirer sur quatre temps et expirer sur six fonctionne aussi.</li>
<li><strong>Détendez le corps, une partie après l'autre.</strong> Contractez un groupe de muscles quelques secondes, puis relâchez, des pieds jusqu'au visage. La <a href="../progressive-muscle-relaxation/">relaxation musculaire progressive</a> vous guide pas à pas.</li>
<li><strong>Retournez le réveil.</strong> Regarder l'heure ajoute une deuxième inquiétude : le peu d'heures qui restent.</li>
<li><strong>Notez toute pensée qui revient sans cesse,</strong> sur un papier près du lit, puis laissez-la attendre.</li>
<li><strong>Appliquez la règle des vingt minutes.</strong> Si vous avez l'impression d'être éveillé depuis une vingtaine de minutes, levez-vous, installez-vous dans un endroit peu éclairé et faites quelque chose de calme. Ne retournez au lit que lorsque vous avez sommeil. Recommencez si besoin. Votre lit reste ainsi associé au sommeil, et non aux nuits blanches.</li>
</ol>` },
        { h: "Pourquoi forcer le sommeil se retourne contre vous", html: `<p>Le sommeil est l'une des rares choses que l'effort aggrave. Plus vous essayez, plus vous êtes en alerte : vous guettez les signes d'endormissement, vous regardez l'heure, vous vous inquiétez pour le lendemain. C'est précisément cet état d'alerte qui tient le sommeil à distance.</p>
<p>Changez donc d'objectif. Au lieu d'essayer de vous endormir, cherchez à vous reposer confortablement et laissez le sommeil venir quand il sera prêt. Beaucoup de personnes constatent que le sommeil vient plus facilement quand elles cessent de lui courir après. Si ce sont surtout les pensées qui s'emballent, voyez <a href="../anxiety-at-night/">l'anxiété la nuit</a> et <a href="../how-to-stop-overthinking/">comment arrêter de trop penser</a>.</p>` },
        { h: "Des habitudes pour les semaines à venir", html: `<ul>
<li><strong>Levez-vous à la même heure chaque jour,</strong> week-end compris, et même après une mauvaise nuit. C'est le point d'appui qui règle votre horloge interne.</li>
<li><strong>Prenez la lumière du jour le matin.</strong> Sortez ou installez-vous près d'une fenêtre peu après le réveil.</li>
<li><strong>Attention à la caféine.</strong> Elle peut agir pendant de nombreuses heures ; essayez de ne plus en prendre après midi.</li>
<li><strong>Réservez le lit au sommeil.</strong> Évitez d'y travailler, d'y faire défiler votre téléphone ou d'y regarder des séries, pour que votre corps apprenne que le lit signifie dormir.</li>
<li><strong>Faites des siestes courtes,</strong> ou passez-vous-en, pour avoir assez sommeil le soir.</li>
</ul>
<p>Ces changements mettent quelques semaines à produire leur effet. Tenez-les même quand une nuit se passe mal.</p>` },
        { h: "Quand consulter un médecin", html: `<p>Consultez un médecin si vous avez du mal à dormir la plupart des nuits depuis plusieurs semaines et que cela pèse sur votre humeur ou votre fonctionnement dans la journée. Consultez aussi si quelqu'un remarque que vous ronflez fort ou que votre respiration s'arrête par moments pendant le sommeil, ou si le mauvais sommeil s'accompagne d'une baisse de moral ou d'une perte d'intérêt pour les choses. L'insomnie est fréquente et se soigne, et un médecin peut rechercher d'autres causes et vous proposer des solutions adaptées.</p>` },
      ],
      faq: [
        { q: "Comment s'endormir rapidement ?", a: "Il n'existe pas de méthode rapide garantie. Respirer lentement, détendre les muscles et ne plus voir l'heure aident beaucoup de personnes, tout comme se lever un moment si l'on reste éveillé." },
        { q: "Que faire si je n'arrive pas du tout à dormir ?", a: "Levez-vous au bout d'une vingtaine de minutes, faites quelque chose de calme dans une lumière douce, et retournez au lit quand le sommeil vient. Le lendemain, gardez votre heure de lever habituelle." },
        { q: "Une mauvaise nuit est-elle grave ?", a: "Une mauvaise nuit de temps en temps est normale, et on s'en sort généralement le lendemain. S'en inquiéter fait souvent plus de mal que le sommeil perdu lui-même." },
      ],
      sources: ["bootzin", "harvey", "toussaint"],
    },
  },
};
