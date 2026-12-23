import type { GuidePage } from './guides';

/**
 * French guide pages, part 3. Same slugs, buttons and sources as the English guides in guides.ts.
 * Health content: keep every claim as cautious as the English and to what the listed sources support.
 */

export const GUIDE_PAGES_FR_3: Record<string, GuidePage> = {
  "breathing-exercises-for-anxiety": {
    metaTitle: "Exercices de respiration contre l'anxiété : 5 à essayer",
    description: "Cinq exercices de respiration lente contre l'anxiété et le stress : comment les faire, lequel choisir, et un minuteur gratuit qui rythme votre souffle.",
    h1: "Exercices de respiration contre l'anxiété",
    lead: "La respiration lente est l'une des rares méthodes d'apaisement que l'on peut utiliser partout, en une minute, sans que personne ne le remarque. Voici cinq exercices, la manière de faire chacun d'eux et comment choisir.",
    start: "breath-coherent",
    startLabel: "Commencer une séance de respiration de cinq minutes",
    sections: [
      { h: "Pourquoi la respiration lente aide", html: `<p>Quand l'anxiété monte, la respiration devient rapide et superficielle, ce qui maintient à son tour le corps en alerte. Ralentir le souffle, et surtout allonger l'expiration, produit l'effet inverse : le rythme cardiaque s'apaise et le corps bascule vers le repos.</p>
<p>Une analyse de 2023 portant sur des essais randomisés a montré que les pratiques respiratoires réduisaient le stress, avec des bénéfices plus modestes pour l'anxiété et la baisse de moral. C'est un outil utile, pas un remède.</p>` },
      { h: "Cinq exercices", html: `<ol>
<li><strong>Expiration plus longue.</strong> Inspirez par le nez en comptant jusqu'à quatre, expirez en comptant jusqu'à six. C'est le point de départ le plus simple. Le minuteur ci-dessus suit ce rythme.</li>
<li><strong>Respiration cohérente.</strong> Inspirez pendant environ cinq secondes et demie, expirez pendant la même durée, soit autour de cinq ou six respirations par minute. Régulière et facile à tenir pendant dix minutes.</li>
<li><strong><a href="../box-breathing/">Respiration carrée</a>.</strong> Inspirez sur quatre temps, retenez sur quatre, expirez sur quatre, retenez sur quatre. Compter donne de quoi s'occuper à un esprit agité.</li>
<li><strong><a href="../cyclic-sighing/">Soupir cyclique</a>.</strong> Deux inspirations par le nez, puis une longue expiration par la bouche. Dans un essai, cinq minutes par jour ont amélioré l'humeur davantage que la méditation de pleine conscience.</li>
<li><strong><a href="../4-7-8-breathing/">Respiration 4-7-8</a>.</strong> Inspirez sur quatre temps, retenez sur sept, expirez sur huit. Lente et propice à l'endormissement, bien adaptée au coucher ; laissez-la de côté si retenir votre souffle vous est désagréable.</li>
</ol>` },
      { h: "Lequel choisir", html: `<ul>
<li><strong>Anxiété sur le moment :</strong> expiration plus longue ou soupir cyclique. Pas de rétention du souffle, et cela s'apprend vite.</li>
<li><strong>Avant un moment stressant :</strong> respiration carrée, pour l'effet stabilisant du décompte.</li>
<li><strong>Une habitude quotidienne :</strong> respiration cohérente pendant cinq à dix minutes.</li>
<li><strong>Impossible de dormir :</strong> 4-7-8 ou expiration plus longue. Voir <a href="../anxiety-at-night/">l'anxiété la nuit</a>.</li>
</ul>
<p>Le meilleur exercice est celui que vous ferez vraiment. Essayez chacun pendant deux minutes et gardez celui qui vous paraît le plus facile.</p>` },
      { h: "Comment bien le faire", html: `<ul>
<li>Respirez doucement, pas profondément. De grandes respirations forcées peuvent donner des étourdissements et accentuer l'anxiété.</li>
<li>Laissez votre ventre bouger et gardez les épaules basses.</li>
<li>Inspirez par le nez quand vous le pouvez.</li>
<li>En cas de vertige ou de fourmillements, arrêtez-vous et respirez normalement pendant une minute.</li>
<li>Accordez-vous au moins deux minutes ; on sent rarement une différence dès les premières respirations.</li>
</ul>` },
    ],
    faq: [
      { q: "Combien de temps faut-il faire un exercice de respiration ?", a: "Deux minutes suffisent pour remarquer un changement. Cinq minutes par jour, c'est la durée utilisée dans plusieurs études." },
      { q: "Pourquoi ai-je la tête qui tourne pendant les exercices de respiration ?", a: "Le plus souvent parce que vous respirez trop profondément ou trop vite, ce qui fait baisser le dioxyde de carbone dans le sang. Respirez plus doucement et plus lentement, ou arrêtez-vous et respirez normalement." },
      { q: "Les exercices de respiration peuvent-ils arrêter une crise de panique ?", a: "Ils peuvent l'aider à passer plus facilement, surtout une expiration lente. En cas de forte panique, il est souvent plus facile de commencer par l'ancrage dans le présent, à l'aide de vos sens." },
    ],
    sources: ["fincham", "balban", "zaccaro"],
  },
  "grounding-techniques": {
    metaTitle: "Ancrage contre l'anxiété : 10 techniques pour revenir au présent",
    description: "Dix techniques d'ancrage contre l'anxiété, la panique et le trop-plein, avec vos sens, votre corps et votre attention. Comment faire et quand s'en servir.",
    h1: "Techniques d'ancrage contre l'anxiété",
    lead: "L'ancrage dans le présent consiste à détacher votre attention des pensées anxieuses pour la ramener à ce qui vous entoure, ici et maintenant. Ces dix techniques prennent une minute ou deux, et la plupart peuvent se pratiquer sans que personne ne le remarque.",
    start: "grounding",
    startLabel: "Commencer un exercice d'ancrage guidé",
    sections: [
      { h: "Avec vos sens", html: `<ol>
<li><strong><a href="../5-4-3-2-1-grounding/">5-4-3-2-1</a>.</strong> Nommez cinq choses que vous voyez, quatre que vous pouvez toucher, trois que vous entendez, deux que vous pouvez sentir et une que vous pouvez goûter.</li>
<li><strong>Eau froide.</strong> Passez vos mains sous l'eau froide, ou tenez un objet froid, et observez la sensation.</li>
<li><strong>Un objet.</strong> Prenez quelque chose près de vous et décrivez-le en détail : poids, texture, température, couleur.</li>
<li><strong>Couleurs.</strong> Trouvez dans la pièce cinq choses d'une même couleur, puis cinq d'une autre.</li>
</ol>` },
      { h: "Avec votre corps", html: `<ol start="5">
<li><strong>Pieds au sol.</strong> Appuyez vos deux pieds par terre et sentez le sol qui vous porte. Poussez votre dos contre le dossier de la chaise.</li>
<li><strong>Expiration lente.</strong> Inspirez sur quatre temps et expirez sur six, plusieurs fois.</li>
<li><strong><a href="../butterfly-hug/">Câlin du papillon</a>.</strong> Croisez les bras sur la poitrine et tapotez lentement, à gauche puis à droite.</li>
<li><strong>S'étirer ou marcher.</strong> Levez-vous, étirez les bras, ou faites quelques pas en sentant chaque pied se poser.</li>
</ol>` },
      { h: "Avec votre attention", html: `<ol start="9">
<li><strong>Où et quand.</strong> Dites-vous : mon nom, la date d'aujourd'hui, l'endroit où je suis, et que je suis en sécurité en ce moment.</li>
<li><strong>Catégories.</strong> Nommez autant d'animaux, de villes ou d'aliments que possible, ou comptez à rebours à partir de 100, de sept en sept.</li>
</ol>` },
      { h: "Quand utiliser l'ancrage", html: `<p>L'ancrage sert dans les moments où l'anxiété, la panique ou un souvenir prend le dessus et où vous vous sentez loin, comme irréel, ou submergé. Il ne résout pas le problème qui a tout déclenché. Il vous ramène à un état stable, pour que vous puissiez décider de la suite.</p>
<p>Les techniques qui conviennent varient d'une personne à l'autre. Essayez-en quelques-unes au calme, retenez-en deux qui fonctionnent pour vous et entraînez-vous, afin qu'elles soient prêtes quand vous en aurez besoin.</p>` },
      { h: "Si cela ne fonctionne pas", html: `<p>Gardez les yeux ouverts et restez sur une même technique pendant au moins une minute avant d'en changer. Dites les mots à voix haute si vous le pouvez. Si la détresse reste très forte, contactez une personne de confiance ou une ligne d'écoute ; si vous êtes en danger, appelez le numéro d'urgence de votre pays.</p>` },
    ],
    faq: [
      { q: "Quelle est la technique d'ancrage la plus rapide ?", a: "Appuyer vos pieds sur le sol et nommer cinq choses que vous voyez prend une vingtaine de secondes et ne demande aucun matériel." },
      { q: "L'ancrage, est-ce la même chose que la pleine conscience ?", a: "Les deux se recoupent. L'ancrage est un moyen court et pratique de retrouver votre stabilité dans un moment difficile. La pleine conscience est une pratique plus large de l'attention, généralement exercée de façon régulière." },
      { q: "L'ancrage aide-t-il en cas de flashbacks et de dissociation ?", a: "Il est largement enseigné pour les deux, comme moyen de renouer avec le présent. Si cela vous arrive souvent, un thérapeute formé au traumatisme peut vous aider à travailler sur la cause." },
    ],
    sources: ["najavits", "shapiro"],
  },
  "how-to-stop-overthinking": {
    metaTitle: "Comment arrêter de penser : 6 choses qui aident vraiment",
    description: "Six moyens concrets d'arrêter de trop penser et de ruminer : temps d'inquiétude, écriture, exercice du contenant, et que faire quand cela arrive la nuit.",
    h1: "Comment arrêter de trop penser",
    lead: "Trop penser ressemble à de la résolution de problèmes, mais on tourne en rond sur la même piste sans arriver nulle part. Vous ne pouvez pas ordonner à une pensée de s'arrêter. Vous pouvez donner à votre esprit quelque chose de mieux à faire.",
    start: "container",
    startLabel: "Commencer l'exercice guidé du contenant",
    sections: [
      { h: "Inquiétude ou résolution de problème ?", html: `<p>Posez-vous une question : <strong>y a-t-il quelque chose que je peux faire à ce sujet dans un jour ou deux ?</strong> Si oui, décidez de la prochaine petite étape et du moment où vous la ferez. C'est de la résolution de problème, et cela a une fin.</p>
<p>Si la réponse est non, parce qu'il s'agit du passé, de ce que pense quelqu'un d'autre ou de quelque chose qui n'arrivera peut-être jamais, réfléchir davantage n'aidera pas. Les six méthodes ci-dessous sont faites pour ce cas-là.</p>` },
      { h: "Six choses qui aident", html: `<ol>
<li><strong>Fixez un temps d'inquiétude.</strong> Choisissez quinze minutes par jour, à la même heure et au même endroit, pas à l'approche du coucher. Quand une inquiétude surgit en dehors de ce créneau, notez-la et dites-vous que vous y penserez à ce moment-là. Dans l'étude d'origine sur cette méthode, les personnes qui l'ont appliquée pendant quatre semaines passaient une moindre part de leur journée à s'inquiéter.</li>
<li><strong>Écrivez-la.</strong> Mettre la pensée sur papier la fait sortir de la boucle. Une ligne suffit.</li>
<li><strong>Mettez-la dans un contenant.</strong> Imaginez une boîte solide, déposez-y l'inquiétude et refermez-la jusqu'à un meilleur moment. L'<a href="../container-exercise/">exercice du contenant</a> vous guide pas à pas.</li>
<li><strong>Portez votre attention sur vos sens.</strong> Une minute d'<a href="../grounding-techniques/">ancrage dans le présent</a> casse la boucle, car on ne peut pas décrire la pièce et ressasser une inquiétude au même moment.</li>
<li><strong>Ralentissez votre respiration.</strong> Quelques longues expirations font baisser l'alarme du corps qui nourrit les pensées.</li>
<li><strong>Faites quelque chose d'absorbant.</strong> Une marche, une tâche manuelle, une conversation. Non pas pour éviter le problème, mais pour laisser la boucle retomber.</li>
</ol>` },
      { h: "Quand cela arrive la nuit", html: `<p>Les pensées paraissent plus grosses dans le noir, et l'esprit n'a rien d'autre à faire. Gardez du papier près du lit et notez la pensée. Si vous ne dormez toujours pas au bout d'une vingtaine de minutes, levez-vous, installez-vous dans un endroit peu éclairé et retournez au lit quand le sommeil vient. Pour aller plus loin : <a href="../anxiety-at-night/">l'anxiété la nuit</a>.</p>` },
      { h: "Quand demander de l'aide", html: `<p>Si l'inquiétude occupe une grande partie de la plupart de vos journées, qu'elle est difficile à maîtriser et qu'elle s'accompagne de tensions, d'un mauvais sommeil ou de difficultés de concentration depuis des mois, ce tableau porte un nom, l'anxiété généralisée, et il se soigne. Un médecin ou un thérapeute peut vous aider.</p>` },
    ],
    faq: [
      { q: "Pourquoi est-ce que je pense trop à tout ?", a: "Souvent parce que s'inquiéter donne l'impression de se préparer au danger, si bien que l'esprit y revient sans cesse. Le stress, la fatigue et l'incertitude renforcent le phénomène." },
      { q: "Puis-je simplement me dire d'arrêter d'y penser ?", a: "Chercher à repousser une pensée a tendance à la faire revenir. Il vaut mieux la reporter à un moment fixé, ou porter votre attention sur autre chose." },
      { q: "Trop penser, est-ce une maladie mentale ?", a: "Non, tout le monde le fait de temps en temps. Quand c'est constant et difficile à maîtriser, cela peut faire partie d'une anxiété ou d'une dépression, qu'un professionnel peut évaluer." },
    ],
    sources: ["borkovec", "shapiro"],
  },
  "anxiety-at-night": {
    metaTitle: "Anxiété la nuit : calmer les pensées qui s'emballent et dormir",
    description: "Pourquoi l'anxiété empire la nuit, que faire au lit quand vos pensées s'emballent, et les habitudes du soir qui aident. Avec un minuteur de respiration gratuit.",
    h1: "Anxiété la nuit : comment calmer les pensées qui s'emballent",
    lead: "C'est la nuit que l'anxiété se fait le plus entendre : la journée est finie, la chambre est silencieuse, et plus rien ne vient vous distraire. Voici quoi faire tout de suite, et quoi changer dans votre soirée.",
    start: "breath-478",
    startLabel: "Lancer le guide de respiration 4-7-8",
    sections: [
      { h: "Si vous ne dormez pas en ce moment", html: `<ol>
<li><strong>Ralentissez votre respiration.</strong> Utilisez le minuteur ci-dessus, ou inspirez sur quatre temps et expirez sur six. Restez dans la douceur.</li>
<li><strong>Notez la pensée.</strong> Une ligne sur un papier près du lit. Elle sera toujours là demain matin, et votre esprit peut donc cesser de la retenir.</li>
<li><strong>Cessez de regarder l'heure.</strong> Retournez le réveil. Compter les heures qui restent ajoute une deuxième inquiétude à la première.</li>
<li><strong>Au bout de vingt minutes, levez-vous.</strong> Installez-vous dans un endroit peu éclairé et faites quelque chose de calme jusqu'à ce que le sommeil vienne, puis retournez vous coucher. Votre lit reste ainsi associé au sommeil, et non à la lutte.</li>
<li><strong>N'essayez pas de forcer le sommeil.</strong> Cherchez simplement à vous reposer confortablement. Le sommeil vient plus facilement quand on cesse de lui courir après.</li>
</ol>` },
      { h: "Comment arrêter les pensées qui s'emballent la nuit", html: `<p>On ne peut pas éteindre un esprit agité, et repousser une pensée a tendance à la faire revenir. Mieux vaut donner autre chose à faire à votre esprit. Choisissez une de ces idées :</p>
<ul>
<li><strong>Écrivez la liste de demain.</strong> Avant de vous coucher, prenez cinq minutes pour noter ce que vous avez à faire dans les prochains jours. Dans une étude d'une seule nuit en laboratoire du sommeil, menée auprès de 57 jeunes adultes en bonne santé, les personnes qui l'ont fait se sont endormies environ neuf minutes plus tôt que celles qui avaient noté des tâches déjà terminées. L'étude est petite, mais la méthode ne coûte rien.</li>
<li><strong>Rangez l'inquiétude jusqu'au matin.</strong> Dans l'<a href="../container-exercise/">exercice du contenant</a>, vous imaginez une boîte solide, vous y déposez l'inquiétude et vous la fermez.</li>
<li><strong>Servez-vous de vos sens dans le noir.</strong> Remarquez le poids de la couverture, l'oreiller sous votre tête, le son le plus lointain que vous entendez. C'est l'<a href="../5-4-3-2-1-grounding/">ancrage 5-4-3-2-1</a>, version allongée.</li>
<li><strong>Comptez vos expirations.</strong> Comptez de un à dix, puis recommencez. Quand une pensée vous emporte, revenez à un. Perdre le compte est normal.</li>
</ul>` },
      { h: "Si une crise de panique vous réveille la nuit", html: `<p>La panique peut vous réveiller le cœur battant, en sueur et à bout de souffle, même sans cauchemar. C'est effrayant, mais elle atteint en général son pic en moins de dix minutes, puis elle retombe.</p>
<ol>
<li><strong>Asseyez-vous et allumez une lumière douce.</strong> Posez les pieds au sol et regardez autour de vous.</li>
<li><strong>Expirez longuement et lentement à chaque souffle.</strong> Laissez de côté pour l'instant la longue rétention de la respiration 4-7-8 ; elle peut être trop difficile en pleine panique.</li>
<li><strong>Dites-vous ce que c'est.</strong> C'est de la panique. Elle monte, puis elle passe.</li>
<li><strong>Attendez que votre corps s'apaise</strong> avant de vous rallonger. Cela peut prendre un moment.</li>
</ol>
<p><strong>Appelez le numéro d'urgence de votre pays</strong> en cas de douleur ou de pression dans la poitrine, d'évanouissement ou de difficulté à respirer qui ne passe pas, ou si c'est nouveau et que vous ne savez pas ce que c'est. Si cela se répète, consultez un médecin : l'apnée du sommeil, l'asthme et les problèmes de thyroïde peuvent provoquer des sensations semblables. Plus d'étapes dans <a href="../panic-attack-grounding/">que faire pendant une crise de panique</a>.</p>` },
      { h: "Pourquoi c'est pire la nuit", html: `<p>Dans la journée, votre attention est occupée. Au lit, rien ne fait concurrence aux inquiétudes, alors elles prennent toute la place. La fatigue fait aussi paraître les problèmes plus gros et plus difficiles à résoudre qu'ils ne le seront au matin.</p>
<p>Puis une boucle s'installe : s'inquiéter vous maintient en alerte, être en alerte vous empêche de dormir, et ne pas dormir devient un motif d'inquiétude de plus. Les étapes ci-dessus visent à casser cette boucle.</p>` },
      { h: "Plus tôt dans la soirée", html: `<ul>
<li><strong>Réservez un créneau aux inquiétudes avant la nuit.</strong> Quinze minutes en début de soirée pour noter ce qui vous préoccupe et la prochaine étape pour chaque point. Voir <a href="../how-to-stop-overthinking/">comment arrêter de trop penser</a>.</li>
<li><strong>Ralentissez le rythme pendant la dernière demi-heure.</strong> Lumières tamisées, pas de travail, pas d'actualités.</li>
<li><strong>Attention à la caféine.</strong> Elle peut encore agir de nombreuses heures plus tard ; essayez de ne plus en prendre après midi.</li>
<li><strong>Gardez la même heure de lever,</strong> même après une mauvaise nuit.</li>
<li><strong>Détendez le corps.</strong> La <a href="../progressive-muscle-relaxation/">relaxation musculaire progressive</a> ou le <a href="../light-stream-exercise/">faisceau de lumière</a>, au lit.</li>
</ul>` },
      { h: "Quand consulter un médecin", html: `<p>Consultez un médecin si le mauvais sommeil dure plus de quelques semaines et pèse sur vos journées, si vous vous réveillez souvent en pleine panique, ou si une baisse de moral s'y ajoute. L'insomnie et l'anxiété répondent toutes deux bien au traitement.</p>
<p>Si la nuit amène des pensées de vous faire du mal ou de mettre fin à vos jours, n'attendez pas le matin. Appelez le numéro d'urgence de votre pays ou une ligne d'écoute, ou réveillez une personne de confiance.</p>` },
    ],
    faq: [
      { q: "Comment empêcher mon esprit de s'emballer la nuit ?", a: "Donnez-lui une petite tâche au lieu de lutter : notez les choses à faire demain, comptez vos expirations, ou remarquez ce que vous sentez et entendez. Si vous ne dormez toujours pas après une vingtaine de minutes, levez-vous un moment." },
      { q: "Comment calmer l'anxiété au milieu de la nuit ?", a: "Expirez lentement, plus longtemps que vous n'inspirez, retournez le réveil et notez l'inquiétude en une ligne. Si vous sentez de la tension et aucun sommeil, installez-vous dans un endroit peu éclairé jusqu'à ce que le sommeil vienne." },
      { q: "Pourquoi l'anxiété monte-t-elle quand j'essaie de dormir ?", a: "Quand il n'a rien d'autre à quoi s'occuper, l'esprit se tourne vers les inquiétudes en suspens, et la fatigue les fait paraître plus grosses. La peur de ne pas dormir vient ensuite s'y ajouter." },
      { q: "Vaut-il mieux rester au lit ou se lever ?", a: "Si vous ne dormez pas depuis une vingtaine de minutes et que vous sentez de la tension, vous lever un court moment aide généralement plus que de rester au lit à essayer de dormir." },
      { q: "La respiration 4-7-8 aide-t-elle à dormir ?", a: "Beaucoup de personnes la trouvent relaxante, et la respiration lente en général fait baisser l'état d'alerte. Le rythme 4-7-8 lui-même a été peu testé dans les études sur le sommeil." },
    ],
    sources: ["harvey", "bootzin", "borkovec", "fincham", "scullin", "clevelandNight", "mayoNight"],
  },
  "test-anxiety": {
    metaTitle: "Stress des examens : se calmer avant et pendant l'épreuve",
    description: "Ce qu'est le stress des examens et comment le calmer la veille, juste avant l'épreuve et en cas de trou noir. Avec un minuteur de respiration gratuit.",
    h1: "Stress des examens : comment calmer le trac",
    lead: "Un peu de trac avant un examen est normal, et même utile. On parle de stress des examens quand l'inquiétude devient assez forte pour bloquer ce que vous savez. Ces étapes couvrent la veille, les minutes qui précèdent et l'examen lui-même.",
    start: "breath-box",
    startLabel: "Lancer le guide de respiration carrée",
    sections: [
      { h: "Ce qu'est le stress des examens", html: `<p>Le stress des examens a deux composantes : l'alarme du corps (cœur qui s'emballe, estomac noué, mains qui tremblent) et l'inquiétude (« je vais échouer »). C'est l'inquiétude qui fait le plus de dégâts, car elle accapare la mémoire de travail dont vous avez besoin pour répondre aux questions.</p>
<p>Il est fréquent, et une vaste synthèse de trente ans d'études a montré qu'il est associé à de moins bons résultats aux examens. Ce lien est la raison pour laquelle il vaut la peine d'apprendre à le gérer, pas une prédiction vous concernant.</p>` },
      { h: "La veille", html: `<ul>
<li>Arrêtez de réviser à une heure fixée et préparez vos affaires.</li>
<li>Le sommeil compte plus qu'une heure de révision supplémentaire.</li>
<li>Si vos pensées s'emballent au lit, notez vos inquiétudes et respirez lentement. Voir <a href="../anxiety-at-night/">l'anxiété la nuit</a>.</li>
</ul>` },
      { h: "Dans les minutes qui précèdent", html: `<ul>
<li><strong>Respiration carrée</strong> pendant deux minutes : inspirez sur quatre temps, retenez sur quatre, expirez sur quatre, retenez sur quatre. Le minuteur ci-dessus vous donne le rythme.</li>
<li><strong>Tenez-vous à l'écart des conversations paniquées</strong> devant la salle d'examen.</li>
<li><strong>Interprétez le trac autrement.</strong> Un cœur qui bat vite avant une épreuve, c'est votre corps qui se prépare. Dans une étude, les étudiants à qui l'on avait dit que cette activation aide à réussir ont obtenu de meilleurs résultats que ceux à qui on ne l'avait pas dit.</li>
<li><strong>Appuyez vos pieds sur le sol</strong> et regardez autour de vous dans la salle une fois à votre place.</li>
</ul>` },
      { h: "Quand c'est le trou noir", html: `<ol>
<li>Posez votre stylo et détournez le regard de la copie.</li>
<li>Prenez trois respirations lentes, avec une longue expiration.</li>
<li>Passez à une question à laquelle vous savez répondre. Se lancer fait revenir d'autres souvenirs.</li>
<li>Revenez plus tard à la question difficile ; elle paraît souvent différente.</li>
</ol>
<p>Un trou noir, c'est le système d'alarme, pas le signe que vos connaissances ont disparu.</p>` },
      { h: "Sur le long terme", html: `<p>Entraînez-vous dans les conditions de l'examen : en temps limité, sans notes, à un bureau. Plus la situation est familière, moins elle déclenche l'alarme. Pratiquer un exercice de respiration les jours ordinaires le rend plus efficace le jour de l'épreuve.</p>
<p>Si l'anxiété continue de gâcher des examens que vous avez préparés, parlez-en à un enseignant, à un tuteur ou à un conseiller du service d'aide aux étudiants. De nombreux établissements scolaires et universités proposent un accompagnement et des aménagements.</p>` },
    ],
    faq: [
      { q: "Le stress des examens existe-t-il vraiment ?", a: "Oui. Il est bien étudié, fréquent chez les élèves et les étudiants, et associé à de moins bons résultats, même chez des personnes qui connaissent leur sujet." },
      { q: "Comment me calmer rapidement pendant un examen ?", a: "Détournez le regard de la copie, expirez lentement trois fois, appuyez vos pieds sur le sol, puis commencez par une question à laquelle vous savez répondre." },
      { q: "La respiration aide-t-elle vraiment pour les examens ?", a: "La respiration lente fait baisser l'alarme physique, ce qui libère de l'attention pour les questions. Elle fonctionne mieux si vous l'avez pratiquée à l'avance." },
    ],
    sources: ["vonderembse", "jamieson", "balban"],
  },
  "progressive-muscle-relaxation": {
    metaTitle: "Relaxation musculaire progressive (Jacobson) : guide pas à pas",
    description: "Pratiquer la relaxation musculaire progressive : script complet des mains aux pieds, version courte de cinq minutes, conseils pour l'anxiété et le sommeil.",
    h1: "Relaxation musculaire progressive : pas à pas",
    lead: "La relaxation musculaire progressive est simple : contractez un groupe de muscles, relâchez, observez la différence, puis passez au suivant. Mise au point par le médecin Edmund Jacobson, elle apprend à votre corps ce que l'on ressent quand on est détendu.",
    start: "light-stream",
    startLabel: "Essayer une relaxation guidée du corps",
    sections: [
      { h: "Avant de commencer", html: `<p>Asseyez-vous ou allongez-vous dans un endroit confortable. Desserrez ce qui vous serre. Contractez chaque groupe de muscles fermement, mais sans douleur, pendant environ cinq secondes, puis relâchez d'un seul coup et reposez-vous une quinzaine de secondes en observant la différence. Respirez normalement du début à la fin.</p>
<p>Laissez de côté toute zone blessée ou douloureuse, et ne forcez pas.</p>` },
      { h: "Le script complet", html: `<ol>
<li><strong>Mains.</strong> Serrez les deux poings. Tenez. Relâchez.</li>
<li><strong>Bras.</strong> Pliez les coudes et contractez le haut des bras. Tenez. Relâchez.</li>
<li><strong>Épaules.</strong> Montez-les vers vos oreilles. Tenez. Laissez-les retomber.</li>
<li><strong>Front.</strong> Haussez bien haut les sourcils. Tenez. Détendez le front.</li>
<li><strong>Yeux et joues.</strong> Fermez les yeux en les plissant fort. Tenez. Relâchez doucement.</li>
<li><strong>Mâchoire.</strong> Serrez doucement les dents. Tenez. Laissez la mâchoire pendre, détendue.</li>
<li><strong>Nuque.</strong> Appuyez doucement la tête en arrière contre le fauteuil ou l'oreiller. Tenez. Relâchez.</li>
<li><strong>Poitrine et dos.</strong> Inspirez et rapprochez vos omoplates. Tenez. Expirez et relâchez.</li>
<li><strong>Ventre.</strong> Contractez-le comme pour encaisser un choc. Tenez. Laissez-le se détendre.</li>
<li><strong>Cuisses.</strong> Serrez les genoux l'un contre l'autre ou contractez les muscles. Tenez. Relâchez.</li>
<li><strong>Mollets.</strong> Ramenez la pointe des pieds vers votre visage. Tenez. Relâchez.</li>
<li><strong>Pieds.</strong> Recroquevillez les orteils vers le bas. Tenez. Relâchez.</li>
</ol>
<p>Terminez en parcourant votre corps de la tête aux pieds. Là où il reste de la tension, expirez et laissez cet endroit se détendre. L'ensemble de la séquence prend dix à quinze minutes.</p>` },
      { h: "Une version de cinq minutes", html: `<p>Travaillez en quatre blocs : les deux bras et les mains ensemble ; le visage et la nuque ; la poitrine, les épaules et le ventre ; les deux jambes et les pieds. Contractez chaque bloc pendant cinq secondes et relâchez pendant quinze. Une fois que vous connaissez la sensation, vous pouvez sauter la contraction et simplement relâcher chaque zone tour à tour.</p>` },
      { h: "À quoi elle sert", html: `<p>Les études montrent que la relaxation musculaire progressive augmente la détente et réduit le stress, et c'est un élément classique du traitement de l'anxiété et des difficultés de sommeil. Elle convient aux personnes qui portent l'anxiété dans leur corps : épaules tendues, mâchoire serrée, jambes agitées.</p>
<p>Elle fonctionne mieux avec de la pratique. Une fois par jour pendant une semaine ou deux, c'est un essai honnête. Au lit, elle s'associe bien à un <a href="../breathing-exercises-for-anxiety/">exercice de respiration</a> lente ou au <a href="../light-stream-exercise/">faisceau de lumière</a>. Si c'est votre esprit qui ne s'apaise pas, voir <a href="../anxiety-at-night/">comment arrêter les pensées qui s'emballent la nuit</a>.</p>` },
    ],
    faq: [
      { q: "Combien de temps dure la relaxation musculaire progressive ?", a: "La version complète prend dix à quinze minutes. La version courte en quatre blocs en prend environ cinq." },
      { q: "Faut-il contracter aussi fort que possible ?", a: "Non. Assez fermement pour bien sentir le muscle, jamais jusqu'à la douleur ou la crampe. Le relâchement compte plus que la contraction." },
      { q: "Puis-je la faire au lit pour m'endormir ?", a: "Oui. Beaucoup de personnes l'utilisent pour cela. Si vous vous endormez avant la fin, elle a rempli son rôle." },
    ],
    sources: ["jacobson", "toussaint"],
  },
  "vagus-nerve-exercises": {
    metaTitle: "Exercices pour le nerf vague : ce qui marche, ce qui est exagéré",
    description: "Le rôle du nerf vague, les exercices apaisants appuyés par la recherche, ceux qui relèvent surtout de la mode, et un minuteur gratuit pour le mieux étayé.",
    h1: "Exercices pour le nerf vague : ce qui fonctionne",
    lead: "Le nerf vague est la voie principale du système « repos et digestion » de l'organisme, et de nombreux exercices prétendent le stimuler. L'un d'eux repose sur de bonnes preuves : la respiration lente. Plusieurs autres sont inoffensifs mais survendus.",
    start: "breath-coherent",
    startLabel: "Commencer une séance de respiration lente",
    sections: [
      { h: "Le rôle du nerf vague", html: `<p>Le nerf vague va du tronc cérébral au cœur, aux poumons et au tube digestif. Quand il est plus actif, le rythme cardiaque ralentit et le corps bascule vers le repos. On ne peut pas l'activer directement, mais la respiration est un levier que vous maîtrisez et qui agit sur lui.</p>
<p>Les chercheurs mesurent généralement son activité à travers la variabilité de la fréquence cardiaque : les petites variations, saines, de l'intervalle entre les battements du cœur.</p>` },
      { h: "Ce qui est étayé : la respiration lente", html: `<p>Respirer à environ six respirations par minute, avec une expiration aussi longue ou plus longue que l'inspiration, augmente la variabilité de la fréquence cardiaque pendant l'exercice. Une analyse de 2022 portant sur plus de deux cents études a retrouvé cet effet pendant la pratique, juste après, et après des semaines de séances régulières.</p>
<p>Comment faire : inspirez doucement par le nez pendant quatre ou cinq secondes, et expirez pendant six. Gardez des respirations douces, pas amples. Cinq minutes font une bonne séance. Le minuteur ci-dessus vous donne le rythme.</p>` },
      { h: "Plausible, mais moins étayé", html: `<ul>
<li><strong>Eau froide sur le visage.</strong> Elle déclenche le réflexe de plongée, qui ralentit brièvement le cœur. L'effet est réel mais de courte durée ; évitez-la si vous avez une maladie cardiaque.</li>
<li><strong>Fredonner, chanter, se gargariser.</strong> Ces gestes allongent l'expiration et sollicitent des muscles innervés par le nerf vague. C'est agréable, et probablement utile surtout parce que cela ralentit votre respiration.</li>
<li><strong>Exercice physique doux, bon sommeil, temps passé avec des personnes de confiance.</strong> Tous sont associés, avec le temps, à un système nerveux plus calme.</li>
</ul>` },
      { h: "Surtout un effet de mode", html: `<p>Massages de l'oreille, astuces avec les mouvements des yeux, étirements spéciaux du cou et routines pour « se réinitialiser en trente secondes » circulent beaucoup, alors que peu de recherches, voire aucune, montrent qu'ils agissent sur le nerf vague. La plupart sont inoffensifs. Si l'un d'eux vous détend, très bien ; simplement, il ne fait pas ce que dit l'étiquette.</p>
<p>Les appareils qui stimulent électriquement le nerf vague sont une question à part, d'ordre médical, à voir avec un médecin.</p>` },
      { h: "Le bilan, en toute honnêteté", html: `<p>Vous n'avez pas besoin de penser à un nerf pour vous calmer. Une respiration lente et douce, avec une longue expiration, est la méthode la mieux étayée ; elle est gratuite et agit en quelques minutes. Voir d'autres <a href="../breathing-exercises-for-anxiety/">exercices de respiration</a>.</p>` },
    ],
    faq: [
      { q: "Quel est le moyen le plus rapide de calmer le nerf vague ?", a: "Quelques minutes de respiration lente avec une longue expiration, c'est ce qui est le mieux étayé. L'eau froide sur le visage a un effet bref." },
      { q: "Les exercices pour le nerf vague guérissent-ils l'anxiété ?", a: "Non. Ils peuvent faire baisser l'état d'alerte sur le moment et, avec de la pratique, vous aider peut-être à vous sentir plus stable. Une anxiété qui dure gagne à être évaluée par un professionnel." },
      { q: "À quelle fréquence faut-il pratiquer ?", a: "Cinq minutes une ou deux fois par jour, c'est l'ordre de grandeur utilisé dans les études. Des séances courtes et régulières semblent compter davantage que de longues séances." },
    ],
    sources: ["laborde", "zaccaro", "fincham"],
  },
  "for-therapists": {
    metaTitle: "Pour les thérapeutes : un outil gratuit de préparation EMDR",
    description: "Calmtide, un outil gratuit et privé à proposer à vos patients pour se stabiliser entre les séances : lieu calme, câlin du papillon, respiration et ancrage.",
    h1: "Pour les thérapeutes et les conseillers",
    lead: "Calmtide est un outil gratuit que vous pouvez confier à vos patients pour le versant préparation et stabilisation du travail : renforcement des ressources, auto-apaisement, respiration rythmée et ancrage dans le présent. Il n'y a ni compte ni frais, et rien de ce qu'un patient saisit ne quitte son appareil.",
    start: "clinician",
    startLabel: "Ouvrir l'écran de séance",
    sections: [
      { h: "Ce que c'est, et ce que ce n'est pas", html: `<p>Calmtide propose onze exercices guidés : lieu calme, câlin du papillon, contenant, faisceau de lumière, force intérieure, les quatre éléments, ancrage 5-4-3-2-1 et quatre types de respiration rythmée. Chacun demande une évaluation de la détresse avant et après, afin que les patients voient ce qui les aide.</p>
<p>Il est volontairement limité pour un usage en autonomie. Il ne demande jamais à un patient d'évoquer un souvenir pénible. La stimulation gauche-droite est lente et se fait en séries courtes entrecoupées de pauses, un bouton « Arrêter et m'ancrer » reste toujours à l'écran, et si une évaluation augmente, le patient est orienté vers l'ancrage et vers du soutien. C'est un outil d'auto-soin, pas une thérapie ni un dispositif médical, et il n'a pas lui-même été testé dans un essai clinique.</p>` },
      { h: "Façons de l'utiliser avec vos patients", html: `<ul>
<li><strong>En phase de préparation.</strong> Construisez ensemble un lieu calme ou un contenant en séance, puis demandez au patient de s'exercer chez lui avec le même exercice.</li>
<li><strong>Entre les séances.</strong> Un exercice du contenant pour refermer après une séance difficile, l'ancrage pour les moments pénibles, la respiration lente comme habitude quotidienne.</li>
<li><strong>Sur liste d'attente.</strong> Les personnes qui attendent un premier rendez-vous peuvent commencer à apprendre à se stabiliser.</li>
<li><strong>En consultation à distance.</strong> Le patient l'ouvre dans son propre navigateur, sur un téléphone ou un ordinateur. Rien à installer.</li>
<li><strong>En groupe et en formation.</strong> Pour montrer à quoi ressemblent la stimulation bilatérale et la respiration rythmée.</li>
</ul>` },
      { h: "Liens à envoyer", html: `<p>Chaque lien ouvre directement un exercice, après une courte vérification de sécurité la première fois.</p>
<ul>
<li><a href="../../?start=calm-place&lang=fr">Lieu calme</a></li>
<li><a href="../../?start=butterfly-hug&lang=fr">Câlin du papillon</a></li>
<li><a href="../../?start=container&lang=fr">Contenant</a></li>
<li><a href="../../?start=light-stream&lang=fr">Faisceau de lumière</a></li>
<li><a href="../../?start=inner-strength&lang=fr">Force intérieure</a></li>
<li><a href="../../?start=grounding&lang=fr">Ancrage 5-4-3-2-1</a></li>
<li><a href="../../?start=breath-coherent&lang=fr">Respiration lente</a></li>
</ul>
<p>Une fiche d'une page à imprimer, avec un code QR, est disponible en <a href="../../flyer/calmtide-flyer-en.pdf">anglais</a> et en <a href="../../flyer/calmtide-flyer-ar.pdf">arabe</a>, pour une salle d'attente ou à remettre en fin de séance.</p>` },
      { h: "L'écran de séance", html: `<p>Sous « Avec mon thérapeute » se trouve un second écran de stimulation, prévu pour être utilisé en votre présence, dans la pièce ou en appel. Après une confirmation, il autorise des vitesses plus rapides et des séries plus longues que les écrans en autonomie, avec des signaux visuels, sonores et par tapotements alternés, ainsi que le trajet, la couleur et la tonalité de votre choix.</p>
<p>Il fournit uniquement la stimulation. Le protocole, le jugement et la relation vous appartiennent.</p>` },
      { h: "Confidentialité", html: `<p>Il n'y a ni compte ni publicité. Le site utilise Google Analytics pour compter les visites, mais les évaluations et les notes sont enregistrées uniquement dans le navigateur du patient ou, dans l'application de bureau, dans un fichier chiffré sur son ordinateur. Vous ne pouvez pas voir les données d'un patient, et personne d'autre non plus. Les patients peuvent vous montrer leur écran Progrès, exporter leur historique sous forme de fichier, ou tout effacer.</p>
<p>Le code est ouvert : chacun peut lire exactement ce qu'il fait sur <a href="https://github.com/sarabta/calmtide" rel="noopener">GitHub</a>.</p>` },
      { h: "Données probantes et limites", html: `<p>Les exercices sont des techniques classiques de stabilisation et de renforcement des ressources, issues de la préparation EMDR et des pratiques tenant compte du traumatisme. Les preuves qui les soutiennent sont inégales. La respiration lente a fait l'objet de plusieurs essais randomisés. Le câlin du papillon et le lieu calme sont largement utilisés sur le terrain, avec moins de recherches contrôlées. Des travaux de laboratoire suggèrent que des mouvements oculaires rapides peuvent rendre les images positives moins vives, ce qui est l'une des raisons pour lesquelles Calmtide garde des séries de renforcement des ressources lentes et courtes.</p>
<p>Si vous relevez une erreur, ou un point qui devrait être plus sûr, merci de le signaler en ouvrant un ticket sur GitHub.</p>` },
    ],
    faq: [
      { q: "Est-ce gratuit pour les cabinets et les services de soins ?", a: "Oui. C'est gratuit pour tout le monde, sans licence, sans inscription et sans limite d'utilisation. Vous pouvez mettre un lien vers l'outil, imprimer la fiche et l'utiliser en séance." },
      { q: "Puis-je voir les évaluations de mes patients ?", a: "Non. Rien de ce qu'ils saisissent ne quitte leur appareil. Ils peuvent vous montrer l'écran Progrès ou exporter un fichier s'ils le souhaitent." },
      { q: "Est-ce que cela fonctionne pour les séances à distance ?", a: "Oui. Le patient l'ouvre dans son propre navigateur. Le son gauche-droite nécessite des écouteurs." },
    ],
    sources: ["shapiro", "jarero", "hornsveld", "fincham"],
  },
  "how-it-works": {
    metaTitle: "Comment fonctionne Calmtide : visite en vidéo d’une minute",
    description: "Regardez une visite d’une minute de Calmtide, l’outil gratuit pour apaiser l’anxiété : le câlin du papillon, le point en mouvement et la respiration.",
    h1: "Comment fonctionne Calmtide",
    lead: "Une visite d’une minute : ce que vous voyez en ouvrant Calmtide, à quoi ressemblent les exercices et où restent vos informations. La vidéo est muette et sous-titrée.",
    start: "calm-place",
    startLabel: "Commencer par l’exercice du lieu calme",
    sections: [
      { h: "Ce que montre la vidéo", html: `<ol>
<li><strong>Une courte vérification de sécurité.</strong> La première fois, Calmtide explique ce qu’il est et ce qu’il n’est pas, et vous demande de confirmer que vous avez compris.</li>
<li><strong>Un point sur votre état.</strong> Vous évaluez votre détresse de 0 à 10, et il vous suggère par où commencer.</li>
<li><strong>Le câlin du papillon.</strong> Des ailes à l’écran donnent un rythme lent, et vous tapotez vos épaules en alternance.</li>
<li><strong>Le point en mouvement.</strong> Vous suivez des yeux un point qui va lentement d’un côté à l’autre, en courtes séries séparées par une pause.</li>
<li><strong>Arrêter et m’ancrer.</strong> Un bouton, toujours visible, arrête tout et vous guide pour revenir dans la pièce.</li>
<li><strong>Un guide de respiration.</strong> Un cercle grandit et rétrécit pour rythmer votre souffle, avec un son doux si vous souhaitez fermer les yeux.</li>
<li><strong>Vos progrès.</strong> Un relevé privé de ce que vous avez pratiqué et de ce que vous ressentiez avant et après.</li>
</ol>` },
      { h: "Ce dont vous avez besoin", html: `<p>Un téléphone, une tablette ou un ordinateur avec un navigateur. Rien à installer, aucun compte à créer. Les écouteurs ne servent que pour les sons qui passent d’une oreille à l’autre. Après la première visite, l’outil fonctionne aussi sans connexion internet.</p>
<p>Tout ce que vous saisissez reste sur votre appareil. Calmtide n’a pas de publicité, et les visites ne sont comptées avec Google Analytics que si vous l’acceptez.</p>` },
      { h: "Ce que c’est, et ce que ce n’est pas", html: `<p>Calmtide est un outil d’auto-soin : des exercices apaisants issus de la phase de préparation de la thérapie EMDR, ainsi que la respiration guidée et l’ancrage dans le présent. Il est gratuit pour tout le monde.</p>
<p>Ce n’est pas une thérapie, et il ne vous demande jamais de faire remonter un souvenir pénible. Le travail sur les souvenirs douloureux doit se faire avec un thérapeute formé. Si vous êtes en danger ou si vous pensez à mettre fin à vos jours, appelez maintenant le numéro d’urgence de votre pays.</p>` },
    ],
    faq: [
      { q: "La vidéo a-t-elle du son ?", a: "Non. Elle est muette et sous-titrée : vous pouvez la regarder partout." },
      { q: "Combien de temps dure un exercice ?", a: "Entre deux et dix minutes. Vous pouvez arrêter à tout moment." },
      { q: "Faut-il s’inscrire ou payer ?", a: "Non. Il n’y a ni compte, ni abonnement, ni publicité." },
    ],
    sources: ["shapiro", "fincham"],
  },
};
