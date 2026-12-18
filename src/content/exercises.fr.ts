import type { ExerciseText } from './exercises';

/**
 * French text for the guided exercises. Each entry mirrors the English exercise step for step:
 * same order, same number of steps, same {placeholders}. Timing and structure stay in exercises.ts.
 */

const STOP_RULE =
  "Si quelque chose de pénible commence à surgir, arrêtez la série. Ouvrez les yeux, regardez autour de vous dans la pièce et revenez à quelque chose de neutre. Cet exercice sert uniquement à renforcer ce qui fait du bien.";

export const EXERCISES_FR: Record<string, ExerciseText> = {
  'calm-place': {
    title: 'Lieu calme',
    tagline: 'Construisez dans votre esprit un lieu où vous pourrez revenir.',
    goodFor: 'Une base stable. À faire en premier, et à refaire quand vous voulez.',
    steps: [
      {
        title: 'Un lieu qui apaise',
        body: [
          "Vous allez choisir un lieu, réel ou imaginaire, où vous vous sentez calme ou à l'aise. Une plage, une pièce, un sentier en forêt, un endroit que vous avez visité un jour. Il suffit qu'il vous fasse du bien, à vous.",
          "Choisissez un lieu auquel aucun souvenir difficile n'est attaché. Si un lieu éveille des sentiments mitigés, choisissez-en un autre.",
          STOP_RULE,
        ],
      },
      {
        title: 'Nommez votre lieu',
        body: ["Un nom court suffit. Vous le réutiliserez dans d'autres exercices."],
        placeholder: "p. ex. l'oliveraie au crépuscule",
      },
      {
        title: 'Entrez dans {calmPlace}',
        body: [
          'Fermez les yeux si cela vous convient, ou posez votre regard sur un point.',
          "Que voyez-vous là-bas ? Quels sons vous entourent ? Quelle est la température, la lumière, l'odeur de l'air ?",
          'Remarquez à quel endroit de votre corps le calme se manifeste.',
        ],
      },
      {
        title: "Laissez-le s'installer",
        body: [
          "Gardez à l'esprit {calmPlace} et la sensation agréable dans votre corps.",
          'Suivez le point des yeux, en gardant la tête immobile. Lentement, en douceur.',
        ],
        between: "Respirez. Que remarquez-vous ? Si c'est agréable, continuez.",
      },
      {
        title: 'Choisissez un mot repère',
        body: [
          'Choisissez un mot qui va avec ce lieu et cette sensation. Plus tard, vous dire ce mot pourra aider à faire revenir la sensation.',
        ],
        placeholder: 'p. ex. paisible',
      },
      {
        title: 'Associez le mot',
        body: ['Faites venir {calmPlace}, remarquez la sensation, et répétez votre mot en silence : “{cueWord}”.'],
        between: 'Respirez. Dites “{cueWord}” encore une fois et observez votre corps.',
      },
      {
        title: 'Essayez par vous-même',
        body: [
          "Laissez l'image s'éloigner un instant. Maintenant, dites-vous “{cueWord}” et laissez revenir {calmPlace}, sans le point.",
          "C'est la partie que vous pouvez faire n'importe où : dans une file d'attente, avant une réunion, au lit.",
        ],
      },
    ],
  },
  'butterfly-hug': {
    title: 'Câlin du papillon',
    tagline: 'Des tapotements lents et alternés que vous vous faites vous-même.',
    goodFor: "S'apaiser rapidement, sans avoir à regarder l'écran. Facile à faire n'importe où.",
    steps: [
      {
        title: 'Comment faire',
        body: [
          "Croisez les bras sur la poitrine, de sorte que chaque main repose juste sous la clavicule opposée. Vous pouvez accrocher vos pouces l'un à l'autre pour former un papillon.",
          'Tapotez avec vos mains en alternance, gauche, droite, gauche, droite, lentement, comme des ailes. Respirez doucement par le ventre.',
          "Laissez les pensées, les sons et les sensations passer comme des nuages. Vous n'avez rien à changer ni à juger.",
          STOP_RULE,
        ],
      },
      {
        title: 'Tapotez en rythme',
        body: ['Tapotez au rythme des ailes. Vous pouvez fermer les yeux, ou les fermer à moitié ; le son donnera le rythme.'],
        between: 'Reposez vos mains. Prenez une respiration lente et observez comment vous vous sentez.',
      },
      {
        title: 'Observez',
        body: ["Laissez vos mains se reposer. Parcourez votre corps de la tête aux pieds. Qu'est-ce qui est un peu plus détendu qu'avant ?"],
      },
    ],
  },
  'four-elements': {
    title: 'Les quatre éléments',
    tagline: 'Terre, air, eau, feu : une remise à zéro rapide.',
    goodFor: "Faire redescendre le stress d'un cran pendant la journée. Assez court pour être répété.",
    steps: [
      {
        title: 'Terre : ancrez-vous',
        body: [
          'Posez les deux pieds à plat sur le sol. Sentez la chaise qui porte votre poids.',
          'Regardez autour de vous et nommez en silence trois choses que vous voyez. Puis remarquez une chose que vous entendez.',
          'Vous êtes ici, maintenant, et ce moment est suffisamment sûr.',
        ],
      },
      {
        title: 'Air : respirez',
        body: ["Respirez un peu plus lentement et plus profondément que d'habitude, en laissant l'expiration s'allonger."],
      },
      {
        title: 'Eau : détendez-vous',
        body: [
          "Remarquez s'il y a de la salive dans votre bouche. Faites-en un peu plus : imaginez que vous mordez dans un citron, ou bougez la langue.",
          "Sous tension, la bouche s'assèche. Produire de la salive relance la réponse de relaxation, et avec elle votre capacité à orienter vos pensées.",
        ],
      },
      {
        title: 'Feu : ravivez quelque chose de bon',
        body: [
          'Faites venir {calmPlace}, ou toute image qui vous fait du bien ou vous donne de la force. Remarquez où vous la ressentez dans votre corps.',
          'Suivez le point et laissez la sensation grandir.',
        ],
        between: 'Respirez. Laissez la sensation agréable se diffuser un peu plus loin.',
      },
      {
        title: 'Emportez-les avec vous',
        body: [
          "Terre, air, eau, feu. Certaines personnes portent un bracelet au poignet et passent en revue les quatre éléments chaque fois qu'elles le remarquent.",
          "L'idée : peu, mais souvent. Repérer le stress tôt, quand il est encore facile à faire redescendre.",
        ],
      },
    ],
  },
  container: {
    title: 'Contenant',
    tagline: "Mettez vos soucis de côté jusqu'à ce que vous choisissiez d'y revenir.",
    goodFor: 'Un esprit agité au coucher, ou des pensées qui interrompent sans cesse votre journée.',
    steps: [
      {
        title: 'Un endroit où déposer les choses',
        body: [
          "Imaginez un contenant assez solide pour contenir tout ce qui vous préoccupe : une chambre forte, un coffre, un conteneur maritime, un bocal au couvercle bien serré. Il doit fermer solidement, et personne d'autre que vous ne peut l'ouvrir.",
          "Il ne s'agit pas de repousser les choses pour de bon. Vous les déposez pour l'instant, afin de les reprendre à un meilleur moment, idéalement avec quelqu'un pour vous aider.",
        ],
      },
      {
        title: 'Décrivez votre contenant',
        body: ['De quoi est-il fait ? Comment se verrouille-t-il ?'],
        placeholder: 'p. ex. un coffre en acier au couvercle lourd',
      },
      {
        title: "Mettez tout à l'intérieur",
        body: [
          "Imaginez {container}. Sans regarder de près aucun élément en particulier, laissez les soucis, les images et les listes de choses à faire s'y déverser, comme de la fumée, du sable ou des feuilles de papier.",
          "Vous n'avez pas besoin de les passer en revue. Laissez-les simplement y entrer.",
          'Quand tout ce qui veut y entrer est dedans, fermez-le. Verrouillez-le à sa manière.',
        ],
      },
      {
        title: 'Vérifiez la fermeture',
        body: [
          "Est-ce que ça tient ? Si quelque chose s'échappe, renforcez-le : des parois plus épaisses, un autre verrou, enterrez-le, envoyez-le très loin.",
          'Décidez où il reste. Vous pourrez y revenir quand vous le choisirez.',
        ],
      },
      {
        title: "Reposez-vous dans l'espace qui reste",
        body: [
          "Maintenant que tout est enfermé dans {container}, remarquez la place qui s'est faite dans votre esprit et dans votre corps. Associez cette sensation de légèreté au mouvement lent.",
        ],
        between: "Expirez lentement. Remarquez l'espace.",
      },
    ],
  },
  'light-stream': {
    title: 'Faisceau de lumière',
    tagline: 'Laissez une lumière apaisante traverser la tension.',
    goodFor: "Les tensions dans le corps : un nœud à l'estomac, une poitrine serrée, une mâchoire crispée.",
    steps: [
      {
        title: 'Repérez la tension',
        body: [
          "Parcourez votre corps et repérez l'endroit où la tension ou le malaise est le plus fort en ce moment.",
          'Si cela avait une forme, quelle serait-elle ? Une taille ? Une couleur ? Une température ? Une texture ?',
          'Vous décrivez seulement une sensation corporelle. Inutile de chercher pourquoi elle est là.',
        ],
      },
      {
        title: 'Choisissez une couleur de guérison',
        body: [
          'Quelle couleur associez-vous au calme ou à la guérison ? Imaginez une lumière de cette couleur qui entre par le sommet de votre tête.',
          'Sa source est inépuisable. Plus vous en utilisez, plus il y en a.',
        ],
      },
      {
        title: 'Laissez la lumière couler',
        body: [
          "Dirigez la lumière vers la forme. Laissez-la couler à l'intérieur et tout autour, en vibrant doucement à travers elle.",
          'Pendant ce temps, remarquez ce qui arrive à la forme, à sa taille, à sa couleur.',
          'Laissez la lumière arriver aussi longtemps que cela change.',
        ],
      },
      {
        title: 'Remplissez tout votre corps',
        body: [
          "Maintenant, laissez la lumière traverser tout votre corps : la tête, le cou, les épaules, le long des bras jusqu'au bout des doigts ; la poitrine, le ventre, les hanches, le long des jambes, puis elle ressort par les pieds.",
        ],
      },
      {
        title: 'Gardez ce qui est bon',
        body: ['Remarquez comment votre corps se sent maintenant et associez cette sensation au mouvement lent.'],
        between: 'Respirez. Restez avec cette détente dans votre corps.',
      },
    ],
  },
  'inner-strength': {
    title: 'Force intérieure',
    tagline: 'Renforcez une qualité que vous avez déjà.',
    goodFor: 'Avant quelque chose que vous appréhendez : une conversation, un examen, un voyage.',
    steps: [
      {
        title: 'Puisez dans un bon moment',
        body: [
          "Pensez à une qualité qui vous aiderait en ce moment : le calme, le courage, la patience, la confiance, le sentiment qu'on prend soin de vous.",
          "Puis retrouvez un moment où vous l'avez eue, même brièvement. Cela peut être un petit moment. Cela peut aussi être une personne, un personnage d'une histoire ou un symbole qui porte cette qualité pour vous.",
          STOP_RULE,
        ],
      },
      {
        title: 'Nommez la qualité',
        body: ['Un ou deux mots.'],
        placeholder: 'p. ex. le courage tranquille',
      },
      {
        title: 'Faites revenir ce moment',
        body: [
          "Rappelez-vous le moment, la personne ou l'image qui porte {strength}. Voyez-le clairement. Qu'entendez-vous ? Quelle est votre position, debout ou sur un siège ?",
          "Retrouvez dans votre corps la sensation que donne {strength}. Où se loge-t-elle ? Laissez votre posture s'y accorder.",
        ],
      },
      {
        title: 'Renforcez-la',
        body: ["Gardez l'image et la sensation corporelle qui vont avec {strength}. Suivez le point."],
        between: 'Respirez. La sensation est-elle la même, ou plus forte ? Si elle reste agréable, continuez.',
      },
      {
        title: 'Emportez-la vers la suite',
        body: [
          'Imaginez-vous dans les prochains jours, emportant {strength} avec vous dans un moment ordinaire. Remarquez comment vous bougez et parlez.',
          'Restez dans le simple et le positif. Si la scène devient stressante, laissez-la partir et revenez à la sensation elle-même.',
        ],
      },
      {
        title: 'Encore une fois',
        body: ['Restez avec {strength} dans votre corps.'],
        between: 'Respirez et observez.',
      },
    ],
  },
  grounding: {
    title: 'Ancrage 5-4-3-2-1',
    tagline: 'Revenez dans la pièce grâce à vos sens.',
    goodFor: "Les pensées qui s'emballent, une vague de panique, ou l'impression d'être loin de soi-même.",
    steps: [
      {
        title: 'Remarquez ce qui est là',
        body: ['Allez-y lentement. Dites chaque chose à voix haute ou dans votre tête, puis touchez un cercle.'],
      },
      {
        title: 'Trois respirations lentes',
        body: ['Laissez chaque expiration être longue et sans effort.'],
      },
    ],
  },
  'breath-sigh': {
    title: 'Soupir cyclique',
    tagline: 'Double inspiration, longue expiration.',
    goodFor: "Un moyen rapide de redescendre après un pic d'anxiété. Cinq minutes par jour renforcent l'effet.",
    steps: [
      {
        title: 'Comment ça marche',
        body: [
          "Inspirez par le nez. Avant d'expirer, prenez une seconde gorgée d'air, plus courte, pour remplir complètement vos poumons. Puis relâchez tout, lentement, par la bouche.",
          "C'est la longue expiration qui vous ralentit. Restez dans le confort ; si la tête vous tourne, respirez normalement pendant un moment.",
        ],
      },
      { title: 'Soupir cyclique', body: ['Suivez le cercle.'] },
    ],
  },
  'breath-coherent': {
    title: 'Respiration cohérente',
    tagline: 'Des respirations régulières, environ 5½ par minute.',
    goodFor: 'La tension générale et le retour au calme. Une bonne habitude quotidienne.',
    steps: [
      {
        title: 'Comment ça marche',
        body: [
          'Inspirez et expirez par le nez, régulièrement, un peu plus lentement que ce qui vous semble naturel : environ cinq secondes et demie dans chaque sens.',
          "À ce rythme, votre rythme cardiaque et votre respiration se synchronisent. Inutile de respirer profondément ; la fluidité compte plus que l'amplitude.",
        ],
      },
      { title: 'Respiration cohérente', body: ['Suivez le cercle.'] },
    ],
  },
  'breath-box': {
    title: 'Respiration carrée',
    tagline: 'Inspirez, retenez, expirez, retenez. Quatre temps chacun.',
    goodFor: "Stabiliser sa concentration avant quelque chose d'exigeant.",
    steps: [
      {
        title: 'Comment ça marche',
        body: [
          "Inspirez sur quatre temps, retenez sur quatre, expirez sur quatre, restez au repos sur quatre. Les rétentions doivent rester faciles. Si ce n'est pas le cas, raccourcissez-les ou passez à la respiration cohérente.",
        ],
      },
      { title: 'Respiration carrée', body: ['Suivez le cercle.'] },
    ],
  },
  'breath-478': {
    title: 'Respiration 4-7-8',
    tagline: 'Inspirez sur quatre temps, retenez sur sept, expirez sur huit.',
    goodFor: 'Se détendre au coucher. Quatre cycles suffisent pour commencer.',
    steps: [
      {
        title: 'Comment ça marche',
        body: [
          "Inspirez sans bruit par le nez sur quatre temps, retenez sur sept, puis expirez lentement par la bouche sur huit. La longue rétention et l'expiration encore plus longue ralentissent tout.",
          'Commencez par quatre cycles. Si la rétention vous demande un effort, ou si la tête vous tourne, arrêtez et respirez normalement ; le soupir cyclique est une alternative plus douce. Évitez les rétentions de souffle si vous êtes enceinte ou si vous avez une maladie cardiaque ou pulmonaire, sauf accord de votre médecin.',
        ],
      },
      { title: 'Respiration 4-7-8', body: ['Suivez le cercle pendant quatre cycles.'] },
    ],
  },
};
