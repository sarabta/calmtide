import type { GuidePage } from './guides';

/**
 * French guide pages, part 2. Same slugs, buttons and sources as the English guides in guides.ts.
 * Health content: every claim stays as cautious as the English original.
 * None of these ten guides uses the shared STOP_RULE paragraph, so it is not defined here.
 */

export const GUIDE_PAGES_FR_2: Record<string, GuidePage> = {
  "cyclic-sighing": {
    metaTitle: "Soupir cyclique : la respiration à double inspiration",
    description:
      "Le soupir cyclique : deux inspirations par le nez, puis une longue expiration par la bouche. La méthode, l'étude de Stanford et un guide de respiration gratuit.",
    h1: "Soupir cyclique : comment le pratiquer",
    lead: "Le soupir cyclique est un rythme respiratoire inspiré du soupir naturel : deux inspirations par le nez, puis une longue expiration par la bouche.",
    start: "breath-sigh",
    startLabel: "Lancer le guide de respiration du soupir cyclique",
    sections: [
      {
        h: "Les étapes",
        html: `<ol>
<li><strong>Inspirez</strong> par le nez jusqu'à ce que vos poumons soient confortablement remplis.</li>
<li><strong>Prenez une seconde petite gorgée d'air</strong>, plus courte, par le nez pour les remplir complètement.</li>
<li><strong>Expirez lentement</strong> par la bouche, jusqu'au bout, pendant environ deux fois plus longtemps que les inspirations.</li>
<li>Répétez pendant environ cinq minutes.</li>
</ol>
<p>C'est la longue expiration qui vous fait ralentir. Restez dans le confort ; il est inutile de forcer pour chasser l'air.</p>`,
      },
      {
        h: "L'étude sur laquelle il s'appuie",
        html: `<p>Dans un essai mené à Stanford en 2023, 111 volontaires ont pratiqué l'un de trois exercices de respiration, ou la méditation de pleine conscience, cinq minutes par jour pendant un mois. Tous les groupes se sont sentis mieux et moins anxieux. Le soupir cyclique a produit la plus forte amélioration de l'humeur, et le bénéfice augmentait avec le nombre de jours de pratique. Il a aussi fait baisser la fréquence respiratoire au repos.</p>
<p>Il s'agit d'une seule étude, de taille modeste : elle est donc encourageante, sans être le dernier mot.</p>`,
      },
      {
        h: "Suivre un guide de respiration",
        html: `<p>Il est plus facile de trouver le bon rythme quand on a un repère à suivre. Calmtide affiche un cercle qui se remplit, se complète, puis se vide lentement, avec les secondes affichées et un son doux à chaque changement. L'exercice dure cinq minutes et peut être mis en pause à tout moment. Il est gratuit, sans compte.</p>`,
      },
      {
        h: "Quand l'utiliser",
        html: `<ul>
<li><strong>Sur le moment :</strong> un à trois soupirs peuvent atténuer un pic de stress.</li>
<li><strong>Comme habitude :</strong> cinq minutes par jour, c'est ce que l'étude a testé.</li>
<li><strong>Avant de dormir :</strong> les longues expirations sont une façon douce de se détendre.</li>
</ul>`,
      },
      {
        h: "Précautions",
        html: `<p>Si vous avez la tête qui tourne ou des picotements, arrêtez et respirez normalement un moment. Il s'agit d'une respiration lente, et non d'une respiration rapide ou forcée. Si vous avez une maladie du cœur ou des poumons, demandez d'abord l'avis de votre médecin.</p>`,
      },
    ],
    faq: [
      { q: "Combien de soupirs cycliques faut-il faire ?", a: "Pour un soulagement rapide, un à trois. En pratique quotidienne, environ cinq minutes." },
      { q: "Le soupir cyclique est-il meilleur que la respiration carrée ?", a: "Dans un essai, il a amélioré l'humeur un peu plus. Les deux sont des choix raisonnables ; utilisez celui qui vous semble le plus confortable." },
      { q: "Pourquoi deux inspirations ?", a: "La seconde inspiration, plus courte, remplit complètement les poumons, ce qui prépare une expiration plus longue et plus complète." },
    ],
    sources: ["balban", "fincham"],
  },

  "5-4-3-2-1-grounding": {
    metaTitle: "Technique d'ancrage 5-4-3-2-1 : étapes et guide gratuit",
    description:
      "La technique 5-4-3-2-1 fait appel à vos cinq sens pour vous ramener au présent quand l'anxiété ou la panique monte. Étapes claires et version guidée gratuite.",
    h1: "La technique d'ancrage 5-4-3-2-1",
    lead: "Quand l'anxiété vous enferme dans vos pensées, vos sens peuvent vous ramener dans la pièce. La technique 5-4-3-2-1 d'ancrage dans le présent vous donne un ordre simple à suivre.",
    start: "grounding",
    startLabel: "Lancer l'ancrage 5-4-3-2-1 guidé",
    sections: [
      {
        h: "Les étapes",
        html: `<p>Allez-y lentement. Dites chaque chose à voix haute ou dans votre tête.</p>
<ol>
<li><strong>Cinq choses que vous voyez.</strong> Les couleurs, les formes, la lumière et l'ombre.</li>
<li><strong>Quatre choses que vous sentez sur votre corps.</strong> Vos pieds dans vos chaussures, la chaise sous vous, l'air sur votre peau.</li>
<li><strong>Trois choses que vous entendez.</strong> Les sons proches et les sons lointains.</li>
<li><strong>Deux choses dont vous sentez l'odeur.</strong> Ou deux odeurs que vous aimez, s'il n'y a rien dans l'air.</li>
<li><strong>Une chose dont vous sentez le goût.</strong> Ou prenez une gorgée d'eau, lentement.</li>
</ol>
<p>Terminez par trois respirations lentes, en laissant chaque expiration durer longtemps.</p>`,
      },
      { h: "Un exemple, et quand l'utiliser", html: `<p>On l'appelle aussi technique 54321 ou exercice des cinq sens. Dans un bus, cela pourrait donner : « Je vois un manteau rouge, une fenêtre, un téléphone, une chaussure, un arbre. Je sens le siège, mon sac, ma manche, le sol. J'entends le moteur, une voix, une porte. Je sens une odeur de café et de pluie. J'ai un goût de menthe. »</p>
<ul>
<li><strong>Pendant la panique :</strong> commencez par une longue expiration, puis les cinq choses que vous voyez. Voir <a href="../panic-attack-grounding/">que faire pendant une crise de panique</a>.</li>
<li><strong>Au lit :</strong> utilisez le toucher et l'ouïe plus que la vue. Voir <a href="../anxiety-at-night/">l'anxiété la nuit</a>.</li>
<li><strong>Au travail ou en cours :</strong> faites-le en silence. Personne n'a besoin de le savoir.</li>
</ul>` },
      {
        h: "Pourquoi cela aide",
        html: `<p>L'anxiété et la panique tirent l'attention vers ce qui pourrait arriver ensuite. Nommer ce qui se trouve devant vous donne à votre attention une autre tâche, dans le présent, où les choses sont en général plus gérables qu'elles n'en ont l'air. Le décompte apporte juste assez de structure pour avoir un fil à suivre quand il est difficile de réfléchir.</p>`,
      },
      {
        h: "Une version guidée",
        html: `<p>Calmtide vous fait parcourir les cinq sens un par un, avec un cercle à toucher pour chaque chose que vous remarquez, puis rythme trois respirations lentes. Il vous demande aussi comment vous vous sentez avant et après, pour que vous puissiez voir si cela vous aide. Il est gratuit et fonctionne hors ligne, ce qui compte quand vous en avez besoin loin de chez vous.</p>`,
      },
      {
        h: "Les preuves sont-elles solides ?",
        html: `<p>L'ancrage est largement enseigné dans les soins tenant compte des traumatismes et dans des thérapies comme la thérapie comportementale dialectique (DBT), et il comporte très peu de risques. La séquence 5-4-3-2-1 elle-même n'a pas fait l'objet d'essais cliniques qui lui soient propres. Considérez-la comme une compétence utile pour les moments difficiles, et non comme un traitement.</p>`,
      },
      {
        h: "Conseils",
        html: `<ul>
<li>Entraînez-vous une ou deux fois quand vous êtes calme, pour que l'exercice vous soit familier quand vous en aurez besoin.</li>
<li>Si un sens est difficile à utiliser, passez-le. L'ordre est un repère, pas une règle.</li>
<li>Appuyer vos pieds contre le sol ou tenir quelque chose de froid ajoute un point d'ancrage physique fort.</li>
<li>Si vous avez souvent une impression d'irréalité ou d'être loin de tout, parlez-en à un médecin ou à un thérapeute.</li>
</ul>`,
      },
    ],
    faq: [
      { q: "Qu'est-ce que la règle 5-4-3-2-1 contre l'anxiété ?", a: "Nommez cinq choses que vous voyez, quatre que vous sentez sur votre corps, trois que vous entendez, deux dont vous sentez l'odeur et une dont vous sentez le goût, pour ramener votre attention au présent." },
      { q: "L'ancrage 5-4-3-2-1 fonctionne-t-il pour les crises de panique ?", a: "Beaucoup de personnes trouvent qu'il les aide à traverser une crise de panique. Il n'a pas été testé de manière formelle, et il fonctionne mieux associé à une respiration lente." },
      { q: "Les enfants peuvent-ils l'utiliser ?", a: "Oui. Il fonctionne bien sous forme de jeu : « trouve cinq choses bleues ». Un adulte doit rester auprès d'un enfant en détresse." },
    ],
    sources: ["fincham"],
  },

  "calm-place-exercise": {
    metaTitle: "Exercice du lieu calme (lieu sûr) : version guidée gratuite",
    description:
      "L'exercice du lieu calme, ou lieu sûr, crée une image mentale où revenir en cas d'anxiété. Étapes issues de la pratique EMDR et version guidée gratuite.",
    h1: "L'exercice du lieu calme",
    lead: "L'exercice du lieu calme, aussi appelé exercice du lieu sûr, construit une image mentale détaillée d'un endroit où vous vous sentez bien, afin de pouvoir y revenir quand vous avez besoin de retrouver votre stabilité.",
    start: "calm-place",
    startLabel: "Lancer l'exercice guidé du lieu calme",
    sections: [
      {
        h: "Les étapes",
        html: `<ol>
<li><strong>Choisissez un lieu</strong>, réel ou imaginaire, où vous vous sentez calme : une plage, une pièce, un sentier en forêt. Prenez un endroit auquel aucun souvenir difficile n'est attaché.</li>
<li><strong>Ajoutez les détails.</strong> Que voyez-vous ? Qu'entendez-vous ? Quelle est la température, la lumière, l'odeur de l'air ?</li>
<li><strong>Observez votre corps.</strong> Où le calme se manifeste-t-il ?</li>
<li><strong>Renforcez-le</strong> avec quelques séries lentes de stimulation gauche-droite : en suivant un point qui se déplace lentement, ou en tapotant vos genoux l'un après l'autre.</li>
<li><strong>Choisissez un mot repère</strong> qui va avec ce lieu, par exemple « paisible » ou « maison ».</li>
<li><strong>Entraînez-vous à le retrouver</strong> avec ce seul mot.</li>
</ol>`,
      },
      {
        h: "D'où vient cet exercice",
        html: `<p>C'est l'une des premières compétences enseignées en thérapie EMDR, pendant la phase de préparation, avant tout travail sur les souvenirs difficiles. Les thérapeutes l'enseignent pour que leurs patients disposent d'un moyen fiable de s'apaiser entre les séances. Vous n'avez pas besoin d'être en thérapie pour l'utiliser.</p>`,
      },
      {
        h: "Une version guidée",
        html: `<p>Calmtide vous accompagne à chaque étape, avec des pauses silencieuses pour l'imagerie et trois courtes séries d'un point qui se déplace lentement pour l'aider à s'installer. Il retient le nom de votre lieu et votre mot repère, et les réutilise dans les exercices suivants. Il est gratuit et privé : ce que vous écrivez reste sur votre propre appareil.</p>`,
      },
      {
        h: "Si le lieu ne vous semble pas calme",
        html: `<p>Certaines personnes constatent qu'un lieu « sûr » fait naître des sentiments mêlés, ou qu'aucun lieu ne leur semble sûr. C'est courant, et c'est la raison pour laquelle beaucoup de thérapeutes disent aujourd'hui « lieu calme ». Essayez une autre image, un lieu imaginaire, ou simplement une activité agréable. Si rien ne vous apaise, utilisez plutôt la respiration ou l'ancrage dans le présent, et envisagez d'en parler avec un thérapeute.</p>
<p><strong>Une seule règle :</strong> si quelque chose de bouleversant commence à remonter, arrêtez, ouvrez les yeux et regardez autour de vous dans la pièce.</p>`,
      },
      {
        h: "La partie gauche-droite est-elle importante ?",
        html: `<p>C'est la pratique habituelle, mais les preuves sont mitigées. Au moins une étude en laboratoire a mis en doute qu'elle ajoute grand-chose à l'imagerie. Si vous préférez, faites l'exercice avec l'imagerie et la respiration lente seulement.</p>`,
      },
    ],
    faq: [
      { q: "Le lieu calme est-il la même chose que l'exercice du lieu sûr ?", a: "Oui. Beaucoup de thérapeutes préfèrent « lieu calme », car tout le monde n'a pas un lieu qui lui semble totalement sûr." },
      { q: "À quelle fréquence faut-il s'entraîner ?", a: "Quelques minutes par jour pendant la première semaine rendent le lieu bien plus facile à retrouver en situation de stress." },
      { q: "Puis-je utiliser un lieu réel ?", a: "Oui, à condition qu'aucun souvenir difficile n'y soit attaché. Un lieu imaginaire fonctionne tout aussi bien." },
    ],
    sources: ["shapiro", "hornsveld"],
  },

  "container-exercise": {
    metaTitle: "Exercice du contenant : mettre ses soucis de côté (gratuit)",
    description:
      "Le contenant : une visualisation pour mettre de côté les soucis envahissants jusqu'à un meilleur moment. Étapes issues de l'EMDR et version guidée gratuite.",
    h1: "L'exercice du contenant",
    lead: "L'exercice du contenant est une façon de déposer pour un temps les soucis et les pensées envahissantes, afin qu'ils cessent d'interrompre votre journée ou de vous empêcher de dormir.",
    start: "container",
    startLabel: "Lancer l'exercice guidé du contenant",
    sections: [
      {
        h: "Les étapes",
        html: `<ol>
<li><strong>Imaginez un contenant</strong> assez solide pour contenir tout ce qui vous tracasse : un coffre-fort, une malle, un conteneur maritime, un bocal au couvercle bien serré.</li>
<li><strong>Sécurisez-le.</strong> Décidez de quoi il est fait et comment il se verrouille. Personne d'autre que vous ne peut l'ouvrir.</li>
<li><strong>Laissez les choses y entrer.</strong> Sans regarder de près aucune d'entre elles, laissez les soucis, les images et les listes de choses à faire glisser à l'intérieur, comme de la fumée, du sable ou des feuilles de papier.</li>
<li><strong>Fermez-le et verrouillez-le.</strong></li>
<li><strong>Vérifiez qu'il est bien étanche.</strong> Si quelque chose s'échappe, renforcez-le : des parois plus épaisses, un verrou de plus, ou envoyez-le quelque part très loin.</li>
<li><strong>Observez l'espace qui s'est libéré</strong> dans votre esprit et dans votre corps.</li>
</ol>`,
      },
      {
        h: "À quoi il sert",
        html: `<p>Le contenant ne sert pas à repousser les choses pour de bon. Il sert à choisir le moment où vous vous en occuperez. On l'utilise au coucher, entre deux séances de thérapie, ou avant quelque chose qui demande toute son attention.</p>`,
      },
      {
        h: "Une version guidée",
        html: `<p>Calmtide vous guide à chaque étape avec des pauses silencieuses et minutées, puis associe la sensation de légèreté qui suit à deux courtes séries de mouvement lent gauche-droite. Il retient votre contenant, pour que vous puissiez y aller directement la prochaine fois. Il est gratuit et privé.</p>`,
      },
      {
        h: "D'où vient cet exercice",
        html: `<p>Les thérapeutes enseignent le contenant pendant la phase de préparation de l'EMDR et dans d'autres approches tenant compte des traumatismes, comme moyen de clore une séance en sécurité. Il est utilisé en clinique depuis de nombreuses années, mais il n'a pas été testé seul dans des essais.</p>`,
      },
      {
        h: "Conseils",
        html: `<ul>
<li>Donnez à votre contenant autant de détails que vous le souhaitez. Plus il vous semble réel, mieux il retient.</li>
<li>Si le même souci s'échappe sans cesse, il a peut-être besoin d'attention : notez-le et décidez quand vous vous en occuperez.</li>
<li>Ce que vous avez rangé gagne à être rouvert avec un soutien, surtout si c'est lié à un traumatisme.</li>
</ul>`,
      },
    ],
    faq: [
      { q: "L'exercice du contenant est-il une forme d'évitement ?", a: "Non. Éviter, c'est ne jamais faire face à quelque chose. Le contenant reporte ce face-à-face à un moment et à un endroit où vous pourrez l'affronter correctement." },
      { q: "Et si j'ai du mal à visualiser ?", a: "Utilisez plutôt des mots ou un geste concret : écrivez vos soucis sur du papier et mettez-les dans une vraie boîte ou un vrai tiroir." },
      { q: "Quand dois-je ouvrir le contenant ?", a: "À un moment que vous choisissez, quand vous vous sentez stable, et idéalement avec un thérapeute si le contenu est douloureux." },
    ],
    sources: ["shapiro"],
  },

  "calming-exercises-for-anxiety": {
    metaTitle: "Comment calmer l'anxiété : 9 exercices à faire maintenant",
    description:
      "Neuf exercices pour calmer anxiété et stress, de la respiration lente à l'ancrage et au câlin du papillon, avec l'usage idéal de chacun. Gratuits et guidés.",
    h1: "Exercices pour calmer l'anxiété",
    lead: "Quand l'anxiété ou le stress monte, quelques minutes du bon exercice peuvent le faire redescendre. En voici neuf, avec ce pour quoi chacun convient le mieux. Tous sont gratuits et guidés dans Calmtide.",
    start: "breath-sigh",
    startLabel: "Commencer par cinq minutes de respiration lente",
    sections: [
      {
        h: "En cas de pic soudain",
        html: `<ul>
<li><strong><a href="../panic-attack-grounding/">L'ancrage dans le présent pendant une crise de panique</a>.</strong> De longues expirations et l'attention portée sur la pièce.</li>
<li><strong><a href="../5-4-3-2-1-grounding/">L'ancrage 5-4-3-2-1</a>.</strong> Servez-vous de vos cinq sens pour revenir au présent.</li>
<li><strong><a href="../cyclic-sighing/">Le soupir cyclique</a>.</strong> Deux inspirations, une longue expiration. Le rythme respiratoire le plus rapide à apprendre.</li>
</ul>`,
      },
      {
        h: "Pour les tensions du quotidien",
        html: `<ul>
<li><strong><a href="../butterfly-hug/">Le câlin du papillon</a>.</strong> De lents tapotements alternés sur la poitrine. Aucun écran nécessaire.</li>
<li><strong><a href="../box-breathing/">La respiration carrée</a>.</strong> Quatre temps égaux, pour stabiliser l'attention.</li>
<li><strong><a href="../light-stream-exercise/">Le faisceau de lumière</a>.</strong> Pour les tensions logées dans le corps.</li>
</ul>`,
      },
      {
        h: "Pour les soucis et les difficultés de sommeil",
        html: `<ul>
<li><strong><a href="../anxiety-at-night/">L'anxiété la nuit</a>.</strong> Que faire quand des pensées qui s'emballent vous empêchent de dormir.</li>
<li><strong><a href="../container-exercise/">Le contenant</a>.</strong> Mettez vos soucis de côté jusqu'à un meilleur moment.</li>
<li><strong><a href="../4-7-8-breathing/">La respiration 4-7-8</a>.</strong> Un rythme lent pour se détendre au coucher.</li>
<li><strong><a href="../calm-place-exercise/">Le lieu calme</a>.</strong> Un lieu mental où revenir.</li>
</ul>`,
      },
      {
        h: "Lesquels s'appuient sur les meilleures preuves ?",
        html: `<p>La respiration lente est la mieux étayée. Une méta-analyse d'essais randomisés de 2023 a montré que les pratiques respiratoires réduisent le stress et, de façon modeste, l'anxiété, et un essai de 2023 a montré que cinq minutes par jour amélioraient l'humeur sur un mois. L'ancrage et les exercices d'imagerie sont largement enseignés et présentent peu de risques, avec moins de recherche formelle à l'appui. L'exercice le plus utile est celui que vous ferez vraiment : essayez-en quelques-uns et gardez ce qui fonctionne.</p>`,
      },
      {
        h: "Quand les exercices ne suffisent pas",
        html: `<p>Ce sont des compétences pour les moments difficiles, et non un traitement d'un trouble anxieux. Si l'anxiété revient sans cesse, vous empêche de faire des choses ordinaires ou s'accompagne de crises de panique, consultez un médecin ou un professionnel de la santé mentale agréé. Si vous êtes en danger ou si vous pensez à mettre fin à vos jours, appelez dès maintenant le numéro d'urgence local.</p>`,
      },
    ],
    faq: [
      { q: "Quel est le moyen le plus rapide de calmer l'anxiété ?", a: "Allongez votre expiration. Un à trois soupirs lents, avec une expiration deux fois plus longue que l'inspiration, agissent en moins d'une minute chez beaucoup de personnes." },
      { q: "À quelle fréquence faut-il s'entraîner ?", a: "Quelques minutes par jour développent cette compétence, pour qu'elle soit disponible quand vous en avez besoin. Les essais sur la pratique respiratoire utilisaient cinq minutes par jour." },
      { q: "Ces exercices sont-ils gratuits ?", a: "Oui. Calmtide est gratuit pour tout le monde, sans compte, sans abonnement et sans publicité." },
    ],
    sources: ["fincham", "balban", "shapiro"],
  },

  "panic-attack-grounding": {
    metaTitle: "Comment arrêter une crise de panique : que faire tout de suite",
    description:
      "Crise de panique : ralentissez l'expiration et ramenez l'attention dans la pièce. Étapes simples, quand demander une aide médicale, et exercice guidé gratuit.",
    h1: "Crise de panique : que faire tout de suite",
    lead: "Une crise de panique est une vague soudaine de peur intense, accompagnée de symptômes physiques marqués. Elle est effrayante, et elle passe. Ces étapes peuvent vous aider à la traverser.",
    start: "grounding",
    startLabel: "Lancer l'ancrage guidé maintenant",
    sections: [
      {
        h: "D'abord, tout de suite",
        html: `<ol>
<li><strong>Expirez lentement.</strong> Faites durer l'expiration plus longtemps que l'inspiration. N'essayez pas de prendre de grandes inspirations.</li>
<li><strong>Appuyez vos pieds contre le sol.</strong> Sentez le sol ou la chaise qui vous soutient.</li>
<li><strong>Nommez ce que vous voyez.</strong> Cinq choses devant vous, à voix haute si vous le pouvez.</li>
<li><strong>Rappelez-vous :</strong> c'est de la panique, elle atteint un pic puis elle passe, en général en quelques minutes.</li>
<li><strong>Restez où vous êtes si l'endroit est sûr.</strong> Laissez passer la vague avant de continuer.</li>
</ol>
<p>Si la panique vous a réveillé pendant la nuit, voir aussi <a href="../anxiety-at-night/">l'anxiété la nuit</a>.</p>`,
      },
      {
        h: "Quand demander une aide médicale",
        html: `<p>Les symptômes de la panique peuvent ressembler à d'autres problèmes. <strong>Appelez le numéro d'urgence local</strong> en cas de douleur ou d'oppression dans la poitrine, de douleur qui s'étend au bras ou à la mâchoire, d'évanouissement ou de difficulté à respirer qui ne s'atténue pas, ou s'il s'agit de votre premier épisode et que vous ne savez pas bien ce que c'est. Il est toujours raisonnable de se faire examiner.</p>`,
      },
      {
        h: "Ce qu'est une crise de panique",
        html: `<p>C'est le système d'alarme du corps qui se déclenche alors qu'il n'y a pas de danger immédiat. Les symptômes courants sont un cœur qui s'emballe, un essoufflement, une oppression dans la poitrine, des vertiges, des tremblements, des sueurs, des picotements, et une impression d'irréalité ou de perte de contrôle. Les symptômes atteignent en général leur pic en une dizaine de minutes, puis s'estompent et laissent place à de la fatigue.</p>`,
      },
      {
        h: "Un exercice guidé",
        html: `<p>L'exercice d'ancrage dans le présent de Calmtide vous fait parcourir vos cinq sens un par un, puis rythme trois respirations lentes. Son écran « Arrêter et m'ancrer » offre la même aide à tout moment, avec un cercle de respiration à suivre. Il est gratuit et fonctionne hors ligne : il est donc là quand vous en avez besoin.</p>`,
      },
      {
        h: "Entre les crises",
        html: `<ul>
<li>Pratiquez la respiration lente quelques minutes par jour, pour qu'elle vous soit familière quand la panique arrive.</li>
<li>Réduisez la caféine si vous remarquez qu'elle déclenche des crises.</li>
<li>Les crises de panique récurrentes se traitent très bien. La thérapie cognitivo-comportementale est celle qui s'appuie sur les preuves les plus solides. Consultez un médecin ou un professionnel de la santé mentale agréé.</li>
</ul>`,
      },
    ],
    faq: [
      { q: "Combien de temps dure une crise de panique ?", a: "La plupart atteignent leur pic en une dizaine de minutes et s'apaisent dans les minutes qui suivent, même si un peu de fatigue et de malaise peut persister." },
      { q: "Une crise de panique peut-elle faire du mal ?", a: "Une crise de panique en elle-même n'est pas dangereuse, même si elle en donne l'impression. Si vous avez un doute sur le fait que ce soit de la panique, ou si vous avez une douleur dans la poitrine, demandez une aide médicale." },
      { q: "Faut-il respirer dans un sac en papier ?", a: "Non. Ce n'est plus recommandé. Ralentissez plutôt votre respiration en allongeant l'expiration." },
    ],
    sources: ["fincham", "balban"],
  },

  "4-7-8-breathing": {
    metaTitle: "Respiration 4-7-8 : comment la pratiquer, avec guide gratuit",
    description:
      "La respiration 4-7-8 : inspirer sur quatre, retenir sur sept, expirer sur huit. Étapes, ce qu'on en sait, qui doit l'éviter, et un guide de respiration gratuit.",
    h1: "Respiration 4-7-8 : comment la pratiquer",
    lead: "La respiration 4-7-8 est un rythme lent, avec une longue rétention et une expiration encore plus longue : inspirez sur quatre temps, retenez sur sept, expirez sur huit. Beaucoup de personnes l'utilisent pour se détendre avant de dormir.",
    start: "breath-478",
    startLabel: "Lancer le guide de respiration 4-7-8",
    sections: [
      {
        h: "Les étapes",
        html: `<ol>
<li><strong>Inspirez</strong> doucement par le nez en comptant jusqu'à quatre.</li>
<li><strong>Retenez</strong> votre souffle en comptant jusqu'à sept. Restez souple, sans forcer.</li>
<li><strong>Expirez</strong> lentement par la bouche en comptant jusqu'à huit.</li>
<li><strong>Répétez pendant quatre cycles.</strong> Cela prend un peu plus d'une minute.</li>
</ol>
<p>Les chiffres comptent moins que le rapport entre eux. Si sept et huit vous semblent trop longs, comptez plus vite et gardez les mêmes proportions.</p>`,
      },
      {
        h: "Suivre un guide de respiration",
        html: `<p>Calmtide affiche un cercle qui se remplit quand vous inspirez, reste plein pendant que vous retenez votre souffle et se vide lentement quand vous expirez, avec les secondes comptées pour vous et un son doux à chaque changement. L'exercice dure quatre cycles et peut être répété. Il est gratuit, sans compte.</p>`,
      },
      {
        h: "Ce que l'on en sait",
        html: `<p>Ce rythme a été popularisé par le médecin Andrew Weil et vient de la respiration yogique. Il a été bien moins étudié que sa popularité ne le laisse penser. Ce qui s'appuie sur des preuves raisonnables, c'est la respiration lente en général : une méta-analyse d'essais randomisés de 2023 a montré que les pratiques respiratoires réduisent le stress et, de façon modeste, l'anxiété. Une longue expiration, que comporte la respiration 4-7-8, est le point commun des rythmes qui apaisent le plus vite.</p>`,
      },
      {
        h: "Qui doit l'éviter",
        html: `<ul>
<li>Si vous êtes enceinte, ou si vous avez une maladie du cœur ou des poumons, évitez les rétentions du souffle, sauf accord de votre médecin.</li>
<li>Si vous ressentez des vertiges, des picotements ou un essoufflement, arrêtez et respirez normalement.</li>
<li>Si retenir votre souffle augmente votre anxiété, utilisez un rythme sans rétention, comme le soupir cyclique ou quatre temps d'inspiration pour six d'expiration.</li>
</ul>`,
      },
      {
        h: "Quand l'utiliser",
        html: `<p>Au coucher, après un réveil nocturne, ou quand vous avez une minute pour ralentir. Elle n'est pas bien adaptée aux premiers instants d'une crise de panique, où une longue rétention peut sembler trop difficile ; commencez plutôt par des expirations lentes et de l'ancrage dans le présent. Si c'est l'inquiétude qui vous tient éveillé, voir <a href="../anxiety-at-night/">comment calmer l'anxiété la nuit</a>.</p>`,
      },
    ],
    faq: [
      { q: "Combien de cycles de respiration 4-7-8 faut-il faire ?", a: "Commencez par quatre cycles. Après quelques semaines de pratique, certaines personnes vont jusqu'à huit." },
      { q: "La respiration 4-7-8 aide-t-elle à dormir ?", a: "Beaucoup de personnes trouvent qu'elle les aide à s'apaiser. Elle n'a pas été bien testée comme traitement du sommeil : considérez-la donc comme une habitude de détente." },
      { q: "La respiration 4-7-8 est-elle sans danger ?", a: "Pour la plupart des adultes en bonne santé, oui. Évitez les rétentions du souffle pendant la grossesse ou en cas de maladie du cœur ou des poumons, sauf accord de votre médecin, et arrêtez si vous avez des vertiges." },
    ],
    sources: ["fincham", "balban"],
  },

  "light-stream-exercise": {
    metaTitle: "Faisceau de lumière : relaxation guidée gratuite issue de l'EMDR",
    description:
      "Le faisceau de lumière utilise l'image d'une lumière réparatrice pour soulager les tensions du corps. Étapes issues de l'EMDR et version guidée gratuite.",
    h1: "L'exercice du faisceau de lumière",
    lead: "Le faisceau de lumière est une visualisation guidée pour les tensions physiques : un nœud à l'estomac, une poitrine serrée, une mâchoire crispée. Vous imaginez une lumière apaisante qui traverse l'endroit tendu.",
    start: "light-stream",
    startLabel: "Lancer le faisceau de lumière guidé",
    sections: [
      {
        h: "Les étapes",
        html: `<ol>
<li><strong>Trouvez la tension.</strong> Parcourez votre corps et repérez l'endroit où le malaise est le plus fort.</li>
<li><strong>Décrivez-la.</strong> Si elle avait une forme, laquelle serait-ce ? Une taille, une couleur, une température, une texture ?</li>
<li><strong>Choisissez une couleur</strong> que vous associez au calme ou à la guérison.</li>
<li><strong>Imaginez une lumière de cette couleur</strong> qui entre par le sommet de votre tête. Sa source est inépuisable.</li>
<li><strong>Dirigez la lumière vers la forme.</strong> Laissez-la couler à l'intérieur et tout autour. Observez ce qui arrive à sa taille et à sa couleur.</li>
<li><strong>Laissez la lumière remplir tout votre corps</strong>, de la tête jusqu'aux pieds.</li>
</ol>`,
      },
      {
        h: "Pourquoi cela fonctionne pour certaines personnes",
        html: `<p>Décrire une sensation comme une forme met un peu de distance entre elle et vous : vous l'observez, elle ne vous emporte pas. L'imagerie donne ensuite à votre attention quelque chose d'apaisant sur quoi se poser. Vous décrivez seulement une sensation du corps ; il n'est pas nécessaire de réfléchir à la raison de sa présence.</p>`,
      },
      {
        h: "Une version guidée",
        html: `<p>Calmtide vous guide à chaque étape avec des pauses minutées et sans hâte, et une cloche douce quand il est temps de passer à la suite, puis associe la sensation de soulagement à deux courtes séries de mouvement lent gauche-droite. Il est gratuit et privé.</p>`,
      },
      {
        h: "D'où vient cet exercice",
        html: `<p>Le faisceau de lumière est enseigné pendant la phase de préparation de la thérapie EMDR et sert souvent à clore une séance dans le calme. Il est utilisé depuis longtemps en clinique, mais il n'a pas été testé seul dans des essais. Si la visualisation vous est difficile, la respiration lente ou le câlin du papillon vous conviendront peut-être mieux.</p>
<p><strong>Une seule règle :</strong> si quelque chose de bouleversant remonte, arrêtez, ouvrez les yeux et regardez autour de vous dans la pièce.</p>`,
      },
    ],
    faq: [
      { q: "Et si la tension ne change pas ?", a: "C'est courant au début. Restez un peu plus longtemps avec la lumière, ou passez à la respiration lente. Une douleur persistante doit être examinée par un médecin." },
      { q: "Combien de temps dure le faisceau de lumière ?", a: "Environ cinq minutes. Une fois que vous le connaissez, il peut être ramené à une ou deux minutes." },
      { q: "Faut-il croire en quelque chose pour que cela fonctionne ?", a: "Non. C'est un exercice d'imagerie pour diriger l'attention, qui ne demande aucune croyance." },
    ],
    sources: ["shapiro"],
  },

  "emdr-resourcing": {
    metaTitle: "Renforcement des ressources EMDR : principe et exercice gratuit",
    description:
      "En EMDR, le renforcement des ressources consolide le calme, le courage ou le sentiment de soutien avant tout travail sur le trauma. Méthode et exercice gratuit.",
    h1: "Renforcement des ressources en EMDR : construire ses ressources intérieures",
    lead: "En EMDR, le renforcement des ressources consiste à consolider délibérément des états intérieurs aidants, comme le calme, le courage ou le sentiment d'être soutenu, afin d'avoir quelque chose de stable sur quoi vous appuyer.",
    start: "inner-strength",
    startLabel: "Lancer l'exercice de la force intérieure",
    sections: [
      {
        h: "Ce qu'est une ressource",
        html: `<ul>
<li><strong>Un souvenir</strong> d'un moment où vous vous sentiez capable, calme, ou où l'on prenait soin de vous.</li>
<li><strong>Une personne ou une figure</strong>, réelle ou imaginaire, qui porte une qualité dont vous avez besoin : quelqu'un de protecteur, de sage ou de bienveillant.</li>
<li><strong>Un lieu</strong> où vous vous sentez bien.</li>
<li><strong>Un symbole ou une image</strong> qui représente la force à vos yeux.</li>
</ul>`,
      },
      {
        h: "Comment cela se pratique",
        html: `<ol>
<li>Choisissez une qualité qui vous aiderait maintenant.</li>
<li>Trouvez un souvenir, une personne ou une image qui la porte.</li>
<li>Faites venir cette ressource à l'esprit en détail et observez où vous la ressentez dans votre corps.</li>
<li>Renforcez-la avec quelques séries lentes et courtes de stimulation gauche-droite.</li>
<li>Donnez-lui un mot repère.</li>
<li>Imaginez-vous en train de l'emporter dans un moment ordinaire des jours à venir.</li>
</ol>
<p>Les thérapeutes appellent la version plus complète « Resource Development and Installation » (développement et installation de ressources).</p>`,
      },
      {
        h: "Pourquoi les thérapeutes l'utilisent",
        html: `<p>Avant de travailler sur des souvenirs difficiles, un thérapeute EMDR s'assure que la personne sait s'apaiser par elle-même et dispose d'assez de stabilité sur laquelle s'appuyer. Pour les personnes qui ont une longue histoire de stress ou de traumatisme, cette préparation peut prendre plusieurs séances, et elle est utile en elle-même.</p>`,
      },
      {
        h: "Un exercice gratuit",
        html: `<p>L'exercice de la force intérieure de Calmtide suit ces étapes : vous nommez une qualité, vous retrouvez d'où elle vient, vous la renforcez avec des séries lentes, et vous vous exercez à l'emporter avec vous. L'exercice du lieu calme est une autre ressource du même type. Les deux sont gratuits.</p>
<p><strong>Une seule règle :</strong> tenez-vous-en à des éléments positifs. Si le souvenir devient difficile, arrêtez et choisissez-en un autre.</p>`,
      },
      {
        h: "Les preuves sont-elles solides ?",
        html: `<p>Le renforcement des ressources est une pratique standard en EMDR, très appréciée des cliniciens. La recherche est plus mince : elle repose surtout sur l'expérience clinique, et au moins une étude en laboratoire a mis en doute que la stimulation gauche-droite ajoute quelque chose à l'imagerie positive. L'imagerie elle-même fait une grande partie du travail.</p>`,
      },
    ],
    faq: [
      { q: "Puis-je pratiquer le renforcement des ressources par moi-même ?", a: "Oui. Contrairement au traitement du traumatisme, le renforcement des ressources n'utilise que des éléments positifs et se pratique couramment à la maison." },
      { q: "Pourquoi une stimulation lente pour le renforcement des ressources ?", a: "Les séries lentes et courtes servent à renforcer un état agréable. Les séries rapides et longues servent à retraiter des souvenirs en thérapie." },
      { q: "Et si je ne trouve aucun bon souvenir ?", a: "Prenez une personne que vous admirez, un personnage d'une histoire, ou un animal ou un lieu qui porte cette qualité. Il n'est pas nécessaire que ce soit votre propre souvenir." },
    ],
    sources: ["shapiro", "hornsveld"],
  },

  "find-emdr-therapist": {
    metaTitle: "Trouver un thérapeute EMDR près de chez vous : quoi vérifier",
    description:
      "Où chercher un thérapeute EMDR qualifié, ce que signifient les niveaux de formation, les questions à poser, le coût possible, et que faire en attendant.",
    h1: "Comment trouver un thérapeute EMDR",
    lead: "L'EMDR se pratique avec un thérapeute formé. Voici où chercher, comment reconnaître une formation sérieuse, et ce que vous pouvez faire pour vous-même en attendant une première séance.",
    start: "calm-place",
    startLabel: "Essayer un exercice apaisant en attendant",
    sections: [
      {
        h: "Où chercher",
        html: `<p>Les listes les plus fiables sont tenues par les associations professionnelles d'EMDR. Chacune permet de chercher par ville ou par code postal, et ne répertorie que les thérapeutes qui ont suivi une formation approuvée.</p>
<ul>
<li><strong>États-Unis :</strong> l'EMDR International Association (EMDRIA) tient un annuaire « Find an EMDR Therapist » sur <a href="https://www.emdria.org/" rel="noopener">emdria.org</a>.</li>
<li><strong>Royaume-Uni et Irlande :</strong> l'EMDR Association UK propose une recherche « Find a therapist » sur <a href="https://emdrassociation.org.uk/" rel="noopener">emdrassociation.org.uk</a>.</li>
<li><strong>Reste de l'Europe :</strong> <a href="https://emdr-europe.org/" rel="noopener">EMDR Europe</a> renvoie vers l'association nationale de chaque pays membre.</li>
<li><strong>Canada et Australie :</strong> EMDR Canada et l'EMDR Association of Australia tiennent leurs propres annuaires.</li>
<li><strong>Ailleurs :</strong> cherchez l'association nationale d'EMDR de votre pays, ou demandez à votre médecin de vous orienter. Beaucoup de thérapeutes travaillent désormais aussi en ligne, à l'échelle de tout un pays.</li>
</ul>
<p>Les annuaires généralistes de thérapeutes et les listes des assurances permettent aussi de filtrer par « EMDR », mais n'importe qui peut cocher cette case. Vérifiez vous-même la formation, comme indiqué ci-dessous.</p>`,
      },
      {
        h: "Ce que signifient les niveaux de formation",
        html: `<p>L'EMDR est une méthode spécialisée que des professionnels de la santé mentale agréés apprennent après leur diplôme. Les titres varient selon les pays, mais il y a en général trois niveaux :</p>
<ul>
<li><strong>Formé à l'EMDR.</strong> A suivi une formation de base approuvée, qui comprend une pratique supervisée. C'est le minimum à rechercher.</li>
<li><strong>Certifié ou accrédité.</strong> A ensuite traité de nombreux patients sous la supervision d'un clinicien expérimenté. Aux États-Unis, c'est « EMDRIA Certified Therapist » ; en Europe, « EMDR Europe Accredited Practitioner ».</li>
<li><strong>Consultant.</strong> Supervise et forme d'autres thérapeutes EMDR.</li>
</ul>
<p>Un stage d'un week-end ou un certificat en ligne qui n'est pas approuvé par l'une de ces associations, ce n'est pas la même chose. Vous pouvez tout à fait demander à un thérapeute où il s'est formé et vérifier par vous-même.</p>`,
      },
      {
        h: "Les questions à poser",
        html: `<ul>
<li>Où avez-vous suivi votre formation EMDR, et est-elle approuvée par l'association nationale ?</li>
<li>À quelle fréquence utilisez-vous l'EMDR, et pour des problèmes comme le mien ?</li>
<li>Comment allez-vous me préparer avant que nous travaillions sur des souvenirs difficiles ?</li>
<li>Que se passe-t-il si l'émotion me submerge pendant les séances ou entre elles ?</li>
<li>De combien de séances les personnes ayant le même type de difficulté que moi ont-elles besoin en général ?</li>
</ul>
<p>Un bon thérapeute EMDR consacre les premières séances à votre histoire et à la préparation, vous apprend des moyens de vous stabiliser, et ne se précipite pas vers le souvenir le plus difficile.</p>`,
      },
      {
        h: "Coût, assurance et attente",
        html: `<p>Les prix varient beaucoup selon les pays et les thérapeutes : renseignez-vous avant de prendre rendez-vous. Quelques pistes qui peuvent réduire le coût : les services publics de santé (par exemple, au Royaume-Uni, le NHS propose l'EMDR pour le stress post-traumatique, en général après un délai d'attente), une assurance santé qui couvre la psychothérapie, des centres pratiquant des tarifs adaptés aux revenus, et des cliniques universitaires ou de formation où des stagiaires supervisés reçoivent des patients à moindre coût.</p>
<p>Les listes d'attente sont fréquentes. Si vous êtes en crise, n'attendez pas un rendez-vous d'EMDR : contactez votre médecin, une ligne d'écoute de crise ou le numéro d'urgence local.</p>`,
      },
      {
        h: "En attendant",
        html: `<p>La première phase de l'EMDR est la préparation : apprendre à calmer son corps et son esprit. Vous pouvez pratiquer ces compétences par vous-même sans danger, et arriver en les ayant déjà acquises peut rendre la thérapie plus fluide.</p>
<p>Calmtide les enseigne gratuitement : l'<a href="../calm-place-exercise/">exercice du lieu calme</a>, le <a href="../butterfly-hug/">câlin du papillon</a>, l'<a href="../container-exercise/">exercice du contenant</a> et la <a href="../breathing-exercises-for-anxiety/">respiration</a> lente. Il ne vous demande jamais de faire remonter un souvenir douloureux ; cette partie se fait avec votre thérapeute.</p>`,
      },
    ],
    faq: [
      { q: "La thérapie EMDR en ligne est-elle aussi efficace qu'en présentiel ?", a: "Les études menées jusqu'ici suggèrent que l'EMDR par vidéo peut fonctionner, même si la recherche est moins abondante que pour la thérapie en présentiel. Beaucoup de thérapeutes accrédités la proposent désormais. Demandez comment ils adaptent la stimulation gauche-droite à un écran." },
      { q: "Ai-je besoin d'un diagnostic ou d'une orientation par un médecin ?", a: "Cela dépend du pays et de qui paie. Les thérapeutes du secteur privé acceptent généralement les personnes directement. Les services publics et les assureurs demandent souvent une orientation par un médecin." },
      { q: "Calmtide peut-il remplacer un thérapeute EMDR ?", a: "Non. Calmtide propose uniquement les exercices d'apaisement et de préparation. Le travail sur les souvenirs douloureux doit se faire avec un thérapeute formé." },
    ],
    sources: ["shapiro", "who", "nice"],
  },
};
