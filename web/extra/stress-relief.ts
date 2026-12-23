import type { ExtraGuide } from './types';

export const GUIDE: ExtraGuide = {
  slug: 'stress-relief',
  sources: {},
  meta: {
    en: { title: "How to relieve stress", blurb: "Signs of stress, quick ways to calm down, and when to get help." },
    ar: { title: "كيف تتخلص من التوتر", blurb: "علامات التوتر، وطرق سريعة للهدوء، ومتى تطلب المساعدة." },
    es: { title: "Cómo reducir el estrés", blurb: "Señales del estrés, formas rápidas de calmarte y cuándo pedir ayuda." },
    fr: { title: "Comment gérer le stress", blurb: "Les signes du stress, des moyens rapides de vous calmer, et quand demander de l'aide." },
  },
  pages: {
    en: {
      metaTitle: "How to relieve stress: symptoms and what helps right now",
      description: "Common stress symptoms in the body and mind, quick ways to calm down in minutes, habits that help over weeks, and when to get help. With a free breathing pacer.",
      h1: "How to relieve stress",
      lead: "Stress shows up in your body, in your thoughts and in how you act. Here is how to recognise it, how to calm down in a few minutes, what helps over the coming weeks, and when to get help.",
      start: "breath-sigh",
      startLabel: "Start the cyclic sighing pacer",
      sections: [
        { h: "What stress is and how it shows", html: `<p>Stress is how your body and mind react when demands feel bigger than what you can manage: work, money, health, family, or many small things at once. A little of it can help you focus. When it builds up or goes on for a long time, it starts to wear you down.</p>
<p>Common signs include:</p>
<ul>
<li><strong>In the body:</strong> tense shoulders, neck or jaw, headaches, an upset stomach, tiredness and poor sleep.</li>
<li><strong>In your thoughts:</strong> worry that keeps coming back, trouble concentrating, forgetfulness, and a sense that everything is too much.</li>
<li><strong>In what you do:</strong> irritability, snapping at people, pulling away from others, or eating or drinking more or less than usual.</li>
</ul>
<p>These signs are common and do not mean something is wrong with you. They can also have other causes, so if a physical symptom is new, severe or does not go away, see a doctor.</p>` },
        { h: "Calm down in a few minutes", html: `<ol>
<li><strong>Slow your breathing.</strong> Try <a href="../cyclic-sighing/">cyclic sighing</a>: two inhales through the nose, then one long, slow exhale through the mouth. The pacer above guides it. In one trial, five minutes a day improved mood more than mindfulness meditation did. More options are in <a href="../breathing-exercises-for-anxiety/">breathing exercises for anxiety</a>.</li>
<li><strong>Ground yourself.</strong> Press your feet into the floor, notice the chair holding you, and name a few things you can see and hear. <a href="../grounding-techniques/">Grounding techniques</a> has more ways to do this.</li>
<li><strong>Unhook from the thought.</strong> Stressful thoughts can catch you like a hook and pull you away from what you are doing. Notice the thought and name it to yourself ("I am having the thought that I cannot cope"), then bring your attention back to the task in front of you and the people around you. You are not trying to make the thought go away, only to stop it taking over. If the same thoughts keep looping, see <a href="../how-to-stop-overthinking/">how to stop overthinking</a>.</li>
<li><strong>Take a short walk.</strong> Even five minutes outside or along a corridor, noticing each step, can ease tension and give your mind a break.</li>
</ol>
<p>Grounding and unhooking are two of the skills taught in the World Health Organization's illustrated guide Doing What Matters in Times of Stress.</p>` },
        { h: "What helps over the coming weeks", html: `<ul>
<li><strong>Protect your sleep.</strong> Go to bed and get up at roughly the same times, and give yourself a quiet half hour before bed.</li>
<li><strong>Move your body.</strong> Walking, cycling, stretching: anything you can keep doing. Many people find regular movement leaves them less tense.</li>
<li><strong>Stay connected.</strong> Talk to someone you trust about what is going on. Being listened to can make a problem feel more manageable, even when it does not solve it.</li>
<li><strong>Take small breaks.</strong> A few minutes away from the screen or the task, several times a day, with a slow breath or a stretch.</li>
<li><strong>Make time for what matters to you.</strong> Stress tends to crowd out the things you value. Each day, choose one small action that fits the person you want to be: helping someone, time with family, a hobby.</li>
</ul>
<p>Practising one calming exercise when you are not stressed makes it easier to use when you are. <a href="../calming-exercises-for-anxiety/">Calming exercises for anxiety</a> has several to choose from.</p>` },
        { h: "When to get help", html: `<p>Talk to a doctor or a mental-health professional if stress goes on for weeks and gets in the way of work, sleep or relationships, if you feel low or hopeless most days, if you lose interest in things you usually enjoy, or if you are relying on alcohol or other substances to cope. Help is available, and you do not need to wait until things are very bad.</p>
<p><strong>If you have thoughts of harming yourself,</strong> contact your local emergency number or go to the nearest emergency department now. If you can, tell someone you trust and stay with them.</p>` },
      ],
      faq: [
        { q: "What are the symptoms of stress?", a: "Common ones are tense muscles, headaches, poor sleep, tiredness, irritability, worry and trouble concentrating. They can have other causes too, so see a doctor if a symptom is new or does not ease." },
        { q: "What is the fastest way to relieve stress?", a: "A minute or two of slow breathing with a long exhale, such as cyclic sighing, or grounding yourself through your senses. Neither removes the cause, but both can take the edge off." },
        { q: "Is stress the same as anxiety?", a: "They overlap. Stress is usually a response to a pressure you can name, and it tends to ease when the pressure does. Anxiety is worry or fear that can continue without a clear cause. The same calming skills can help with both." },
      ],
      sources: ["whoStress", "fincham", "balban"],
    },
    ar: {
      metaTitle: "التوتر والضغط النفسي: الأعراض وكيف تتخلص من التوتر",
      description: "أعراض التوتر في الجسد والتفكير، وطرق سريعة للتخلص من التوتر خلال دقائق، وعادات تساعد على مدى أسابيع، ومتى تطلب المساعدة. مع مؤشّر تنفّس مجاني.",
      h1: "كيف تتخلص من التوتر",
      lead: "يظهر التوتر في جسدك وفي أفكارك وفي تصرفاتك. إليك كيف تتعرّف إليه، وكيف تهدأ خلال دقائق، وما الذي يساعد في الأسابيع المقبلة، ومتى تطلب المساعدة.",
      start: "breath-sigh",
      startLabel: "ابدأ مؤشّر التنهّد الدوري",
      sections: [
        { h: "ما هو التوتر وكيف يظهر", html: `<p>التوتر، أو الضغط النفسي، هو استجابة جسدك وذهنك حين تبدو المطالب أكبر مما تستطيع تحمّله: العمل، أو المال، أو الصحة، أو العائلة، أو أشياء صغيرة كثيرة في وقت واحد. القليل منه قد يساعدك على التركيز. لكنه حين يتراكم أو يطول، يبدأ في استنزافك.</p>
<p>من علاماته الشائعة:</p>
<ul>
<li><strong>في الجسد:</strong> شدّ في الكتفين أو الرقبة أو الفك، وصداع، واضطراب في المعدة، وتعب، وسوء نوم.</li>
<li><strong>في التفكير:</strong> قلق يعود مرة بعد مرة، وصعوبة في التركيز، ونسيان، وإحساس بأن كل شيء أكثر من اللازم.</li>
<li><strong>في التصرفات:</strong> سرعة الانفعال، والحدّة مع الآخرين، والابتعاد عن الناس، أو الأكل أو الشرب أكثر أو أقل من المعتاد.</li>
</ul>
<p>هذه العلامات شائعة، ولا تعني أن فيك خللًا. وقد تكون لها أسباب أخرى أيضًا، فإن كان العَرَض الجسدي جديدًا أو شديدًا أو لا يزول، فراجع طبيبًا.</p>` },
        { h: "اهدأ خلال دقائق", html: `<ol>
<li><strong>أبطئ تنفّسك.</strong> جرّب <a href="../cyclic-sighing/">التنهّد الدوري</a>: شهيقان من الأنف، ثم زفير طويل وبطيء من الفم. المؤشّر في أعلى الصفحة يرشدك. في إحدى التجارب، حسّنت خمس دقائق يوميًا منه المزاج أكثر مما حسّنه التأمل الذهني. تجد خيارات أخرى في <a href="../breathing-exercises-for-anxiety/">تمارين التنفس للقلق</a>.</li>
<li><strong>ثبّت نفسك في الحاضر.</strong> اضغط بقدميك على الأرض، ولاحظ الكرسي وهو يحملك، وسمِّ بعض ما تراه وتسمعه. في <a href="../grounding-techniques/">تقنيات التأريض</a> طرق أخرى لذلك.</li>
<li><strong>فكّ نفسك من الفكرة.</strong> قد تعلق بك الأفكار المرهِقة كالخطّاف وتسحبك بعيدًا عمّا تفعله. لاحظ الفكرة وسمِّها لنفسك («تراودني فكرة أنني لن أحتمل»)، ثم أعد انتباهك إلى ما بين يديك وإلى من حولك. لست تحاول أن تُخفي الفكرة، بل أن تمنعها من السيطرة عليك. وإن ظلّت الأفكار نفسها تدور، فانظر <a href="../how-to-stop-overthinking/">كيف تتوقف عن كثرة التفكير</a>.</li>
<li><strong>امشِ قليلًا.</strong> حتى خمس دقائق في الخارج أو في ممرّ، مع الانتباه إلى كل خطوة، قد تخفّف الشدّ وتمنح ذهنك استراحة.</li>
</ol>
<p>التأريض وفكّ النفس من الأفكار مهارتان من المهارات التي يعلّمها دليل منظمة الصحة العالمية المصوّر للتعامل مع التوتر (Doing What Matters in Times of Stress).</p>` },
        { h: "ما الذي يساعد في الأسابيع المقبلة", html: `<ul>
<li><strong>احمِ نومك.</strong> نَم واستيقظ في أوقات متقاربة كل يوم، وامنح نفسك نصف ساعة هادئة قبل النوم.</li>
<li><strong>حرّك جسدك.</strong> المشي، أو ركوب الدراجة، أو التمدد: أي شيء تستطيع الاستمرار فيه. كثيرون يجدون أن الحركة المنتظمة تخفّف شعورهم بالشدّ.</li>
<li><strong>ابقَ على تواصل.</strong> تحدّث إلى شخص تثق به عمّا يجري معك. أن يُصغي إليك أحد قد يجعل المشكلة أيسر احتمالًا، حتى إن لم يحلّها.</li>
<li><strong>خذ استراحات قصيرة.</strong> بضع دقائق بعيدًا عن الشاشة أو العمل، عدة مرات في اليوم، مع نفَس بطيء أو تمدّد.</li>
<li><strong>خصّص وقتًا لما يهمّك.</strong> يميل التوتر إلى مزاحمة ما تقدّره من أشياء. اختر كل يوم فعلًا صغيرًا يشبه الشخص الذي تريد أن تكونه: مساعدة أحد، أو وقتًا مع العائلة، أو هواية.</li>
</ul>
<p>التدرّب على تمرين تهدئة واحد وأنت هادئ يجعل استخدامه أسهل حين تتوتر. في <a href="../calming-exercises-for-anxiety/">تمارين الاسترخاء وتخفيف القلق</a> عدة تمارين تختار منها.</p>` },
        { h: "متى تطلب المساعدة", html: `<p>تحدّث إلى طبيب أو مختص في الصحة النفسية إذا استمر التوتر أسابيع وأثّر في عملك أو نومك أو علاقاتك، أو إذا شعرت بالحزن أو اليأس معظم الأيام، أو فقدت الاهتمام بما تستمتع به عادةً، أو صرت تعتمد على الكحول أو مواد أخرى لتتحمّل. المساعدة متاحة، ولا داعي لأن تنتظر حتى تسوء الأمور كثيرًا.</p>
<p><strong>إذا راودتك أفكار بإيذاء نفسك،</strong> فاتصل برقم الطوارئ المحلي أو اذهب إلى أقرب قسم طوارئ الآن. وإن استطعت، فأخبر شخصًا تثق به وابقَ معه.</p>` },
      ],
      faq: [
        { q: "ما هي أعراض التوتر؟", a: "من أشيعها شدّ العضلات، والصداع، وسوء النوم، والتعب، وسرعة الانفعال، والقلق، وصعوبة التركيز. وقد تكون لها أسباب أخرى، فراجع طبيبًا إن كان العَرَض جديدًا أو لا يخفّ." },
        { q: "ما أسرع طريقة للتخلص من التوتر؟", a: "دقيقة أو دقيقتان من التنفّس البطيء مع زفير طويل، مثل التنهّد الدوري، أو تثبيت نفسك في الحاضر عبر حواسك. لا يزيل أيّ منهما السبب، لكن كليهما قد يخفّف حدّته." },
        { q: "هل التوتر هو نفسه القلق؟", a: "بينهما تداخل. التوتر عادةً استجابة لضغط تستطيع تسميته، ويميل إلى الخفوت حين يخفّ ذلك الضغط. أما القلق فهمّ أو خوف قد يستمر دون سبب واضح. والمهارات المهدّئة نفسها قد تساعد في الحالتين." },
      ],
      sources: ["whoStress", "fincham", "balban"],
    },
    es: {
      metaTitle: "Cómo reducir el estrés: síntomas y qué hacer ahora mismo",
      description: "Síntomas del estrés en el cuerpo y la mente, formas rápidas de calmarte en minutos, hábitos que ayudan con las semanas y cuándo pedir ayuda. Con guía gratuita.",
      h1: "Cómo reducir el estrés",
      lead: "El estrés se nota en el cuerpo, en los pensamientos y en lo que haces. Aquí verás cómo reconocerlo, cómo calmarte en unos minutos, qué ayuda en las próximas semanas y cuándo pedir ayuda.",
      start: "breath-sigh",
      startLabel: "Empezar la guía de respiración del suspiro cíclico",
      sections: [
        { h: "Qué es el estrés y cómo se nota", html: `<p>El estrés es la reacción de tu cuerpo y tu mente cuando las exigencias parecen más grandes de lo que puedes manejar: el trabajo, el dinero, la salud, la familia o muchas cosas pequeñas a la vez. Un poco puede ayudarte a concentrarte. Cuando se acumula o dura mucho tiempo, empieza a desgastarte.</p>
<p>Algunas señales frecuentes:</p>
<ul>
<li><strong>En el cuerpo:</strong> tensión en los hombros, el cuello o la mandíbula, dolor de cabeza, malestar de estómago, cansancio y mal sueño.</li>
<li><strong>En los pensamientos:</strong> preocupaciones que vuelven una y otra vez, dificultad para concentrarte, olvidos y la sensación de que todo es demasiado.</li>
<li><strong>En lo que haces:</strong> irritabilidad, contestar mal a los demás, aislarte, o comer o beber más o menos de lo habitual.</li>
</ul>
<p>Estas señales son comunes y no significan que te pase algo malo. También pueden tener otras causas, así que si un síntoma físico es nuevo, intenso o no desaparece, consulta a un médico.</p>` },
        { h: "Cálmate en unos minutos", html: `<ol>
<li><strong>Respira más despacio.</strong> Prueba el <a href="../cyclic-sighing/">suspiro cíclico</a>: dos inhalaciones por la nariz y luego una exhalación larga y lenta por la boca. La guía de arriba te marca el ritmo. En un ensayo, cinco minutos al día mejoraron el estado de ánimo más que la meditación mindfulness. Tienes más opciones en <a href="../breathing-exercises-for-anxiety/">ejercicios de respiración para la ansiedad</a>.</li>
<li><strong>Vuelve al presente.</strong> Presiona los pies contra el suelo, nota la silla que te sostiene y nombra algunas cosas que ves y oyes. Este anclaje al presente tiene más variantes en <a href="../grounding-techniques/">técnicas de anclaje</a>.</li>
<li><strong>Suéltate del pensamiento.</strong> Los pensamientos estresantes pueden engancharte como un anzuelo y alejarte de lo que estás haciendo. Fíjate en el pensamiento y ponle nombre («estoy teniendo el pensamiento de que no voy a poder»), y luego devuelve la atención a la tarea que tienes delante y a las personas que te rodean. No intentas que el pensamiento desaparezca, solo que no tome el control. Si los mismos pensamientos dan vueltas sin parar, consulta <a href="../how-to-stop-overthinking/">cómo dejar de pensar demasiado</a>.</li>
<li><strong>Da un paseo corto.</strong> Incluso cinco minutos fuera o por un pasillo, fijándote en cada paso, pueden aflojar la tensión y darle un respiro a tu mente.</li>
</ol>
<p>El anclaje y el soltarse de los pensamientos son dos de las habilidades que enseña la guía ilustrada de la Organización Mundial de la Salud para el estrés, Doing What Matters in Times of Stress.</p>` },
        { h: "Qué ayuda en las próximas semanas", html: `<ul>
<li><strong>Cuida tu sueño.</strong> Acuéstate y levántate más o menos a la misma hora, y date media hora tranquila antes de dormir.</li>
<li><strong>Mueve el cuerpo.</strong> Caminar, ir en bicicleta, estirarte: cualquier cosa que puedas mantener. Muchas personas notan que moverse con regularidad las deja menos tensas.</li>
<li><strong>Mantén el contacto.</strong> Habla con alguien de confianza sobre lo que te pasa. Sentirte escuchado puede hacer que un problema parezca más manejable, aunque no lo resuelva.</li>
<li><strong>Haz pausas breves.</strong> Unos minutos lejos de la pantalla o de la tarea, varias veces al día, con una respiración lenta o un estiramiento.</li>
<li><strong>Dedica tiempo a lo que te importa.</strong> El estrés tiende a desplazar lo que valoras. Cada día, elige una acción pequeña que encaje con la persona que quieres ser: ayudar a alguien, pasar tiempo con la familia, una afición.</li>
</ul>
<p>Practicar un ejercicio de calma cuando no estás estresado hace que sea más fácil usarlo cuando lo estás. En <a href="../calming-exercises-for-anxiety/">ejercicios para calmar la ansiedad</a> tienes varios para elegir.</p>` },
        { h: "Cuándo pedir ayuda", html: `<p>Habla con un médico o un profesional de la salud mental si el estrés dura semanas y afecta a tu trabajo, tu sueño o tus relaciones, si te sientes triste o sin esperanza la mayoría de los días, si pierdes el interés por lo que normalmente disfrutas, o si recurres al alcohol u otras sustancias para aguantar. Hay ayuda disponible, y no hace falta esperar a que las cosas vayan muy mal.</p>
<p><strong>Si tienes pensamientos de hacerte daño,</strong> llama a tu número local de emergencias o ve ahora a urgencias del hospital más cercano. Si puedes, cuéntaselo a alguien de confianza y quédate con esa persona.</p>` },
      ],
      faq: [
        { q: "¿Cuáles son los síntomas del estrés?", a: "Los más comunes son tensión muscular, dolor de cabeza, mal sueño, cansancio, irritabilidad, preocupación y dificultad para concentrarse. También pueden tener otras causas, así que consulta a un médico si un síntoma es nuevo o no mejora." },
        { q: "¿Cuál es la forma más rápida de reducir el estrés?", a: "Uno o dos minutos de respiración lenta con una exhalación larga, como el suspiro cíclico, o anclarte al presente a través de los sentidos. Ninguna de las dos elimina la causa, pero ambas pueden bajar la intensidad." },
        { q: "¿El estrés es lo mismo que la ansiedad?", a: "Se parecen. El estrés suele ser una respuesta a una presión que puedes nombrar, y tiende a disminuir cuando esa presión baja. La ansiedad es preocupación o miedo que puede continuar sin una causa clara. Las mismas habilidades de calma pueden ayudar con ambos." },
      ],
      sources: ["whoStress", "fincham", "balban"],
    },
    fr: {
      metaTitle: "Comment gérer le stress : symptômes et que faire tout de suite",
      description: "Les symptômes du stress dans le corps et l'esprit, des moyens rapides de vous calmer, ce qui aide sur la durée, et quand consulter. Avec un guide gratuit.",
      h1: "Comment gérer le stress",
      lead: "Le stress se manifeste dans votre corps, dans vos pensées et dans votre comportement. Voici comment le reconnaître, comment vous calmer en quelques minutes, ce qui aide dans les semaines à venir, et quand demander de l'aide.",
      start: "breath-sigh",
      startLabel: "Lancer le guide de respiration du soupir cyclique",
      sections: [
        { h: "Ce qu'est le stress et comment il se manifeste", html: `<p>Le stress est la réaction de votre corps et de votre esprit quand les exigences semblent dépasser ce que vous pouvez gérer : le travail, l'argent, la santé, la famille, ou beaucoup de petites choses à la fois. Un peu de stress peut aider à se concentrer. Quand il s'accumule ou dure longtemps, il finit par vous user.</p>
<p>Signes fréquents :</p>
<ul>
<li><strong>Dans le corps :</strong> tension dans les épaules, la nuque ou la mâchoire, maux de tête, estomac noué, fatigue et mauvais sommeil.</li>
<li><strong>Dans les pensées :</strong> des inquiétudes qui reviennent sans cesse, du mal à vous concentrer, des oublis, et le sentiment que tout est de trop.</li>
<li><strong>Dans le comportement :</strong> irritabilité, réponses sèches, repli sur soi, ou le fait de manger ou de boire plus ou moins que d'habitude.</li>
</ul>
<p>Ces signes sont courants et ne veulent pas dire que quelque chose ne va pas chez vous. Ils peuvent aussi avoir d'autres causes : si un symptôme physique est nouveau, intense ou ne passe pas, consultez un médecin.</p>` },
        { h: "Vous calmer en quelques minutes", html: `<ol>
<li><strong>Ralentissez votre respiration.</strong> Essayez le <a href="../cyclic-sighing/">soupir cyclique</a> : deux inspirations par le nez, puis une longue expiration lente par la bouche. Le guide ci-dessus vous donne le rythme. Dans un essai, cinq minutes par jour ont davantage amélioré l'humeur que la méditation de pleine conscience. D'autres options dans <a href="../breathing-exercises-for-anxiety/">exercices de respiration contre l'anxiété</a>.</li>
<li><strong>Revenez au présent.</strong> Appuyez vos pieds au sol, sentez la chaise qui vous porte, et nommez quelques choses que vous voyez et entendez. Vous trouverez d'autres façons de pratiquer cet ancrage dans le présent dans <a href="../grounding-techniques/">techniques d'ancrage</a>.</li>
<li><strong>Décrochez de la pensée.</strong> Les pensées stressantes peuvent vous accrocher comme un hameçon et vous éloigner de ce que vous faites. Remarquez la pensée et nommez-la (« j'ai la pensée que je ne vais pas y arriver »), puis ramenez votre attention sur la tâche devant vous et sur les personnes autour de vous. Il ne s'agit pas de faire disparaître la pensée, seulement de l'empêcher de prendre le dessus. Si les mêmes pensées tournent en boucle, voir <a href="../how-to-stop-overthinking/">comment arrêter de trop penser</a>.</li>
<li><strong>Marchez un peu.</strong> Même cinq minutes dehors ou dans un couloir, en remarquant chaque pas, peuvent relâcher la tension et offrir une pause à votre esprit.</li>
</ol>
<p>L'ancrage et le décrochage des pensées font partie des compétences enseignées dans le guide illustré de l'Organisation mondiale de la santé sur le stress, Doing What Matters in Times of Stress.</p>` },
        { h: "Ce qui aide dans les semaines à venir", html: `<ul>
<li><strong>Protégez votre sommeil.</strong> Couchez-vous et levez-vous à peu près aux mêmes heures, et accordez-vous une demi-heure calme avant le coucher.</li>
<li><strong>Bougez.</strong> Marche, vélo, étirements : tout ce que vous pouvez tenir dans la durée. Beaucoup de personnes se sentent moins tendues quand elles bougent régulièrement.</li>
<li><strong>Gardez le lien.</strong> Parlez de ce qui se passe à quelqu'un en qui vous avez confiance. Être écouté peut rendre un problème plus supportable, même si cela ne le règle pas.</li>
<li><strong>Faites de petites pauses.</strong> Quelques minutes loin de l'écran ou de la tâche, plusieurs fois par jour, avec une respiration lente ou un étirement.</li>
<li><strong>Prenez du temps pour ce qui compte pour vous.</strong> Le stress a tendance à chasser ce à quoi vous tenez. Chaque jour, choisissez un petit geste qui correspond à la personne que vous voulez être : aider quelqu'un, passer du temps en famille, un loisir.</li>
</ul>
<p>Pratiquer un exercice de calme quand vous n'êtes pas stressé le rend plus facile à utiliser quand vous l'êtes. <a href="../calming-exercises-for-anxiety/">Exercices pour calmer l'anxiété</a> en propose plusieurs.</p>` },
        { h: "Quand demander de l'aide", html: `<p>Parlez-en à un médecin ou à un professionnel de la santé mentale si le stress dure depuis des semaines et gêne votre travail, votre sommeil ou vos relations, si vous vous sentez triste ou sans espoir la plupart des jours, si vous perdez l'intérêt pour ce que vous aimez d'habitude, ou si vous comptez sur l'alcool ou d'autres substances pour tenir. De l'aide existe, et il n'est pas nécessaire d'attendre que les choses aillent très mal.</p>
<p><strong>Si vous avez des pensées de vous faire du mal,</strong> appelez votre numéro d'urgence local ou rendez-vous dès maintenant aux urgences les plus proches. Si vous le pouvez, prévenez une personne de confiance et restez avec elle.</p>` },
      ],
      faq: [
        { q: "Quels sont les symptômes du stress ?", a: "Les plus fréquents sont les tensions musculaires, les maux de tête, le mauvais sommeil, la fatigue, l'irritabilité, l'inquiétude et les difficultés de concentration. Ils peuvent aussi avoir d'autres causes : consultez un médecin si un symptôme est nouveau ou ne s'atténue pas." },
        { q: "Quel est le moyen le plus rapide de faire baisser le stress ?", a: "Une ou deux minutes de respiration lente avec une longue expiration, comme le soupir cyclique, ou un ancrage dans le présent par les sens. Aucun des deux ne supprime la cause, mais tous deux peuvent atténuer la tension." },
        { q: "Le stress, est-ce la même chose que l'anxiété ?", a: "Les deux se recoupent. Le stress est généralement une réaction à une pression que vous pouvez nommer, et il tend à diminuer quand cette pression baisse. L'anxiété est une inquiétude ou une peur qui peut persister sans cause claire. Les mêmes techniques de calme peuvent aider dans les deux cas." },
      ],
      sources: ["whoStress", "fincham", "balban"],
    },
  },
};
