// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-trois-guitaristes-01", level: 9,
  title: "Voler à trois guitaristes",
  duration: 12,
  gropiTip: "Vole aussi ailleurs : une chanteuse, un saxophone, une basse. Une phrase qui ne vient pas d'une guitare te sort tout de suite de tes positions.",
  cartes: [
    { type: "idee", titre: "Un style est un mélange", texte: [
      "Personne n'invente sa façon de jouer à partir de rien. On prend une idée ici, une autre là, et on les use jusqu'à ce qu'elles changent de forme.",
      "Copier une seule personne donne une imitation. En mélanger trois commence à te ressembler.",
    ] },
    { type: "idee", titre: "Que voler ?", texte: [
      "Pas un solo entier : une seule idée par personne. Un placement rythmique, une façon de finir, une couleur, l'usage des silences.",
      "Écris-la en une phrase que tu pourrais appliquer tout de suite : « laisse deux temps vides après chaque phrase », « finit toujours sur la tierce ».",
    ] },
    { type: "question", quizId: "q-impro-85" },
    { type: "a-toi", titre: "Trois noms, trois phrases",
      consigne: "Choisis trois guitaristes de styles éloignés, et un solo court pour chacun. Écoute sans guitare. Pour chaque solo, écris une idée en une phrase, puis relève seulement les quelques notes qui la montrent.",
      minuteur: 600 },
    { type: "idee", titre: "Transformer", texte: [
      "Prends une phrase relevée et change un seul paramètre : la fin, le départ, le registre, le rythme, la tonalité.",
      "Après deux ou trois transformations, on ne reconnaît plus l'original. L'idée, elle, est toujours là.",
    ], bloc: { type: "tab", caption: "Une phrase et trois transformations : autre fin, départ sur le temps 2, une octave plus haut", text: "Tab — corde 2 : cases 8, 5 ; corde 3 : cases 7, 5 ; corde 2 : cases 8, 5 ; corde 3 : case 7 ; corde 4 : case 7 ; corde 2 : cases 8, 5 ; corde 3 : case 7 ; corde 1 : cases 15, 12 ; corde 2 : cases 15, 13. Les notes : Sol Mi Ré Do, puis Sol Mi Ré La, puis Sol Mi Ré, puis Sol Mi Ré Do.", data: { lines: [
      "e|-----------------|-----------------|-----------------|-15--12----------|",
      "B|-8---5-----------|-8---5-----------|-----8---5-------|---------15--13--|",
      "G|---------7---5---|---------7-------|-------------7---|-----------------|",
      "D|-----------------|-------------7---|-----------------|-----------------|",
      "A|-----------------|-----------------|-----------------|-----------------|",
      "E|-----------------|-----------------|-----------------|-----------------|",
    ] } } },
    { type: "a-toi", titre: "Quatre visages, puis un cinquième",
      consigne: "Joue les quatre versions au clic, sur un accord de La mineur. Puis invente la cinquième en changeant encore une seule chose. Refais l'exercice avec une phrase que tu as relevée.",
      bloc: { type: "tab", caption: "La phrase, autre fin, autre départ, autre registre", text: "Tab — corde 2 : cases 8, 5 ; corde 3 : cases 7, 5 ; corde 2 : cases 8, 5 ; corde 3 : case 7 ; corde 4 : case 7 ; corde 2 : cases 8, 5 ; corde 3 : case 7 ; corde 1 : cases 15, 12 ; corde 2 : cases 15, 13. Les notes : Sol Mi Ré Do, puis Sol Mi Ré La, puis Sol Mi Ré, puis Sol Mi Ré Do.", data: { lines: [
      "e|-----------------|-----------------|-----------------|-15--12----------|",
      "B|-8---5-----------|-8---5-----------|-----8---5-------|---------15--13--|",
      "G|---------7---5---|---------7-------|-------------7---|-----------------|",
      "D|-----------------|-------------7---|-----------------|-----------------|",
      "A|-----------------|-----------------|-----------------|-----------------|",
      "E|-----------------|-----------------|-----------------|-----------------|",
    ] } },
      bpm: 66, minuteur: 180 },
    { type: "question", quizId: "q-impro-86" },
    { type: "idee", titre: "L'adopter", texte: [
      "Une idée par semaine. D'abord seule, dans deux tonalités. Ensuite, une fois dans chacune de tes improvisations.",
      "Elle est à toi le jour où elle sort sans que tu l'aies décidé.",
    ] },
    { type: "a-toi", titre: "Une idée, un solo",
      consigne: "Improvise deux minutes avec une seule contrainte : l'idée volée apparaît trois fois, jamais deux fois à l'identique. Enregistre-toi et vérifie.",
      bpm: 70, minuteur: 120 },
    { type: "recap", points: [
      "Une seule idée par guitariste, écrite en une phrase.",
      "Change un paramètre à la fois : la fin, le départ, le registre, le rythme, la tonalité.",
      "Une idée par semaine, placée dans chaque improvisation.",
    ] },
  ],
  quiz: ["q-impro-85", "q-impro-86", "q-impro-87"],
};

export const quiz = [
  {id:"q-impro-85",courseId:"impro",lessonId:"impro-trois-guitaristes-01",lvl:3,q:"Tu écoutes un solo que tu adores. Laquelle de ces notes prises dans ton carnet peux-tu travailler dès ce soir ?",o:["Met beaucoup d'émotion dans chaque note", "Répète chaque phrase une octave plus haut", "Possède un son vraiment incroyable", "Connaît son manche dans tous les sens"],a:1,exp:"C'est une action précise : tu peux la faire dans trois minutes. Les trois autres décrivent un effet, pas un geste.",xp:40},
  {id:"q-impro-86",courseId:"impro",lessonId:"impro-trois-guitaristes-01",lvl:3,q:"Une phrase relevée revient à l'identique dans tous tes solos. Comment la rendre vraiment tienne ?",o:["L'interdire pour de bon", "La jouer de plus en plus vite", "La garder pour le début de chaque solo", "Lui donner une autre fin à chaque fois"],a:3,exp:"La phrase reste, mais elle devient un point de départ. Tu gardes l'idée et tu perds le tic.",xp:40},
  {id:"q-impro-87",courseId:"impro",lessonId:"impro-trois-guitaristes-01",lvl:3,q:"Pourquoi choisir trois guitaristes de styles éloignés plutôt que trois du même style ?",o:["Le résultat ne ressemblera à aucun des trois", "Leurs solos seront tous plus faciles", "Ils jouent dans des tonalités différentes", "Tu n'auras pas besoin de relever de notes"],a:0,exp:"Trois voisins te ramènent au même endroit. Trois idées éloignées se combinent d'une façon que personne d'autre n'a.",xp:40},
];
