import type { ExtraGuide } from './types';

export const GUIDE: ExtraGuide = {
  slug: 'social-anxiety',
  sources: {},
  meta: {
    en: { title: "Social anxiety", blurb: "What it is, what helps in the moment, and when to get help." },
    ar: { title: "الرهاب الاجتماعي", blurb: "ما هو، وما الذي يساعد في اللحظة، ومتى تطلب المساعدة." },
    es: { title: "Ansiedad social", blurb: "Qué es, qué ayuda en el momento y cuándo pedir ayuda." },
    fr: { title: "Anxiété sociale", blurb: "Ce que c'est, ce qui aide sur le moment, et quand demander de l'aide." },
  },
  pages: {
    en: {
      metaTitle: "Social anxiety: signs, what helps and how to overcome it",
      description: "What social anxiety is, common signs like blushing and a mind gone blank, what helps in the moment and over time, and when to get help.",
      h1: "Social anxiety: what it is and what helps",
      lead: "Most people feel nervous in some social situations. Social anxiety is when the fear of being judged or embarrassed is strong enough to shape what you do. Here is how to recognise it, what to do in the moment, and what makes it easier over time.",
      start: "breath-box",
      startLabel: "Start the box breathing pacer",
      sections: [
        { h: "What social anxiety is", html: `<p>Social anxiety is a strong, lasting fear of being watched, judged or embarrassed in front of others. It goes further than ordinary shyness. Speaking up in a meeting, eating in front of people, making a phone call or meeting someone new can feel like a test you are sure to fail.</p>
<p>The fear is usually much bigger than the real risk, and many people who have it know that. Knowing does not switch it off. When the fear is persistent and gets in the way of daily life, doctors call it social anxiety disorder. It is common, and it can be treated.</p>` },
        { h: "Common signs", html: `<ul>
<li><strong>Blushing, shaking or sweating,</strong> and worrying that others will notice.</li>
<li><strong>A racing heart</strong> or a tight chest before or during the situation.</li>
<li><strong>Your mind going blank</strong> just when you need to speak.</li>
<li><strong>Avoiding situations,</strong> or getting through them by staying quiet, keeping to the edge or leaving early.</li>
<li><strong>Dreading an event</strong> for days or weeks beforehand.</li>
<li><strong>Replaying conversations afterwards,</strong> picking over what you said and how you looked.</li>
</ul>` },
        { h: "What helps in the moment", html: `<ol>
<li><strong>Slow your out-breath.</strong> Breathe in gently for four and out for six, a few times. A longer exhale helps the body stand down. <a href="../box-breathing/">Box breathing</a> is a good choice in the minutes before you walk in.</li>
<li><strong>Turn your attention outward.</strong> Anxiety pulls attention inward, onto your face, your voice and your hands. Put it on the other person instead: what they are saying, their expression, the room around you. Many people find that the less they watch themselves, the easier the conversation becomes.</li>
<li><strong>Ground yourself.</strong> Press your feet into the floor and name three things you can see. There are more <a href="../grounding-techniques/">grounding techniques</a> you can use without anyone noticing.</li>
<li><strong>Let the feelings be there.</strong> Blushing or a shaky voice is often less noticeable to others than it feels from the inside. Fighting to hide it tends to turn your attention back onto yourself.</li>
</ol>` },
        { h: "What helps over time", html: `<ul>
<li><strong>Take small steps towards what you fear.</strong> Avoiding a situation brings relief now but makes the fear stronger next time. List situations from easiest to hardest and start near the easy end: asking a shop assistant a question, saying one thing in a meeting. Stay long enough to see what actually happens.</li>
<li><strong>Notice your safety behaviours.</strong> These are the small things you do to feel safer: rehearsing sentences, avoiding eye contact, gripping a glass so your hand does not shake, looking at your phone. They feel protective, but they keep your attention on yourself and stop you learning that you would have coped without them. Try dropping one at a time.</li>
<li><strong>Interrupt the replay.</strong> After an event, the mind tends to go over the worst moments. Notice it, write one or two lines about what really happened, then turn to something absorbing. <a href="../how-to-stop-overthinking/">How to stop overthinking</a> has more ideas.</li>
<li><strong>Practise calming on ordinary days.</strong> A few minutes of slow breathing each day makes it easier to use when you are nervous, for example before a presentation or an exam (see <a href="../test-anxiety/">test anxiety</a>).</li>
</ul>` },
        { h: "When to get help", html: `<p>Talk to a doctor or a psychologist if social anxiety limits your work, study or relationships, if you avoid things you want or need to do, or if it has gone on for months. Cognitive behavioural therapy (CBT) designed for social anxiety is the recommended treatment, and it works on the same patterns described above: avoidance, safety behaviours and attention turned inward.</p>
<p>Calmtide's exercises can help with the physical side of anxiety, such as a racing heart or fast breathing. They are not a treatment for social anxiety disorder. If you ever feel you cannot keep yourself safe, call your local emergency number.</p>` },
      ],
      faq: [
        { q: "What is the difference between shyness and social anxiety?", a: "Shy people may feel awkward at first but still do what they want to do. Social anxiety is a stronger fear of judgement that lasts, causes real distress and often leads to avoiding situations." },
        { q: "Can social anxiety go away on its own?", a: "It can ease, but for many people it lasts a long time, because avoidance keeps it going. Gradually facing situations helps, and CBT is the recommended treatment. You do not have to wait for it to pass." },
        { q: "Does breathing help with social anxiety?", a: "Slow breathing can calm a racing heart and shaky feeling in the moment. It does not change the fear of judgement itself, which is why gradually facing situations matters too." },
      ],
      sources: ["niceSocial", "apa"],
    },
    ar: {
      metaTitle: "الرهاب الاجتماعي: أعراض القلق الاجتماعي وكيف تتغلب عليه",
      description: "ما هو الرهاب الاجتماعي (القلق الاجتماعي)، وأعراضه الشائعة كاحمرار الوجه وتوقف الذهن، وما يساعد في اللحظة وعلى المدى البعيد، ومتى تطلب المساعدة.",
      h1: "الرهاب الاجتماعي: ما هو وما الذي يساعد",
      lead: "يشعر أغلب الناس بالتوتر في بعض المواقف الاجتماعية. أما الرهاب الاجتماعي، أو القلق الاجتماعي، فهو أن يصبح الخوف من حكم الآخرين أو من الإحراج قويًا إلى حدّ يتحكم في تصرفاتك. إليك كيف تتعرّف عليه، وماذا تفعل في اللحظة، وما الذي يسهّل الأمر مع الوقت.",
      start: "breath-box",
      startLabel: "ابدأ مؤشّر التنفّس المربّع",
      sections: [
        { h: "ما هو الرهاب الاجتماعي", html: `<p>الرهاب الاجتماعي خوف قوي ومستمر من أن يراقبك الآخرون أو يحكموا عليك أو أن تُحرَج أمامهم. وهو أبعد من الخجل العادي. فالكلام في اجتماع، أو الأكل أمام الناس، أو إجراء مكالمة هاتفية، أو لقاء شخص جديد، قد يبدو لك امتحانًا أنت متأكد من الرسوب فيه.</p>
<p>الخوف عادةً أكبر بكثير من الخطر الحقيقي، وكثير ممن يعانونه يعرفون ذلك. لكن المعرفة لا تطفئه. وحين يستمر الخوف ويعيق الحياة اليومية، يسمّيه الأطباء اضطراب القلق الاجتماعي. وهو شائع، ويمكن علاجه.</p>` },
        { h: "علامات شائعة", html: `<ul>
<li><strong>احمرار الوجه أو الرجفة أو التعرّق،</strong> مع القلق من أن يلاحظ الآخرون ذلك.</li>
<li><strong>تسارع ضربات القلب</strong> أو ضيق في الصدر قبل الموقف أو أثناءه.</li>
<li><strong>توقّف ذهنك فجأة</strong> في اللحظة التي تحتاج فيها إلى الكلام.</li>
<li><strong>تجنّب المواقف،</strong> أو اجتيازها بالصمت أو البقاء على الهامش أو المغادرة مبكرًا.</li>
<li><strong>الرهبة من مناسبة</strong> قبل موعدها بأيام أو أسابيع.</li>
<li><strong>إعادة المحادثات في ذهنك بعدها،</strong> وتفتيش كل ما قلته وكيف بدوت.</li>
</ul>` },
        { h: "ما يساعد في اللحظة", html: `<ol>
<li><strong>أطِل الزفير.</strong> خذ شهيقًا هادئًا على أربع عدّات وازفر على ست، بضع مرات. الزفير الأطول يساعد الجسد على التراجع عن حالة الإنذار. و<a href="../box-breathing/">التنفّس المربّع</a> خيار جيد في الدقائق التي تسبق دخولك.</li>
<li><strong>وجّه انتباهك إلى الخارج.</strong> القلق يشدّ انتباهك إلى الداخل، إلى وجهك وصوتك ويديك. ضعه بدلًا من ذلك على الشخص الآخر: ما يقوله، وتعابير وجهه، والمكان من حولك. يجد كثير من الناس أنهم كلما قلّت مراقبتهم لأنفسهم صار الحديث أسهل.</li>
<li><strong>ثبّت نفسك في الحاضر.</strong> اضغط بقدميك على الأرض وسمِّ ثلاثة أشياء تراها. وهناك <a href="../grounding-techniques/">تقنيات تأريض</a> أخرى يمكنك استخدامها دون أن يلاحظ أحد.</li>
<li><strong>اسمح للمشاعر بأن تكون موجودة.</strong> احمرار الوجه أو ارتجاف الصوت غالبًا أقل وضوحًا للآخرين مما تشعر به من الداخل. ومحاولة إخفائه بكل قوتك تعيد انتباهك إلى نفسك.</li>
</ol>` },
        { h: "ما يساعد مع الوقت", html: `<ul>
<li><strong>اقترب مما تخافه بخطوات صغيرة.</strong> تجنّب الموقف يريحك الآن، لكنه يقوّي الخوف في المرة القادمة. اكتب قائمة بالمواقف من الأسهل إلى الأصعب، وابدأ من الطرف السهل: أن تسأل موظف المتجر سؤالًا، أو أن تقول جملة واحدة في اجتماع. وابقَ في الموقف وقتًا كافيًا لترى ما يحدث فعلًا.</li>
<li><strong>انتبه إلى سلوكيات الأمان.</strong> هي الأشياء الصغيرة التي تفعلها لتشعر بأمان أكبر: تحضير الجمل مسبقًا، وتجنّب النظر في العيون، والإمساك بالكوب بقوة كي لا ترتجف يدك، والنظر في الهاتف. تبدو لك حماية، لكنها تبقي انتباهك على نفسك وتمنعك من أن تكتشف أنك كنت ستتدبّر أمرك من دونها. جرّب أن تتخلى عن واحد منها في كل مرة.</li>
<li><strong>أوقف إعادة الشريط.</strong> بعد أي مناسبة يميل الذهن إلى استعادة أسوأ لحظاتها. لاحظ ذلك، واكتب سطرًا أو سطرين عمّا حدث فعلًا، ثم انتقل إلى شيء يشغلك. في <a href="../how-to-stop-overthinking/">كيف تتوقف عن كثرة التفكير</a> أفكار أخرى.</li>
<li><strong>تدرّب على التهدئة في الأيام العادية.</strong> بضع دقائق من التنفّس البطيء كل يوم تجعل استخدامه أسهل حين تتوتر، مثلًا قبل عرض تقديمي أو امتحان (انظر <a href="../test-anxiety/">قلق الامتحانات</a>).</li>
</ul>` },
        { h: "متى تطلب المساعدة", html: `<p>تحدّث إلى طبيب أو أخصائي نفسي إذا كان الرهاب الاجتماعي يحدّ من عملك أو دراستك أو علاقاتك، أو إذا كنت تتجنّب أشياء تريد فعلها أو تحتاج إليها، أو إذا استمر شهورًا. العلاج المعرفي السلوكي المصمَّم للقلق الاجتماعي هو العلاج الموصى به، وهو يعمل على الأنماط نفسها المذكورة أعلاه: التجنّب، وسلوكيات الأمان، والانتباه المتّجه إلى الداخل.</p>
<p>تمارين Calmtide قد تساعد في الجانب الجسدي من القلق، مثل تسارع القلب أو سرعة التنفّس. لكنها ليست علاجًا لاضطراب القلق الاجتماعي. وإذا شعرت يومًا بأنك لا تستطيع الحفاظ على سلامتك، فاتصل برقم الطوارئ المحلي.</p>` },
      ],
      faq: [
        { q: "ما الفرق بين الخجل والرهاب الاجتماعي؟", a: "الخجول قد يشعر بالحرج في البداية لكنه يفعل ما يريد فعله. أما الرهاب الاجتماعي فخوف أقوى من حكم الآخرين، يستمر ويسبّب ضيقًا حقيقيًا، وكثيرًا ما يدفع إلى تجنّب المواقف." },
        { q: "هل يزول الرهاب الاجتماعي من تلقاء نفسه؟", a: "قد يخفّ، لكنه يستمر طويلًا لدى كثيرين لأن التجنّب يغذّيه. مواجهة المواقف تدريجيًا تساعد، والعلاج المعرفي السلوكي هو العلاج الموصى به. لا داعي لأن تنتظر حتى يمرّ وحده." },
        { q: "هل يساعد التنفّس في الرهاب الاجتماعي؟", a: "التنفّس البطيء قد يهدّئ تسارع القلب والارتجاف في اللحظة. لكنه لا يغيّر الخوف من حكم الآخرين نفسه، ولهذا تبقى مواجهة المواقف تدريجيًا مهمة أيضًا." },
      ],
      sources: ["niceSocial", "apa"],
    },
    es: {
      metaTitle: "Ansiedad social (fobia social): síntomas y cómo superarla",
      description: "Qué es la ansiedad social o fobia social, señales como ponerse rojo o quedarse en blanco, qué ayuda en el momento y con el tiempo, y cuándo pedir ayuda.",
      h1: "Ansiedad social: qué es y qué ayuda",
      lead: "Casi todo el mundo se pone nervioso en algunas situaciones sociales. La ansiedad social es cuando el miedo a que te juzguen o a pasar vergüenza es tan fuerte que decide lo que haces. Aquí verás cómo reconocerla, qué hacer en el momento y qué la hace más llevadera con el tiempo.",
      start: "breath-box",
      startLabel: "Empezar la guía de respiración cuadrada",
      sections: [
        { h: "Qué es la ansiedad social", html: `<p>La ansiedad social es un miedo intenso y duradero a que te observen, te juzguen o a hacer el ridículo delante de otros. Va más allá de la timidez normal. Hablar en una reunión, comer delante de gente, hacer una llamada o conocer a alguien nuevo puede sentirse como un examen que estás seguro de suspender.</p>
<p>El miedo suele ser mucho mayor que el riesgo real, y muchas personas que lo sufren lo saben. Saberlo no lo apaga. Cuando el miedo persiste y se interpone en la vida diaria, los médicos lo llaman trastorno de ansiedad social, también conocido como fobia social. Es frecuente y tiene tratamiento.</p>` },
        { h: "Señales frecuentes", html: `<ul>
<li><strong>Ponerte rojo, temblar o sudar,</strong> y preocuparte por que los demás lo noten.</li>
<li><strong>El corazón acelerado</strong> o el pecho oprimido antes o durante la situación.</li>
<li><strong>Quedarte en blanco</strong> justo cuando tienes que hablar.</li>
<li><strong>Evitar situaciones,</strong> o pasarlas a base de quedarte callado, mantenerte en un rincón o irte pronto.</li>
<li><strong>Temer un evento</strong> durante días o semanas antes.</li>
<li><strong>Repasar las conversaciones después,</strong> analizando todo lo que dijiste y cómo te viste.</li>
</ul>` },
        { h: "Qué ayuda en el momento", html: `<ol>
<li><strong>Alarga la exhalación.</strong> Inhala con suavidad en cuatro y exhala en seis, varias veces. Una exhalación más larga ayuda al cuerpo a bajar la alerta. La <a href="../box-breathing/">respiración cuadrada</a> es una buena opción en los minutos antes de entrar.</li>
<li><strong>Lleva la atención hacia fuera.</strong> La ansiedad tira de la atención hacia dentro, hacia tu cara, tu voz y tus manos. Ponla en la otra persona: lo que dice, su expresión, el lugar que te rodea. A muchas personas les resulta que cuanto menos se vigilan a sí mismas, más fácil fluye la conversación.</li>
<li><strong>Usa el anclaje al presente.</strong> Apoya bien los pies en el suelo y nombra tres cosas que veas. Hay más <a href="../grounding-techniques/">técnicas de anclaje</a> que puedes usar sin que nadie lo note.</li>
<li><strong>Deja que las sensaciones estén ahí.</strong> Ponerte rojo o que te tiemble la voz suele notarse menos desde fuera de lo que se siente por dentro. Luchar por ocultarlo tiende a devolver tu atención hacia ti.</li>
</ol>` },
        { h: "Qué ayuda con el tiempo", html: `<ul>
<li><strong>Da pasos pequeños hacia lo que temes.</strong> Evitar una situación alivia ahora, pero hace el miedo más fuerte la próxima vez. Haz una lista de situaciones de la más fácil a la más difícil y empieza por las fáciles: hacerle una pregunta a un dependiente, decir una sola cosa en una reunión. Quédate el tiempo suficiente para ver qué pasa de verdad.</li>
<li><strong>Fíjate en tus conductas de seguridad.</strong> Son las pequeñas cosas que haces para sentirte más seguro: ensayar frases, evitar mirar a los ojos, agarrar fuerte el vaso para que no te tiemble la mano, mirar el móvil. Parecen protegerte, pero mantienen tu atención en ti y te impiden descubrir que te las habrías arreglado sin ellas. Prueba a dejar una cada vez.</li>
<li><strong>Corta la repetición.</strong> Después de un evento, la mente tiende a repasar los peores momentos. Date cuenta, escribe una o dos líneas sobre lo que pasó en realidad y pasa a algo que te absorba. En <a href="../how-to-stop-overthinking/">cómo dejar de pensar demasiado</a> tienes más ideas.</li>
<li><strong>Practica la calma en días normales.</strong> Unos minutos de respiración lenta cada día hacen que sea más fácil usarla cuando estás nervioso, por ejemplo antes de una presentación o un examen (consulta <a href="../test-anxiety/">ansiedad ante los exámenes</a>).</li>
</ul>` },
        { h: "Cuándo pedir ayuda", html: `<p>Habla con un médico o un psicólogo si la ansiedad social limita tu trabajo, tus estudios o tus relaciones, si evitas cosas que quieres o necesitas hacer, o si dura ya varios meses. La terapia cognitivo-conductual (TCC) diseñada para la ansiedad social es el tratamiento recomendado, y trabaja justo sobre los patrones descritos arriba: la evitación, las conductas de seguridad y la atención volcada hacia dentro.</p>
<p>Los ejercicios de Calmtide pueden ayudar con la parte física de la ansiedad, como el corazón acelerado o la respiración rápida. No son un tratamiento para el trastorno de ansiedad social. Si alguna vez sientes que no puedes mantenerte a salvo, llama a tu número local de emergencias.</p>` },
      ],
      faq: [
        { q: "¿Qué diferencia hay entre timidez y ansiedad social?", a: "Una persona tímida puede sentirse incómoda al principio, pero aun así hace lo que quiere hacer. La ansiedad social es un miedo más fuerte a ser juzgado, que dura, causa un malestar real y a menudo lleva a evitar situaciones." },
        { q: "¿La ansiedad social se quita sola?", a: "Puede suavizarse, pero en muchas personas dura mucho tiempo, porque la evitación la mantiene. Enfrentarte poco a poco a las situaciones ayuda, y la TCC es el tratamiento recomendado. No tienes que esperar a que pase sola." },
        { q: "¿La respiración ayuda con la ansiedad social?", a: "La respiración lenta puede calmar el corazón acelerado y el temblor en el momento. No cambia el miedo a ser juzgado en sí, y por eso también importa enfrentarte poco a poco a las situaciones." },
      ],
      sources: ["niceSocial", "apa"],
    },
    fr: {
      metaTitle: "Anxiété sociale (phobie sociale) : signes et comment la surmonter",
      description: "Ce qu'est l'anxiété sociale ou phobie sociale, ses signes (rougir, trou noir), ce qui aide sur le moment et dans la durée, et quand consulter.",
      h1: "Anxiété sociale : ce que c'est et ce qui aide",
      lead: "La plupart des gens sont nerveux dans certaines situations sociales. On parle d'anxiété sociale quand la peur d'être jugé ou de se sentir humilié devient assez forte pour décider de ce que vous faites. Voici comment la reconnaître, quoi faire sur le moment, et ce qui la rend plus facile à vivre avec le temps.",
      start: "breath-box",
      startLabel: "Lancer le guide de respiration carrée",
      sections: [
        { h: "Qu'est-ce que l'anxiété sociale ?", html: `<p>L'anxiété sociale est une peur forte et durable d'être observé, jugé ou mis dans l'embarras devant les autres. Elle va plus loin que la timidité ordinaire. Prendre la parole en réunion, manger devant d'autres personnes, passer un coup de fil ou rencontrer quelqu'un de nouveau peut ressembler à un examen que vous êtes sûr de rater.</p>
<p>La peur est généralement bien plus grande que le risque réel, et beaucoup de personnes concernées le savent. Le savoir ne l'éteint pas. Quand la peur persiste et gêne la vie quotidienne, les médecins parlent de trouble anxiété sociale, appelé aussi phobie sociale. Il est fréquent, et il se soigne.</p>` },
        { h: "Les signes fréquents", html: `<ul>
<li><strong>Rougir, trembler ou transpirer,</strong> et craindre que les autres le remarquent.</li>
<li><strong>Le cœur qui s'emballe</strong> ou la poitrine serrée avant ou pendant la situation.</li>
<li><strong>Le trou noir</strong> au moment précis où vous devez parler.</li>
<li><strong>L'évitement des situations,</strong> ou le fait de les traverser en restant silencieux, en vous tenant à l'écart ou en partant tôt.</li>
<li><strong>Redouter un événement</strong> des jours ou des semaines à l'avance.</li>
<li><strong>Repasser les conversations après coup,</strong> en décortiquant tout ce que vous avez dit et l'image que vous avez donnée.</li>
</ul>` },
        { h: "Ce qui aide sur le moment", html: `<ol>
<li><strong>Allongez l'expiration.</strong> Inspirez doucement sur quatre temps et expirez sur six, plusieurs fois. Une expiration plus longue aide le corps à relâcher l'alerte. La <a href="../box-breathing/">respiration carrée</a> est un bon choix dans les minutes qui précèdent votre arrivée.</li>
<li><strong>Tournez votre attention vers l'extérieur.</strong> L'anxiété ramène l'attention vers l'intérieur, sur votre visage, votre voix, vos mains. Portez-la plutôt sur l'autre personne : ce qu'elle dit, son expression, la pièce autour de vous. Beaucoup de gens constatent que moins ils se surveillent, plus la conversation devient facile.</li>
<li><strong>Pratiquez l'ancrage dans le présent.</strong> Appuyez vos pieds au sol et nommez trois choses que vous voyez. D'autres <a href="../grounding-techniques/">techniques d'ancrage</a> s'utilisent sans que personne ne le remarque.</li>
<li><strong>Laissez les sensations être là.</strong> Rougir ou avoir la voix qui tremble se voit souvent moins de l'extérieur qu'on ne le ressent de l'intérieur. Lutter pour le cacher a tendance à ramener votre attention sur vous.</li>
</ol>` },
        { h: "Ce qui aide dans la durée", html: `<ul>
<li><strong>Avancez à petits pas vers ce qui vous fait peur.</strong> Éviter une situation soulage sur le moment, mais renforce la peur la fois suivante. Listez des situations de la plus facile à la plus difficile et commencez par les plus faciles : poser une question à un vendeur, dire une seule phrase en réunion. Restez assez longtemps pour voir ce qui se passe vraiment.</li>
<li><strong>Repérez vos comportements de sécurité.</strong> Ce sont les petites choses que vous faites pour vous sentir plus en sécurité : répéter vos phrases, éviter de croiser les regards, serrer votre verre pour que votre main ne tremble pas, regarder votre téléphone. Ils semblent vous protéger, mais ils gardent votre attention sur vous et vous empêchent de découvrir que vous vous en seriez sorti sans eux. Essayez d'en abandonner un à la fois.</li>
<li><strong>Coupez la rediffusion.</strong> Après un événement, l'esprit a tendance à repasser les pires moments. Remarquez-le, écrivez une ou deux lignes sur ce qui s'est réellement passé, puis passez à quelque chose qui vous absorbe. Vous trouverez d'autres idées dans <a href="../how-to-stop-overthinking/">comment arrêter de trop penser</a>.</li>
<li><strong>Entraînez-vous au calme les jours ordinaires.</strong> Quelques minutes de respiration lente chaque jour la rendent plus facile à utiliser quand vous êtes nerveux, par exemple avant une présentation ou un examen (voir <a href="../test-anxiety/">le stress des examens</a>).</li>
</ul>` },
        { h: "Quand demander de l'aide", html: `<p>Parlez-en à un médecin ou à un psychologue si l'anxiété sociale limite votre travail, vos études ou vos relations, si vous évitez des choses que vous voulez ou devez faire, ou si elle dure depuis des mois. La thérapie cognitive et comportementale (TCC) conçue pour l'anxiété sociale est le traitement recommandé, et elle agit précisément sur les mécanismes décrits plus haut : l'évitement, les comportements de sécurité et l'attention tournée vers soi.</p>
<p>Les exercices de Calmtide peuvent aider pour le côté physique de l'anxiété, comme le cœur qui s'emballe ou la respiration rapide. Ils ne sont pas un traitement du trouble anxiété sociale. Si vous sentez un jour que vous ne pouvez pas assurer votre sécurité, appelez votre numéro d'urgence local.</p>` },
      ],
      faq: [
        { q: "Quelle différence entre timidité et anxiété sociale ?", a: "Une personne timide peut se sentir mal à l'aise au début, mais elle fait quand même ce qu'elle veut faire. L'anxiété sociale est une peur plus forte du jugement, qui dure, cause une vraie souffrance et pousse souvent à éviter les situations." },
        { q: "L'anxiété sociale peut-elle partir toute seule ?", a: "Elle peut s'atténuer, mais chez beaucoup de personnes elle dure longtemps, car l'évitement l'entretient. Affronter les situations progressivement aide, et la TCC est le traitement recommandé. Inutile d'attendre qu'elle passe d'elle-même." },
        { q: "La respiration aide-t-elle contre l'anxiété sociale ?", a: "La respiration lente peut calmer le cœur qui s'emballe et les tremblements sur le moment. Elle ne change pas la peur du jugement elle-même, c'est pourquoi affronter progressivement les situations compte aussi." },
      ],
      sources: ["niceSocial", "apa"],
    },
  },
};
