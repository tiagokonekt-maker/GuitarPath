// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-une-corde-01", level: 6,
  title: "Improviser sur une seule corde",
  duration: 8,
  gropiTip: "Fais-le dans le noir ou les yeux fermés : la main apprend les distances toute seule, et tu arrêtes de regarder des points sur un schéma.",
  cartes: [
    { type: "idee", titre: "Plus de forme, plus de réflexe", texte: [
      "Dans une position, tes doigts font toujours les mêmes chemins. Sur une seule corde, il n'y a plus de chemin.",
      "Il ne reste que la mélodie : plus haut, plus bas, petit pas, grand pas.",
    ] },
    { type: "idee", titre: "La corde 2, de bas en haut", texte: [
      "La même pentatonique de La, étalée sur toute la corde de Si.",
      "Tu connais ces notes et ces cases. Il te reste à les relier avec un seul doigt qui voyage.",
    ], bloc: { type: "note_grid", caption: "La pentatonique mineure sur la corde 2", data: { string: 2, stringName: "Si", maxFret: 15, highlights: [{ fret: 1, label: "Do", color: "primary" }, { fret: 3, label: "Ré", color: "primary" }, { fret: 5, label: "Mi", color: "primary" }, { fret: 8, label: "Sol", color: "primary" }, { fret: 10, label: "La", color: "amber" }, { fret: 13, label: "Do", color: "primary" }, { fret: 15, label: "Ré", color: "primary" }] } } },
    { type: "question", quizId: "q-impro-58" },
    { type: "a-toi", titre: "Monte et redescends",
      consigne: "Un seul doigt, l'index ou l'annulaire, une note par temps. Regarde la case où tu vas, pas celle que tu quittes. Dis les notes à voix haute au premier passage.",
      bloc: { type: "tab", caption: "Un aller-retour sur la corde 2", text: "Tab — corde 2 : cases 1, 3, 5, 8, 10, 8, 5, 3. Les notes : Do Ré Mi Sol, puis La Sol Mi Ré.", data: { lines: [
      "e|-----------------|-----------------|",
      "B|-1---3---5---8---|-10--8---5---3---|",
      "G|-----------------|-----------------|",
      "D|-----------------|-----------------|",
      "A|-----------------|-----------------|",
      "E|-----------------|-----------------|",
    ] } },
      bpm: 60 },
    { type: "idee", titre: "Deux distances, c'est tout", texte: [
      "Entre deux notes voisines de la pentatonique, il y a deux cases ou trois. Jamais une, jamais quatre.",
      "Ton oreille les distingue déjà : le petit pas marche, le grand saute un peu.",
    ] },
    { type: "question", quizId: "q-impro-59" },
    { type: "a-toi", titre: "Un solo, une corde",
      consigne: "Enregistre La mineur et improvise sur la corde 2 seulement, trois minutes. Glisse d'une note à l'autre, tiens-les longtemps, laisse du vide. Ensuite, refais-le sur la corde 1.",
      bloc: { type: "fretboard_interactive", mode: "scale", root: "A", scale: "pentatonic_minor", caption: "La pentatonique mineure : suis une seule corde à la fois", displayMode: "notes", lang: "fr", compact: true },
      bpm: 60, minuteur: 180 },
    { type: "idee", titre: "Rapporte l'idée en position", texte: [
      "Une phrase te plaît ? Rejoue-la dans la position 1, avec les mêmes notes.",
      "Elle sera plus facile sous les doigts, et elle gardera ce que la position ne t'aurait jamais soufflé : sa mélodie.",
    ] },
    { type: "question", quizId: "q-impro-60" },
    { type: "recap", points: [
      "Sur une corde, plus de forme : tu suis la mélodie.",
      "Les notes voisines de la pentatonique sont à deux ou trois cases.",
      "Une bonne phrase trouvée sur une corde se rejoue ensuite en position.",
    ] },
  ],
  quiz: ["q-impro-58", "q-impro-59", "q-impro-60"],
};

export const quiz = [
  {id:"q-impro-58",courseId:"impro",lessonId:"impro-une-corde-01",lvl:2,q:"Tu fais le même exercice sur la corde 1. À quelles cases trouves-tu La, la note de repos ?",o:["Cases 3 et 15", "Cases 5 et 17", "Cases 7 et 19", "Cases 8 et 20"],a:1,exp:"La corde 1 à vide est un Mi. La est cinq cases plus haut, puis de nouveau douze cases plus loin.",xp:35},
  {id:"q-impro-59",courseId:"impro",lessonId:"impro-une-corde-01",lvl:2,q:"En La pentatonique mineure, tu es sur Mi et tu montes à la note suivante. De combien de cases ?",o:["Trois, jusqu'à Sol", "Deux, jusqu'à Fa#", "Une, jusqu'à Fa", "Quatre, jusqu'à Sol#"],a:0,exp:"Après Mi vient Sol : la pentatonique saute le Fa. Mi à Sol, trois demi-tons, trois cases.",xp:35},
  {id:"q-impro-60",courseId:"impro",lessonId:"impro-une-corde-01",lvl:1,q:"À quoi sert surtout l'exercice sur une seule corde ?",o:["À jouer plus vite", "À muscler le petit doigt", "À penser mélodie plutôt que forme", "À éviter d'apprendre les positions"],a:2,exp:"Sans forme sous les doigts, c'est l'oreille qui choisit la note suivante. Les positions restent utiles, mais elles ne décident plus à ta place.",xp:30},
];
