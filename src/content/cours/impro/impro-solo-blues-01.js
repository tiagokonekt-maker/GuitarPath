// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-solo-blues-01", level: 6,
  title: "Ton premier solo de blues",
  duration: 10,
  gropiTip: "Garde ton tout premier enregistrement, même raté. Réécoute-le dans deux mois : c'est la meilleure preuve de progrès que tu auras jamais.",
  cartes: [
    { type: "idee", titre: "Trois phrases, douze mesures", texte: [
      "Le blues chanté fait souvent ça : une phrase, la même phrase, puis une réponse. Quatre mesures chacune, et la grille est finie.",
      "Ton solo peut suivre exactement ce plan. Il te faut donc deux idées, pas douze.",
    ] },
    { type: "idee", titre: "La question", texte: [
      "Deux mesures jouées, deux mesures de silence. Elle monte et s'arrête sur Sol : on attend la suite.",
      "Le silence fait partie de la question. C'est là que l'accompagnement te répond.",
    ], bloc: { type: "tab", caption: "La question, mesures 1 et 2", text: "Tab — corde 3 : cases 5, 7 ; corde 2 : cases 5, 5, 8. Les notes : Do Ré Mi Mi, puis Sol.", data: { lines: [
      "e|-----------------|-----------------|",
      "B|---------5---5---|-8---------------|",
      "G|-5---7-----------|-----------------|",
      "D|-----------------|-----------------|",
      "A|-----------------|-----------------|",
      "E|-----------------|-----------------|",
    ] } } },
    { type: "question", quizId: "q-impro-55" },
    { type: "a-toi", titre: "La question, deux fois",
      consigne: "Joue la question, compte deux mesures vides, rejoue-la à l'identique. La grille passe sur D7, toi tu ne changes rien : c'est l'accord qui change sa couleur.",
      bloc: { type: "tab", caption: "La question, puis deux mesures de silence", text: "Tab — corde 3 : cases 5, 7 ; corde 2 : cases 5, 5, 8. Les notes : Do Ré Mi Mi, puis Sol.", data: { lines: [
      "e|-----------------|-----------------|",
      "B|---------5---5---|-8---------------|",
      "G|-5---7-----------|-----------------|",
      "D|-----------------|-----------------|",
      "A|-----------------|-----------------|",
      "E|-----------------|-----------------|",
    ] } },
      bpm: 70, minuteur: 120 },
    { type: "idee", titre: "La réponse", texte: [
      "Mesures 9 et 10, l'harmonie bouge plus vite. Ta réponse redescend et se pose sur La.",
      "Vise la mesure 11 pour cette dernière note : l'accord de A7 revient, tout se referme ensemble.",
    ], bloc: { type: "tab", caption: "La réponse : elle se pose sur La", text: "Tab — corde 2 : case 5 ; corde 3 : cases 7, 5, 7 ; corde 4 : case 7. Les notes : Mi Ré Do Ré, puis La.", data: { lines: [
      "e|-----------------|-----------------|",
      "B|-5---------------|-----------------|",
      "G|-----7---5---7---|-----------------|",
      "D|-----------------|-7---------------|",
      "A|-----------------|-----------------|",
      "E|-----------------|-----------------|",
    ] } } },
    { type: "question", quizId: "q-impro-56" },
    { type: "a-toi", titre: "Douze mesures, enregistrées",
      consigne: "Ouvre « Improviser », Blues 12 mesures, en La, et enregistre-toi avec ton téléphone. Question, question, réponse. Trois grilles : la première telle quelle, les deux autres avec tes propres phrases.",
      bloc: { type: "scale_pattern", caption: "La gamme blues, position 1 : les La en ambre", data: { startFret: 4, endFret: 9, rootColor: "amber", noteColor: "primary", strings: [
      { frets: [5, 8], root: [5] },
      { frets: [5, 6, 7], root: [] },
      { frets: [5, 7], root: [7] },
      { frets: [5, 7, 8], root: [] },
      { frets: [5, 8], root: [] },
      { frets: [5, 8], root: [5] },
    ] } },
      minuteur: 300 },
    { type: "idee", titre: "Réécoute-toi, sans te juger", texte: [
      "Attends un peu, puis pose-toi trois questions. Est-ce qu'il y a de l'air ? Est-ce que je reconnais la question la deuxième fois ? Est-ce que la fin est posée ?",
      "Choisis une seule chose à changer, et refais une prise.",
    ] },
    { type: "question", quizId: "q-impro-57" },
    { type: "recap", points: [
      "Question, même question, réponse : douze mesures, deux idées.",
      "Deux mesures jouées, deux mesures d'écoute.",
      "Pose la dernière note quand le I revient, à la mesure 11.",
    ] },
  ],
  quiz: ["q-impro-55", "q-impro-56", "q-impro-57"],
};

export const quiz = [
  {id:"q-impro-55",courseId:"impro",lessonId:"impro-solo-blues-01",lvl:1,q:"Dans ce plan, que joues-tu aux mesures 5 et 6, quand la grille passe sur le IV ?",o:["Une phrase toute neuve", "Rien, tu attends la réponse", "La réponse, en avance", "La même phrase qu'au début"],a:3,exp:"On répète la question. L'oreille la reconnaît, et l'accord différent lui donne une autre couleur.",xp:30},
  {id:"q-impro-56",courseId:"impro",lessonId:"impro-solo-blues-01",lvl:2,q:"Tu joues un blues en Mi avec le même plan. Quelle note vises-tu au début de la mesure 11 ?",o:["La", "Mi", "Si", "Ré"],a:1,exp:"À la mesure 11, le I revient : E7 dans un blues en Mi. Sa fondamentale est l'arrivée la plus nette.",xp:35},
  {id:"q-impro-57",courseId:"impro",lessonId:"impro-solo-blues-01",lvl:2,q:"À la réécoute, ton solo semble décousu. Quelle correction aide le plus ?",o:["Répéter une même idée d'une phrase à l'autre", "Jouer davantage de notes", "Changer de gamme à chaque accord", "Monter plus haut sur le manche"],a:0,exp:"Ce qui relie un solo, c'est la répétition. Une idée reprise et un peu modifiée vaut mieux que cinq idées sans lien.",xp:35},
];
