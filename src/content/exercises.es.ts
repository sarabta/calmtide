import type { ExerciseText } from './exercises';

/**
 * Spanish text for the guided exercises. Each entry mirrors the English exercise step for step:
 * same order, same number of steps, same {placeholders}. Timing and structure stay in exercises.ts.
 */

const STOP_RULE =
  'Si empieza a surgir algo que te altera, detén la serie. Abre los ojos, mira a tu alrededor y vuelve a algo neutro. Este ejercicio es solo para fortalecer lo que te hace sentir bien.';

export const EXERCISES_ES: Record<string, ExerciseText> = {
  'calm-place': {
    title: 'Lugar tranquilo',
    tagline: 'Construye en tu mente un lugar al que puedas volver.',
    goodFor: 'Una base estable. Vale la pena hacerlo primero, y repetirlo cuando quieras.',
    steps: [
      {
        title: 'Un lugar que te da calma',
        body: [
          'Vas a elegir un lugar, real o imaginado, donde sientas calma o estés a gusto. Una playa, una habitación, un sendero en el bosque, un sitio que visitaste alguna vez. Solo tiene que hacerte sentir bien a ti.',
          'Elige un lugar que no tenga recuerdos difíciles asociados. Si un lugar te despierta sentimientos encontrados, elige otro.',
          STOP_RULE,
        ],
      },
      {
        title: 'Ponle nombre a tu lugar',
        body: ['Basta con un nombre corto. Lo volverás a usar en otros ejercicios.'],
        placeholder: 'p. ej., el olivar al atardecer',
      },
      {
        title: 'Entra en {calmPlace}',
        body: [
          'Cierra los ojos si te resulta cómodo, o deja la mirada en un punto.',
          '¿Qué ves allí? ¿Qué sonidos te rodean? ¿Cómo son la temperatura, la luz, el olor del aire?',
          'Nota en qué parte de tu cuerpo aparece la calma.',
        ],
      },
      {
        title: 'Deja que se asiente',
        body: [
          'Mantén la imagen de {calmPlace} y la sensación agradable en tu cuerpo.',
          'Sigue el punto con los ojos, con la cabeza quieta. Lento y suave.',
        ],
        between: 'Toma aire. ¿Qué notas? Si te sienta bien, continúa.',
      },
      {
        title: 'Elige una palabra clave',
        body: [
          'Elige una palabra que vaya con este lugar y esta sensación. Más adelante, decirte esa palabra puede ayudarte a recuperar la sensación.',
        ],
        placeholder: 'p. ej., quietud',
      },
      {
        title: 'Une la palabra',
        body: ['Trae a la mente {calmPlace}, nota la sensación y repite tu palabra en silencio: «{cueWord}».'],
        between: 'Respira. Di «{cueWord}» una vez más y nota tu cuerpo.',
      },
      {
        title: 'Pruébalo por tu cuenta',
        body: [
          'Suelta la imagen un momento. Ahora dite «{cueWord}» y deja que {calmPlace} vuelva, sin el punto.',
          'Esta es la parte que puedes hacer en cualquier sitio: en una fila, antes de una reunión, en la cama.',
        ],
      },
    ],
  },
  'butterfly-hug': {
    title: 'Abrazo de la mariposa',
    tagline: 'Toques lentos y alternos que te das tú.',
    goodFor: 'Calmarte rápido, sin necesidad de mirar la pantalla. Fácil de hacer en cualquier sitio.',
    steps: [
      {
        title: 'Cómo se hace',
        body: [
          'Cruza los brazos sobre el pecho de modo que cada mano quede justo debajo de la clavícula contraria. Puedes enganchar los pulgares para formar una mariposa.',
          'Da toques alternos con las manos, izquierda, derecha, izquierda, derecha, despacio, como alas. Respira con suavidad hacia el vientre.',
          'Deja que los pensamientos, los sonidos y las sensaciones pasen como nubes. No necesitas cambiar ni juzgar nada.',
          STOP_RULE,
        ],
      },
      {
        title: 'Sigue el ritmo',
        body: ['Da los toques al ritmo de las alas. Puedes tener los ojos cerrados o entrecerrados; el sonido marcará el ritmo.'],
        between: 'Descansa las manos. Respira una vez despacio y nota cómo te sientes.',
      },
      {
        title: 'Observa',
        body: ['Deja descansar las manos. Recorre tu cuerpo de la cabeza a los pies. ¿Qué está un poco más suelto que antes?'],
      },
    ],
  },
  'four-elements': {
    title: 'Los cuatro elementos',
    tagline: 'Tierra, aire, agua, fuego: un reinicio rápido.',
    goodFor: 'Bajar un punto el estrés durante el día. Tan corto que puedes repetirlo.',
    steps: [
      {
        title: 'Tierra: ánclate al presente',
        body: [
          'Apoya los dos pies en el suelo. Siente cómo la silla sostiene tu peso.',
          'Mira a tu alrededor y nombra en voz baja tres cosas que puedes ver. Luego nota una cosa que puedes oír.',
          'Estás aquí, ahora, y este momento es lo bastante seguro.',
        ],
      },
      {
        title: 'Aire: respira',
        body: ['Respira un poco más lento y profundo de lo habitual, y deja que la exhalación se alargue.'],
      },
      {
        title: 'Agua: relájate',
        body: [
          'Fíjate en si tienes saliva en la boca. Produce un poco más: imagina que muerdes un limón, o mueve la lengua.',
          'Cuando estás en tensión se te seca la boca. Producir saliva vuelve a activar la respuesta de relajación y, con ella, tu capacidad de dirigir tus pensamientos.',
        ],
      },
      {
        title: 'Fuego: enciende algo bueno',
        body: [
          'Trae a la mente {calmPlace}, o cualquier imagen que te haga sentir bien o con fuerza. Nota en qué parte del cuerpo lo sientes.',
          'Sigue el punto y deja que la sensación crezca.',
        ],
        between: 'Respira. Deja que la sensación agradable se extienda un poco más.',
      },
      {
        title: 'Llévalo contigo',
        body: [
          'Tierra, aire, agua, fuego. Hay quien lleva una pulsera en la muñeca y repasa los cuatro cada vez que la ve.',
          'El objetivo es poco y a menudo: detectar el estrés pronto, cuando todavía es fácil bajarlo.',
        ],
      },
    ],
  },
  container: {
    title: 'Contenedor',
    tagline: 'Deja las preocupaciones a un lado hasta que decidas volver a ellas.',
    goodFor: 'Una mente acelerada a la hora de dormir, o pensamientos que interrumpen tu día una y otra vez.',
    steps: [
      {
        title: 'Un lugar donde dejar las cosas',
        body: [
          'Imagina un contenedor lo bastante fuerte para guardar lo que te preocupa: una caja fuerte, un cofre, un contenedor de carga, un frasco con la tapa bien cerrada. Debe cerrar con seguridad, y solo tú puedes abrirlo.',
          'No se trata de apartar las cosas para siempre. Es dejarlas por ahora, para retomarlas en un momento mejor, idealmente con alguien que te ayude.',
        ],
      },
      {
        title: 'Describe tu contenedor',
        body: ['¿De qué está hecho? ¿Cómo se cierra?'],
        placeholder: 'p. ej., un cofre de acero con una tapa pesada',
      },
      {
        title: 'Mételo todo dentro',
        body: [
          'Imagina {container}. Sin mirar de cerca nada en concreto, deja que las preocupaciones, las imágenes y las listas de pendientes entren en él, como humo, arena u hojas de papel.',
          'No necesitas repasarlas. Solo deja que entren.',
          'Cuando haya entrado todo lo que quiere entrar, ciérralo. Asegúralo tal como se cierra.',
        ],
      },
      {
        title: 'Comprueba el cierre',
        body: [
          '¿Aguanta? Si algo se escapa, hazlo más fuerte: paredes más gruesas, otro candado, entiérralo, envíalo muy lejos.',
          'Decide dónde se queda. Puedes volver a él cuando tú lo decidas.',
        ],
      },
      {
        title: 'Descansa en el espacio que queda',
        body: [
          'Con {container} cerrado, nota el espacio que hay en tu mente y en tu cuerpo. Acompaña esa sensación más ligera con el movimiento lento.',
        ],
        between: 'Exhala despacio. Nota el espacio.',
      },
    ],
  },
  'light-stream': {
    title: 'Chorro de luz',
    tagline: 'Deja que una luz que calma recorra la tensión.',
    goodFor: 'Tensión en el cuerpo: un nudo en el estómago, opresión en el pecho, la mandíbula tensa.',
    steps: [
      {
        title: 'Encuentra la tensión',
        body: [
          'Recorre tu cuerpo y busca dónde está ahora con más fuerza la tensión o la inquietud.',
          'Si tuviera una forma, ¿cuál sería? ¿Un tamaño? ¿Un color? ¿Una temperatura? ¿Una textura?',
          'Solo estás describiendo una sensación del cuerpo. No hace falta pensar en por qué está ahí.',
        ],
      },
      {
        title: 'Elige un color sanador',
        body: [
          '¿Qué color asocias con la calma o la sanación? Imagina una luz de ese color que entra por la parte alta de tu cabeza.',
          'Su fuente no se acaba. Cuanta más usas, más hay.',
        ],
      },
      {
        title: 'Deja que la luz fluya',
        body: [
          'Dirige la luz hacia la forma. Deja que fluya dentro de ella y a su alrededor, vibrando con suavidad a través de ella.',
          'Mientras tanto, nota qué pasa con la forma, con su tamaño, con su color.',
          'Deja que la luz siga llegando mientras la forma siga cambiando.',
        ],
      },
      {
        title: 'Llena todo tu cuerpo',
        body: [
          'Ahora deja que la luz te recorra por completo: cabeza, cuello, hombros, por los brazos hasta la punta de los dedos; pecho, vientre, caderas, por las piernas y hacia fuera por los pies.',
        ],
      },
      {
        title: 'Quédate con lo bueno',
        body: ['Nota cómo se siente tu cuerpo ahora y acompáñalo con el movimiento lento.'],
        between: 'Respira. Quédate con la calma en tu cuerpo.',
      },
    ],
  },
  'inner-strength': {
    title: 'Fortaleza interior',
    tagline: 'Fortalece una cualidad que ya tienes.',
    goodFor: 'Antes de algo que te da nervios: una conversación, un examen, un viaje.',
    steps: [
      {
        title: 'Toma prestado de un buen momento',
        body: [
          'Piensa en una cualidad que te ayudaría ahora mismo: calma, valentía, paciencia, confianza, sentir que te cuidan.',
          'Luego busca un momento en que la tuviste, aunque fuera breve. Puede ser pequeño. También puede ser una persona, un personaje de una historia o un símbolo que para ti lleve esa cualidad.',
          STOP_RULE,
        ],
      },
      {
        title: 'Ponle nombre a la cualidad',
        body: ['Una o dos palabras.'],
        placeholder: 'p. ej., valentía serena',
      },
      {
        title: 'Trae de vuelta el momento',
        body: [
          'Recuerda el momento, la persona o la imagen que guarda {strength}. Míralo con claridad. ¿Qué oyes? ¿Qué postura tienes, de pie o en la silla?',
          'Busca la sensación de {strength} en tu cuerpo. ¿Dónde vive? Deja que tu postura la acompañe.',
        ],
      },
      {
        title: 'Fortalécela',
        body: ['Mantén la imagen y la sensación corporal de {strength}. Sigue el punto.'],
        between: 'Respira. ¿La sensación es igual o más fuerte? Si sigue siendo agradable, continúa.',
      },
      {
        title: 'Llévala hacia delante',
        body: [
          'Imagínate en los próximos días, llevando {strength} contigo a un momento cotidiano. Nota cómo te mueves y cómo hablas.',
          'Que sea sencillo y positivo. Si la escena se vuelve estresante, suéltala y vuelve a la sensación en sí.',
        ],
      },
      {
        title: 'Una ronda más',
        body: ['Quédate con {strength} en tu cuerpo.'],
        between: 'Respira y observa.',
      },
    ],
  },
  grounding: {
    title: 'Anclaje 5-4-3-2-1',
    tagline: 'Vuelve a la habitación a través de tus sentidos.',
    goodFor: 'Pensamientos acelerados, una oleada de pánico o la sensación de estar lejos de ti.',
    steps: [
      {
        title: 'Nota lo que hay aquí',
        body: ['Ve despacio. Di cada cosa en voz alta o para ti, y luego toca un círculo.'],
      },
      {
        title: 'Tres respiraciones lentas',
        body: ['Deja que cada exhalación sea larga y sin forzar.'],
      },
    ],
  },
  'breath-sigh': {
    title: 'Suspiro cíclico',
    tagline: 'Doble inhalación, exhalación larga.',
    goodFor: 'Una forma rápida de bajar de un pico de ansiedad. Cinco minutos al día van sumando efecto.',
    steps: [
      {
        title: 'Cómo funciona',
        body: [
          'Inhala por la nariz. Antes de exhalar, toma un segundo sorbo de aire, más corto, para llenar del todo los pulmones. Luego suéltalo todo despacio por la boca.',
          'La exhalación larga es la parte que te frena. Que sea cómodo; si sientes mareo, respira con normalidad un rato.',
        ],
      },
      {
        title: 'Suspiro cíclico',
        body: ['Sigue el círculo.'],
      },
    ],
  },
  'breath-coherent': {
    title: 'Respiración coherente',
    tagline: 'Respiraciones regulares, unas 5½ por minuto.',
    goodFor: 'Tensión general y bajar el ritmo. Un buen hábito diario.',
    steps: [
      {
        title: 'Cómo funciona',
        body: [
          'Inhala y exhala por la nariz, de forma regular, un poco más lento de lo que te sale natural: unos cinco segundos y medio en cada sentido.',
          'A este paso, el ritmo del corazón y la respiración se acompasan. No hace falta respirar hondo; importa más la suavidad que la amplitud.',
        ],
      },
      {
        title: 'Respiración coherente',
        body: ['Sigue el círculo.'],
      },
    ],
  },
  'breath-box': {
    title: 'Respiración cuadrada',
    tagline: 'Inhala, mantén, exhala, mantén. Cuatro tiempos cada uno.',
    goodFor: 'Afianzar la concentración antes de algo exigente.',
    steps: [
      {
        title: 'Cómo funciona',
        body: [
          'Inhala en cuatro, mantén en cuatro, exhala en cuatro, descansa en cuatro. Las pausas deben resultarte fáciles. Si no, acórtalas o cambia a la respiración coherente.',
        ],
      },
      {
        title: 'Respiración cuadrada',
        body: ['Sigue el círculo.'],
      },
    ],
  },
  'breath-478': {
    title: 'Respiración 4-7-8',
    tagline: 'Inhala en cuatro, mantén en siete, exhala en ocho.',
    goodFor: 'Bajar el ritmo a la hora de dormir. Para empezar, basta con cuatro rondas.',
    steps: [
      {
        title: 'Cómo funciona',
        body: [
          'Inhala en silencio por la nariz en cuatro, mantén en siete y luego exhala despacio por la boca en ocho. La pausa larga y la exhalación aún más larga lo ralentizan todo.',
          'Empieza con cuatro rondas. Si mantener el aire te cuesta, o sientes mareo, para y respira con normalidad; el suspiro cíclico es una alternativa más suave. Evita las retenciones de aire si estás embarazada o tienes una afección cardíaca o pulmonar, salvo que tu médico esté de acuerdo.',
        ],
      },
      {
        title: 'Respiración 4-7-8',
        body: ['Sigue el círculo durante cuatro rondas.'],
      },
    ],
  },
};
