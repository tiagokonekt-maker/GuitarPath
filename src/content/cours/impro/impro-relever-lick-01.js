// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-relever-lick-01", level: 6,
  title: "Relever un lick à l'oreille",
  duration: 10,
  gropiTip: "La plupart des lecteurs vidéo ralentissent sans changer la hauteur. Passe à la moitié de la vitesse, relève trois notes, remonte. Un lick par semaine, et tu en as cinquante dans un an.",
  cartes: [
    { type: "idee", titre: "Quatre gestes, dans l'ordre", texte: [
      "Écouter, chanter, trouver, vérifier. Tant que tu ne sais pas chanter le lick, ne touche pas la guitare.",
      "Si ta voix hésite, tes doigts chercheront au hasard. Si ta voix est sûre, il ne reste qu'à trouver les cases.",
    ] },
    { type: "idee", titre: "Coupe en petits morceaux", texte: [
      "Ne relève jamais tout d'un coup. Prends deux ou trois notes, répète-les, puis passe aux suivantes.",
      "Compte d'abord les notes, puis demande-toi : ça monte, ça descend, ça revient ?",
    ] },
    { type: "question", q: "Combien de notes dans ce lick ?", o: ["4", "5", "6"], a: 1, exp: "Cinq notes : trois qui montent, puis deux qui descendent.", audio: { type: "melodie", notes: ["A4", "C5", "D5", "C5", "A4"], durees: [1, 1, 1, 1, 2] } },
    { type: "question", q: "La dernière note est… par rapport à la première ?", o: ["Plus aiguë", "La même", "Plus grave"], a: 2, exp: "Le lick part de Do, monte, puis finit sur La, plus bas que son départ.", audio: { type: "melodie", notes: ["C4", "D4", "E4", "D4", "A3"], durees: [1, 1, 1, 1, 2] } },
    { type: "a-toi", titre: "À toi de le relever",
      consigne: "C'est le lick que tu viens d'entendre. Il se joue dans la position 1 de La, sur les cordes 4, 3 et 2. Chante-le, trouve la dernière note, puis les autres. La réponse est sur la carte suivante.",
      bloc: { type: "ecoute", caption: "Autant de fois que tu veux", data: { sons: [
      { titre: "Le lick entier", sous: "cinq notes", audio: { type: "melodie", notes: ["C4", "D4", "E4", "D4", "A3"], durees: [1, 1, 1, 1, 2] } },
      { titre: "Le début", sous: "trois notes", audio: { type: "melodie", notes: ["C4", "D4", "E4"] } },
      { titre: "La fin", sous: "deux notes", audio: { type: "melodie", notes: ["D4", "A3"], durees: [1, 2] } },
    ] } },
      minuteur: 180 },
    { type: "idee", titre: "La réponse", texte: [
      "Do, Ré, Mi, Ré, La. Tu as trouvé les mêmes notes à un autre endroit ? C'est juste aussi.",
      "Commencer par la fin aide : un lick se pose souvent sur la fondamentale, et elle te dit où mettre la main.",
    ], bloc: { type: "tab", caption: "Le lick, position 1 de La", text: "Tab — corde 3 : cases 5, 7 ; corde 2 : case 5 ; corde 3 : case 7 ; corde 4 : case 7. Les notes : Do Ré Mi Ré La.", data: { lines: [
      "e|---------------------|",
      "B|---------5-----------|",
      "G|-5---7-------7-------|",
      "D|-----------------7---|",
      "A|---------------------|",
      "E|---------------------|",
    ] } } },
    { type: "a-toi", titre: "Rends-le à toi",
      consigne: "Joue le lick au clic. Change le rythme, puis la dernière note, puis ajoute un geste : un slide, un vibrato. Trois versions différentes, que tu saches rejouer.",
      bpm: 70, minuteur: 120 },
    { type: "question", quizId: "q-impro-52" },
    { type: "question", quizId: "q-impro-53" },
    { type: "recap", points: [
      "Écouter, chanter, trouver, vérifier : dans cet ordre.",
      "Deux ou trois notes à la fois, au ralenti si besoin.",
      "Un lick relevé se change et se transpose : il devient le tien.",
    ] },
  ],
  quiz: ["q-impro-52", "q-impro-53", "q-impro-54"],
};

export const quiz = [
  {id:"q-impro-52",courseId:"impro",lessonId:"impro-relever-lick-01",lvl:2,q:"Ce lick part de Do (corde 3, case 5) sur un accompagnement en La. En Ré, d'où pars-tu ?",o:["Case 7 de la corde 3", "Case 10 de la corde 3", "Case 5 de la corde 2", "Case 12 de la corde 3"],a:1,exp:"De La à Ré, toute la forme monte de cinq cases. Do en case 5 devient Fa en case 10.",xp:35},
  {id:"q-impro-53",courseId:"impro",lessonId:"impro-relever-lick-01",lvl:1,q:"Tu veux relever un lick rapide. Par quoi commences-tu ?",o:["Chercher les cases en jouant par-dessus", "Trouver une tablature et comparer", "Le chanter, au ralenti, par petits bouts", "Apprendre la gamme du morceau"],a:2,exp:"Ce que tu sais chanter, tu sais le trouver. Chercher les cases sans avoir la mélodie en tête, c'est tâtonner.",xp:30},
  {id:"q-impro-54",courseId:"impro",lessonId:"impro-relever-lick-01",lvl:2,q:"Ton lick relevé demande un grand écart impossible. Que fais-tu ?",o:["Chercher les mêmes notes sur d'autres cordes", "Garder l'écart et forcer", "Supprimer la note qui gêne", "Accorder la guitare plus bas"],a:0,exp:"Presque chaque note existe à plusieurs endroits. Les bons doigtés tombent en général dans une position que tu connais.",xp:35},
];
