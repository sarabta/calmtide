import type { GuidePage } from './guides';

/** French version of the first ten guide pages. Same structure, claims and sources as the English in guides.ts. */

const STOP_RULE =
  "<p><strong>Une seule règle :</strong> n'associez la stimulation qu'à quelque chose de calme ou de neutre. Si quelque chose de bouleversant surgit, arrêtez, ouvrez les yeux et regardez autour de vous dans la pièce. Le travail sur les souvenirs douloureux se fait avec un thérapeute formé.</p>";

export const GUIDE_PAGES_FR_1: Record<string, GuidePage> = {
  'bilateral-stimulation': {
    metaTitle: "Stimulation bilatérale : définition et essai gratuit",
    description:
      "La stimulation bilatérale est un rythme lent gauche-droite (yeux, sons ou tapotements) utilisé en thérapie EMDR. Ses trois formes, et un essai gratuit en ligne.",
    h1: "La stimulation bilatérale : ce que c'est et comment l'essayer",
    lead: "La stimulation bilatérale est un rythme régulier qui alterne entre le côté gauche et le côté droit du corps : vos yeux suivent un point en mouvement, un son passe d'une oreille à l'autre, ou des tapotements se succèdent d'un côté puis de l'autre.",
    start: 'free',
    startLabel: "Essayer gratuitement la stimulation bilatérale",
    sections: [
      {
        h: "Les trois formes",
        html: `<ul>
<li><strong>Visuelle.</strong> Vos yeux suivent quelque chose qui se déplace d'un côté à l'autre pendant que votre tête reste immobile. Les thérapeutes utilisent une main, une barre lumineuse ou un point sur un écran.</li>
<li><strong>Auditive.</strong> Un son retentit dans une oreille, puis dans l'autre. Cela ne fonctionne qu'avec des écouteurs, car des haut-parleurs mélangent les deux côtés.</li>
<li><strong>Tactile.</strong> Des tapotements alternés sur les genoux, les épaules ou le haut de la poitrine, à la main ou avec de petits vibreurs tenus dans chaque paume.</li>
</ul>
<p>Calmtide propose les trois : un point en mouvement, des sons stéréo et un guide qui donne le rythme des tapotements. Vous pouvez les combiner.</p>`,
      },
      {
        h: "D'où elle vient",
        html: `<p>La stimulation bilatérale est surtout connue grâce à la thérapie EMDR, où le patient garde à l'esprit un souvenir douloureux tout en suivant des mouvements rapides de gauche à droite. Selon l'une des principales explications, le rythme occupe la mémoire de travail, de sorte que le souvenir est rappelé de façon moins vive et avec moins d'émotion.</p>
<p>Les thérapeutes utilisent aussi une forme plus lente et plus douce avant tout travail sur les souvenirs, associée à des images apaisantes, pour aider leurs patients à retrouver leur stabilité. C'est cette forme lente que propose Calmtide.</p>`,
      },
      {
        h: "Lente ou rapide ?",
        html: `<p>Pour apaiser, la pratique clinique utilise des <strong>séries lentes et courtes</strong> : environ un passage complet toutes les deux secondes, pendant quatre à douze passages, suivis d'une respiration et d'un moment pour faire le point. Les séries rapides et longues qui servent à retraiter les souvenirs sont tout autre chose et sont réservées aux séances de thérapie.</p>
<p>La pratique libre de Calmtide commence à un passage toutes les deux secondes, huit passages par série, et limite volontairement la vitesse quand vous pratiquez par vous-même.</p>`,
      },
      {
        h: "Est-ce que ça marche ?",
        html: `<p>La thérapie EMDR dans son ensemble est bien étayée pour le stress post-traumatique et dispose de preuves modérées pour l'anxiété. L'usage lent et apaisant, pris isolément, a été beaucoup moins étudié. C'est une pratique courante chez les thérapeutes EMDR, mais elle repose davantage sur l'expérience clinique que sur des essais, et au moins une étude en laboratoire a remis en question ce que la stimulation ajoute réellement aux images apaisantes.</p>
<p>Un résumé honnête : beaucoup de personnes la trouvent apaisante, et elle présente peu de risques lorsqu'elle est associée à quelque chose d'agréable. Considérez-la comme un outil parmi d'autres, aux côtés de la respiration lente et de l'ancrage dans le présent.</p>`,
      },
      {
        h: "Comment l'essayer en toute sécurité",
        html: STOP_RULE + `<p>Asseyez-vous à une longueur de bras de l'écran, gardez la tête immobile et arrêtez si vos yeux fatiguent. Si vous souffrez d'épilepsie ou si la lumière en mouvement vous donne des migraines, utilisez plutôt le son ou les tapotements et demandez l'avis de votre médecin.</p>`,
      },
    ],
    faq: [
      { q: "La stimulation bilatérale, est-ce la même chose que l'EMDR ?", a: "Non. La stimulation bilatérale est l'un des ingrédients de l'EMDR. L'EMDR est une thérapie complète en huit phases, menée par un clinicien formé." },
      { q: "Combien de temps doit durer une série ?", a: "Pour apaiser, environ 8 à 20 secondes : quatre à douze passages lents, puis une pause pour respirer et observer comment vous vous sentez avant la série suivante." },
      { q: "Peut-on pratiquer la stimulation bilatérale par soi-même ?", a: "La forme lente et apaisante, associée à des images agréables, est couramment enseignée pour un usage à la maison. Ne l'utilisez pas par vous-même pour travailler sur des souvenirs traumatiques." },
      { q: "Calmtide est-il vraiment gratuit ?", a: "Oui. Il n'y a ni abonnement, ni compte, ni publicité, et rien n'est bloqué derrière un paiement." },
    ],
    sources: ['shapiro', 'dejongh', 'hornsveld', 'yunitri'],
  },

  'bilateral-stimulation-music': {
    metaTitle: "Musique de stimulation bilatérale : sons gratuits en ligne",
    description:
      "L'audio bilatéral fait passer un son d'une oreille à l'autre. Son fonctionnement, pourquoi il faut des écouteurs, et des sons gauche-droite gratuits en ligne.",
    h1: "Musique et sons de stimulation bilatérale",
    lead: "L'audio bilatéral est un son qui alterne entre l'oreille gauche et l'oreille droite sur un rythme lent et régulier. On l'utilise pour s'apaiser avant de dormir, en période de stress ou en accompagnement d'images apaisantes.",
    start: 'free',
    startLabel: "Écouter gratuitement des sons gauche-droite",
    sections: [
      {
        h: "De quoi s'agit-il ?",
        html: `<p>La plupart des « musiques bilatérales » sont des musiques relaxantes ordinaires dont le volume passe d'une oreille à l'autre. C'est l'alternance qui les rend bilatérales ; la mélodie est là pour les rendre agréables.</p>
<p>Calmtide choisit la voie la plus simple. Il diffuse des sons doux qui alternent à gauche et à droite, ou un son unique qui glisse d'une oreille à l'autre, avec en option un fond sonore de vagues lentes. Ce n'est pas une bibliothèque musicale, et le son est généré sur votre appareil : il fonctionne donc hors connexion.</p>`,
      },
      {
        h: "Il vous faut des écouteurs",
        html: `<p>Avec le haut-parleur d'un téléphone ou d'un ordinateur portable, les canaux gauche et droit se mélangent avant d'atteindre vos oreilles, et l'effet est perdu. Utilisez des écouteurs ou un casque, et vérifiez qu'ils sont dans le bon sens.</p>`,
      },
      {
        h: "Comment l'utiliser",
        html: `<ol>
<li>Mettez vos écouteurs et réglez un volume bas et confortable.</li>
<li>Choisissez un son qui vous plaît. Calmtide propose un bourdonnement doux, un carillon, une goutte d'eau et un petit coup sur du bois.</li>
<li>Pensez à quelque chose de calme : un lieu, une personne, ou simplement votre respiration.</li>
<li>Écoutez le temps d'une courte série, puis faites une pause, respirez et observez comment vous vous sentez.</li>
</ol>
<p>Vous pouvez fermer les yeux et désactiver le point en mouvement, ou suivre le point en même temps.</p>` + STOP_RULE,
      },
      {
        h: "Ce que dit la recherche",
        html: `<p>Dans une étude de 2013 menée auprès de 64 patients, des sons alternés ont réduit la charge émotionnelle de souvenirs difficiles davantage que le simple fait de se les remémorer, mais moins que les mouvements oculaires. La plupart des participants ont malgré tout préféré les sons. Cette étude portait sur la thérapie, et non sur la relaxation.</p>
<p>Pour ce qui est de se détendre, il existe peu de recherches directes sur l'audio bilatéral. La respiration lente est mieux étayée ; c'est pourquoi les exercices de respiration de Calmtide peuvent être joués en parallèle.</p>`,
      },
    ],
    faq: [
      { q: "La musique bilatérale fonctionne-t-elle sans écouteurs ?", a: "Pas vraiment. Les haut-parleurs mélangent les deux canaux, si bien que le son n'alterne plus entre vos oreilles." },
      { q: "Peut-on s'endormir sans risque avec de la musique bilatérale ?", a: "Un son gauche-droite doux, à faible volume, est généralement sans danger. Gardez le volume bas et arrêtez si cela vous perturbe." },
      { q: "Est-ce la même chose que les battements binauraux ?", a: "Non. Les battements binauraux diffusent en même temps deux sons de hauteurs légèrement différentes. L'audio bilatéral diffuse un seul son qui se déplace d'un côté à l'autre." },
    ],
    sources: ['dejongh', 'balban'],
  },

  'butterfly-hug': {
    metaTitle: "Câlin du papillon : comment le faire, étape par étape",
    description:
      "Le câlin du papillon est une technique d'auto-apaisement issue de l'EMDR : bras croisés, on tapote lentement ses épaules. Étapes, conseils et exercice gratuit.",
    h1: "Le câlin du papillon : comment le faire",
    lead: "Le câlin du papillon est une façon de vous donner à vous-même des tapotements lents et alternés. Il s'apprend en une minute, ne demande aucun matériel et peut se pratiquer presque partout.",
    start: 'butterfly-hug',
    startLabel: "Commencer le câlin du papillon guidé",
    sections: [
      {
        h: "Les étapes",
        html: `<ol>
<li><strong>Croisez les bras sur la poitrine</strong> de façon que chaque main repose juste sous la clavicule opposée. Vous pouvez accrocher vos pouces l'un à l'autre pour former un papillon.</li>
<li><strong>Tapotez en alternance</strong> : main gauche, main droite, gauche, droite. Lentement, comme des ailes, environ un tapotement par seconde.</li>
<li><strong>Respirez doucement par le ventre.</strong> Fermez les yeux ou laissez-les mi-clos.</li>
<li><strong>Laissez passer les pensées et les ressentis</strong> comme des nuages. Il n'y a rien à changer ni à juger.</li>
<li><strong>Après environ huit paires de tapotements lents, posez vos mains.</strong> Prenez une respiration lente et observez comment vous vous sentez. Recommencez quelques fois.</li>
</ol>`,
      },
      {
        h: "Un guide de rythme, ça aide",
        html: `<p>Le plus difficile est de garder des tapotements lents quand on se sent tendu. L'exercice du câlin du papillon de Calmtide montre deux ailes qui s'animent tour à tour et joue un son doux gauche-droite, pour que vous puissiez tapoter en rythme les yeux fermés. Il comporte quatre courtes séries séparées par une pause, et il est gratuit.</p>`,
      },
      {
        h: "D'où il vient",
        html: `<p>Le câlin du papillon a été mis au point par Lucina Artigas et Ignacio Jarero à la fin des années 1990, alors qu'ils travaillaient auprès de survivants de l'ouragan Pauline à Acapulco, au Mexique. Il a depuis été largement utilisé dans le travail de groupe après des catastrophes, et les thérapeutes EMDR l'enseignent à leurs patients pour qu'ils s'en servent entre les séances.</p>`,
      },
      {
        h: "À quoi s'attendre",
        html: `<p>Beaucoup de personnes remarquent que leur respiration ralentit et que leurs épaules se relâchent en quelques séries. Les preuves en sa faveur proviennent surtout de rapports de terrain et de l'usage clinique ; il existe peu d'essais contrôlés portant sur la technique seule.</p>` + STOP_RULE,
      },
    ],
    faq: [
      { q: "À quelle vitesse faut-il tapoter ?", a: "Lentement : environ un tapotement par seconde, en alternant les côtés. Si vous remarquez que vous accélérez, faites une pause et expirez avant de continuer." },
      { q: "Combien de temps faut-il faire le câlin du papillon ?", a: "Quelques courtes séries d'environ huit paires de tapotements, avec une respiration entre chacune. Deux ou trois minutes au total suffisent largement." },
      { q: "Les enfants peuvent-ils faire le câlin du papillon ?", a: "Oui, il a d'abord été utilisé avec des enfants, et on le présente souvent comme « se faire un câlin à soi-même ». Un adulte doit rester auprès d'un enfant en détresse." },
    ],
    sources: ['jarero', 'shapiro'],
  },

  'emdr-tapping': {
    metaTitle: "Tapotements EMDR : fonctionnement et essai en toute sécurité",
    description:
      "Les tapotements EMDR sont des tapotements lents et alternés à gauche et à droite du corps. Fonctionnement, différence avec l'EFT et exercice guidé gratuit.",
    h1: "Les tapotements EMDR : comment ça marche",
    lead: "En EMDR, les tapotements sont des contacts lents et alternés sur les côtés gauche et droit du corps. C'est la forme tactile de la stimulation bilatérale, utilisée à la place des mouvements oculaires ou en même temps qu'eux.",
    start: 'butterfly-hug',
    startLabel: "Commencer un exercice de tapotements guidé",
    sections: [
      {
        h: "Les façons de tapoter",
        html: `<ul>
<li><strong>Le câlin du papillon.</strong> Les bras croisés sur la poitrine, les mains tapotent tour à tour juste sous les clavicules.</li>
<li><strong>Les tapotements sur les genoux.</strong> Les mains posées sur les cuisses tapotent à gauche puis à droite. Facile à faire discrètement en réunion ou dans le bus.</li>
<li><strong>Les vibreurs.</strong> Les thérapeutes utilisent parfois de petits boîtiers vibrants tenus dans chaque main. Une manette de jeu peut faire quelque chose de semblable, et Calmtide en prend une en charge.</li>
</ul>`,
      },
      {
        h: "Ce n'est pas la même chose que le tapping EFT",
        html: `<p>On confond souvent les deux. L'<strong>EFT</strong> (Emotional Freedom Techniques) consiste à tapoter une série de points sur le visage et le corps tout en répétant des phrases. Les <strong>tapotements EMDR</strong> n'ont ni points particuliers ni phrases : ce qui compte, c'est l'alternance lente gauche-droite.</p>`,
      },
      {
        h: "Comment essayer",
        html: `<ol>
<li>Asseyez-vous confortablement, les deux pieds au sol.</li>
<li>Pensez à quelque chose de calme, ou suivez simplement votre respiration.</li>
<li>Tapotez à gauche, à droite, à gauche, à droite, environ un tapotement par seconde, pendant environ huit paires.</li>
<li>Arrêtez, prenez une respiration lente et observez ce que ressent votre corps.</li>
<li>Recommencez pendant quelques séries.</li>
</ol>` + STOP_RULE,
      },
      {
        h: "Pourquoi certaines personnes les préfèrent",
        html: `<p>Les tapotements ne demandent aucun écran et peuvent se faire les yeux fermés, ce qui convient aux personnes que les mouvements oculaires fatiguent ou qui ont mal à la tête en suivant une lumière en mouvement. En thérapie, le choix entre les yeux, les sons et les tapotements se fait généralement selon le confort. À la maison, les tapotements servent seulement à apaiser ; voyez <a href="../self-emdr-at-home/">ce que l'on peut faire sur soi-même en sécurité</a>.</p>`,
      },
    ],
    faq: [
      { q: "Où tapote-t-on en EMDR ?", a: "Partout où l'on distingue nettement la gauche et la droite : le haut de la poitrine dans un câlin du papillon, les genoux ou les cuisses, ou les épaules. Il n'y a pas de points particuliers." },
      { q: "À quelle vitesse faire les tapotements EMDR ?", a: "Pour apaiser, environ un tapotement par seconde. Les tapotements plus rapides qui servent à traiter les souvenirs sont réservés aux séances avec un thérapeute." },
      { q: "Puis-je utiliser les tapotements EMDR contre l'anxiété ?", a: "Les tapotements lents, associés à des images calmes ou à la respiration, sont une technique d'auto-apaisement courante. Ce n'est pas un traitement d'un trouble anxieux ; consultez un professionnel si l'anxiété revient sans cesse." },
    ],
    sources: ['jarero', 'shapiro', 'dejongh'],
  },

  'what-is-emdr': {
    metaTitle: "Qu'est-ce que l'EMDR ? Explication simple et claire",
    description:
      "L'EMDR est une thérapie structurée qui associe une stimulation gauche-droite au rappel de souvenirs difficiles. Déroulement d'une séance, indications, preuves.",
    h1: "Qu'est-ce que l'EMDR ?",
    lead: "EMDR signifie Eye Movement Desensitization and Reprocessing, soit désensibilisation et retraitement par les mouvements oculaires. C'est une psychothérapie structurée, mise au point par Francine Shapiro à la fin des années 1980, qui aide à traiter des souvenirs douloureux pour qu'ils perdent leur charge émotionnelle.",
    start: 'calm-place',
    startLabel: "Essayer gratuitement un exercice apaisant de l'EMDR",
    sections: [
      {
        h: "Ce qui se passe en EMDR",
        html: `<p>L'EMDR suit huit phases. En termes simples :</p>
<ol>
<li><strong>Votre histoire.</strong> Le thérapeute cherche à comprendre ce qui vous pose difficulté et ce que vous souhaitez changer.</li>
<li><strong>Préparation.</strong> Vous apprenez des moyens de retrouver votre stabilité, comme l'image d'un lieu calme ou le câlin du papillon.</li>
<li><strong>Évaluation.</strong> Vous choisissez un souvenir cible et vous évaluez à quel point il vous perturbe.</li>
<li><strong>Désensibilisation.</strong> Vous gardez le souvenir à l'esprit tout en suivant des mouvements oculaires, des sons ou des tapotements gauche-droite, par séries, en disant ce qui vous vient.</li>
<li><strong>Installation.</strong> Une croyance plus aidante sur vous-même est renforcée.</li>
<li><strong>Scanner corporel.</strong> Vous vérifiez s'il reste des tensions dans le corps.</li>
<li><strong>Clôture.</strong> La séance se termine alors que vous vous sentez stable.</li>
<li><strong>Réévaluation.</strong> La fois suivante, vous faites le point sur la façon dont les choses se sont apaisées.</li>
</ol>`,
      },
      {
        h: "Qui elle aide",
        html: `<p>L'EMDR est recommandée pour le stress post-traumatique par des organismes dont l'Organisation mondiale de la Santé, avec des niveaux de recommandation qui varient d'une organisation à l'autre. Les recherches sur l'anxiété, la panique et les phobies sont prometteuses mais moins certaines : elles montrent des bénéfices modérés, surtout par comparaison avec l'absence de traitement.</p>`,
      },
      {
        h: "Pourquoi les mouvements oculaires ?",
        html: `<p>Personne n'en est tout à fait sûr. Une hypothèse bien étayée est que suivre le mouvement occupe la mémoire de travail, de sorte que le souvenir que vous gardez à l'esprit devient moins vif et moins bouleversant à chaque rappel. Les sons et les tapotements s'utilisent de la même façon.</p>`,
      },
      {
        h: "Puis-je la pratiquer par moi-même ?",
        html: `<p>La partie consacrée au traitement des souvenirs doit se faire avec un thérapeute formé à l'EMDR. Les techniques de préparation sont différentes : elles sont enseignées précisément pour que l'on puisse s'en servir par soi-même. Calmtide propose ces techniques gratuitement et ne vous demande jamais d'évoquer un souvenir douloureux. Pour en savoir plus : <a href="../self-emdr-at-home/">peut-on pratiquer l'EMDR sur soi-même ?</a></p>`,
      },
    ],
    faq: [
      { q: "Combien de temps dure une thérapie EMDR ?", a: "Cela varie. Un souvenir unique et bien délimité peut demander quelques séances ; un traumatisme ancien ou répété prend généralement plus de temps. Votre thérapeute peut vous donner une estimation réaliste." },
      { q: "L'EMDR est-elle de l'hypnose ?", a: "Non. Vous restez en éveil, lucide et aux commandes du début à la fin, et vous pouvez arrêter à tout moment." },
      { q: "Comment trouver un thérapeute EMDR ?", a: "Les associations professionnelles tiennent des annuaires : EMDRIA aux États-Unis et EMDR Europe pour les pays européens. Votre médecin peut aussi vous orienter." },
    ],
    sources: ['shapiro', 'who', 'yunitri'],
  },

  'emdr-for-anxiety': {
    metaTitle: "EMDR, anxiété généralisée et angoisse : ce que dit la recherche",
    description:
      "L'EMDR aide-t-elle contre l'anxiété ? Ce que montrent les essais pour l'anxiété, la panique et les phobies, leurs limites, et des exercices apaisants gratuits.",
    h1: "EMDR et anxiété : ce que dit la recherche",
    lead: "L'EMDR a été conçue pour les traumatismes, mais elle est de plus en plus utilisée pour l'anxiété. Les recherches sont encourageantes, et elles ont aussi des limites nettes.",
    start: 'calm-place',
    startLabel: "Essayer gratuitement un exercice apaisant",
    sections: [
      {
        h: "Ce que montrent les essais",
        html: `<p>Une méta-analyse de 2020 a regroupé 17 essais randomisés totalisant 647 participants. La thérapie EMDR y était associée à une réduction modérée des symptômes d'anxiété, de panique et de phobie.</p>
<p>Une revue de revues de 2026 est parvenue à une conclusion plus prudente : l'EMDR réduit l'anxiété en moyenne, mais son avantage sur d'autres traitements actifs est faible, et la plupart des études sur lesquelles elle s'appuie sont de faible qualité.</p>`,
      },
      {
        h: "Ce que cela signifie pour vous",
        html: `<ul>
<li>L'EMDR est une option raisonnable pour l'anxiété, surtout lorsque celle-ci est liée à des expériences pénibles précises.</li>
<li>La thérapie cognitivo-comportementale (TCC) s'appuie sur un ensemble de preuves plus large pour les troubles anxieux et constitue la première recommandation habituelle.</li>
<li>Toutes ces recherches portent sur une thérapie menée par un clinicien. Aucune n'a testé une application.</li>
</ul>`,
      },
      {
        h: "Ce que vous pouvez faire par vous-même",
        html: `<p>Les techniques d'apaisement que les thérapeutes EMDR enseignent avant tout travail sur les souvenirs sont prévues pour un usage à la maison, et elles présentent peu de risques :</p>
<ul>
<li><strong>Le lieu calme.</strong> Une image détaillée d'un endroit où vous vous sentez bien, renforcée par une stimulation lente gauche-droite.</li>
<li><strong>Le câlin du papillon.</strong> Des tapotements lents et alternés sur le haut de la poitrine.</li>
<li><strong>La respiration lente.</strong> La démarche d'auto-soin la mieux étayée. Dans un essai de 2023, cinq minutes par jour de respiration à expiration longue ont amélioré l'humeur, et l'anxiété a baissé elle aussi.</li>
<li><strong>L'ancrage dans le présent.</strong> Nommer ce que vous voyez, ce que vous ressentez et ce que vous entendez pour revenir au moment présent.</li>
</ul>
<p>Calmtide propose tout cela gratuitement, avec un court bilan avant et après pour que vous puissiez voir ce qui vous aide. En savoir plus sur <a href="../self-emdr-at-home/">l'EMDR pratiquée sur soi-même</a>, et où s'arrêter.</p>` + STOP_RULE,
      },
      {
        h: "Quand demander de l'aide",
        html: `<p>Si l'anxiété revient sans cesse, vous empêche de faire des choses ordinaires ou s'accompagne de crises de panique, consultez un médecin ou un professionnel de santé mentale agréé. Si vous êtes en danger ou si vous pensez à mettre fin à vos jours, appelez dès maintenant votre numéro d'urgence local.</p>`,
      },
    ],
    faq: [
      { q: "Combien de séances d'EMDR faut-il pour l'anxiété ?", a: "Cela dépend de la personne et de la cause. Les essais sur l'EMDR pour l'anxiété ont généralement comporté de quelques séances à une douzaine." },
      { q: "L'EMDR est-elle meilleure que la TCC pour l'anxiété ?", a: "Les données actuelles ne le montrent pas. La TCC s'appuie sur des études plus nombreuses et plus solides pour les troubles anxieux ; l'EMDR est une alternative raisonnable, en particulier lorsque des souvenirs pénibles sont en jeu." },
      { q: "Une application peut-elle traiter mon anxiété ?", a: "Aucune application n'a montré qu'elle pouvait traiter un trouble anxieux comme le fait une thérapie. Les outils d'apaisement peuvent vous aider à traverser les moments difficiles, en complément d'un suivi professionnel si vous en avez besoin." },
    ],
    sources: ['yunitri', 'umbrella', 'balban'],
  },

  'free-online-emdr-tool': {
    metaTitle: "Outil EMDR gratuit en ligne : sans inscription, tout appareil",
    description:
      "Un outil gratuit en ligne pour le versant apaisant de l'EMDR : point mobile, sons stéréo, tapotements guidés. Sans abonnement ni compte, même hors connexion.",
    h1: "Un outil EMDR gratuit en ligne",
    lead: "Calmtide est un outil gratuit de stimulation bilatérale de type EMDR qui fonctionne dans votre navigateur. Il n'y a ni abonnement, ni compte, ni publicité, et il fonctionne sur téléphone comme sur ordinateur.",
    start: 'free',
    startLabel: "Ouvrir l'outil gratuit",
    sections: [
      {
        h: "Ce qu'il fait",
        html: `<ul>
<li><strong>Un point en mouvement</strong> à suivre des yeux, avec six trajectoires et une vitesse, une taille et une couleur réglables.</li>
<li><strong>Des sons gauche-droite</strong> dans les écouteurs, avec quatre sonorités et, en option, un fond sonore de vagues lentes.</li>
<li><strong>Un guide de rythme pour les tapotements</strong> du câlin du papillon, et des impulsions dans une manette de jeu si vous en avez une.</li>
<li><strong>Des séries et des pauses</strong> comptées pour vous, avec un temps pour respirer et faire le point.</li>
<li><strong>Des exercices guidés :</strong> lieu calme, contenant, faisceau de lumière, force intérieure, quatre éléments.</li>
<li><strong>Respiration et ancrage dans le présent</strong> pour les moments où l'anxiété monte en flèche.</li>
</ul>`,
      },
      {
        h: "Pour les thérapeutes et leurs patients",
        html: `<p>Un écran distinct, « Avec mon thérapeute », propose les vitesses plus rapides et les séries plus longues utilisées pour le retraitement, avec un journal pour noter les niveaux de détresse et de croyance entre les séries. Il fonctionne en visioconférence : le patient ouvre Calmtide et partage son écran, ou suit simplement les consignes du thérapeute. Aucune licence ni autorisation n'est nécessaire pour l'utiliser dans sa pratique.</p>`,
      },
      {
        h: "Gratuit, et privé",
        html: `<p>Tout ce que vous saisissez reste dans votre propre navigateur. Il n'y a ni compte ni publicité. Le site utilise Google Analytics pour compter les visites, et rien de ce que vous saisissez n'est envoyé nulle part. Après la première visite, il fonctionne sans connexion internet, et vous pouvez l'ajouter à l'écran d'accueil de votre téléphone.</p>`,
      },
      {
        h: "Ce qu'il n'est pas",
        html: `<p>Calmtide est un outil d'auto-soin, pas une thérapie EMDR. Quand vous l'utilisez par vous-même, il propose des séries lentes et courtes associées à des contenus apaisants, et il ne vous demande jamais d'évoquer un souvenir douloureux. Le travail sur un traumatisme doit se faire avec un thérapeute formé à l'EMDR.</p>` + STOP_RULE,
      },
    ],
    faq: [
      { q: "Est-ce vraiment gratuit ?", a: "Oui. Pas d'abonnement, pas d'essai qui expire, pas de compte, pas de publicité, et rien n'est bloqué derrière un paiement." },
      { q: "Fonctionne-t-il sur un téléphone ?", a: "Oui. Tenez le téléphone à l'horizontale pour un balayage plus large et touchez le bouton plein écran. Il s'installe aussi sur votre écran d'accueil." },
      { q: "Les thérapeutes peuvent-ils l'utiliser avec leurs patients ?", a: "Oui, librement, en personne ou en ligne. L'écran thérapeute propose des vitesses de retraitement et un journal de cotations simple." },
      { q: "Dois-je installer quelque chose ?", a: "Non. Il fonctionne dans le navigateur. Une version pour ordinateur est aussi disponible sur la page du code source du projet." },
    ],
    sources: ['shapiro', 'waterman', 'dejongh'],
  },

  'emdr-light-bar': {
    metaTitle: "Barre lumineuse EMDR en ligne : alternative gratuite à l'écran",
    description:
      "Une barre lumineuse EMDR déplace une lumière que les yeux suivent de gauche à droite. Version gratuite à l'écran, vitesse et couleur réglables, sans achat.",
    h1: "Une barre lumineuse EMDR gratuite en ligne",
    lead: "Une barre lumineuse EMDR est une rampe de lumières qui déplace un point lumineux de gauche à droite pour que les yeux le suivent. Un écran peut remplir le même rôle, et Calmtide en propose une gratuitement.",
    start: 'free',
    startLabel: "Ouvrir la barre lumineuse gratuite",
    sections: [
      {
        h: "À quoi sert une barre lumineuse",
        html: `<p>En thérapie EMDR, le patient suit des yeux une cible en mouvement tout en gardant la tête immobile. Traditionnellement, les thérapeutes déplaçaient deux doigts d'un côté à l'autre ; les barres lumineuses ont été conçues pour le faire de façon plus régulière et en fatiguant moins le bras du thérapeute. Les barres lumineuses physiques coûtent de quelques dizaines à plusieurs centaines de dollars.</p>`,
      },
      {
        h: "La version à l'écran",
        html: `<ul>
<li><strong>Vitesse</strong> allant de très lente jusqu'au rythme plus rapide utilisé en séance de thérapie.</li>
<li><strong>Trajectoires :</strong> d'un côté à l'autre, en arc, deux diagonales, en huit, et de haut en bas.</li>
<li><strong>Apparence :</strong> un orbe lumineux, un point simple ou un anneau, en plusieurs couleurs et tailles, sur fond sombre.</li>
<li><strong>Mouvement fluide</strong> qui ralentit aux extrémités comme le fait une main, ou vitesse constante si vous préférez.</li>
<li><strong>Plein écran</strong>, pour que le point puisse parcourir toute la largeur.</li>
<li><strong>Séries comptées automatiquement</strong>, avec en option des sons gauche-droite synchronisés avec le point.</li>
</ul>`,
      },
      {
        h: "Obtenir un bon balayage",
        html: `<ul>
<li>Utilisez l'écran le plus large dont vous disposez. Un ordinateur portable ou un moniteur vaut mieux qu'un téléphone ; un téléphone fonctionne mieux tenu à l'horizontale.</li>
<li>Asseyez-vous à environ une longueur de bras, l'écran à hauteur des yeux.</li>
<li>Gardez la tête immobile et ne laissez bouger que vos yeux.</li>
<li>Tamisez un peu la lumière de la pièce pour que le point ressorte, et clignez des yeux normalement.</li>
</ul>`,
      },
      {
        h: "Sécurité",
        html: `<p>Le point se déplace de façon fluide et ne clignote jamais. Malgré cela, si vous souffrez d'épilepsie, si vous avez des antécédents de crises convulsives, ou si la lumière en mouvement vous donne des migraines ou des vertiges, utilisez plutôt les options de son ou de tapotements et demandez l'avis de votre médecin.</p>` + STOP_RULE,
      },
    ],
    faq: [
      { q: "Un écran vaut-il une barre lumineuse physique ?", a: "Pour suivre une cible en mouvement, un écran large fonctionne bien. Une barre physique est plus large que la plupart des écrans, ce qui compte surtout pour les thérapeutes qui s'en servent toute la journée." },
      { q: "À quelle vitesse la lumière doit-elle se déplacer ?", a: "Pour apaiser, environ un passage complet toutes les deux secondes. Les thérapeutes utilisent des vitesses plus rapides pendant le traitement des souvenirs, adaptées au patient." },
      { q: "Puis-je l'utiliser pour des séances d'EMDR à distance ?", a: "Oui. Le patient ouvre Calmtide sur son propre appareil, ce qui garde le mouvement fluide, et le thérapeute indique quand commencer et arrêter chaque série." },
    ],
    sources: ['shapiro', 'dejongh'],
  },

  'self-emdr-at-home': {
    metaTitle: "Peut-on faire de l'EMDR seul ? Ce qui est sûr chez soi",
    description:
      "Vous pouvez pratiquer seul la partie apaisante de l'EMDR, mais pas traiter un traumatisme. Ce que dit la recherche, des étapes simples et quand arrêter.",
    h1: "Peut-on pratiquer l'EMDR sur soi-même ?",
    lead: "En partie. Vous pouvez pratiquer sur vous-même la partie apaisante de l'EMDR, comme des tapotements lents gauche-droite avec une image calme. Travailler sur un souvenir traumatique est différent : cette partie se fait avec un thérapeute formé.",
    start: 'calm-place',
    startLabel: 'Commencer par un exercice apaisant, gratuitement',
    sections: [
      {
        h: "Ce que vous pouvez faire seul, et ce qu'il faut laisser à un thérapeute",
        html: `<p>La thérapie EMDR compte huit phases. Les techniques de la phase de préparation sont enseignées pour que l'on puisse s'en servir entre les séances :</p>
<ul>
<li>L'image d'un <a href="../calm-place-exercise/">lieu calme</a>, renforcée par une stimulation lente gauche-droite.</li>
<li>Le <a href="../butterfly-hug/">câlin du papillon</a>, une façon de tapoter ses propres épaules ou le haut de sa poitrine.</li>
<li>L'image d'un <a href="../container-exercise/">contenant</a> pour mettre les soucis de côté.</li>
<li>La <a href="../breathing-exercises-for-anxiety/">respiration lente</a> et l'<a href="../grounding-techniques/">ancrage dans le présent</a>.</li>
</ul>
<p><strong>À laisser à un thérapeute :</strong> choisir un souvenir douloureux, le garder à l'esprit pendant les mouvements oculaires ou les tapotements, et suivre ce qui remonte. C'est la partie de l'EMDR qui traite les souvenirs, et copier les mouvements oculaires d'une vidéo ne la rend pas sûre à faire seul.</p>`,
      },
      {
        h: 'Comment pratiquer la partie apaisante à la maison',
        html: `<ol>
<li>Asseyez-vous confortablement, les deux pieds au sol. Vérifiez que vous vous sentez à peu près stable avant de commencer.</li>
<li>Pensez à quelque chose de calme ou de neutre : un lieu que vous aimez, ou simplement votre respiration. Ne choisissez pas un mauvais souvenir.</li>
<li>Croisez les bras sur la poitrine et tapotez à gauche, à droite, à gauche, à droite, environ un tapotement par seconde, pendant environ huit paires.</li>
<li>Arrêtez, prenez une respiration lente et observez ce que ressent votre corps.</li>
<li>Si la sensation est agréable ou neutre, recommencez pendant deux ou trois séries. Regardez ensuite autour de vous avant de vous lever.</li>
</ol>
<p>C'est une façon de vous apaiser. Ce n'est pas une thérapie EMDR, et cela ne traite ni un traumatisme ni un trouble anxieux. Calmtide vous guide gratuitement, garde la stimulation lente et courte et affiche un bouton « Arrêter et m'ancrer » sur chaque écran.</p>` + STOP_RULE,
      },
      {
        h: 'Pourquoi ne pas traiter un traumatisme seul',
        html: `<ul>
<li><strong>Cela peut remuer des choses et les laisser en suspens.</strong> Une séance avec un thérapeute se termine par des étapes destinées à vous apaiser. Quand on est seul, il n'y a personne pour le faire.</li>
<li><strong>La dissociation passe facilement inaperçue.</strong> Une impression d'éloignement, d'engourdissement ou d'irréalité est un signal d'arrêt, et c'est difficile à remarquer chez soi-même.</li>
<li><strong>La structure compte.</strong> L'EMDR ne se résume pas aux mouvements oculaires. Sauter les phases de préparation et de clôture supprime ce qui aide à la rendre sûre.</li>
</ul>`,
      },
      {
        h: "Quand parler d'abord à un professionnel",
        html: `<p>Parlez à un médecin ou à un thérapeute avant d'essayer même les exercices apaisants si vous :</p>
<ul>
<li>avez des flashbacks, un trouble de stress post-traumatique ou un passé de traumatismes répétés ;</li>
<li>vous sentez souvent irréel, engourdi ou coupé de vous-même ;</li>
<li>êtes en crise, ou vous sentez plus mal après ce type d'exercices ;</li>
<li>souffrez d'épilepsie ou avez des antécédents de crises convulsives, ou si les lumières en mouvement vous donnent des migraines ou des vertiges. Évitez tout ce qui bouge sur un écran.</li>
</ul>
<p><strong>Si vous êtes en danger ou si vous pensez à vous faire du mal, appelez dès maintenant votre numéro d'urgence local.</strong></p>`,
      },
      {
        h: "Ce que dit la recherche sur l'EMDR auto-administrée",
        html: `<p>Il y en a très peu. Une revue publiée en 2020 dans BJPsych Open n'a trouvé qu'un seul petit essai d'EMDR en auto-assistance pour le stress post-traumatique. Il comptait 15 participants, aucun groupe de comparaison et un contact hebdomadaire avec un psychologue. Les symptômes ont baissé en moyenne, mais certaines personnes ont eu davantage de symptômes de reviviscence en cours de route. Les auteurs ont conclu que les risques et les bénéfices d'une pratique sans supervision ne sont pas connus.</p>
<p>Des études plus récentes ont testé des séances enregistrées ou guidées par ordinateur. Dans un petit essai, 34 professionnels de la santé mentale ayant suivi une séance guidée par ordinateur, adaptée de l'EMDR, ont déclaré moins de stress, d'anxiété et de baisse de moral une semaine plus tard. C'étaient des professionnels : l'essai en dit donc peu sur les personnes qui l'utiliseraient seules pour un traumatisme. Ce n'est pas la même chose que de suivre une vidéo dans son coin.</p>`,
      },
      {
        h: "L'EMDR à la maison avec un thérapeute en ligne",
        html: `<p>Si vous souhaitez une véritable thérapie EMDR sans vous déplacer, de nombreux thérapeutes la proposent en visioconférence. Une revue de 2024 portant sur 16 études de l'EMDR à distance, menées pour la plupart par un thérapeute, l'a jugée faisable et prometteuse, même si beaucoup de ces études étaient petites. Voici <a href="../find-emdr-therapist/">comment trouver un thérapeute EMDR</a> et vérifier sa formation.</p>`,
      },
      {
        h: "Si vous n'avez pas les moyens de suivre une thérapie",
        html: `<p>Le coût est un véritable obstacle, et c'est la raison pour laquelle cet outil est gratuit. Quelques pistes pour trouver une aide moins coûteuse : votre médecin ou le service public de santé de votre région, les centres de santé mentale de proximité, les cliniques universitaires de formation où des stagiaires supervisés reçoivent des patients à tarif réduit, et les associations destinées à des publics précis comme les anciens combattants ou les personnes ayant survécu à des violences. De nombreuses lignes d'écoute en cas de crise sont gratuites ; cherchez-en une dans votre pays sur <strong>findahelpline.com</strong>.</p>`,
      },
    ],
    faq: [
      { q: "Est-il sûr de pratiquer l'EMDR par soi-même ?", a: "Des tapotements lents associés à une image calme présentent peu de risques pour la plupart des gens face au stress du quotidien. Traiter seul un souvenir traumatique n'est pas conseillé : cela peut faire remonter des émotions fortes sans personne pour vous aider à vous apaiser. Francine Shapiro, qui a mis au point l'EMDR, disait que les souvenirs ne doivent être traités qu'avec un thérapeute formé." },
      { q: "Puis-je faire de l'EMDR avec des vidéos YouTube ou une application ?", a: "Une vidéo ou une application peut fournir le mouvement, les sons ou les tapotements gauche-droite. Elle ne peut pas vous évaluer, remarquer que l'émotion vous submerge ni vous aider à vous apaiser. Utilisez-la seulement avec quelque chose de calme à l'esprit, jamais pour travailler sur un souvenir douloureux." },
      { q: "Que faire si l'émotion me submerge ?", a: "Arrêtez tout de suite. Ouvrez les yeux, appuyez vos pieds contre le sol, nommez cinq choses que vous voyez et expirez lentement. Si la détresse persiste, contactez une personne de confiance ou une ligne d'écoute en cas de crise." },
    ],
    sources: ['waterman', 'kaptan', 'moench', 'shapiro'],
  },

  'box-breathing': {
    metaTitle: "Respiration carrée : comment faire, avec minuteur gratuit",
    description:
      "La respiration carrée, c'est quatre temps égaux : inspirer, retenir, expirer, retenir. Les étapes, ce que dit la recherche et un guide gratuit sans inscription.",
    h1: "La respiration carrée : comment la pratiquer",
    lead: "La respiration carrée est un schéma simple en quatre temps égaux : inspirez, retenez, expirez, retenez. Elle donne à un esprit agité une seule chose régulière à suivre.",
    start: 'breath-box',
    startLabel: "Lancer le guide de respiration carrée",
    sections: [
      {
        h: "Les étapes",
        html: `<ol>
<li><strong>Inspirez</strong> par le nez en comptant jusqu'à quatre.</li>
<li><strong>Retenez</strong> doucement votre souffle pendant quatre temps. Sans forcer.</li>
<li><strong>Expirez</strong> lentement pendant quatre temps.</li>
<li><strong>Restez au repos</strong>, poumons vides, pendant quatre temps.</li>
<li>Recommencez pendant deux à quatre minutes.</li>
</ol>
<p>Imaginez que vous tracez les quatre côtés d'un carré, un côté pour chaque temps. C'est de là que vient le nom.</p>`,
      },
      {
        h: "Suivez un guide de respiration au lieu de compter",
        html: `<p>Compter dans sa tête, c'est une chose de plus à laquelle penser. Calmtide affiche un cercle qui grandit quand vous inspirez, reste immobile pendant que vous retenez votre souffle et rétrécit quand vous expirez, en comptant les secondes pour vous. Un son doux marque chaque changement, ce qui permet de le suivre les yeux fermés. Il est gratuit et ne demande aucun compte.</p>`,
      },
      {
        h: "Ce que dit la recherche",
        html: `<p>La respiration lente et rythmée repose sur des preuves raisonnables. Une méta-analyse d'essais randomisés publiée en 2023 a montré que les pratiques respiratoires réduisent le stress et, plus modestement, l'anxiété. Dans un essai mené à Stanford en 2023, cinq minutes par jour de respiration carrée ont amélioré l'humeur sur un mois, même si un schéma à expiration longue appelé soupir cyclique a fait légèrement mieux.</p>
<p>Le résumé honnête : la respiration carrée est un moyen solide et peu risqué de retrouver votre stabilité. Ce n'est pas un traitement d'un trouble anxieux.</p>`,
      },
      {
        h: "Si retenir votre souffle est inconfortable",
        html: `<ul>
<li>Raccourcissez chaque temps en comptant jusqu'à trois.</li>
<li>Supprimez les pauses et contentez-vous d'inspirer sur quatre temps et d'expirer sur six.</li>
<li>Si vous ressentez des vertiges ou des picotements, arrêtez et respirez normalement.</li>
<li>Si vous êtes enceinte ou si vous avez une maladie du cœur ou des poumons, demandez l'avis de votre médecin avant de pratiquer les rétentions de souffle.</li>
</ul>`,
      },
      {
        h: "Quand l'utiliser",
        html: `<p>Avant un moment exigeant : un examen, un entretien, une conversation difficile. Elle est aussi utile quand vos pensées s'emballent et que vous avez besoin d'une tâche unique et simple à laquelle vous raccrocher. En cas de pic de panique, une longue expiration agit généralement plus vite.</p>`,
      },
    ],
    faq: [
      { q: "Combien de temps faut-il pratiquer la respiration carrée ?", a: "Deux à quatre minutes suffisent pour remarquer une différence. Cinq minutes par jour permettent d'en faire une habitude." },
      { q: "La respiration carrée est-elle la même chose que la respiration 4-7-8 ?", a: "Non. La respiration carrée utilise quatre temps égaux. La respiration 4-7-8 comporte une rétention plus longue et une expiration beaucoup plus longue." },
      { q: "La respiration carrée peut-elle arrêter une crise de panique ?", a: "Elle peut vous aider à retrouver un sentiment de contrôle. Beaucoup de personnes trouvent qu'une expiration longue et lente agit plus vite dans les premiers instants, puis passent à la respiration carrée." },
    ],
    sources: ['balban', 'fincham'],
  },
};
