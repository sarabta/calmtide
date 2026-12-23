import type { GuidePage } from './guides';

/** Spanish guide pages, part 3 of 3: the last eight guides, in the order of GUIDES. */
export const GUIDE_PAGES_ES_3: Record<string, GuidePage> = {
  "breathing-exercises-for-anxiety": {
    metaTitle: "Respiraciones para la ansiedad: 5 ejercicios con temporizador",
    description: "Cinco ejercicios de respiración lenta para la ansiedad y el estrés: cómo hacer cada uno, cuál elegir y un temporizador gratuito que te marca el ritmo.",
    h1: "Ejercicios de respiración para la ansiedad",
    lead: "La respiración lenta es uno de los pocos métodos para calmarte que puedes usar en cualquier lugar, en un minuto y sin que nadie lo note. Aquí tienes cinco ejercicios, cómo se hace cada uno y cómo elegir entre ellos.",
    start: "breath-coherent",
    startLabel: "Empezar una sesión de respiración de cinco minutos",
    sections: [
      { h: "Por qué ayuda respirar despacio", html: `<p>Cuando tienes ansiedad, la respiración se vuelve rápida y superficial, y eso a su vez mantiene el cuerpo en alerta. Respirar más despacio, y sobre todo alargar la exhalación, hace lo contrario: la frecuencia cardíaca se calma y el cuerpo se inclina hacia el descanso.</p>
<p>Un análisis de 2023 de ensayos aleatorizados encontró que las prácticas de respiración reducían el estrés, con beneficios menores para la ansiedad y el ánimo bajo. Es una herramienta útil, no una cura.</p>` },
      { h: "Cinco ejercicios", html: `<ol>
<li><strong>Exhalación más larga.</strong> Inhala por la nariz contando hasta cuatro y exhala contando hasta seis. Es la forma más sencilla de empezar. El temporizador de arriba usa este patrón.</li>
<li><strong>Respiración coherente.</strong> Inhala durante unos cinco segundos y medio y exhala durante el mismo tiempo, unas cinco o seis respiraciones por minuto. Es un ritmo estable y fácil de mantener durante diez minutos.</li>
<li><strong><a href="../box-breathing/">Respiración cuadrada</a>.</strong> Inhala en cuatro, retén en cuatro, exhala en cuatro, retén en cuatro. Contar le da algo que hacer a una mente inquieta.</li>
<li><strong><a href="../cyclic-sighing/">Suspiro cíclico</a>.</strong> Dos inhalaciones por la nariz y luego una exhalación larga por la boca. En un ensayo, cinco minutos al día mejoraron el estado de ánimo más que la meditación mindfulness.</li>
<li><strong><a href="../4-7-8-breathing/">Respiración 4-7-8</a>.</strong> Inhala en cuatro, retén en siete, exhala en ocho. Lenta y adormecedora, va bien a la hora de acostarte; sáltatela si retener el aire te resulta incómodo.</li>
</ol>` },
      { h: "Cuál elegir", html: `<ul>
<li><strong>Ansiedad en este momento:</strong> exhalación más larga o suspiro cíclico. Sin retener el aire y rápidos de aprender.</li>
<li><strong>Antes de algo estresante:</strong> respiración cuadrada, por el efecto estabilizador de contar.</li>
<li><strong>Un hábito diario:</strong> respiración coherente durante cinco a diez minutos.</li>
<li><strong>No puedes dormir:</strong> 4-7-8 o exhalación más larga. Consulta <a href="../anxiety-at-night/">ansiedad por la noche</a>.</li>
</ul>
<p>El mejor es el que de verdad vas a hacer. Prueba cada uno durante dos minutos y quédate con el que te resulte más fácil.</p>` },
      { h: "Cómo hacerlo bien", html: `<ul>
<li>Respira con suavidad, no en profundidad. Las respiraciones grandes y forzadas pueden marearte y aumentar la ansiedad.</li>
<li>Deja que el abdomen se mueva y mantén los hombros bajos.</li>
<li>Inhala por la nariz cuando puedas.</li>
<li>Si notas mareo u hormigueo, para y respira con normalidad durante un minuto.</li>
<li>Dale al menos dos minutos; las primeras respiraciones rara vez se sienten distintas.</li>
</ul>` },
    ],
    faq: [
      { q: "¿Cuánto tiempo debo hacer un ejercicio de respiración?", a: "Dos minutos bastan para notar un cambio. Cinco minutos al día es la cantidad que se usó en varios estudios." },
      { q: "¿Por qué me mareo al hacer ejercicios de respiración?", a: "Normalmente por respirar demasiado profundo o demasiado rápido, lo que reduce el dióxido de carbono en la sangre. Respira con más suavidad y más despacio, o para y respira con normalidad." },
      { q: "¿Pueden los ejercicios de respiración detener un ataque de pánico?", a: "Pueden ayudar a que pase con más facilidad, sobre todo una exhalación lenta. Durante un pánico intenso, suele ser más fácil empezar por el anclaje al presente con los sentidos." },
    ],
    sources: ["fincham", "balban", "zaccaro"],
  },
  "grounding-techniques": {
    metaTitle: "10 técnicas de anclaje (grounding) para la ansiedad",
    description: "Diez técnicas de anclaje para la ansiedad, el pánico y el agobio, con tus sentidos, tu cuerpo y tu atención. Cómo funciona cada una y cuándo usarla.",
    h1: "Técnicas de anclaje para la ansiedad",
    lead: "El anclaje al presente consiste en sacar tu atención de los pensamientos ansiosos y devolverla a lo que te rodea ahora mismo. Estas diez técnicas llevan uno o dos minutos, y la mayoría se pueden hacer sin que nadie lo note.",
    start: "grounding",
    startLabel: "Empezar un ejercicio guiado de anclaje",
    sections: [
      { h: "Con tus sentidos", html: `<ol>
<li><strong><a href="../5-4-3-2-1-grounding/">5-4-3-2-1</a>.</strong> Nombra cinco cosas que puedas ver, cuatro que puedas tocar, tres que puedas oír, dos que puedas oler y una que puedas saborear.</li>
<li><strong>Agua fría.</strong> Pon las manos bajo agua fría, o sostén algo frío, y fíjate en la sensación.</li>
<li><strong>Un objeto.</strong> Toma algo que tengas cerca y descríbelo con detalle: peso, textura, temperatura, color.</li>
<li><strong>Colores.</strong> Busca cinco cosas de un mismo color en la habitación y luego cinco de otro.</li>
</ol>` },
      { h: "Con tu cuerpo", html: `<ol start="5">
<li><strong>Pies en el suelo.</strong> Presiona ambos pies contra el suelo y nota cómo te sostiene. Empuja la espalda contra la silla.</li>
<li><strong>Exhalación lenta.</strong> Inhala en cuatro y exhala en seis, unas cuantas veces.</li>
<li><strong><a href="../butterfly-hug/">Abrazo de la mariposa</a>.</strong> Cruza los brazos sobre el pecho y da toques lentos, primero a la izquierda y luego a la derecha.</li>
<li><strong>Estírate o camina.</strong> Ponte de pie, estira los brazos o da unos pasos notando cómo se apoya cada pie.</li>
</ol>` },
      { h: "Con tu atención", html: `<ol start="9">
<li><strong>Dónde y cuándo.</strong> Repite para ti: mi nombre, la fecha de hoy, dónde estoy y que en este momento estoy a salvo.</li>
<li><strong>Categorías.</strong> Nombra todos los animales, ciudades o comidas que puedas, o cuenta hacia atrás desde 100 de siete en siete.</li>
</ol>` },
      { h: "Cuándo usar el anclaje", html: `<p>El anclaje es para los momentos en que la ansiedad, el pánico o un recuerdo se apoderan de ti y sientes que estás lejos, que nada es real o que todo te desborda. No resuelve el problema que lo desencadenó. Te devuelve a un estado estable, para que puedas decidir qué hacer después.</p>
<p>A cada persona le van bien técnicas distintas. Prueba algunas cuando estés en calma, elige dos que te funcionen y practícalas, para que estén listas cuando las necesites.</p>` },
      { h: "Si no está funcionando", html: `<p>Mantén los ojos abiertos y quédate con una sola técnica al menos un minuto antes de cambiar. Di las palabras en voz alta si puedes. Si el malestar sigue siendo muy intenso, contacta con alguien de confianza o con una línea de crisis; si estás en peligro, llama al número de emergencias de tu zona.</p>` },
    ],
    faq: [
      { q: "¿Cuál es la técnica de anclaje más rápida?", a: "Presionar los pies contra el suelo y nombrar cinco cosas que puedas ver lleva unos veinte segundos y no requiere nada." },
      { q: "¿El anclaje es lo mismo que el mindfulness?", a: "Se solapan. El anclaje es una forma breve y práctica de estabilizarte en un momento difícil. El mindfulness es una práctica más amplia de prestar atención, que suele hacerse con regularidad." },
      { q: "¿El anclaje ayuda con los flashbacks y la disociación?", a: "Se enseña mucho para ambos, como una forma de reconectar con el presente. Si te ocurren a menudo, un terapeuta con formación en trauma puede ayudarte con la causa." },
    ],
    sources: ["najavits", "shapiro"],
  },
  "how-to-stop-overthinking": {
    metaTitle: "Cómo dejar de pensar demasiado: 6 cosas que ayudan",
    description: "Seis formas prácticas de dejar de pensar demasiado y frenar los bucles de preocupación: hora de preocuparte, escribirlo, el contenedor y qué hacer de noche.",
    h1: "Cómo dejar de pensar demasiado",
    lead: "Pensar demasiado se parece a resolver problemas, pero da vueltas por la misma pista sin llegar a ninguna parte. No puedes ordenarle a un pensamiento que pare. Sí puedes darle a tu mente algo mejor que hacer.",
    start: "container",
    startLabel: "Empezar el ejercicio guiado del contenedor",
    sections: [
      { h: "¿Preocupación o resolución de problemas?", html: `<p>Hazte una pregunta: <strong>¿hay algo que pueda hacer al respecto en el próximo día o dos?</strong> Si la respuesta es sí, decide el siguiente paso pequeño y cuándo lo vas a dar. Eso es resolver un problema, y tiene final.</p>
<p>Si la respuesta es no, porque se trata del pasado, de lo que piensa otra persona o de algo que quizá nunca ocurra, pensar más no va a ayudar. Los seis métodos de abajo son para ese tipo de pensamientos.</p>` },
      { h: "Seis cosas que ayudan", html: `<ol>
<li><strong>Fija una hora para preocuparte.</strong> Elige quince minutos al día, a la misma hora y en el mismo lugar, no cerca de la hora de dormir. Cuando aparezca una preocupación fuera de ese rato, anótala y dite que pensarás en ella entonces. En el estudio original de este método, las personas que lo hicieron durante cuatro semanas pasaron una parte menor del día preocupándose.</li>
<li><strong>Escríbelo.</strong> Poner el pensamiento en papel lo saca del bucle. Con una línea basta.</li>
<li><strong>Guárdalo en un contenedor.</strong> Imagina una caja resistente, mete la preocupación dentro y ciérrala hasta un momento mejor. El <a href="../container-exercise/">ejercicio del contenedor</a> te guía paso a paso.</li>
<li><strong>Lleva tu atención a los sentidos.</strong> Un minuto de <a href="../grounding-techniques/">anclaje al presente</a> rompe el bucle, porque no puedes describir la habitación y repasar una preocupación al mismo tiempo.</li>
<li><strong>Respira más despacio.</strong> Unas cuantas exhalaciones largas bajan la alarma del cuerpo que alimenta los pensamientos.</li>
<li><strong>Haz algo que te absorba.</strong> Un paseo, una tarea con las manos, una conversación. No para evitar el problema, sino para dejar que el bucle se enfríe.</li>
</ol>` },
      { h: "Cuando pasa de noche", html: `<p>Los pensamientos parecen más grandes a oscuras, y la mente no tiene otra cosa que hacer. Ten papel junto a la cama y anota el pensamiento. Si sigues sin dormir después de unos veinte minutos, levántate, siéntate en un lugar con poca luz y vuelve a la cama cuando tengas sueño. Más en <a href="../anxiety-at-night/">ansiedad por la noche</a>.</p>` },
      { h: "Cuándo pedir ayuda", html: `<p>Si la preocupación ocupa buena parte de la mayoría de los días, cuesta controlarla y viene acompañada de tensión, mal sueño o dificultad para concentrarte durante meses, ese patrón tiene nombre, ansiedad generalizada, y se puede tratar. Un médico o terapeuta puede ayudarte.</p>` },
    ],
    faq: [
      { q: "¿Por qué pienso demasiado las cosas?", a: "A menudo porque preocuparse se siente como prepararse para un peligro, así que la mente vuelve a ello una y otra vez. El estrés, el cansancio y la incertidumbre lo intensifican." },
      { q: "¿Puedo simplemente decirme que deje de pensar en ello?", a: "Intentar apartar un pensamiento suele hacer que vuelva. Funciona mejor posponerlo a una hora fija o llevar tu atención a otra cosa." },
      { q: "¿Pensar demasiado es una enfermedad mental?", a: "No, todo el mundo lo hace a veces. Cuando es constante y difícil de controlar puede formar parte de la ansiedad o la depresión, que un profesional puede evaluar." },
    ],
    sources: ["borkovec", "shapiro"],
  },
  "anxiety-at-night": {
    metaTitle: "Ansiedad por la noche: cómo calmar los pensamientos y dormir",
    description: "Por qué la ansiedad empeora de noche, qué hacer en la cama si tu mente se acelera y hábitos de tarde que ayudan. Con temporizador de respiración gratuito.",
    h1: "Ansiedad por la noche: cómo calmar los pensamientos acelerados",
    lead: "La noche es cuando la ansiedad suena más fuerte: el día ha terminado, la habitación está en silencio y no queda nada que te distraiga. Esto es lo que puedes hacer ahora mismo y lo que puedes cambiar por la tarde.",
    start: "breath-478",
    startLabel: "Empezar la guía de respiración 4-7-8",
    sections: [
      { h: "Si ahora mismo no puedes dormir", html: `<ol>
<li><strong>Respira más despacio.</strong> Usa el temporizador de arriba, o inhala en cuatro y exhala en seis. Hazlo con suavidad.</li>
<li><strong>Anota el pensamiento.</strong> Una línea en un papel junto a la cama. Seguirá ahí por la mañana, así que tu mente puede dejar de sujetarlo.</li>
<li><strong>Deja de mirar el reloj.</strong> Dale la vuelta. Contar las horas que quedan añade una segunda preocupación encima de la primera.</li>
<li><strong>Si pasan veinte minutos, levántate.</strong> Siéntate en un lugar con poca luz y haz algo tranquilo hasta que tengas sueño, y entonces vuelve. Así tu cama sigue asociada al sueño y no a la lucha.</li>
<li><strong>No intentes forzar el sueño.</strong> Proponte descansar con comodidad. El sueño llega con más facilidad cuando dejas de perseguirlo.</li>
</ol>` },
      { h: "Cómo parar los pensamientos acelerados por la noche", html: `<p>No puedes apagar una mente ocupada, y apartar un pensamiento a la fuerza suele hacer que vuelva. Funciona mejor darle a tu mente otra cosa que hacer. Elige una de estas:</p>
<ul>
<li><strong>Escribe la lista de mañana.</strong> Antes de acostarte, dedica cinco minutos a anotar lo que tienes que hacer en los próximos días. En un estudio de una sola noche en un laboratorio del sueño, con 57 adultos jóvenes y sanos, quienes lo hicieron se durmieron unos nueve minutos antes que quienes escribieron sobre tareas ya terminadas. Fue un estudio pequeño, pero el método no cuesta nada.</li>
<li><strong>Guarda la preocupación hasta la mañana.</strong> En el <a href="../container-exercise/">ejercicio del contenedor</a> imaginas una caja resistente, metes dentro la preocupación y la cierras.</li>
<li><strong>Usa tus sentidos a oscuras.</strong> Nota el peso de la manta, la almohada bajo la cabeza, el sonido más lejano que puedas oír. Es el <a href="../5-4-3-2-1-grounding/">anclaje 5-4-3-2-1</a>, hecho en la cama.</li>
<li><strong>Cuenta tus exhalaciones.</strong> Cuenta de uno a diez y vuelve a empezar. Cuando un pensamiento te distraiga, vuelve al uno. Perder la cuenta es normal.</li>
</ul>` },
      { h: "Si un ataque de pánico te despierta por la noche", html: `<p>El pánico puede despertarte con el corazón desbocado, sudor y falta de aire, incluso sin haber tenido una pesadilla. Asusta, pero suele llegar a su punto máximo en menos de diez minutos y luego se va apagando.</p>
<ol>
<li><strong>Siéntate y enciende una luz suave.</strong> Pon los pies en el suelo y mira a tu alrededor.</li>
<li><strong>Haz cada exhalación larga y lenta.</strong> Deja por ahora la retención larga de la respiración 4-7-8; durante el pánico puede resultar demasiado.</li>
<li><strong>Dite lo que es.</strong> Esto es pánico. Sube y pasa.</li>
<li><strong>Espera a que tu cuerpo se calme</strong> antes de volver a acostarte. Puede tardar un rato.</li>
</ol>
<p><strong>Llama al número de emergencias de tu zona</strong> si tienes dolor o presión en el pecho, desmayo o una dificultad para respirar que no cede, o si es algo nuevo y no sabes qué es. Si se repite, acude a un médico: la apnea del sueño, el asma y los problemas de tiroides pueden sentirse de forma parecida. Tienes más pasos en <a href="../panic-attack-grounding/">qué hacer en un ataque de pánico</a>.</p>` },
      { h: "Por qué es peor de noche", html: `<p>Durante el día tu atención está ocupada. En la cama nada compite con las preocupaciones, así que llenan el espacio. El cansancio también hace que los problemas parezcan más grandes y más difíciles de resolver de lo que parecerán por la mañana.</p>
<p>Entonces empieza un bucle: preocuparte te mantiene alerta, estar alerta te mantiene sin dormir, y no dormir se convierte en una cosa más de la que preocuparte. Los pasos de arriba están pensados para romper ese bucle.</p>` },
      { h: "Más temprano, por la tarde", html: `<ul>
<li><strong>Reserva un momento para las preocupaciones antes de la noche.</strong> Quince minutos al caer la tarde para anotar lo que te ronda la cabeza y el siguiente paso para cada cosa. Consulta <a href="../how-to-stop-overthinking/">cómo dejar de pensar demasiado</a>.</li>
<li><strong>Baja el ritmo en la última media hora.</strong> Luces tenues, nada de trabajo, nada de noticias.</li>
<li><strong>Cuidado con la cafeína.</strong> Puede seguir activa muchas horas después; prueba a no tomarla después del mediodía.</li>
<li><strong>Mantén la misma hora de levantarte,</strong> incluso después de una mala noche.</li>
<li><strong>Relaja el cuerpo.</strong> <a href="../progressive-muscle-relaxation/">Relajación muscular progresiva</a> o el <a href="../light-stream-exercise/">chorro de luz</a> en la cama.</li>
</ul>` },
      { h: "Cuándo acudir al médico", html: `<p>Acude a un médico si duermes mal durante más de unas semanas y eso afecta a tus días, si te despiertas con pánico a menudo o si se acompaña de ánimo bajo. Tanto el insomnio como la ansiedad responden bien al tratamiento.</p>
<p>Si la noche trae pensamientos de hacerte daño o de acabar con tu vida, no esperes a la mañana. Llama al número de emergencias de tu zona o a una línea de crisis, o despierta a alguien de confianza.</p>` },
    ],
    faq: [
      { q: "¿Cómo dejo de darle vueltas a la cabeza por la noche?", a: "Dale a tu mente una tarea pequeña en lugar de luchar contra ella: anota las tareas de mañana, cuenta tus exhalaciones o fíjate en lo que sientes y oyes. Si sigues sin dormir tras unos veinte minutos, levántate un rato." },
      { q: "¿Cómo calmo la ansiedad en mitad de la noche?", a: "Exhala despacio, durante más tiempo del que inhalas, dale la vuelta al reloj y anota la preocupación en una línea. Si notas tensión y no tienes nada de sueño, siéntate en un lugar con poca luz hasta que te entre." },
      { q: "¿Por qué me da ansiedad cuando intento dormir?", a: "Sin otra cosa a la que atender, la mente se va a las preocupaciones pendientes, y el cansancio hace que parezcan más grandes. Preocuparte por no dormir se suma después." },
      { q: "¿Es mejor quedarme en la cama o levantarme?", a: "Si llevas unos veinte minutos sin dormir y sientes tensión, levantarte un rato suele ayudar más que quedarte ahí intentándolo." },
      { q: "¿La respiración 4-7-8 ayuda a dormir?", a: "A muchas personas les resulta relajante, y la respiración lenta en general reduce la activación. El patrón 4-7-8 en sí se ha puesto poco a prueba en estudios sobre el sueño." },
    ],
    sources: ["harvey", "bootzin", "borkovec", "fincham", "scullin", "clevelandNight", "mayoNight"],
  },
  "test-anxiety": {
    metaTitle: "Ansiedad ante los exámenes: cómo calmar los nervios",
    description: "Qué es la ansiedad ante los exámenes y cómo calmarla la noche anterior, en los minutos previos y si te quedas en blanco. Con temporizador de respiración gratis.",
    h1: "Ansiedad ante los exámenes: cómo calmar los nervios",
    lead: "Algo de nervios antes de un examen es normal e incluso útil. La ansiedad ante los exámenes aparece cuando la preocupación se vuelve tan fuerte que bloquea lo que sabes. Estos pasos cubren la noche anterior, los minutos previos y el examen en sí.",
    start: "breath-box",
    startLabel: "Empezar la guía de respiración cuadrada",
    sections: [
      { h: "Qué es la ansiedad ante los exámenes", html: `<p>La ansiedad ante los exámenes tiene dos partes: la alarma del cuerpo (corazón acelerado, nudo en el estómago, manos temblorosas) y la preocupación («no voy a aprobar»). La preocupación es la parte que más daño hace, porque consume la memoria de trabajo que necesitas para las preguntas.</p>
<p>Es frecuente, y una amplia revisión de treinta años de estudios encontró que se asocia con peores resultados en los exámenes. Esa relación es el motivo por el que vale la pena aprender a manejarla, no una predicción sobre ti.</p>` },
      { h: "La noche anterior", html: `<ul>
<li>Deja de estudiar a una hora fija y prepara lo que necesites.</li>
<li>Dormir importa más que una hora más de repaso.</li>
<li>Si la mente se te acelera en la cama, anota las preocupaciones y usa la respiración lenta. Consulta <a href="../anxiety-at-night/">ansiedad por la noche</a>.</li>
</ul>` },
      { h: "En los minutos previos", html: `<ul>
<li><strong>Respiración cuadrada</strong> durante dos minutos: inhala en cuatro, retén en cuatro, exhala en cuatro, retén en cuatro. El temporizador de arriba marca el ritmo.</li>
<li><strong>Aléjate de las conversaciones llenas de pánico</strong> fuera del aula del examen.</li>
<li><strong>Interpreta los nervios de otra manera.</strong> Un corazón acelerado antes de un examen es tu cuerpo preparándose. En un estudio, los estudiantes a quienes se les dijo que esa activación ayuda al rendimiento obtuvieron mejores puntuaciones que aquellos a quienes no se les dijo.</li>
<li><strong>Presiona los pies contra el suelo</strong> y mira a tu alrededor en cuanto te sientes.</li>
</ul>` },
      { h: "Cuando te quedas en blanco", html: `<ol>
<li>Deja el bolígrafo y aparta la vista del papel.</li>
<li>Haz tres respiraciones lentas con una exhalación larga.</li>
<li>Pasa a una pregunta que sí puedas responder. Empezar hace que vuelvan otros recuerdos.</li>
<li>Vuelve más tarde a la pregunta difícil; a menudo se ve distinta.</li>
</ol>
<p>Quedarte en blanco es el sistema de alarma, no una señal de que el conocimiento se haya ido.</p>` },
      { h: "A más largo plazo", html: `<p>Practica en condiciones de examen: con tiempo limitado, sin apuntes y en un escritorio. Cuanto más familiar sea la situación, menos alarma provoca. Practicar un ejercicio de respiración en días normales hace que funcione mejor el día del examen.</p>
<p>Si la ansiedad sigue arruinando exámenes para los que te has preparado, cuéntaselo a un profesor, un tutor o un orientador estudiantil. Muchas escuelas y universidades ofrecen apoyo y adaptaciones.</p>` },
    ],
    faq: [
      { q: "¿La ansiedad ante los exámenes es real?", a: "Sí. Está bien estudiada, es frecuente en estudiantes de escuela y de universidad, y se asocia con peores resultados incluso en personas que dominan la materia." },
      { q: "¿Cómo puedo calmarme rápido durante un examen?", a: "Aparta la vista del papel, exhala despacio tres veces, presiona los pies contra el suelo y luego empieza por una pregunta que puedas responder." },
      { q: "¿De verdad ayuda la respiración en los exámenes?", a: "La respiración lenta reduce la alarma física, lo que libera atención para las preguntas. Funciona mejor si la has practicado de antemano." },
    ],
    sources: ["vonderembse", "jamieson", "balban"],
  },
  "progressive-muscle-relaxation": {
    metaTitle: "Relajación progresiva de Jacobson: guion paso a paso, gratis",
    description: "Cómo hacer la relajación muscular progresiva: guion completo de manos a pies, una versión corta de cinco minutos y consejos para la ansiedad y el sueño.",
    h1: "Relajación muscular progresiva: paso a paso",
    lead: "La relajación muscular progresiva es sencilla: tensas un grupo de músculos, sueltas, notas la diferencia y pasas al siguiente. La desarrolló el médico Edmund Jacobson, y le enseña a tu cuerpo cómo se siente estar relajado.",
    start: "light-stream",
    startLabel: "Probar una relajación corporal guiada",
    sections: [
      { h: "Antes de empezar", html: `<p>Siéntate o acuéstate en un lugar cómodo. Afloja cualquier cosa que te apriete. Tensa cada grupo muscular con firmeza pero sin dolor durante unos cinco segundos, luego suelta de golpe y descansa unos quince segundos, notando la diferencia. Respira con normalidad todo el tiempo.</p>
<p>Sáltate cualquier zona lesionada o dolorida, y no fuerces.</p>` },
      { h: "El guion completo", html: `<ol>
<li><strong>Manos.</strong> Cierra los dos puños. Mantén. Suelta.</li>
<li><strong>Brazos.</strong> Dobla los codos y aprieta la parte superior de los brazos. Mantén. Suelta.</li>
<li><strong>Hombros.</strong> Súbelos hacia las orejas. Mantén. Déjalos caer.</li>
<li><strong>Frente.</strong> Levanta mucho las cejas. Mantén. Alísala.</li>
<li><strong>Ojos y mejillas.</strong> Cierra los ojos con fuerza. Mantén. Afloja.</li>
<li><strong>Mandíbula.</strong> Aprieta los dientes con suavidad. Mantén. Deja que la mandíbula cuelgue suelta.</li>
<li><strong>Cuello.</strong> Presiona la cabeza suavemente hacia atrás contra la silla o la almohada. Mantén. Suelta.</li>
<li><strong>Pecho y espalda.</strong> Toma aire y junta los omóplatos. Mantén. Exhala y suelta.</li>
<li><strong>Abdomen.</strong> Ténsalo como si te prepararas para un impacto. Mantén. Deja que se ablande.</li>
<li><strong>Muslos.</strong> Aprieta una rodilla contra la otra o tensa los músculos. Mantén. Suelta.</li>
<li><strong>Pantorrillas.</strong> Apunta los dedos de los pies hacia tu cara. Mantén. Suelta.</li>
<li><strong>Pies.</strong> Encoge los dedos hacia abajo. Mantén. Suelta.</li>
</ol>
<p>Termina recorriendo el cuerpo de la cabeza a los pies. Donde quede tensión, exhala y deja que ese lugar se afloje. La secuencia completa lleva de diez a quince minutos.</p>` },
      { h: "Una versión de cinco minutos", html: `<p>Trabaja en cuatro bloques: los dos brazos y las manos a la vez; cara y cuello; pecho, hombros y abdomen; las dos piernas y los pies. Tensa cada bloque durante cinco segundos y suelta durante quince. Cuando ya conozcas la sensación, puedes saltarte la tensión y simplemente soltar cada zona por turno.</p>` },
      { h: "Para qué sirve", html: `<p>Los estudios encuentran que la relajación muscular progresiva aumenta la relajación y reduce el estrés, y es una parte habitual del tratamiento de la ansiedad y de los problemas para dormir. Les va bien a las personas que llevan la ansiedad en el cuerpo: hombros tensos, mandíbula apretada, piernas inquietas.</p>
<p>Funciona mejor con la práctica. Una vez al día durante una o dos semanas es una prueba razonable. En la cama combina bien con un <a href="../breathing-exercises-for-anxiety/">ejercicio de respiración</a> lento o con el <a href="../light-stream-exercise/">chorro de luz</a>. Si lo que no se calma es la mente, consulta <a href="../anxiety-at-night/">cómo parar los pensamientos acelerados por la noche</a>.</p>` },
    ],
    faq: [
      { q: "¿Cuánto dura la relajación muscular progresiva?", a: "La versión completa lleva de diez a quince minutos. La versión corta de cuatro bloques lleva unos cinco." },
      { q: "¿Debo tensar con todas mis fuerzas?", a: "No. Con la firmeza suficiente para sentir claramente el músculo, nunca hasta el punto del dolor o el calambre. Soltar importa más que tensar." },
      { q: "¿Puedo hacerla en la cama para dormirme?", a: "Sí. Mucha gente la usa para eso. Si te duermes antes de terminar, ha cumplido su función." },
    ],
    sources: ["jacobson", "toussaint"],
  },
  "vagus-nerve-exercises": {
    metaTitle: "Ejercicios para el nervio vago: qué funciona y qué se exagera",
    description: "Qué hace el nervio vago, qué ejercicios para calmarte tienen investigación detrás, cuáles se exageran y un temporizador gratuito para el de mejor evidencia.",
    h1: "Ejercicios para el nervio vago: qué funciona",
    lead: "El nervio vago es la vía principal del sistema de «descanso y digestión» del cuerpo, y muchos ejercicios afirman estimularlo. Uno tiene buena evidencia: la respiración lenta. Varios otros son inofensivos, pero se exageran sus efectos.",
    start: "breath-coherent",
    startLabel: "Empezar una sesión de respiración lenta",
    sections: [
      { h: "Qué hace el nervio vago", html: `<p>El nervio vago va desde el tronco encefálico hasta el corazón, los pulmones y el intestino. Cuando está más activo, la frecuencia cardíaca baja y el cuerpo se inclina hacia el descanso. No puedes encenderlo directamente, pero la respiración es una vía que tú controlas y que influye en él.</p>
<p>Los investigadores suelen medir su actividad mediante la variabilidad de la frecuencia cardíaca: los pequeños cambios, saludables, en el tiempo entre latidos.</p>` },
      { h: "Lo que tiene evidencia: la respiración lenta", html: `<p>Respirar a unas seis respiraciones por minuto, con una exhalación igual de larga o más larga que la inhalación, aumenta la variabilidad de la frecuencia cardíaca mientras lo haces. Un análisis de 2022 de más de doscientos estudios encontró este efecto durante la práctica, justo después y tras semanas de sesiones regulares.</p>
<p>Cómo se hace: inhala con suavidad por la nariz durante cuatro o cinco segundos y exhala durante seis. Mantén las respiraciones suaves, no grandes. Cinco minutos es una buena sesión. El temporizador de arriba te marca el ritmo.</p>` },
      { h: "Plausible, con menos evidencia", html: `<ul>
<li><strong>Agua fría en la cara.</strong> Activa el reflejo de inmersión, que hace que el corazón vaya más lento por un momento. Es real pero dura poco; evítalo si tienes una afección cardíaca.</li>
<li><strong>Tararear, cantar, hacer gárgaras.</strong> Alargan la exhalación e implican músculos inervados por el nervio vago. Son agradables, y probablemente ayudan sobre todo porque hacen que respires más despacio.</li>
<li><strong>Ejercicio suave, dormir bien, tiempo con personas de confianza.</strong> Todo ello se asocia con un sistema nervioso más calmado con el tiempo.</li>
</ul>` },
      { h: "Sobre todo exageración", html: `<p>Los masajes en la oreja, los trucos con movimientos oculares, los estiramientos especiales de cuello y las rutinas de «reinicio en treinta segundos» se comparten mucho, con poca o ninguna investigación que muestre que actúan sobre el nervio vago. La mayoría son inofensivos. Si alguno te relaja, está bien; simplemente no hace lo que dice la etiqueta.</p>
<p>Los dispositivos que estimulan eléctricamente el nervio vago son un asunto aparte, de carácter médico, para tratar con un médico.</p>` },
      { h: "El resumen honesto", html: `<p>No necesitas pensar en un nervio para calmarte. La respiración lenta y suave con una exhalación larga es el método con más respaldo, es gratis y funciona en cuestión de minutos. Consulta más <a href="../breathing-exercises-for-anxiety/">ejercicios de respiración</a>.</p>` },
    ],
    faq: [
      { q: "¿Cuál es la forma más rápida de calmar el nervio vago?", a: "Unos minutos de respiración lenta con una exhalación larga es lo que tiene mejor evidencia. El agua fría en la cara tiene un efecto breve." },
      { q: "¿Los ejercicios para el nervio vago curan la ansiedad?", a: "No. Pueden reducir la activación en el momento y, con la práctica, quizá te ayuden a sentirte más estable. Lo mejor es que un profesional evalúe la ansiedad persistente." },
      { q: "¿Con qué frecuencia debo practicar?", a: "Cinco minutos una o dos veces al día es el tipo de cantidad que se usa en los estudios. Las sesiones cortas y regulares parecen importar más que las largas." },
    ],
    sources: ["laborde", "zaccaro", "fincham"],
  },
  "for-therapists": {
    metaTitle: "Para terapeutas: herramienta gratuita de preparación en EMDR",
    description: "Calmtide, herramienta gratuita y privada para que tus pacientes se estabilicen entre sesiones: lugar tranquilo, abrazo de la mariposa, respiración y anclaje.",
    h1: "Para terapeutas y consejeros",
    lead: "Calmtide es una herramienta gratuita que puedes ofrecer a tus pacientes para la parte de preparación y estabilización del trabajo: instalación de recursos, autocalma, respiración pautada y anclaje al presente. No hay cuenta ni coste, y nada de lo que un paciente introduce sale de su dispositivo.",
    start: "clinician",
    startLabel: "Abrir la pantalla de sesión",
    sections: [
      { h: "Qué es y qué no es", html: `<p>Calmtide ofrece once ejercicios guiados: lugar tranquilo, abrazo de la mariposa, contenedor, chorro de luz, fortaleza interior, los cuatro elementos, anclaje 5-4-3-2-1 y cuatro patrones de respiración pautada. Cada uno pide una valoración del malestar antes y después, para que tus pacientes vean qué les ayuda.</p>
<p>Está limitada a propósito para el uso por cuenta propia. Nunca le pide a un paciente que evoque un recuerdo que le cause malestar. La estimulación izquierda-derecha es lenta y viene en series cortas con descansos, hay un botón «Parar y anclarme» siempre en pantalla, y si una valoración sube se orienta al paciente hacia el anclaje y hacia el apoyo. Es una herramienta de autocuidado, no es terapia ni un dispositivo médico, y la herramienta en sí no se ha puesto a prueba en un ensayo clínico.</p>` },
      { h: "Formas de usarla con tus pacientes", html: `<ul>
<li><strong>En la fase de preparación.</strong> Construye con tu paciente un lugar tranquilo o un contenedor en sesión y pídele después que practique en casa con el mismo ejercicio.</li>
<li><strong>Entre sesiones.</strong> Un ejercicio del contenedor para cerrar después de una sesión difícil, anclaje para los momentos complicados, respiración lenta como hábito diario.</li>
<li><strong>En lista de espera.</strong> Quienes esperan una primera cita pueden empezar a aprender a estabilizarse.</li>
<li><strong>En el trabajo a distancia.</strong> El paciente la abre en su propio navegador, en un teléfono o en una computadora. No hace falta instalar nada.</li>
<li><strong>En grupos y en docencia.</strong> Para mostrar cómo son la estimulación bilateral y la respiración pautada.</li>
</ul>` },
      { h: "Enlaces que puedes enviar", html: `<p>Cada enlace abre un ejercicio directamente, después de una breve comprobación de seguridad la primera vez.</p>
<ul>
<li><a href="../../?start=calm-place&lang=es">Lugar tranquilo</a></li>
<li><a href="../../?start=butterfly-hug&lang=es">Abrazo de la mariposa</a></li>
<li><a href="../../?start=container&lang=es">Contenedor</a></li>
<li><a href="../../?start=light-stream&lang=es">Chorro de luz</a></li>
<li><a href="../../?start=inner-strength&lang=es">Fortaleza interior</a></li>
<li><a href="../../?start=grounding&lang=es">Anclaje 5-4-3-2-1</a></li>
<li><a href="../../?start=breath-coherent&lang=es">Respiración lenta</a></li>
</ul>
<p>Hay una hoja imprimible de una página con un código QR, disponible en <a href="../../flyer/calmtide-flyer-en.pdf">inglés</a> y <a href="../../flyer/calmtide-flyer-ar.pdf">árabe</a>, para una sala de espera o para entregar al final de una sesión.</p>` },
      { h: "La pantalla de sesión", html: `<p>En «Con mi terapeuta» hay una segunda pantalla de estimulación pensada para usarse contigo presente, en la misma sala o en una llamada. Tras una confirmación, permite velocidades más rápidas y series más largas que las pantallas autoguiadas, con señales visuales, sonoras y de toques alternos, y con el recorrido, el color y el tono que elijas.</p>
<p>Solo proporciona la estimulación. El protocolo, el criterio y la relación son tuyos.</p>` },
      { h: "Privacidad", html: `<p>No hay cuentas ni anuncios. El sitio web usa Google Analytics para contar las visitas, pero las valoraciones y las notas se guardan solo en el navegador del propio paciente o, en la aplicación de escritorio, en un archivo cifrado en su computadora. No puedes ver los datos de un paciente, y nadie más puede. Tus pacientes pueden mostrarte su pantalla de Progreso, exportar su historial como archivo o borrarlo todo.</p>
<p>El código es abierto: cualquiera puede leer exactamente lo que hace en <a href="https://github.com/sarabta/calmtide" rel="noopener">GitHub</a>.</p>` },
      { h: "Evidencia y límites", html: `<p>Los ejercicios son técnicas habituales de estabilización e instalación de recursos procedentes de la preparación de EMDR y de la práctica informada en trauma. La evidencia que los respalda varía. La respiración lenta cuenta con varios ensayos aleatorizados. El abrazo de la mariposa y el lugar tranquilo se usan mucho en este campo, con menos investigación controlada. Trabajos de laboratorio sugieren que los movimientos oculares rápidos pueden hacer que las imágenes positivas sean menos vívidas, y esa es una de las razones por las que Calmtide mantiene lentas y cortas las series de instalación de recursos.</p>
<p>Si encuentras un error, o algo que debería ser más seguro, abre por favor una incidencia (issue) en GitHub.</p>` },
    ],
    faq: [
      { q: "¿Es gratis para clínicas y servicios?", a: "Sí. Es gratis para todo el mundo, sin licencia, sin registro y sin límite de uso. Puedes enlazarla, imprimir la hoja y usarla en las sesiones." },
      { q: "¿Puedo ver las valoraciones de mis pacientes?", a: "No. Nada de lo que introducen sale de su dispositivo. Pueden mostrarte la pantalla de Progreso o exportar un archivo si así lo deciden." },
      { q: "¿Funciona para sesiones a distancia?", a: "Sí. El paciente la abre en su propio navegador. El audio izquierda-derecha necesita auriculares." },
    ],
    sources: ["shapiro", "jarero", "hornsveld", "fincham"],
  },
  "how-it-works": {
    metaTitle: "Cómo funciona Calmtide: recorrido en vídeo de un minuto",
    description: "Mira un recorrido de un minuto por Calmtide, la herramienta gratuita para calmar la ansiedad: el abrazo de la mariposa, el punto en movimiento y la respiración.",
    h1: "Cómo funciona Calmtide",
    lead: "Un recorrido de un minuto: qué ves al abrir Calmtide, cómo son los ejercicios y dónde se queda tu información. El vídeo no tiene sonido y lleva subtítulos.",
    start: "calm-place",
    startLabel: "Empieza con el ejercicio del lugar tranquilo",
    sections: [
      { h: "Qué muestra el vídeo", html: `<ol>
<li><strong>Una breve comprobación de seguridad.</strong> La primera vez, Calmtide explica qué es y qué no es, y te pide confirmar que lo has entendido.</li>
<li><strong>Un momento para ver cómo estás.</strong> Valoras tu malestar de 0 a 10 y te sugiere por dónde empezar.</li>
<li><strong>El abrazo de la mariposa.</strong> Unas alas en la pantalla marcan un ritmo lento y tú das toques alternos en tus hombros.</li>
<li><strong>El punto en movimiento.</strong> Sigues con la mirada un punto que va despacio de un lado a otro, en series cortas con un descanso entre ellas.</li>
<li><strong>Parar y anclarme.</strong> Un botón, siempre visible, lo detiene todo y te guía para volver a la habitación.</li>
<li><strong>Una guía de respiración.</strong> Un círculo crece y se encoge para marcar tu respiración, con un sonido suave por si quieres cerrar los ojos.</li>
<li><strong>Tu progreso.</strong> Un registro privado de lo que has practicado y de cómo te sentías antes y después.</li>
</ol>` },
      { h: "Qué necesitas", html: `<p>Un móvil, una tableta o un ordenador con navegador. No hay nada que instalar ni cuenta que crear. Los auriculares solo hacen falta para los sonidos que van de un oído al otro. Después de la primera visita también funciona sin conexión a internet.</p>
<p>Todo lo que escribes se queda en tu dispositivo. Calmtide no tiene anuncios, y las visitas solo se cuentan con Google Analytics si aceptas.</p>` },
      { h: "Qué es y qué no es", html: `<p>Calmtide es una herramienta de autocuidado: ejercicios para calmarte tomados de la fase de preparación de la terapia EMDR, además de respiración guiada y anclaje al presente. Es gratis para todo el mundo.</p>
<p>No es terapia, y nunca te pide que traigas a la mente un recuerdo doloroso. Trabajar los recuerdos difíciles debe hacerse con un terapeuta formado. Si estás en peligro o piensas en quitarte la vida, llama ahora al número de emergencias de tu país.</p>` },
    ],
    faq: [
      { q: "¿El vídeo tiene sonido?", a: "No. Es mudo y lleva subtítulos, así que puedes verlo en cualquier sitio." },
      { q: "¿Cuánto dura un ejercicio?", a: "Entre dos y diez minutos. Puedes parar en cualquier momento." },
      { q: "¿Tengo que registrarme o pagar?", a: "No. No hay cuenta, ni suscripción, ni publicidad." },
    ],
    sources: ["shapiro", "fincham"],
  },
};
