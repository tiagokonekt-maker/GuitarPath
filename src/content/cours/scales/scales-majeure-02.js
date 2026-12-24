// Leçon du module « scales » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const POS2 = {
  type: "scale_pattern",
  caption: "Do majeur — Position 2 (fondamentale case 3, corde 5)",
  data: {
    startFret: 0, endFret: 5,
    rootColor: "primary", noteColor: "green",
    strings: [
      { frets: [], root: [] },
      { frets: [3, 5], root: [3] },
      { frets: [2, 3, 5], root: [] },
      { frets: [2, 4], root: [] },
      { frets: [1, 3, 5], root: [1] },
      { frets: [1, 3], root: [] },
    ],
  },
};

export default {
  id: "scales-majeure-02", level: 5,
  title: "La gamme majeure, deuxième position",
  duration: 9,
  gropiTip: "Joue la même mélodie de quatre notes dans les deux positions, l'une après l'autre. Ton oreille entend la même chose, ta main apprend un deuxième chemin.",
  cartes: [
    { type: "idee", titre: "Deux portes d'entrée", texte: [
      "Position 1 : la fondamentale est sur la corde 6. Position 2 : elle est sur la corde 5.",
      "Pour Do majeur, tu peux entrer en haut du manche ou en bas : Do (corde 6, case 8) ou Do (corde 5, case 3). Même gamme, deux endroits.",
    ], bloc: POS2 },
    { type: "idee", titre: "Un doigt par case, ou presque", texte: [
      "Index en case 2, majeur en 3, annulaire en 4, auriculaire en 5.",
      "Sur les deux cordes aiguës, l'index recule d'une case. C'est le décalage de la corde 2, le même que dans la position 1.",
    ] },
    { type: "question", quizId: "q-scales-71" },
    { type: "a-toi", titre: "Une octave, en chiffres", consigne: "Joue la tab au clic, une note par temps. Au lieu des noms, compte les degrés : 1, 2, 3, 4, 5, 6, 7, 1. Redescends en comptant à l'envers. Trois allers-retours.", bloc: { type: "tab", caption: "Do majeur, une octave en position 2", text: "Tab — corde 5 : cases 3, 5 ; corde 4 : cases 2, 3, 5 ; corde 3 : cases 2, 4 ; corde 2 : case 1. Les notes : Do Ré Mi Fa Sol La Si Do.", data: { lines: [
      "e|-------------|-------------|",
      "B|-------------|----------1--|",
      "G|-------------|----2--4-----|",
      "D|-------2--3--|-5-----------|",
      "A|-3--5--------|-------------|",
      "E|-------------|-------------|",
    ] } }, bpm: 60 },
    { type: "idee", titre: "Elle voyage, elle aussi", texte: [
      "Glisse toute la forme : la note de la corde 5 donne le nom de la gamme. En case 5, tu es en Ré majeur.",
      "Aucune corde à vide là-dedans : la forme marche partout.",
    ] },
    { type: "question", quizId: "q-scales-72" },
    { type: "idee", titre: "Le pont entre les deux", texte: [
      "En Do, la position 2 occupe les cases 1 à 5, la position 1 les cases 6 à 10. Elles se touchent.",
      "On passe de l'une à l'autre par la corde 3 : l'index quitte sa place et glisse jusqu'à Ré (corde 3, case 7).",
    ] },
    { type: "a-toi", titre: "Deux octaves d'un trait", consigne: "Joue la tab lentement. La première mesure et demie reste en position 2, puis l'index glisse en case 7 : te voilà en position 1. Vise un son égal, sans trou au moment du passage.", bloc: { type: "tab", caption: "Do majeur sur deux octaves : position 2, puis position 1", text: "Tab — corde 5 : cases 3, 5 ; corde 4 : cases 2, 3, 5 ; corde 3 : cases 2, 4, 5, puis 7, 9 ; corde 2 : cases 6, 8, 10 ; corde 1 : cases 7, 8. Les notes : Do Ré Mi Fa Sol La Si Do, puis Ré Mi Fa Sol La Si Do.", data: { lines: [
      "e|-------------------------|-----------------7--8--|",
      "B|-------------------------|-------6--8--10--------|",
      "G|----------------2--4--5--|-7--9------------------|",
      "D|-------2--3--5-----------|-----------------------|",
      "A|-3--5--------------------|-----------------------|",
      "E|-------------------------|-----------------------|",
    ] } }, bpm: 60 },
    { type: "question", quizId: "q-scales-73" },
    { type: "recap", points: [
      "Position 2 : la fondamentale est sur la corde 5.",
      "La forme se déplace : la note de la corde 5 donne la tonalité.",
      "Les deux positions se touchent : on glisse de l'une à l'autre par la corde 3.",
    ] },
  ],
  quiz: ["q-scales-71", "q-scales-72", "q-scales-73"],
};

export const quiz = [
  {id:"q-scales-71",courseId:"scales",lessonId:"scales-majeure-02",lvl:2,q:"En position 2 de Do majeur, où se trouve le Do une octave au-dessus de la fondamentale ?",o:["Corde 3, case 4","Corde 2, case 1","Corde 1, case 3","Corde 4, case 5"],a:1,manche:{cibles:[[2,1]],depart:[[5,3]]},exp:"La fondamentale est corde 5, case 3. Son octave tombe sur la corde 2, case 1 : le Do de ton accord ouvert.",xp:30},
  {id:"q-scales-72",courseId:"scales",lessonId:"scales-majeure-02",lvl:2,q:"Tu places la position 2 avec la fondamentale en case 7 de la corde 5. Quelle gamme joues-tu ?",o:["Mi majeur","Ré majeur","Fa majeur","Si majeur"],a:0,exp:"La corde 5 en case 7 donne Mi : la forme entière devient Mi majeur.",xp:30},
  {id:"q-scales-73",courseId:"scales",lessonId:"scales-majeure-02",lvl:3,q:"Tu joues Ré majeur en position 2, fondamentale en case 5 de la corde 5. Où est la fondamentale de la position 1, dans la même gamme ?",o:["Corde 6, case 5","Corde 6, case 12","Corde 6, case 7","Corde 6, case 10"],a:3,manche:{cibles:[[6,10]],depart:[[5,5]]},exp:"Ré se trouve en case 10 de la corde 6. En Do, l'écart était le même : case 3, puis case 8.",xp:35},
];
