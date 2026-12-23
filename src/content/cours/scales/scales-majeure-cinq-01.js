// Leçon du module « scales » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "scales-majeure-cinq-01", level: 7,
  title: "Les cinq positions de la gamme majeure",
  duration: 10,
  gropiTip: "N'apprends pas cinq formes : apprends où sont les fondamentales dans chaque zone, et les autres notes se rangent autour. Une zone par semaine suffit largement.",
  cartes: [
    { type: "idee", titre: "L'accord est au milieu de la gamme", texte: [
      "Chaque forme de CAGED est entourée de sa gamme. Les notes de l'accord en font partie, il n'y a qu'à remplir les trous.",
      "Tu en connais déjà deux : la position 1 entoure la forme E, la position 2 la forme A. Il en reste trois.",
    ] },
    { type: "idee", titre: "Autour de la forme G", texte: [
      "En Do, entre les cases 4 et 8. Tes repères : Do (corde 6 case 8) et Do (corde 3 case 5).",
      "Ces deux Do sont dans l'accord. La gamme passe par eux, comme une route passe par des villes.",
    ], bloc: { type: "scale_pattern", caption: "Do majeur autour de la forme G : les Do en ambre", data: { startFret: 3, endFret: 9, rootColor: "amber", noteColor: "primary", strings: [
      { frets: [5, 7, 8], root: [8] },
      { frets: [5, 7, 8], root: [] },
      { frets: [5, 7], root: [] },
      { frets: [4, 5, 7], root: [5] },
      { frets: [5, 6, 8], root: [] },
      { frets: [5, 7, 8], root: [8] },
    ] } } },
    { type: "a-toi", titre: "L'accord, la gamme, l'accord",
      consigne: "Plaque les quatre cordes aiguës de la forme G (5-5-5-8). Joue la tab au clic, deux octaves. Replaque l'accord. Tu dois entendre la gamme rentrer dans l'accord.",
      bloc: { type: "tab", caption: "Do majeur, deux octaves autour de la forme G", text: "Tab — corde 6 : case 8 ; corde 5 : cases 5, 7, 8 ; corde 4 : cases 5, 7 ; corde 3 : cases 4, 5, 7 ; corde 2 : cases 5, 6, 8 ; corde 1 : cases 5, 7, 8. Les notes : Do Ré Mi Fa, puis Sol La Si Do, puis Ré Mi Fa Sol, puis La Si Do.", data: { lines: [
      "e|-----------------|-----------------|-----------------|-5---7---8-------|",
      "B|-----------------|-----------------|-----5---6---8---|-----------------|",
      "G|-----------------|---------4---5---|-7---------------|-----------------|",
      "D|-----------------|-5---7-----------|-----------------|-----------------|",
      "A|-----5---7---8---|-----------------|-----------------|-----------------|",
      "E|-8---------------|-----------------|-----------------|-----------------|",
    ] } },
      bpm: 60 },
    { type: "question", quizId: "q-scales-83" },
    { type: "idee", titre: "Autour de la forme D", texte: [
      "En Do, entre les cases 9 et 13. Repères : Do (corde 4 case 10) et Do (corde 2 case 13).",
      "Le bas de cette zone touche le haut de la position 1. Tu changes de zone, pas de gamme.",
    ], bloc: { type: "scale_pattern", caption: "Do majeur autour de la forme D : les Do en ambre", data: { startFret: 8, endFret: 14, rootColor: "amber", noteColor: "primary", strings: [
      { frets: [10, 12, 13], root: [] },
      { frets: [10, 12], root: [] },
      { frets: [9, 10, 12], root: [10] },
      { frets: [9, 10, 12], root: [] },
      { frets: [10, 12, 13], root: [13] },
      { frets: [10, 12, 13], root: [] },
    ] } } },
    { type: "idee", titre: "Autour de la forme C", texte: [
      "Tout en bas, avec les cordes à vide. Repères : Do (corde 5 case 3) et Do (corde 2 case 1).",
      "Douze cases plus haut, la même forme se joue sans corde à vide. Et là, elle se déplace dans toutes les tonalités.",
    ], bloc: { type: "scale_pattern", caption: "Do majeur autour de la forme C : les Do en ambre", data: { startFret: 0, endFret: 4, rootColor: "amber", noteColor: "primary", strings: [
      { frets: [0, 1, 3], root: [] },
      { frets: [0, 2, 3], root: [3] },
      { frets: [0, 2, 3], root: [] },
      { frets: [0, 2], root: [] },
      { frets: [0, 1, 3], root: [1] },
      { frets: [0, 1, 3], root: [] },
    ] } } },
    { type: "question", quizId: "q-scales-84" },
    { type: "a-toi", titre: "Une minute par zone",
      consigne: "En Do : cases 0 à 3, puis 2 à 6, 4 à 8, 7 à 10, 9 à 13. Une minute dans chacune : plaque l'accord, monte la gamme, redescends, replaque. Arrête-toi sur chaque Do.",
      bloc: { type: "fretboard_interactive", mode: "scale", root: "C", scale: "major", caption: "Do majeur sur tout le manche", displayMode: "notes", lang: "fr", compact: true },
      bpm: 60, minuteur: 300 },
    { type: "question", quizId: "q-scales-85" },
    { type: "recap", points: [
      "Chaque forme de CAGED est entourée de sa gamme.",
      "En Do : cases 0-3, 2-6, 4-8, 7-10 et 9-13.",
      "Dans chaque zone, repère d'abord les fondamentales.",
    ] },
  ],
  quiz: ["q-scales-83", "q-scales-84", "q-scales-85"],
};

export const quiz = [
  {id:"q-scales-83",courseId:"scales",lessonId:"scales-majeure-cinq-01",lvl:2,q:"Tu plaques un accord majeur, puis tu improvises dans la gamme qui l'entoure. Où sont tes notes de repos ?",o:["Sur les cordes à vide", "Sur la corde 1 uniquement", "Au début de chaque corde", "Là où tes doigts tenaient l'accord"],a:3,exp:"Les notes de l'accord sont le 1, le 3 et le 5 : celles qui se posent. L'accord te les montre du doigt.",xp:35},
  {id:"q-scales-84",courseId:"scales",lessonId:"scales-majeure-cinq-01",lvl:3,q:"En Ré majeur, la même zone se joue sans corde à vide. Entre quelles cases, si elle couvre 12 à 15 en Do ?",o:["Cases 2 à 5", "Cases 5 à 8", "Cases 7 à 10", "Cases 10 à 13"],a:0,exp:"Ré est deux cases au-dessus de Do : 14 à 17, ou douze cases plus bas, 2 à 5. La fondamentale est en case 5 de la corde 5.",xp:40},
  {id:"q-scales-85",courseId:"scales",lessonId:"scales-majeure-cinq-01",lvl:3,q:"En Sol majeur, tu joues autour du barré case 3, forme de Mi. Quelle position de la gamme est-ce ?",o:["La position 2", "Une position nouvelle", "La position 1", "La zone de la forme D"],a:2,exp:"Fondamentale sur la corde 6, sous l'index du barré : c'est la première forme que tu as apprise, vue maintenant autour de son accord.",xp:40},
];
