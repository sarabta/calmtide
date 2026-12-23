import type { GuidePage } from './guides';

/**
 * Spanish version of the first ten guide pages. Same structure, links and sources as the English in guides.ts.
 * Health content: every claim stays exactly as cautious as the original.
 */

const STOP_RULE =
  '<p><strong>Una regla:</strong> acompaña la estimulación solo con algo tranquilo o neutro. Si surge algo que te altera, para, abre los ojos y mira a tu alrededor. Trabajar con recuerdos que causan malestar es algo que corresponde hacer con un terapeuta con formación.</p>';

export const GUIDE_PAGES_ES_1: Record<string, GuidePage> = {
  'bilateral-stimulation': {
    metaTitle: 'Estimulación bilateral: qué es y cómo probarla gratis',
    description:
      'La estimulación bilateral es un ritmo lento izquierda-derecha con los ojos, sonidos o toques, usado en la terapia EMDR. Conoce sus tres tipos y pruébala gratis.',
    h1: 'Estimulación bilateral: qué es y cómo probarla',
    lead: 'La estimulación bilateral es un ritmo constante que alterna entre el lado izquierdo y el derecho del cuerpo: tus ojos siguen un punto en movimiento, un tono pasa de un oído al otro o das toques a cada lado por turnos.',
    start: 'free',
    startLabel: 'Prueba gratis la estimulación bilateral',
    sections: [
      {
        h: 'Los tres tipos',
        html: `<ul>
<li><strong>Visual.</strong> Tus ojos siguen algo que se mueve de lado a lado mientras la cabeza permanece quieta. Los terapeutas usan la mano, una barra de luz o un punto en una pantalla.</li>
<li><strong>Auditiva.</strong> Un tono suena en un oído y luego en el otro. Solo funciona con auriculares, porque los altavoces mezclan los dos lados.</li>
<li><strong>Táctil.</strong> Toques alternos en las rodillas, los hombros o la parte alta del pecho, con las manos o con pequeños vibradores que se sostienen en cada palma.</li>
</ul>
<p>Calmtide ofrece las tres: un punto en movimiento, tonos en estéreo y una guía de ritmo para los toques. Puedes combinarlas.</p>`,
      },
      {
        h: 'De dónde viene',
        html: `<p>La estimulación bilateral se conoce sobre todo por la terapia EMDR, en la que el paciente mantiene en mente un recuerdo que le causa malestar mientras sigue movimientos rápidos de izquierda a derecha. Una de las principales explicaciones es que el ritmo ocupa la memoria de trabajo, de modo que el recuerdo se evoca con menos viveza y con menos emoción.</p>
<p>Los terapeutas también usan una forma más lenta y suave antes de cualquier trabajo con recuerdos, acompañada de imágenes tranquilizadoras, para ayudar a sus pacientes a estabilizarse. Esa forma lenta es la que ofrece Calmtide.</p>`,
      },
      {
        h: '¿Lenta o rápida?',
        html: `<p>Para calmar, la práctica clínica usa <strong>series lentas y cortas</strong>: aproximadamente una pasada completa cada dos segundos, de cuatro a doce pasadas, seguidas de una respiración y una pausa para observar cómo estás. Las series rápidas y largas que se usan para reprocesar recuerdos son otra cosa y están pensadas para las sesiones de terapia.</p>
<p>La práctica libre de Calmtide empieza con una pasada cada dos segundos y ocho pasadas por serie, y limita a propósito la velocidad cuando la usas por tu cuenta.</p>`,
      },
      {
        h: '¿Funciona?',
        html: `<p>La terapia EMDR en su conjunto cuenta con un buen respaldo para el estrés postraumático y con evidencia moderada para la ansiedad. El uso lento y calmante por sí solo se ha estudiado mucho menos. Es práctica habitual entre los terapeutas EMDR, pero se apoya más en la experiencia clínica que en ensayos, y al menos un estudio de laboratorio puso en duda cuánto añade la estimulación a las imágenes tranquilizadoras.</p>
<p>Un resumen justo: a muchas personas les resulta tranquilizadora, y tiene poco riesgo cuando se acompaña de algo agradable. Tómala como una herramienta entre varias, junto con la respiración lenta y el anclaje al presente.</p>`,
      },
      {
        h: 'Cómo probarla con seguridad',
        html: STOP_RULE + `<p>Siéntate a un brazo de distancia de la pantalla, mantén la cabeza quieta y para si notas los ojos cansados. Si tienes epilepsia o la luz en movimiento te provoca migrañas, usa el sonido o los toques alternos y consulta con tu médico.</p>`,
      },
    ],
    faq: [
      { q: '¿La estimulación bilateral es lo mismo que el EMDR?', a: 'No. La estimulación bilateral es uno de los ingredientes del EMDR. El EMDR es una terapia completa de ocho fases que aplica un profesional clínico con formación.' },
      { q: '¿Cuánto debe durar una serie?', a: 'Para calmar, entre 8 y 20 segundos aproximadamente: de cuatro a doce pasadas lentas; luego haz una pausa, respira y observa cómo te sientes antes de la siguiente serie.' },
      { q: '¿Puedo hacer estimulación bilateral por mi cuenta?', a: 'La forma lenta y calmante, acompañada de imágenes agradables, se enseña habitualmente para usarla en casa. No la uses a solas para trabajar recuerdos traumáticos.' },
      { q: '¿De verdad Calmtide es gratis?', a: 'Sí. No hay suscripción, cuenta ni anuncios, y nada queda bloqueado tras un pago.' },
    ],
    sources: ['shapiro', 'dejongh', 'hornsveld', 'yunitri'],
  },

  'bilateral-stimulation-music': {
    metaTitle: 'Música y sonidos de estimulación bilateral, gratis y online',
    description:
      'El audio bilateral mueve un sonido entre tu oído izquierdo y el derecho. Descubre cómo funciona, por qué importan los auriculares y escucha tonos gratis online.',
    h1: 'Música y sonidos de estimulación bilateral',
    lead: 'El audio bilateral es un sonido que alterna entre tu oído izquierdo y el derecho con un ritmo lento y constante. Hay quien lo usa para serenarse antes de dormir, en momentos de estrés o junto con imágenes tranquilizadoras.',
    start: 'free',
    startLabel: 'Escucha gratis tonos izquierda-derecha',
    sections: [
      {
        h: 'Qué es',
        html: `<p>La mayor parte de la «música bilateral» es música relajante corriente cuyo volumen se desplaza de un oído al otro. Lo que la hace bilateral es la alternancia; la melodía está para que resulte agradable.</p>
<p>Calmtide toma el camino más sencillo. Reproduce tonos suaves que alternan entre izquierda y derecha, o un solo tono que se desliza entre tus oídos, con un fondo opcional de olas lentas. No es una biblioteca de música, y el sonido se genera en tu dispositivo, así que funciona sin conexión.</p>`,
      },
      {
        h: 'Necesitas auriculares',
        html: `<p>Por el altavoz de un teléfono o de un portátil, los canales izquierdo y derecho se mezclan antes de llegar a tus oídos y el efecto se pierde. Usa auriculares, de diadema o de botón, y comprueba que los llevas en el lado correcto.</p>`,
      },
      {
        h: 'Cómo usarlo',
        html: `<ol>
<li>Ponte los auriculares y elige un volumen bajo y cómodo.</li>
<li>Elige un tono que te guste. Calmtide tiene un zumbido suave, una campanilla, una gota de agua y un golpecito de madera.</li>
<li>Trae a la mente algo tranquilo: un lugar, una persona o simplemente tu respiración.</li>
<li>Escucha durante una serie corta; luego haz una pausa, respira y observa cómo te sientes.</li>
</ol>
<p>Puedes cerrar los ojos y desactivar el punto en movimiento, o seguir el punto al mismo tiempo.</p>` + STOP_RULE,
      },
      {
        h: 'Qué dice la investigación',
        html: `<p>En un estudio de 2013 con 64 pacientes, los tonos alternos redujeron la carga emocional de los recuerdos difíciles más que el simple hecho de recordarlos, aunque menos que los movimientos oculares. Aun así, la mayoría de los participantes prefirió los tonos. Ese estudio trataba sobre terapia, no sobre relajación.</p>
<p>Para relajarse, hay poca investigación directa sobre el audio bilateral. La respiración lenta cuenta con mejor evidencia, y por eso los ejercicios de respiración de Calmtide pueden sonar a la vez.</p>`,
      },
    ],
    faq: [
      { q: '¿La música bilateral funciona sin auriculares?', a: 'No como debería. Los altavoces mezclan los dos canales, así que el sonido deja de alternar entre tus oídos.' },
      { q: '¿Es seguro dormirse con música bilateral?', a: 'Un audio suave de izquierda a derecha a bajo volumen es, por lo general, inofensivo. Mantén el volumen bajo y deja de usarlo si te provoca inquietud.' },
      { q: '¿Es lo mismo que los pulsos binaurales?', a: 'No. Los pulsos binaurales reproducen a la vez dos tonos de altura ligeramente distinta. El audio bilateral reproduce un solo sonido que se mueve de un lado a otro.' },
    ],
    sources: ['dejongh', 'balban'],
  },

  'butterfly-hug': {
    metaTitle: 'Abrazo de la mariposa: cómo hacerlo paso a paso (guía gratis)',
    description:
      'El abrazo de la mariposa es una técnica calmante de EMDR: cruza los brazos y date toques lentos y alternos en los hombros. Pasos, consejos y ejercicio gratis.',
    h1: 'El abrazo de la mariposa: cómo hacerlo',
    lead: 'El abrazo de la mariposa es una forma de darte toques lentos y alternos. Se aprende en un minuto, no requiere ningún material y se puede hacer casi en cualquier lugar.',
    start: 'butterfly-hug',
    startLabel: 'Empieza el abrazo de la mariposa guiado',
    sections: [
      {
        h: 'Pasos',
        html: `<ol>
<li><strong>Cruza los brazos sobre el pecho</strong> de modo que cada mano descanse justo debajo de la clavícula contraria. Puedes entrelazar los pulgares para formar una mariposa.</li>
<li><strong>Da toques alternos</strong>: mano izquierda, mano derecha, izquierda, derecha. Despacio, como unas alas, más o menos un toque por segundo.</li>
<li><strong>Respira con suavidad llevando el aire al abdomen.</strong> Cierra los ojos o déjalos entreabiertos.</li>
<li><strong>Deja pasar los pensamientos y las emociones</strong> como si fueran nubes. No hay nada que cambiar ni que juzgar.</li>
<li><strong>Después de unos ocho pares lentos de toques, descansa las manos.</strong> Haz una respiración lenta y observa cómo te sientes. Repite unas cuantas veces.</li>
</ol>`,
      },
      {
        h: 'Una guía de ritmo ayuda',
        html: `<p>Lo más difícil es mantener los toques lentos cuando sientes tensión. El ejercicio del abrazo de la mariposa de Calmtide muestra dos alas que laten por turnos y reproduce un tono suave de izquierda a derecha, para que puedas seguir el ritmo con los ojos cerrados. Tiene cuatro series cortas con una pausa entre ellas, y es gratis.</p>`,
      },
      {
        h: 'De dónde viene',
        html: `<p>El abrazo de la mariposa fue desarrollado por Lucina Artigas e Ignacio Jarero a finales de los años noventa, mientras trabajaban con supervivientes del huracán Paulina en Acapulco, México. Desde entonces se ha usado ampliamente en trabajo grupal tras catástrofes, y los terapeutas EMDR lo enseñan a sus pacientes para que lo usen entre sesiones.</p>`,
      },
      {
        h: 'Qué puedes esperar',
        html: `<p>Muchas personas notan que su respiración se hace más lenta y que los hombros se relajan al cabo de unas pocas series. La evidencia que lo respalda procede sobre todo de informes de campo y del uso clínico; hay pocos ensayos controlados de la técnica por sí sola.</p>` + STOP_RULE,
      },
    ],
    faq: [
      { q: '¿A qué velocidad debo dar los toques?', a: 'Despacio: más o menos un toque por segundo, alternando los lados. Si notas que te aceleras, haz una pausa y suelta el aire antes de continuar.' },
      { q: '¿Cuánto tiempo debo hacer el abrazo de la mariposa?', a: 'Unas pocas series cortas de unos ocho pares de toques, con una respiración entre ellas. Dos o tres minutos en total son más que suficientes.' },
      { q: '¿Pueden hacer los niños el abrazo de la mariposa?', a: 'Sí; se usó por primera vez con niños y a menudo se enseña como «darte un abrazo a ti mismo». Si un niño siente malestar, un adulto debe quedarse con él.' },
    ],
    sources: ['jarero', 'shapiro'],
  },

  'emdr-tapping': {
    metaTitle: 'Tapping EMDR (toques alternos): cómo funciona y cómo probarlo',
    description:
      'El tapping de EMDR usa toques alternos lentos a izquierda y derecha del cuerpo. Cómo funciona, diferencias con el tapping de EFT y un ejercicio guiado gratis.',
    h1: 'Tapping en EMDR: cómo funcionan los toques alternos',
    lead: 'En EMDR, el tapping consiste en toques lentos y alternos en el lado izquierdo y el derecho del cuerpo. Es la forma táctil de la estimulación bilateral, y se usa en lugar de los movimientos oculares o junto con ellos.',
    start: 'butterfly-hug',
    startLabel: 'Empieza un ejercicio guiado de toques alternos',
    sections: [
      {
        h: 'Formas de dar los toques',
        html: `<ul>
<li><strong>Abrazo de la mariposa.</strong> Los brazos cruzados sobre el pecho y las manos dando toques por turnos justo debajo de las clavículas.</li>
<li><strong>Toques en las rodillas.</strong> Las manos apoyadas en los muslos, dando toques a izquierda y derecha. Es fácil hacerlo sin que se note en una reunión o en un autobús.</li>
<li><strong>Vibradores.</strong> Los terapeutas a veces usan pequeños dispositivos vibratorios que se sostienen en cada mano. Un mando de videojuegos puede hacer algo parecido, y Calmtide es compatible con uno.</li>
</ul>`,
      },
      {
        h: 'No es lo mismo que el tapping de EFT',
        html: `<p>Es frecuente confundirlos. <strong>EFT</strong> (Emotional Freedom Techniques) consiste en dar golpecitos en una secuencia de puntos de la cara y el cuerpo mientras se repiten frases. <strong>Los toques alternos de EMDR</strong> no tienen puntos especiales ni frases: lo que importa es la alternancia lenta entre izquierda y derecha.</p>`,
      },
      {
        h: 'Cómo probarlo',
        html: `<ol>
<li>Siéntate con comodidad, con los dos pies apoyados en el suelo.</li>
<li>Piensa en algo tranquilo o simplemente sigue tu respiración.</li>
<li>Da toques a izquierda, derecha, izquierda, derecha, más o menos uno por segundo, durante unos ocho pares.</li>
<li>Para, haz una respiración lenta y observa cómo se siente tu cuerpo.</li>
<li>Repite durante unas cuantas series.</li>
</ol>` + STOP_RULE,
      },
      {
        h: 'Por qué algunas personas lo prefieren',
        html: `<p>Los toques no necesitan pantalla y se pueden hacer con los ojos cerrados, algo que viene bien a quienes se cansan con los movimientos oculares o a quienes les duele la cabeza al seguir una luz en movimiento. En terapia, la elección entre ojos, sonidos y toques suele hacerse según lo que resulte más cómodo. En casa, los toques son solo para calmarte; consulta <a href="../self-emdr-at-home/">qué es seguro hacer por tu cuenta</a>.</p>`,
      },
    ],
    faq: [
      { q: '¿Dónde se dan los toques en EMDR?', a: 'En cualquier zona que ofrezca un lado izquierdo y uno derecho bien definidos: la parte alta del pecho en el abrazo de la mariposa, las rodillas o los muslos, o los hombros. No hay puntos especiales.' },
      { q: '¿A qué velocidad deben darse los toques de EMDR?', a: 'Para calmar, más o menos un toque por segundo. Los toques más rápidos que se usan para procesar recuerdos son para las sesiones con un terapeuta.' },
      { q: '¿Puedo usar los toques de EMDR para la ansiedad?', a: 'Los toques lentos acompañados de imágenes tranquilas o de la respiración son una habilidad habitual para calmarse por cuenta propia. No son un tratamiento para un trastorno de ansiedad; consulta a un profesional si la ansiedad vuelve una y otra vez.' },
    ],
    sources: ['jarero', 'shapiro', 'dejongh'],
  },

  'what-is-emdr': {
    metaTitle: '¿Qué es el EMDR? La terapia EMDR explicada con sencillez',
    description:
      'El EMDR es una terapia estructurada que usa estimulación izquierda-derecha al evocar recuerdos difíciles. Qué pasa en una sesión, a quién ayuda y la evidencia.',
    h1: '¿Qué es el EMDR?',
    lead: 'EMDR son las siglas en inglés de Eye Movement Desensitization and Reprocessing (desensibilización y reprocesamiento por movimientos oculares). Es una psicoterapia estructurada, desarrollada por Francine Shapiro a finales de los años ochenta, que ayuda a procesar recuerdos que causan malestar para que pierdan su carga emocional.',
    start: 'calm-place',
    startLabel: 'Prueba gratis un ejercicio calmante de EMDR',
    sections: [
      {
        h: 'Qué ocurre en el EMDR',
        html: `<p>El EMDR sigue ocho fases. Dicho de forma sencilla:</p>
<ol>
<li><strong>Historia.</strong> El terapeuta conoce qué te está costando y qué quieres cambiar.</li>
<li><strong>Preparación.</strong> Aprendes formas de estabilizarte, como la imagen de un lugar tranquilo o el abrazo de la mariposa.</li>
<li><strong>Evaluación.</strong> Eliges el recuerdo que vas a trabajar y valoras cuánto te perturba.</li>
<li><strong>Desensibilización.</strong> Mantienes el recuerdo en mente mientras sigues movimientos oculares, tonos o toques de izquierda a derecha, en series, y vas contando lo que surge.</li>
<li><strong>Instalación.</strong> Se refuerza una creencia más útil sobre ti.</li>
<li><strong>Exploración corporal.</strong> Compruebas si queda tensión en el cuerpo.</li>
<li><strong>Cierre.</strong> La sesión termina dejándote con una sensación de estabilidad.</li>
<li><strong>Reevaluación.</strong> En la siguiente sesión, revisas cómo se han asentado las cosas.</li>
</ol>`,
      },
      {
        h: 'A quién ayuda',
        html: `<p>El EMDR está recomendado para el estrés postraumático por organismos como la Organización Mundial de la Salud, con recomendaciones de distinta fuerza según la organización. La investigación sobre ansiedad, pánico y fobias es prometedora pero menos segura: muestra beneficios moderados, sobre todo en comparación con no recibir tratamiento.</p>`,
      },
      {
        h: '¿Por qué los movimientos oculares?',
        html: `<p>Nadie lo sabe con total certeza. Una idea con buen respaldo es que seguir el movimiento ocupa la memoria de trabajo, de modo que el recuerdo que tienes en mente se vuelve menos vívido y menos perturbador cada vez que lo evocas. Los tonos y los toques se usan del mismo modo.</p>`,
      },
      {
        h: '¿Puedo hacerlo por mi cuenta?',
        html: `<p>La parte de procesar recuerdos debe hacerse con un terapeuta con formación en EMDR. Las habilidades de preparación son distintas: se enseñan precisamente para que las personas puedan usarlas por su cuenta. Calmtide ofrece esas habilidades gratis y nunca te pide que evoques un recuerdo que te cause malestar. Más información: <a href="../self-emdr-at-home/">¿se puede hacer EMDR por cuenta propia?</a></p>`,
      },
    ],
    faq: [
      { q: '¿Cuánto dura la terapia EMDR?', a: 'Depende. Un único recuerdo bien delimitado puede llevar unas pocas sesiones; el trauma prolongado o repetido suele llevar más tiempo. Tu terapeuta puede darte una estimación realista.' },
      { q: '¿El EMDR es hipnosis?', a: 'No. No te duermes: sigues consciente y con el control en todo momento, y puedes parar cuando quieras.' },
      { q: '¿Cómo encuentro un terapeuta EMDR?', a: 'Las asociaciones profesionales mantienen directorios: EMDRIA en Estados Unidos y EMDR Europe para los países europeos. Tu médico también puede derivarte.' },
    ],
    sources: ['shapiro', 'who', 'yunitri'],
  },

  'emdr-for-anxiety': {
    metaTitle: 'Terapia EMDR para la ansiedad: qué dice la investigación',
    description:
      '¿El EMDR ayuda con la ansiedad? Qué muestran los ensayos clínicos sobre ansiedad, pánico y fobias, dónde escasea la evidencia y ejercicios calmantes gratis.',
    h1: 'EMDR para la ansiedad: qué dice la investigación',
    lead: 'El EMDR se diseñó para el trauma, pero se usa cada vez más para la ansiedad. La investigación es alentadora y también tiene límites claros.',
    start: 'calm-place',
    startLabel: 'Prueba gratis un ejercicio calmante',
    sections: [
      {
        h: 'Qué muestran los ensayos',
        html: `<p>Un metaanálisis de 2020 reunió 17 ensayos aleatorizados con 647 participantes. La terapia EMDR se asoció con reducciones moderadas de los síntomas de ansiedad, pánico y fobia.</p>
<p>Una revisión de revisiones de 2026 llegó a una conclusión más prudente: el EMDR reduce la ansiedad en promedio, pero su ventaja frente a otros tratamientos activos es pequeña, y la mayoría de los estudios en que se basa son de baja calidad.</p>`,
      },
      {
        h: 'Qué significa esto para ti',
        html: `<ul>
<li>El EMDR es una opción razonable para la ansiedad, sobre todo cuando la ansiedad está ligada a experiencias perturbadoras concretas.</li>
<li>La terapia cognitivo-conductual cuenta con una base de evidencia mayor para los trastornos de ansiedad y es la primera recomendación habitual.</li>
<li>Toda esta investigación trata sobre terapia aplicada por un profesional clínico. Ninguno de esos estudios puso a prueba una aplicación.</li>
</ul>`,
      },
      {
        h: 'Qué puedes hacer por tu cuenta',
        html: `<p>Las habilidades para calmarse que los terapeutas EMDR enseñan antes de cualquier trabajo con recuerdos están pensadas para usarse en casa, y tienen poco riesgo:</p>
<ul>
<li><strong>Lugar tranquilo.</strong> Una imagen detallada de un sitio donde te sientes a gusto, reforzada con estimulación lenta de izquierda a derecha.</li>
<li><strong>Abrazo de la mariposa.</strong> Toques alternos lentos en la parte alta del pecho.</li>
<li><strong>Respiración lenta.</strong> El paso de autoayuda con mejor evidencia. En un ensayo de 2023, cinco minutos al día de respiración con exhalación larga mejoraron el estado de ánimo, y la ansiedad también bajó.</li>
<li><strong>Anclaje al presente.</strong> Nombrar lo que puedes ver, sentir y oír para volver al presente.</li>
</ul>
<p>Calmtide ofrece todo esto gratis, con un registro de cómo te sientes antes y después para que veas qué te ayuda. Lee más sobre <a href="../self-emdr-at-home/">hacer EMDR por cuenta propia</a> y dónde parar.</p>` + STOP_RULE,
      },
      {
        h: 'Cuándo buscar ayuda',
        html: `<p>Si la ansiedad vuelve una y otra vez, te impide hacer cosas cotidianas o viene acompañada de ataques de pánico, acude a un médico o a un profesional de la salud mental con licencia para ejercer. Si estás en peligro o piensas en quitarte la vida, llama ahora al número de emergencias de tu zona.</p>`,
      },
    ],
    faq: [
      { q: '¿Cuántas sesiones de EMDR hacen falta para la ansiedad?', a: 'Depende de la persona y de la causa. Los ensayos de EMDR para la ansiedad han usado normalmente desde unas pocas hasta una docena de sesiones.' },
      { q: '¿Es mejor el EMDR que la TCC para la ansiedad?', a: 'La evidencia actual no lo demuestra. La TCC (terapia cognitivo-conductual) cuenta con más estudios, y más sólidos, para los trastornos de ansiedad; el EMDR es una alternativa razonable, sobre todo cuando hay recuerdos perturbadores de por medio.' },
      { q: '¿Puede una aplicación tratar mi ansiedad?', a: 'No se ha demostrado que ninguna aplicación trate un trastorno de ansiedad como puede hacerlo la terapia. Las herramientas para calmarte pueden ayudarte a manejar los momentos difíciles, junto con atención profesional si la necesitas.' },
    ],
    sources: ['yunitri', 'umbrella', 'balban'],
  },

  'free-online-emdr-tool': {
    metaTitle: 'Herramienta EMDR online gratis: sin registro, en todo dispositivo',
    description:
      'Herramienta gratuita online para la parte calmante del EMDR: punto móvil, tonos estéreo y toques guiados. Sin suscripción ni cuenta. Funciona sin conexión.',
    h1: 'Una herramienta EMDR online y gratuita',
    lead: 'Calmtide es una herramienta gratuita de estimulación bilateral al estilo del EMDR que funciona en tu navegador. No hay suscripción, cuenta ni anuncios, y funciona en un teléfono o en una computadora.',
    start: 'free',
    startLabel: 'Abre la herramienta gratuita',
    sections: [
      {
        h: 'Qué hace',
        html: `<ul>
<li><strong>Un punto en movimiento</strong> para seguir con los ojos, con seis trayectorias y velocidad, tamaño y color ajustables.</li>
<li><strong>Tonos de izquierda a derecha</strong> por los auriculares, con cuatro sonidos y un fondo opcional de olas lentas.</li>
<li><strong>Una guía de ritmo para los toques</strong> del abrazo de la mariposa, y pulsos a través de un mando de videojuegos si tienes uno.</li>
<li><strong>Series y descansos</strong> que se cuentan por ti, con una pausa para respirar y observar cómo estás.</li>
<li><strong>Ejercicios guiados:</strong> lugar tranquilo, contenedor, chorro de luz, fortaleza interior, cuatro elementos.</li>
<li><strong>Respiración y anclaje al presente</strong> para los momentos en que la ansiedad se dispara.</li>
</ul>`,
      },
      {
        h: 'Para terapeutas y sus pacientes',
        html: `<p>Una pantalla aparte, «Con mi terapeuta», ofrece las velocidades más rápidas y las series más largas que se usan para el reprocesamiento, con un registro para anotar entre series las valoraciones de malestar y de creencia. Funciona por videollamada: el paciente abre Calmtide y comparte su pantalla, o simplemente sigue las indicaciones del terapeuta. No hace falta licencia ni permiso para usarla en la práctica profesional.</p>`,
      },
      {
        h: 'Gratis y privada',
        html: `<p>Todo lo que escribes se queda en tu propio navegador. No hay cuentas ni anuncios. El sitio usa Google Analytics para contar las visitas, y nada de lo que escribes se envía a ningún sitio. Después de la primera visita funciona sin conexión a internet, y puedes añadirla a la pantalla de inicio de tu teléfono.</p>`,
      },
      {
        h: 'Lo que no es',
        html: `<p>Calmtide es una herramienta de autocuidado, no terapia EMDR. Cuando la usas por tu cuenta, ofrece series lentas y cortas acompañadas de material tranquilizador, y nunca te pide que evoques un recuerdo que te cause malestar. El trabajo con el trauma debe hacerse con un terapeuta con formación en EMDR.</p>` + STOP_RULE,
      },
    ],
    faq: [
      { q: '¿De verdad es gratis?', a: 'Sí. Sin suscripción, sin periodo de prueba que se acabe, sin cuenta, sin anuncios y sin nada bloqueado tras un pago.' },
      { q: '¿Funciona en un teléfono?', a: 'Sí. Sujeta el teléfono en horizontal para que el recorrido sea más amplio y toca el botón de pantalla completa. También se puede instalar en tu pantalla de inicio.' },
      { q: '¿Pueden usarla los terapeutas con sus pacientes?', a: 'Sí, libremente, en persona o en línea. La pantalla para terapeutas tiene velocidades de reprocesamiento y un registro sencillo de valoraciones.' },
      { q: '¿Tengo que instalar algo?', a: 'No. Funciona en el navegador. También hay una versión de escritorio disponible en la página del código fuente del proyecto.' },
    ],
    sources: ['shapiro', 'waterman', 'dejongh'],
  },

  'emdr-light-bar': {
    metaTitle: 'Barra de luz EMDR online: una alternativa gratis en pantalla',
    description:
      'Una barra de luz EMDR mueve una luz de lado a lado que sigues con los ojos. Usa una versión gratis en pantalla con velocidad, trayectoria y color ajustables.',
    h1: 'Una barra de luz EMDR online y gratuita',
    lead: 'Una barra de luz EMDR es una tira de luces que desplaza un punto de luz de izquierda a derecha para que los ojos lo sigan. Una pantalla puede hacer el mismo trabajo, y Calmtide ofrece una gratis.',
    start: 'free',
    startLabel: 'Abre la barra de luz gratuita',
    sections: [
      {
        h: 'Para qué sirve una barra de luz',
        html: `<p>En la terapia EMDR, el paciente sigue con los ojos un objetivo en movimiento mientras la cabeza permanece quieta. Tradicionalmente, los terapeutas movían dos dedos de un lado a otro; las barras de luz se crearon para hacerlo de forma más uniforme y con menos esfuerzo para el brazo del terapeuta. Las barras de luz físicas cuestan desde decenas hasta cientos de dólares.</p>`,
      },
      {
        h: 'La versión en pantalla',
        html: `<ul>
<li><strong>Velocidad</strong> desde muy lenta hasta el ritmo más rápido que se usa en las sesiones de terapia.</li>
<li><strong>Trayectorias:</strong> de lado a lado, arco, dos diagonales, en forma de ocho y de arriba abajo.</li>
<li><strong>Aspecto:</strong> una esfera luminosa, un punto sencillo o un anillo, en varios colores y tamaños, sobre un fondo oscuro.</li>
<li><strong>Movimiento suave</strong> que se frena en los extremos como lo hace una mano, o una velocidad uniforme si lo prefieres.</li>
<li><strong>Pantalla completa</strong>, para que el punto pueda recorrer todo el ancho.</li>
<li><strong>Series contadas automáticamente</strong>, con tonos opcionales de izquierda a derecha al compás del punto.</li>
</ul>`,
      },
      {
        h: 'Cómo conseguir un buen recorrido',
        html: `<ul>
<li>Usa la pantalla más ancha que tengas. Un portátil o un monitor es mejor que un teléfono; un teléfono funciona mejor en horizontal.</li>
<li>Siéntate más o menos a un brazo de distancia, con la pantalla a la altura de los ojos.</li>
<li>Mantén la cabeza quieta y deja que solo se muevan los ojos.</li>
<li>Atenúa un poco la luz de la habitación para que el punto destaque, y parpadea con normalidad.</li>
</ul>`,
      },
      {
        h: 'Seguridad',
        html: `<p>El punto se mueve con suavidad y nunca emite destellos. Aun así, si tienes epilepsia, antecedentes de convulsiones, o la luz en movimiento te provoca migrañas o mareos, usa en su lugar las opciones de sonido o de toques alternos y consulta con tu médico.</p>` + STOP_RULE,
      },
    ],
    faq: [
      { q: '¿Una pantalla es tan buena como una barra de luz física?', a: 'Para seguir un objetivo en movimiento, una pantalla ancha funciona bien. Una barra física es más ancha que la mayoría de las pantallas, algo que importa sobre todo a los terapeutas que la usan todo el día.' },
      { q: '¿A qué velocidad debe moverse la luz?', a: 'Para calmar, más o menos una pasada completa cada dos segundos. Los terapeutas usan velocidades más rápidas durante el procesamiento de recuerdos, ajustadas a cada paciente.' },
      { q: '¿Puedo usarla en sesiones de EMDR a distancia?', a: 'Sí. El paciente abre Calmtide en su propio dispositivo, de modo que el movimiento se mantiene fluido, y el terapeuta indica cuándo empezar y cuándo parar cada serie.' },
    ],
    sources: ['shapiro', 'dejongh'],
  },

  'self-emdr-at-home': {
    metaTitle: '¿Se puede hacer EMDR en casa por cuenta propia?',
    description:
      'Puedes hacer por tu cuenta la parte calmante del EMDR, pero no procesar un trauma. Qué dice la investigación, pasos sencillos para casa y cuándo parar.',
    h1: '¿Se puede hacer EMDR por cuenta propia?',
    lead: 'En parte. Puedes hacer por tu cuenta la parte calmante del EMDR, como los toques lentos a izquierda y derecha con una imagen tranquila. Trabajar un recuerdo traumático es distinto: esa parte corresponde hacerla con un terapeuta con formación.',
    start: 'calm-place',
    startLabel: 'Empieza con un ejercicio calmante, gratis',
    sections: [
      {
        h: 'Qué puedes hacer a solas y qué dejar para un terapeuta',
        html: `<p>La terapia EMDR tiene ocho fases. Las habilidades de la fase de preparación se enseñan para poder usarlas entre sesiones:</p>
<ul>
<li>La imagen de un <a href="../calm-place-exercise/">lugar tranquilo</a>, reforzada con estimulación lenta de izquierda a derecha.</li>
<li>El <a href="../butterfly-hug/">abrazo de la mariposa</a>, una forma de darte toques en los hombros o en la parte alta del pecho.</li>
<li>La imagen de un <a href="../container-exercise/">contenedor</a> para dejar a un lado las preocupaciones.</li>
<li>La <a href="../breathing-exercises-for-anxiety/">respiración lenta</a> y el <a href="../grounding-techniques/">anclaje al presente</a>.</li>
</ul>
<p><strong>Deja para un terapeuta:</strong> elegir un recuerdo doloroso, mantenerlo en mente durante los movimientos oculares o los toques y seguir lo que surja. Esa es la parte de procesamiento del EMDR, y copiar los movimientos oculares de un vídeo no hace que sea seguro hacerla a solas.</p>`,
      },
      {
        h: 'Cómo hacer la parte calmante en casa',
        html: `<ol>
<li>Siéntate con comodidad, con los dos pies apoyados en el suelo. Comprueba que te sientes razonablemente estable antes de empezar.</li>
<li>Piensa en algo tranquilo o neutro: un lugar que te guste o simplemente tu respiración. No elijas un mal recuerdo.</li>
<li>Cruza los brazos sobre el pecho y da toques a izquierda, derecha, izquierda, derecha, más o menos uno por segundo, durante unos ocho pares.</li>
<li>Para, haz una respiración lenta y observa cómo se siente tu cuerpo.</li>
<li>Si la sensación es agradable o neutra, repite dos o tres series más. Después mira a tu alrededor antes de levantarte.</li>
</ol>
<p>Es una forma de calmarte. No es terapia EMDR y no trata el trauma ni un trastorno de ansiedad. Calmtide te guía gratis, mantiene la estimulación lenta y corta y tiene en todas las pantallas un botón para parar y anclarte al presente.</p>` + STOP_RULE,
      },
      {
        h: 'Por qué no procesar un trauma a solas',
        html: `<ul>
<li><strong>Puede remover cosas y dejarlas a medias.</strong> Una sesión con un terapeuta termina con pasos para ayudarte a recuperar la calma. A solas, no hay nadie que lo haga.</li>
<li><strong>La disociación pasa desapercibida con facilidad.</strong> Sentir que estás lejos, que no sientes nada o que nada es real es una señal para parar, y es difícil notarlo en uno mismo.</li>
<li><strong>La estructura importa.</strong> El EMDR es más que movimientos oculares. Saltarse las fases de preparación y de cierre elimina las partes que ayudan a que sea seguro.</li>
</ul>`,
      },
      {
        h: 'Cuándo hablar antes con un profesional',
        html: `<p>Habla con un médico o un terapeuta antes de probar incluso los ejercicios calmantes si:</p>
<ul>
<li>tienes flashbacks, estrés postraumático o un historial de traumas repetidos;</li>
<li>sientes a menudo que nada es real, que no sientes nada o que estás desconectado de ti;</li>
<li>estás en crisis, o te sientes peor después de ejercicios como estos;</li>
<li>tienes epilepsia o antecedentes de convulsiones, o las luces en movimiento te provocan migrañas o mareos. Evita todo lo que se mueva en una pantalla.</li>
</ul>
<p><strong>Si estás en peligro o piensas en hacerte daño, llama ahora al número de emergencias de tu zona.</strong></p>`,
      },
      {
        h: 'Qué dice la investigación sobre el EMDR autoadministrado',
        html: `<p>Hay muy poca. Una revisión de 2020 publicada en BJPsych Open encontró un solo ensayo pequeño de EMDR de autoayuda para el estrés postraumático. Tuvo 15 participantes, ningún grupo de comparación y contacto semanal con un psicólogo. Los síntomas bajaron de media, pero algunas personas tuvieron más síntomas de reexperimentación durante el proceso. Los autores concluyeron que no se conocen los riesgos ni los beneficios de hacerlo sin supervisión.</p>
<p>Estudios más recientes han probado sesiones grabadas o dirigidas por ordenador. En un ensayo pequeño, 34 profesionales de la salud mental que usaron una sesión dirigida por ordenador, adaptada del EMDR, dijeron tener menos estrés, ansiedad y desánimo una semana después. Eran profesionales, así que dice poco sobre quienes la usen a solas para un trauma. No es lo mismo que seguir un vídeo por tu cuenta.</p>`,
      },
      {
        h: 'EMDR en casa con un terapeuta en línea',
        html: `<p>Si quieres hacer EMDR de verdad sin desplazarte, muchos terapeutas lo ofrecen por videollamada. Una revisión de 2024 de 16 estudios sobre EMDR a distancia, la mayoría dirigidos por un terapeuta, lo consideró viable y prometedor, aunque muchos de los estudios eran pequeños. Aquí explicamos <a href="../find-emdr-therapist/">cómo encontrar un terapeuta EMDR</a> y comprobar su formación.</p>`,
      },
      {
        h: 'Si no puedes pagar una terapia',
        html: `<p>El precio es una barrera real, y es la razón por la que esta herramienta es gratuita. Algunas vías para encontrar ayuda más económica: tu médico o el servicio público de salud de tu zona, los centros comunitarios de salud mental, las clínicas universitarias de formación, donde estudiantes en prácticas supervisados atienden con tarifas reducidas, y las organizaciones benéficas dirigidas a grupos concretos, como veteranos o supervivientes de violencia. Muchas líneas de ayuda en crisis son gratuitas; busca en <strong>findahelpline.com</strong> una de tu país.</p>`,
      },
    ],
    faq: [
      { q: '¿Es seguro hacer EMDR por mi cuenta?', a: 'Los toques lentos acompañados de una imagen tranquila tienen poco riesgo para la mayoría de las personas con estrés cotidiano. Procesar un recuerdo traumático a solas no se aconseja: puede despertar emociones intensas sin nadie que te ayude a recuperar la calma. Francine Shapiro, creadora del EMDR, decía que los recuerdos solo deben procesarse con un terapeuta con formación.' },
      { q: '¿Puedo hacer EMDR con vídeos de YouTube o una aplicación?', a: 'Un vídeo o una aplicación pueden darte el movimiento, los sonidos o los toques de izquierda a derecha. No pueden evaluarte, notar que algo te desborda ni ayudarte a recuperar la calma. Úsalos solo con algo tranquilo en mente, nunca para trabajar un recuerdo doloroso.' },
      { q: '¿Qué hago si algo me desborda?', a: 'Para de inmediato. Abre los ojos, presiona los pies contra el suelo, nombra cinco cosas que puedas ver y suelta el aire despacio. Si el malestar continúa, contacta con alguien de tu confianza o con una línea de ayuda en crisis.' },
    ],
    sources: ['waterman', 'kaptan', 'moench', 'shapiro'],
  },

  'box-breathing': {
    metaTitle: 'Box breathing en español: respiración cuadrada, guía gratis',
    description:
      'La respiración cuadrada son cuatro tiempos iguales: inhalar, retener, exhalar, retener. Aprende los pasos, qué dice la investigación y sigue una guía gratis.',
    h1: 'Respiración cuadrada: cómo hacerla',
    lead: 'La respiración cuadrada es un patrón sencillo de cuatro partes iguales: inhalar, retener, exhalar, retener. Le da a una mente acelerada una sola cosa estable que seguir.',
    start: 'breath-box',
    startLabel: 'Empieza la guía de respiración cuadrada',
    sections: [
      {
        h: 'Pasos',
        html: `<ol>
<li><strong>Inhala</strong> por la nariz contando hasta cuatro.</li>
<li><strong>Retén</strong> el aire con suavidad contando hasta cuatro. Sin forzar.</li>
<li><strong>Exhala</strong> despacio contando hasta cuatro.</li>
<li><strong>Descansa</strong> con los pulmones vacíos contando hasta cuatro.</li>
<li>Repite durante dos a cuatro minutos.</li>
</ol>
<p>Imagina que recorres los cuatro lados de un cuadrado, un lado por cada parte. De ahí viene el nombre.</p>`,
      },
      {
        h: 'Sigue una guía de respiración en lugar de contar',
        html: `<p>Contar mentalmente es una cosa más en la que pensar. Calmtide muestra un círculo que crece mientras inhalas, se queda quieto mientras retienes el aire y se encoge mientras exhalas, y cuenta los segundos por ti. Un tono suave marca cada cambio, así que funciona con los ojos cerrados. Es gratis y no necesita cuenta.</p>`,
      },
      {
        h: 'Qué dice la investigación',
        html: `<p>La respiración lenta y pautada cuenta con una evidencia razonable. Un metaanálisis de ensayos aleatorizados de 2023 encontró que las prácticas de respiración reducen el estrés y, de forma más modesta, la ansiedad. En un ensayo de Stanford de 2023, cinco minutos al día de respiración cuadrada mejoraron el estado de ánimo a lo largo de un mes, aunque un patrón de exhalación larga llamado suspiro cíclico obtuvo resultados ligeramente mejores.</p>
<p>El resumen justo: la respiración cuadrada es una forma sensata y de bajo riesgo de recuperar la estabilidad. No es un tratamiento para un trastorno de ansiedad.</p>`,
      },
      {
        h: 'Si las retenciones te resultan incómodas',
        html: `<ul>
<li>Acorta cada parte a tres tiempos.</li>
<li>Sáltate las retenciones y simplemente inhala en cuatro tiempos y exhala en seis.</li>
<li>Si notas mareo u hormigueo, para y respira con normalidad.</li>
<li>Si estás embarazada o tienes una afección cardíaca o pulmonar, consulta con tu médico antes de practicar retenciones de la respiración.</li>
</ul>`,
      },
      {
        h: 'Cuándo usarla',
        html: `<p>Antes de algo exigente: un examen, una entrevista, una conversación difícil. También es útil cuando tus pensamientos van a toda velocidad y necesitas una tarea única y sencilla a la que agarrarte. Para un pico de pánico, una exhalación larga suele funcionar más rápido.</p>`,
      },
    ],
    faq: [
      { q: '¿Cuánto tiempo debo hacer la respiración cuadrada?', a: 'De dos a cuatro minutos bastan para notar la diferencia. Cinco minutos al día crean el hábito.' },
      { q: '¿La respiración cuadrada es lo mismo que la respiración 4-7-8?', a: 'No. La respiración cuadrada usa cuatro tiempos iguales. La respiración 4-7-8 usa una retención más larga y una exhalación mucho más larga.' },
      { q: '¿Puede la respiración cuadrada detener un ataque de pánico?', a: 'Puede ayudarte a recuperar la sensación de control. A muchas personas les funciona más rápido una exhalación larga y lenta en los primeros momentos, y después pasan a la respiración cuadrada.' },
    ],
    sources: ['balban', 'fincham'],
  },
};
