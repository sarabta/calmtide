import type { GuidePage } from './guides';

/**
 * Spanish version of guides 11 to 20 (same order as GUIDES in guide-list.ts).
 * Health content: every claim is kept exactly as cautious as the English original in guides.ts.
 */
export const GUIDE_PAGES_ES_2: Record<string, GuidePage> = {
  'cyclic-sighing': {
    metaTitle: 'Suspiro cíclico: la técnica de respiración de doble inhalación',
    description:
      'El suspiro cíclico: dos inhalaciones por la nariz y una exhalación larga por la boca. Cómo hacerlo, el estudio de Stanford y una guía de respiración gratuita.',
    h1: 'Suspiro cíclico: cómo se hace',
    lead: 'El suspiro cíclico es un patrón de respiración basado en el suspiro natural: dos inhalaciones por la nariz y, después, una exhalación larga por la boca.',
    start: 'breath-sigh',
    startLabel: 'Empezar la guía de respiración del suspiro cíclico',
    sections: [
      {
        h: 'Pasos',
        html: `<ol>
<li><strong>Inhala</strong> por la nariz hasta sentir los pulmones cómodamente llenos.</li>
<li><strong>Toma un segundo sorbo de aire, más corto,</strong> por la nariz para llenarlos del todo.</li>
<li><strong>Exhala despacio</strong> por la boca, hasta el final, durante más o menos el doble de tiempo que las inhalaciones.</li>
<li>Repite durante unos cinco minutos.</li>
</ol>
<p>La exhalación larga es la parte que te hace bajar el ritmo. Mantenla cómoda; no hace falta forzar la salida del aire.</p>`,
      },
      {
        h: 'El estudio que hay detrás',
        html: `<p>En un ensayo de 2023 en Stanford, 111 voluntarios practicaron uno de tres ejercicios de respiración, o meditación de atención plena, durante cinco minutos al día a lo largo de un mes. Todos los grupos se sintieron mejor y con menos ansiedad. El suspiro cíclico produjo la mayor mejora del estado de ánimo, y el beneficio aumentó cuantos más días practicaba la gente. También redujo la frecuencia respiratoria en reposo.</p>
<p>Es un solo estudio, de tamaño modesto, así que es alentador, pero no es la última palabra.</p>`,
      },
      {
        h: 'Sigue una guía de respiración',
        html: `<p>Coger bien el ritmo es más fácil si tienes algo que seguir. Calmtide muestra un círculo que se llena, se rellena un poco más y luego se vacía despacio, con los segundos a la vista y un tono suave en cada cambio. El ejercicio dura cinco minutos y se puede pausar en cualquier momento. Es gratis y no necesita cuenta.</p>`,
      },
      {
        h: 'Cuándo usarlo',
        html: `<ul>
<li><strong>En el momento:</strong> de uno a tres suspiros pueden suavizar un pico de estrés.</li>
<li><strong>Como hábito:</strong> cinco minutos al día es lo que puso a prueba el estudio.</li>
<li><strong>Antes de dormir:</strong> las exhalaciones largas son una forma suave de ir bajando el ritmo.</li>
</ul>`,
      },
      {
        h: 'Ten cuidado',
        html: `<p>Si notas mareo u hormigueo, para y respira con normalidad durante un rato. Esto es respiración lenta, no respiración rápida ni forzada. Si tienes una afección cardíaca o pulmonar, consulta antes con tu médico.</p>`,
      },
    ],
    faq: [
      { q: '¿Cuántos suspiros cíclicos debo hacer?', a: 'Para un alivio rápido, de uno a tres. Como práctica diaria, unos cinco minutos.' },
      { q: '¿Es mejor el suspiro cíclico que la respiración cuadrada?', a: 'En un ensayo mejoró el estado de ánimo un poco más. Los dos son opciones razonables; usa el que te resulte más cómodo.' },
      { q: '¿Por qué dos inhalaciones?', a: 'La segunda inhalación, más corta, llena del todo los pulmones, lo que prepara una exhalación más larga y completa.' },
    ],
    sources: ['balban', 'fincham'],
  },

  '5-4-3-2-1-grounding': {
    metaTitle: 'Técnica 5-4-3-2-1 para la ansiedad: pasos y guía gratuita',
    description:
      'La técnica 5-4-3-2-1 usa tus cinco sentidos para traerte de vuelta al presente cuando sube la ansiedad o el pánico. Pasos claros y una versión guiada gratuita.',
    h1: 'La técnica 5-4-3-2-1 de anclaje al presente',
    lead: 'Cuando la ansiedad te encierra en tu cabeza, tus sentidos pueden traerte de vuelta a la habitación. La técnica 5-4-3-2-1 te da un orden sencillo que seguir.',
    start: 'grounding',
    startLabel: 'Empezar el anclaje 5-4-3-2-1 guiado',
    sections: [
      {
        h: 'Pasos',
        html: `<p>Ve despacio. Di cada cosa en voz alta o mentalmente.</p>
<ol>
<li><strong>Cinco cosas que puedes ver.</strong> Colores, formas, luces y sombras.</li>
<li><strong>Cuatro cosas que puedes sentir.</strong> Los pies dentro de los zapatos, la silla que te sostiene, el aire en la piel.</li>
<li><strong>Tres cosas que puedes oír.</strong> Sonidos cercanos y lejanos.</li>
<li><strong>Dos cosas que puedes oler.</strong> O dos olores que te gusten, si no hay ninguno en el aire.</li>
<li><strong>Una cosa que puedes saborear.</strong> O toma un sorbo lento de agua.</li>
</ol>
<p>Termina con tres respiraciones lentas, dejando que cada exhalación se alargue.</p>`,
      },
      { h: "Un ejemplo y cuándo usarla", html: `<p>También la verás como técnica 54321 o ejercicio de los cinco sentidos. En un autobús podría sonar así: «Veo un abrigo rojo, una ventana, un teléfono, un zapato, un árbol. Siento el asiento, mi bolso, la manga, el suelo. Oigo el motor, una voz, una puerta. Huelo café y lluvia. Noto sabor a menta».</p>
<ul>
<li><strong>Durante el pánico:</strong> empieza con una exhalación larga y sigue con las cinco cosas que ves. Consulta <a href="../panic-attack-grounding/">qué hacer en un ataque de pánico</a>.</li>
<li><strong>En la cama:</strong> usa el tacto y el oído más que la vista. Consulta <a href="../anxiety-at-night/">ansiedad por la noche</a>.</li>
<li><strong>En el trabajo o en clase:</strong> hazla en silencio. Nadie tiene por qué enterarse.</li>
</ul>` },
      {
        h: 'Por qué ayuda',
        html: `<p>La ansiedad y el pánico arrastran la atención hacia lo que podría pasar después. Nombrar lo que tienes delante le da a tu atención otra tarea, en el presente, donde las cosas suelen ser más manejables de lo que parecen. Contar añade la estructura justa para poder seguirla cuando cuesta pensar.</p>`,
      },
      {
        h: 'Una versión guiada',
        html: `<p>Calmtide te lleva por los cinco sentidos, uno a uno, con un círculo que tocas por cada cosa que notas, y después marca el ritmo de tres respiraciones lentas. También te pregunta cómo te sientes antes y después, para que veas si te ayuda. Es gratis y funciona sin conexión, algo importante cuando lo necesitas fuera de casa.</p>`,
      },
      {
        h: '¿Qué solidez tiene la evidencia?',
        html: `<p>El anclaje se enseña ampliamente en la atención informada sobre el trauma y en terapias como la DBT, y conlleva muy poco riesgo. La secuencia 5-4-3-2-1 en sí no se ha puesto a prueba en ensayos clínicos propios. Tómala como una habilidad útil para momentos difíciles, no como un tratamiento.</p>`,
      },
      {
        h: 'Consejos',
        html: `<ul>
<li>Practícala una o dos veces cuando estés en calma, para que te resulte familiar cuando la necesites.</li>
<li>Si te cuesta usar algún sentido, sáltalo. El orden es una guía, no una regla.</li>
<li>Presionar los pies contra el suelo o sostener algo frío añade un ancla física potente.</li>
<li>Si a menudo tienes la sensación de irrealidad o de estar lejos de todo, coméntaselo a un médico o terapeuta.</li>
</ul>`,
      },
    ],
    faq: [
      { q: '¿Qué es la regla 5-4-3-2-1 para la ansiedad?', a: 'Nombra cinco cosas que puedes ver, cuatro que puedes sentir, tres que puedes oír, dos que puedes oler y una que puedes saborear, para traer tu atención de vuelta al presente.' },
      { q: '¿Funciona el anclaje 5-4-3-2-1 en los ataques de pánico?', a: 'A muchas personas les ayuda a sobrellevar un ataque de pánico. No se ha puesto a prueba formalmente, y funciona mejor junto con la respiración lenta.' },
      { q: '¿Pueden usarla los niños?', a: 'Sí. Funciona bien como juego: «encuentra cinco cosas azules». Un adulto debe quedarse junto a un niño que esté angustiado.' },
    ],
    sources: ['fincham'],
  },

  'calm-place-exercise': {
    metaTitle: 'Ejercicio del lugar tranquilo (lugar seguro): guía gratuita',
    description:
      'El ejercicio del lugar tranquilo, o lugar seguro, crea una imagen mental a la que volver cuando sientes ansiedad. Pasos de la práctica de EMDR y guía gratuita.',
    h1: 'El ejercicio del lugar tranquilo',
    lead: 'El ejercicio del lugar tranquilo, también llamado ejercicio del lugar seguro, construye una imagen mental detallada de un sitio donde te sientes a gusto, para que puedas volver a él cuando necesites serenarte.',
    start: 'calm-place',
    startLabel: 'Empezar el ejercicio guiado del lugar tranquilo',
    sections: [
      {
        h: 'Pasos',
        html: `<ol>
<li><strong>Elige un lugar</strong>, real o imaginado, donde sientas calma: una playa, una habitación, un sendero en el bosque. Escoge uno que no esté ligado a recuerdos difíciles.</li>
<li><strong>Completa los detalles.</strong> ¿Qué ves? ¿Qué oyes? ¿Cómo es la temperatura, la luz, el olor del aire?</li>
<li><strong>Observa tu cuerpo.</strong> ¿Dónde notas la calma?</li>
<li><strong>Refuérzalo</strong> con unas pocas series lentas de estimulación izquierda-derecha: siguiendo un punto que se mueve despacio o dándote toques alternos en las rodillas.</li>
<li><strong>Elige una palabra clave</strong> que acompañe al lugar, como «quietud» u «hogar».</li>
<li><strong>Practica evocarlo</strong> solo con la palabra.</li>
</ol>`,
      },
      {
        h: 'De dónde viene',
        html: `<p>Es una de las primeras habilidades que se enseñan en la terapia EMDR, en la fase de preparación, antes de cualquier trabajo con recuerdos difíciles. Los terapeutas la enseñan para que sus clientes tengan una forma fiable de calmarse entre sesiones. No necesitas estar en terapia para usarla.</p>`,
      },
      {
        h: 'Una versión guiada',
        html: `<p>Calmtide te acompaña en cada paso, con pausas en silencio para las imágenes y tres series cortas de un punto que se mueve despacio para ayudar a que se asienten. Recuerda el nombre de tu lugar y tu palabra clave, y los usa en ejercicios posteriores. Es gratis y privado: lo que escribes se queda en tu propio dispositivo.</p>`,
      },
      {
        h: 'Si no te transmite calma',
        html: `<p>A algunas personas un lugar «seguro» les despierta sentimientos encontrados, o sienten que ningún lugar es seguro. Es frecuente, y es la razón por la que muchos terapeutas dicen ahora «lugar tranquilo». Prueba con otra imagen, con un lugar imaginado o simplemente con una actividad agradable. Si nada te serena, usa en su lugar la respiración o el anclaje al presente, y plantéate hablarlo con un terapeuta.</p>
<p><strong>Una regla:</strong> si empieza a surgir algo que te angustie, para, abre los ojos y mira la habitación a tu alrededor.</p>`,
      },
      {
        h: '¿Importa la parte izquierda-derecha?',
        html: `<p>Es la práctica habitual, pero la evidencia es dispar. Al menos un estudio de laboratorio puso en duda que aporte mucho a las imágenes. Si lo prefieres, haz el ejercicio solo con las imágenes y la respiración lenta.</p>`,
      },
    ],
    faq: [
      { q: '¿El lugar tranquilo es lo mismo que el ejercicio del lugar seguro?', a: 'Sí. Muchos terapeutas prefieren «lugar tranquilo» porque no todo el mundo tiene un lugar que sienta como completamente seguro.' },
      { q: '¿Con qué frecuencia debo practicar?', a: 'Unos minutos al día durante la primera semana hacen que sea mucho más fácil evocarlo en momentos de estrés.' },
      { q: '¿Puedo usar un lugar real?', a: 'Sí, siempre que no esté ligado a recuerdos difíciles. Un lugar imaginado funciona igual de bien.' },
    ],
    sources: ['shapiro', 'hornsveld'],
  },

  'container-exercise': {
    metaTitle: 'Ejercicio del contenedor: aparta las preocupaciones (gratis)',
    description:
      'El ejercicio del contenedor es una visualización para apartar las preocupaciones intrusivas hasta un momento mejor. Pasos de la práctica de EMDR y guía gratis.',
    h1: 'El ejercicio del contenedor',
    lead: 'El ejercicio del contenedor es una forma de dejar a un lado por un rato las preocupaciones y los pensamientos intrusivos, para que dejen de interrumpir tu día o de quitarte el sueño.',
    start: 'container',
    startLabel: 'Empezar el ejercicio guiado del contenedor',
    sections: [
      {
        h: 'Pasos',
        html: `<ol>
<li><strong>Imagina un contenedor</strong> lo bastante resistente para guardar lo que te inquieta: una cámara acorazada, un cofre, un contenedor de mercancías, un frasco con la tapa bien cerrada.</li>
<li><strong>Hazlo seguro.</strong> Decide de qué está hecho y cómo se cierra. Solo tú puedes abrirlo.</li>
<li><strong>Deja que todo vaya entrando.</strong> Sin fijarte de cerca en nada en particular, deja que las preocupaciones, las imágenes y las listas de tareas pasen adentro, como humo, arena u hojas de papel.</li>
<li><strong>Ciérralo y échale la llave.</strong></li>
<li><strong>Comprueba el cierre.</strong> Si algo se escapa, refuérzalo: paredes más gruesas, otra cerradura, o envíalo a algún lugar muy lejano.</li>
<li><strong>Observa el espacio que queda</strong> en tu mente y en tu cuerpo.</li>
</ol>`,
      },
      {
        h: 'Para qué sirve',
        html: `<p>El contenedor no consiste en apartar las cosas para siempre. Consiste en elegir cuándo ocuparte de ellas. La gente lo usa a la hora de acostarse, entre sesiones de terapia o antes de algo que requiere toda su atención.</p>`,
      },
      {
        h: 'Una versión guiada',
        html: `<p>Calmtide te guía en cada paso con pausas tranquilas y cronometradas, y después acompaña la sensación de mayor ligereza que queda con dos series cortas de movimiento lento izquierda-derecha. Recuerda tu contenedor, así que la próxima vez puedes ir directamente a él. Es gratis y privado.</p>`,
      },
      {
        h: 'De dónde viene',
        html: `<p>Los terapeutas enseñan el contenedor en la fase de preparación de EMDR y en otros enfoques informados sobre el trauma, como una forma de cerrar una sesión con seguridad. Se ha usado en la práctica clínica durante muchos años, pero no se ha puesto a prueba en ensayos por sí solo.</p>`,
      },
      {
        h: 'Consejos',
        html: `<ul>
<li>Dale al contenedor todo el detalle que quieras. Cuanto más real lo sientas, mejor guarda las cosas.</li>
<li>Si la misma preocupación se escapa una y otra vez, puede que necesite atención: anótala y decide cuándo te ocuparás de ella.</li>
<li>Lo que guardas es mejor volver a abrirlo con apoyo, sobre todo si está relacionado con un trauma.</li>
</ul>`,
      },
    ],
    faq: [
      { q: '¿El ejercicio del contenedor es evitación?', a: 'No. Evitar significa no afrontar nunca algo. El contenedor lo aplaza a un momento y un lugar en los que puedas afrontarlo como es debido.' },
      { q: '¿Y si no se me da bien visualizar?', a: 'Usa en su lugar palabras o una acción física: escribe las preocupaciones en un papel y guárdalas en una caja o un cajón de verdad.' },
      { q: '¿Cuándo debo abrir el contenedor?', a: 'En el momento que tú elijas, cuando te sientas estable y, a ser posible, con un terapeuta si el contenido es doloroso.' },
    ],
    sources: ['shapiro'],
  },

  'calming-exercises-for-anxiety': {
    metaTitle: 'Cómo calmar la ansiedad: 9 ejercicios para hacer ahora',
    description:
      '9 ejercicios para calmar la ansiedad y el estrés, de la respiración lenta al anclaje y el abrazo de la mariposa, y para qué sirve cada uno. Gratis y guiados.',
    h1: 'Ejercicios para calmar la ansiedad',
    lead: 'Cuando la ansiedad o el estrés se acumulan, unos minutos del ejercicio adecuado pueden hacerlos bajar. Aquí tienes nueve, con aquello para lo que mejor sirve cada uno. Todos son gratuitos y están guiados en Calmtide.',
    start: 'breath-sigh',
    startLabel: 'Empezar con cinco minutos de respiración lenta',
    sections: [
      {
        h: 'Para un pico repentino',
        html: `<ul>
<li><strong><a href="../panic-attack-grounding/">Anclaje al presente durante el pánico</a>.</strong> Exhalaciones largas y la atención puesta en la habitación.</li>
<li><strong><a href="../5-4-3-2-1-grounding/">Anclaje 5-4-3-2-1</a>.</strong> Usa tus cinco sentidos para volver al presente.</li>
<li><strong><a href="../cyclic-sighing/">Suspiro cíclico</a>.</strong> Dos inhalaciones y una exhalación larga. El patrón de respiración que más rápido se aprende.</li>
</ul>`,
      },
      {
        h: 'Para la tensión del día a día',
        html: `<ul>
<li><strong><a href="../butterfly-hug/">El abrazo de la mariposa</a>.</strong> Toques lentos y alternos en el pecho. No hace falta pantalla.</li>
<li><strong><a href="../box-breathing/">Respiración cuadrada</a>.</strong> Cuatro tiempos iguales, para estabilizar la concentración.</li>
<li><strong><a href="../light-stream-exercise/">El chorro de luz</a>.</strong> Para la tensión acumulada en el cuerpo.</li>
</ul>`,
      },
      {
        h: 'Para las preocupaciones y los problemas de sueño',
        html: `<ul>
<li><strong><a href="../anxiety-at-night/">Ansiedad por la noche</a>.</strong> Qué hacer cuando los pensamientos acelerados no te dejan dormir.</li>
<li><strong><a href="../container-exercise/">El contenedor</a>.</strong> Aparta las preocupaciones hasta un momento mejor.</li>
<li><strong><a href="../4-7-8-breathing/">Respiración 4-7-8</a>.</strong> Un patrón lento para ir bajando el ritmo a la hora de acostarte.</li>
<li><strong><a href="../calm-place-exercise/">El lugar tranquilo</a>.</strong> Un lugar mental al que volver.</li>
</ul>`,
      },
      {
        h: '¿Cuáles tienen la mejor evidencia?',
        html: `<p>La respiración lenta es la que cuenta con más respaldo. Un metaanálisis de 2023 de ensayos aleatorizados halló que las prácticas de respiración reducen el estrés y, de forma modesta, la ansiedad, y un ensayo de 2023 halló que cinco minutos al día mejoraban el estado de ánimo a lo largo de un mes. El anclaje y los ejercicios de imaginación se enseñan ampliamente y son de bajo riesgo, con menos investigación formal detrás. El ejercicio más útil es el que de verdad vas a hacer, así que prueba varios y quédate con lo que te funcione.</p>`,
      },
      {
        h: 'Cuando los ejercicios no bastan',
        html: `<p>Estas son habilidades para momentos difíciles, no un tratamiento para un trastorno de ansiedad. Si la ansiedad vuelve una y otra vez, te impide hacer cosas cotidianas o viene acompañada de ataques de pánico, acude a un médico o a un profesional de la salud mental titulado. Si estás en peligro o piensas en quitarte la vida, llama ahora al número de emergencias de tu zona.</p>`,
      },
    ],
    faq: [
      { q: '¿Cuál es la forma más rápida de calmar la ansiedad?', a: 'Alarga la exhalación. De uno a tres suspiros lentos, con la exhalación el doble de larga que la inhalación, a muchas personas les funcionan en cuestión de un minuto.' },
      { q: '¿Con qué frecuencia debo practicar?', a: 'Unos minutos al día desarrollan la habilidad, para que la tengas a mano cuando la necesites. Los ensayos sobre la práctica de la respiración usaron cinco minutos al día.' },
      { q: '¿Estos ejercicios son gratuitos?', a: 'Sí. Calmtide es gratis para todo el mundo, sin cuenta, suscripción ni anuncios.' },
    ],
    sources: ['fincham', 'balban', 'shapiro'],
  },

  'panic-attack-grounding': {
    metaTitle: 'Cómo calmar un ataque de pánico: qué hacer ahora mismo',
    description:
      'En un ataque de pánico, exhala más despacio y vuelve tu atención a la habitación. Pasos sencillos que ayudan, cuándo pedir ayuda médica y un ejercicio gratuito.',
    h1: 'Ataque de pánico: qué hacer ahora mismo',
    lead: 'Un ataque de pánico es una oleada repentina de miedo intenso con síntomas físicos fuertes. Asusta, y pasa. Estos pasos pueden ayudarte a sobrellevarlo.',
    start: 'grounding',
    startLabel: 'Empezar ahora el anclaje al presente guiado',
    sections: [
      {
        h: 'Primero, ahora mismo',
        html: `<ol>
<li><strong>Exhala despacio.</strong> Haz que la exhalación dure más que la inhalación. No intentes tomar grandes bocanadas de aire.</li>
<li><strong>Presiona los pies contra el suelo.</strong> Siente cómo el suelo o la silla te sostienen.</li>
<li><strong>Nombra lo que ves.</strong> Cinco cosas que tengas delante, en voz alta si puedes.</li>
<li><strong>Recuérdate:</strong> esto es pánico, llega a un máximo y pasa, normalmente en cuestión de minutos.</li>
<li><strong>Quédate donde estás si es seguro.</strong> Deja que la oleada pase antes de seguir con lo que estabas haciendo.</li>
</ol>
<p>Si el pánico te ha despertado, consulta también <a href="../anxiety-at-night/">ansiedad por la noche</a>.</p>`,
      },
      {
        h: 'Cuándo pedir ayuda médica',
        html: `<p>Los síntomas del pánico pueden parecerse a los de otros problemas. <strong>Llama al número de emergencias de tu zona</strong> si tienes dolor u opresión en el pecho, dolor que se extiende al brazo o a la mandíbula, un desmayo o dificultad para respirar que no cede, o si es tu primer episodio y no tienes claro qué es. Siempre es razonable que te revisen.</p>`,
      },
      {
        h: 'Qué es un ataque de pánico',
        html: `<p>Es el sistema de alarma del cuerpo que se dispara cuando no hay un peligro inmediato. Los síntomas habituales son corazón acelerado, falta de aire, opresión en el pecho, mareo, temblores, sudoración, hormigueo y una sensación de irrealidad o de perder el control. Los síntomas suelen alcanzar su máximo en unos diez minutos y luego se desvanecen, dejándote con cansancio.</p>`,
      },
      {
        h: 'Un ejercicio guiado',
        html: `<p>El ejercicio de anclaje de Calmtide te lleva por tus cinco sentidos, uno a uno, y después marca el ritmo de tres respiraciones lentas. Su pantalla «Parar y anclarme» ofrece la misma ayuda en cualquier momento, con un círculo de respiración que seguir. Es gratis y funciona sin conexión, así que está ahí cuando lo necesitas.</p>`,
      },
      {
        h: 'Entre ataques',
        html: `<ul>
<li>Practica la respiración lenta unos minutos al día, para que te resulte familiar cuando llegue el pánico.</li>
<li>Reduce la cafeína si notas que te desencadena ataques.</li>
<li>Los ataques de pánico recurrentes se pueden tratar muy bien. La terapia cognitivo-conductual es la que cuenta con la evidencia más sólida. Acude a un médico o a un profesional de la salud mental titulado.</li>
</ul>`,
      },
    ],
    faq: [
      { q: '¿Cuánto dura un ataque de pánico?', a: 'La mayoría alcanza su máximo en unos diez minutos y cede en los minutos siguientes, aunque puede quedar algo de cansancio e inquietud.' },
      { q: '¿Puede hacerte daño un ataque de pánico?', a: 'Un ataque de pánico en sí no es peligroso, aunque se sienta como si lo fuera. Si no tienes claro que sea pánico, o tienes dolor en el pecho, busca ayuda médica.' },
      { q: '¿Debo respirar dentro de una bolsa de papel?', a: 'No. Ya no se recomienda. En su lugar, respira más despacio alargando la exhalación.' },
    ],
    sources: ['fincham', 'balban'],
  },

  '4-7-8-breathing': {
    metaTitle: 'Respiración 4-7-8: cómo se hace, con guía gratuita',
    description:
      'La respiración 4-7-8: inhalar en cuatro, retener en siete y exhalar en ocho. Los pasos, qué se sabe de ella, quién debería evitarla y una guía gratuita.',
    h1: 'Respiración 4-7-8: cómo se hace',
    lead: 'La respiración 4-7-8 es un patrón lento con una retención larga y una exhalación aún más larga: inhalas en cuatro, retienes en siete y exhalas en ocho. Mucha gente la usa para ir bajando el ritmo antes de dormir.',
    start: 'breath-478',
    startLabel: 'Empezar la guía de respiración 4-7-8',
    sections: [
      {
        h: 'Pasos',
        html: `<ol>
<li><strong>Inhala</strong> en silencio por la nariz contando hasta cuatro.</li>
<li><strong>Retén</strong> el aire contando hasta siete. Hazlo con suavidad, sin forzar.</li>
<li><strong>Exhala</strong> despacio por la boca contando hasta ocho.</li>
<li><strong>Repite durante cuatro rondas.</strong> Lleva poco más de un minuto.</li>
</ol>
<p>Los números importan menos que la proporción. Si siete y ocho se te hacen demasiado largos, cuenta más rápido y mantén las mismas proporciones.</p>`,
      },
      {
        h: 'Sigue una guía de respiración',
        html: `<p>Calmtide muestra un círculo que se llena mientras inhalas, se queda lleno mientras retienes y se vacía despacio mientras exhalas, con los segundos contados por ti y un tono suave en cada cambio. Dura cuatro rondas y se puede repetir. Es gratis y no necesita cuenta.</p>`,
      },
      {
        h: 'Qué se sabe de ella',
        html: `<p>El patrón lo popularizó el médico Andrew Weil y procede de la respiración del yoga. Se ha estudiado mucho menos de lo que su popularidad hace pensar. Lo que sí cuenta con una evidencia razonable es la respiración lenta en general: un metaanálisis de 2023 de ensayos aleatorizados halló que las prácticas de respiración reducen el estrés y, de forma modesta, la ansiedad. Una exhalación larga, que la 4-7-8 tiene, es el rasgo común de los patrones que calman más rápido a la gente.</p>`,
      },
      {
        h: 'Quién debería evitarla',
        html: `<ul>
<li>Si estás embarazada, o tienes una afección cardíaca o pulmonar, evita las retenciones de aire salvo que tu médico esté de acuerdo.</li>
<li>Si notas mareo, hormigueo o falta de aire, para y respira con normalidad.</li>
<li>Si retener el aire te genera más ansiedad, usa un patrón sin retención, como el suspiro cíclico o inhalar en cuatro y exhalar en seis.</li>
</ul>`,
      },
      {
        h: 'Cuándo usarla',
        html: `<p>A la hora de acostarte, tras despertarte por la noche o cuando tengas un minuto para bajar el ritmo. No es muy adecuada para los primeros momentos de un ataque de pánico, cuando una retención larga puede resultar demasiado; empieza mejor con exhalaciones lentas y anclaje al presente. Si lo que no te deja dormir es la preocupación, consulta <a href="../anxiety-at-night/">cómo calmar la ansiedad por la noche</a>.</p>`,
      },
    ],
    faq: [
      { q: '¿Cuántas rondas de respiración 4-7-8 debo hacer?', a: 'Empieza con cuatro rondas. Tras unas semanas de práctica, algunas personas suben hasta ocho.' },
      { q: '¿La respiración 4-7-8 ayuda a dormir?', a: 'A muchas personas les ayuda a serenarse. No se ha puesto bien a prueba como tratamiento para el sueño, así que tómala como un hábito para ir bajando el ritmo.' },
      { q: '¿Es segura la respiración 4-7-8?', a: 'Para la mayoría de los adultos sanos, sí. Evita las retenciones de aire durante el embarazo o si tienes una afección cardíaca o pulmonar, salvo que tu médico esté de acuerdo, y para si notas mareo.' },
    ],
    sources: ['fincham', 'balban'],
  },

  'light-stream-exercise': {
    metaTitle: 'Ejercicio del chorro de luz: relajación guiada gratuita de EMDR',
    description:
      'El ejercicio del chorro de luz usa la imagen de una luz sanadora para aliviar la tensión acumulada en el cuerpo. Pasos de la práctica de EMDR y guía gratuita.',
    h1: 'El ejercicio del chorro de luz',
    lead: 'El chorro de luz es una visualización guiada para la tensión física: un nudo en el estómago, opresión en el pecho, la mandíbula apretada. Imaginas una luz reconfortante que fluye por el lugar que sientes tenso.',
    start: 'light-stream',
    startLabel: 'Empezar el chorro de luz guiado',
    sections: [
      {
        h: 'Pasos',
        html: `<ol>
<li><strong>Encuentra la tensión.</strong> Recorre tu cuerpo y fíjate en dónde notas la inquietud con más fuerza.</li>
<li><strong>Descríbela.</strong> Si tuviera una forma, ¿cuál sería? ¿Un tamaño, un color, una temperatura, una textura?</li>
<li><strong>Elige un color</strong> que asocies con la calma o la sanación.</li>
<li><strong>Imagina una luz de ese color</strong> que entra por la parte superior de tu cabeza. Su fuente es inagotable.</li>
<li><strong>Dirige la luz hacia la forma.</strong> Deja que fluya dentro de ella y a su alrededor. Observa qué pasa con su tamaño y su color.</li>
<li><strong>Deja que la luz llene todo tu cuerpo</strong>, de la cabeza a los pies.</li>
</ol>`,
      },
      {
        h: 'Por qué a algunas personas les funciona',
        html: `<p>Describir una sensación como una forma pone un poco de distancia entre tú y ella: la observas en lugar de dejar que te atrape. Después, las imágenes le dan a tu atención algo reconfortante en lo que quedarse. Solo estás describiendo una sensación corporal; no hace falta pensar en por qué está ahí.</p>`,
      },
      {
        h: 'Una versión guiada',
        html: `<p>Calmtide te lleva por cada paso con pausas cronometradas y sin prisa, y una campana suave cuando es momento de continuar; después acompaña la sensación de alivio con dos series cortas de movimiento lento izquierda-derecha. Es gratis y privado.</p>`,
      },
      {
        h: 'De dónde viene',
        html: `<p>El chorro de luz se enseña en la fase de preparación de la terapia EMDR y se usa a menudo para cerrar una sesión con calma. Tiene un largo uso clínico, pero no se ha puesto a prueba en ensayos por sí solo. Si te cuesta visualizar, puede que te vayan mejor la respiración lenta o el abrazo de la mariposa.</p>
<p><strong>Una regla:</strong> si surge algo que te angustie, para, abre los ojos y mira la habitación a tu alrededor.</p>`,
      },
    ],
    faq: [
      { q: '¿Y si la tensión no cambia?', a: 'Es frecuente al principio. Quédate con la luz un poco más o pasa a la respiración lenta. Un dolor persistente debe revisarlo un médico.' },
      { q: '¿Cuánto dura el chorro de luz?', a: 'Unos cinco minutos. Puede acortarse a uno o dos minutos cuando ya lo conoces.' },
      { q: '¿Tengo que creer en algo para que funcione?', a: 'No. Es un ejercicio de imaginación para dirigir la atención, y no requiere ninguna creencia.' },
    ],
    sources: ['shapiro'],
  },

  'emdr-resourcing': {
    metaTitle: 'Instalación de recursos en EMDR: qué es y un ejercicio gratis',
    description:
      'Instalar recursos en EMDR es reforzar cualidades internas como la calma, el valor o sentir apoyo antes de trabajar el trauma. Cómo se hace y ejercicio gratis.',
    h1: 'Instalación de recursos en EMDR: construir recursos internos',
    lead: 'En EMDR, la instalación de recursos consiste en reforzar de forma deliberada estados internos que ayudan, como la calma, el valor o la sensación de tener apoyo, para que cuentes con algo firme en lo que apoyarte.',
    start: 'inner-strength',
    startLabel: 'Empezar el ejercicio de fortaleza interior',
    sections: [
      {
        h: 'Qué es un recurso',
        html: `<ul>
<li><strong>Un recuerdo</strong> de un momento en que te sentiste capaz, en calma o con alguien que te cuidaba.</li>
<li><strong>Una persona o figura</strong>, real o imaginada, que encarna una cualidad que necesitas: alguien protector, sabio o amable.</li>
<li><strong>Un lugar</strong> donde te sientes a gusto.</li>
<li><strong>Un símbolo o una imagen</strong> que para ti representa la fortaleza.</li>
</ul>`,
      },
      {
        h: 'Cómo se hace',
        html: `<ol>
<li>Elige una cualidad que te ayudaría ahora.</li>
<li>Busca un recuerdo, una persona o una imagen que la contenga.</li>
<li>Tráelo a la mente con detalle y observa en qué parte del cuerpo lo sientes.</li>
<li>Refuérzalo con unas pocas series lentas y cortas de estimulación izquierda-derecha.</li>
<li>Ponle una palabra clave.</li>
<li>Imagínate llevándolo contigo a un momento cotidiano de los próximos días.</li>
</ol>
<p>Los terapeutas llaman a la versión más completa Desarrollo e Instalación de Recursos (Resource Development and Installation).</p>`,
      },
      {
        h: 'Por qué lo usan los terapeutas',
        html: `<p>Antes de trabajar con recuerdos difíciles, un terapeuta EMDR se asegura de que el cliente pueda calmarse por sí mismo y tenga suficiente estabilidad en la que apoyarse. Para personas con una larga historia de estrés o trauma, esta preparación puede llevar varias sesiones, y es útil por sí misma.</p>`,
      },
      {
        h: 'Un ejercicio gratuito',
        html: `<p>El ejercicio de fortaleza interior de Calmtide sigue estos pasos: nombras una cualidad, recuerdas de dónde viene, la refuerzas con series lentas y ensayas cómo llevarla contigo en adelante. El ejercicio del lugar tranquilo es otro recurso del mismo tipo. Los dos son gratuitos.</p>
<p><strong>Una regla:</strong> quédate con material positivo. Si el recuerdo se vuelve difícil, para y elige otro.</p>`,
      },
      {
        h: '¿Qué solidez tiene la evidencia?',
        html: `<p>La instalación de recursos es una práctica habitual en EMDR y muy valorada por los clínicos. La investigación es más escasa: se apoya sobre todo en la experiencia clínica, y al menos un estudio de laboratorio puso en duda que la estimulación izquierda-derecha aporte algo a las imágenes positivas. Las imágenes en sí hacen buena parte del trabajo.</p>`,
      },
    ],
    faq: [
      { q: '¿Puedo hacer la instalación de recursos por mi cuenta?', a: 'Sí. A diferencia del procesamiento del trauma, la instalación de recursos usa solo material positivo y es habitual practicarla en casa.' },
      { q: '¿Por qué se usa estimulación lenta en la instalación de recursos?', a: 'Las series lentas y cortas se usan para reforzar un estado agradable. Las series rápidas y largas son para reprocesar recuerdos en terapia.' },
      { q: '¿Y si no se me ocurre un buen recuerdo?', a: 'Usa a una persona que admires, un personaje de una historia, o un animal o un lugar que tenga esa cualidad. No tiene por qué ser un recuerdo propio.' },
    ],
    sources: ['shapiro', 'hornsveld'],
  },

  'find-emdr-therapist': {
    metaTitle: 'Cómo encontrar un terapeuta EMDR cerca de ti (y qué comprobar)',
    description:
      'Dónde buscar un terapeuta EMDR cualificado, qué significan los niveles de formación, qué preguntas hacer, cuánto puede costar y qué hacer mientras esperas.',
    h1: 'Cómo encontrar un terapeuta EMDR',
    lead: 'EMDR se hace con un terapeuta formado. Aquí verás dónde buscar, cómo saber quién tiene la formación adecuada y qué puedes hacer por tu cuenta mientras esperas una primera sesión.',
    start: 'calm-place',
    startLabel: 'Prueba un ejercicio para calmarte mientras esperas',
    sections: [
      {
        h: 'Dónde buscar',
        html: `<p>Las listas más fiables las mantienen las asociaciones profesionales de EMDR. Cada una te permite buscar por localidad o código postal, e incluye solo a terapeutas que han completado una formación aprobada.</p>
<ul>
<li><strong>Estados Unidos:</strong> la EMDR International Association (EMDRIA) tiene un directorio «Find an EMDR Therapist» en <a href="https://www.emdria.org/" rel="noopener">emdria.org</a>.</li>
<li><strong>Reino Unido e Irlanda:</strong> la EMDR Association UK tiene un buscador «Find a therapist» en <a href="https://emdrassociation.org.uk/" rel="noopener">emdrassociation.org.uk</a>.</li>
<li><strong>Resto de Europa:</strong> <a href="https://emdr-europe.org/" rel="noopener">EMDR Europe</a> enlaza con la asociación nacional de cada país miembro.</li>
<li><strong>Canadá y Australia:</strong> EMDR Canada y la EMDR Association of Australia mantienen sus propios directorios.</li>
<li><strong>En otros lugares:</strong> busca la asociación nacional de EMDR de tu país o pide a tu médico que te derive. Muchos terapeutas también trabajan ahora en línea para todo un país.</li>
</ul>
<p>Los directorios generales de terapeutas y las listas de las aseguradoras también permiten filtrar por «EMDR», pero cualquiera puede marcar esa casilla. Comprueba la formación por tu cuenta, como se explica a continuación.</p>`,
      },
      {
        h: 'Qué significan los niveles de formación',
        html: `<p>EMDR es un método especializado que los profesionales de la salud mental titulados aprenden cuando ya han completado su formación profesional. Los títulos varían según el país, pero suele haber tres niveles:</p>
<ul>
<li><strong>Formado en EMDR.</strong> Ha completado una formación básica aprobada, que incluye práctica supervisada. Es lo mínimo que debes buscar.</li>
<li><strong>Certificado o acreditado.</strong> Ha pasado después a tratar a muchos clientes con el asesoramiento de un clínico sénior. En Estados Unidos es «EMDRIA Certified Therapist»; en Europa, «EMDR Europe Accredited Practitioner».</li>
<li><strong>Consultor.</strong> Supervisa y forma a otros terapeutas EMDR.</li>
</ul>
<p>Un curso de fin de semana o un certificado en línea que no esté aprobado por una de estas asociaciones no es lo mismo. Está bien preguntarle a un terapeuta dónde se formó y buscar su nombre para comprobarlo.</p>`,
      },
      {
        h: 'Preguntas que vale la pena hacer',
        html: `<ul>
<li>¿Dónde realizó su formación en EMDR, y está aprobada por la asociación nacional?</li>
<li>¿Con qué frecuencia usa EMDR, y con problemas como el mío?</li>
<li>¿Cómo me preparará antes de trabajar con recuerdos difíciles?</li>
<li>¿Qué pasa si la situación me desborda durante las sesiones o entre ellas?</li>
<li>¿Cuántas sesiones suelen necesitar las personas con una dificultad como la mía?</li>
</ul>
<p>Un buen terapeuta EMDR dedica las primeras sesiones a la historia y la preparación, te enseña formas de recuperar la calma y no se precipita hacia el recuerdo más duro.</p>`,
      },
      {
        h: 'Precio, seguro y espera',
        html: `<p>Los precios varían mucho según el país y el terapeuta, así que pregunta antes de reservar. Algunas cosas que pueden reducir el precio: los servicios públicos de salud (por ejemplo, el NHS en el Reino Unido ofrece EMDR para el estrés postraumático, normalmente tras una espera), un seguro médico que cubra la psicoterapia, clínicas con tarifas ajustadas a los ingresos, y clínicas universitarias o de formación donde terapeutas en formación supervisados atienden por menos dinero.</p>
<p>Las listas de espera son habituales. Si estás en crisis, no esperes a una cita de EMDR: contacta con tu médico, con una línea de crisis o con el número de emergencias de tu zona.</p>`,
      },
      {
        h: 'Mientras esperas',
        html: `<p>La primera fase de EMDR es la preparación: aprender a calmar el cuerpo y la mente. Es seguro practicar esas habilidades por tu cuenta, y llegar con ellas ya aprendidas puede hacer que la terapia vaya con más fluidez.</p>
<p>Calmtide las enseña gratis: el <a href="../calm-place-exercise/">ejercicio del lugar tranquilo</a>, el <a href="../butterfly-hug/">abrazo de la mariposa</a>, el <a href="../container-exercise/">ejercicio del contenedor</a> y la <a href="../breathing-exercises-for-anxiety/">respiración</a> lenta. Nunca te pide que evoques un recuerdo que cause malestar; esa parte corresponde a tu terapeuta.</p>`,
      },
    ],
    faq: [
      { q: '¿EMDR en línea es tan bueno como en persona?', a: 'Los estudios realizados hasta ahora sugieren que EMDR por videollamada puede funcionar, aunque la investigación es más reducida que la de la terapia presencial. Muchos terapeutas acreditados ya lo ofrecen. Pregunta cómo adaptan la estimulación izquierda-derecha a una pantalla.' },
      { q: '¿Necesito un diagnóstico o una derivación?', a: 'Depende del país y de quién pague. Los terapeutas privados suelen aceptar a las personas directamente. Los servicios públicos y las aseguradoras a menudo piden una derivación de un médico.' },
      { q: '¿Puede Calmtide sustituir a un terapeuta EMDR?', a: 'No. Calmtide ofrece solo los ejercicios de calma y preparación. El trabajo con recuerdos que causan malestar debe hacerse con un terapeuta formado.' },
    ],
    sources: ['shapiro', 'who', 'nice'],
  },
};
