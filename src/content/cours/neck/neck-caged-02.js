// Leçon du module « neck » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "neck-caged-02", level: 7,
  title: "CAGED dans une autre tonalité",
  duration: 9,
  gropiTip: "Une tonalité par jour, cinq formes, deux minutes. Au bout de deux semaines, on te dit un accord et tu vois cinq endroits où le jouer.",
  cartes: [
    { type: "idee", titre: "Le départ change, pas l'ordre", texte: [
      "C, A, G, E, D, puis C : c'est une boucle. Pour l'accord C, tu y entres par la forme C, parce que c'est l'accord ouvert.",
      "Pour l'accord G, tu entres par la forme G. La suite ne change pas : E, D, C, A.",
    ], bloc: { type: "note_grid", caption: "Sol sur la corde 6, à douze cases d'écart", data: { string: 6, stringName: "Mi grave", maxFret: 15, highlights: [{ fret: 3, label: "Sol", color: "amber" }, { fret: 15, label: "Sol", color: "amber" }] } } },
    { type: "question", quizId: "q-neck-55" },
    { type: "idee", titre: "Suis les fondamentales", texte: [
      "Pose un doigt sur chaque Sol : Sol (corde 6 case 3), Sol (corde 4 case 5), Sol (corde 5 case 10).",
      "Autour du premier, les formes G et E. Autour du deuxième, D. Autour du dernier, C et A.",
    ], bloc: { type: "chord_diagram", caption: "G en forme D : x-x-5-7-8-7, fondamentale Sol (corde 4 case 5)", data: { name: "G", frets: [-1, -1, 5, 7, 8, 7], fingers: [0, 0, 1, 2, 4, 3], startFret: 5 } } },
    { type: "a-toi", titre: "Le tour de G",
      consigne: "G ouvert, barré case 3, petite forme case 5, forme C autour de la case 9, barré case 10. Quatre coups chacun, puis redescends. Annonce la forme avant de la poser.",
      bloc: { type: "tab", caption: "L'accord G dans ses cinq formes : G, E, D, C, A", text: "Tab — forme G : 3-2-0-0-0-3 ; forme E : 3-5-5-4-3-3 ; forme D : x-x-5-7-8-7 ; forme C : x-10-9-7-8-7 ; forme A : x-10-12-12-12-10, de la corde 6 à la corde 1.", data: { lines: [
      "e|-3---|-3---|-7---|-7---|-10--|",
      "B|-0---|-3---|-8---|-8---|-12--|",
      "G|-0---|-4---|-7---|-7---|-12--|",
      "D|-0---|-5---|-5---|-9---|-12--|",
      "A|-2---|-5---|-----|-10--|-10--|",
      "E|-3---|-3---|-----|-----|-----|",
    ] } },
      bpm: 60, minuteur: 180 },
    { type: "question", quizId: "q-neck-56" },
    { type: "idee", titre: "A, deux cases plus haut", texte: [
      "Tout ce que tu viens de jouer glisse de deux cases, et te voilà sur A.",
      "Seule nouveauté : la forme A passe devant, puisque A se joue ouvert. L'ordre devient A, G, E, D, C.",
    ] },
    { type: "a-toi", titre: "Le tour de A",
      consigne: "A ouvert, puis cherche les quatre autres formes sans schéma, fondamentale d'abord. Bloqué ? Reprends la forme jouée pour G et monte de deux cases. Vérifie à l'oreille : c'est toujours le même accord.",
      bpm: 60, minuteur: 180 },
    { type: "question", quizId: "q-neck-57" },
    { type: "recap", points: [
      "L'ordre C-A-G-E-D tourne en boucle ; on y entre par l'accord ouvert.",
      "Repère d'abord les fondamentales, la forme vient autour.",
      "Un tour appris sur G donne A, deux cases plus haut.",
    ] },
  ],
  quiz: ["q-neck-55", "q-neck-56", "q-neck-57"],
};

export const quiz = [
  {id:"q-neck-55",courseId:"neck",lessonId:"neck-caged-02",lvl:3,q:"Tu pars du A ouvert et tu montes. Dans quel ordre viennent les formes suivantes ?",o:["E, D, C, G", "C, D, E, G", "G, E, D, C", "D, C, G, E"],a:2,exp:"Le mot tourne en boucle : après A viennent G, E, D, puis C, et de nouveau A en case 12.",xp:40},
  {id:"q-neck-56",courseId:"neck",lessonId:"neck-caged-02",lvl:3,q:"Tu joues E en forme de C. Où se place la fondamentale, corde 5 ?",o:["Case 3", "Case 7", "Case 5", "Case 12"],a:1,manche:{cibles:[[5,7]]},exp:"Mi est en case 7 de la corde 5. La forme de C monte de quatre cases : x-7-6-4-5-4.",xp:40},
  {id:"q-neck-57",courseId:"neck",lessonId:"neck-caged-02",lvl:3,q:"Un accord a sa fondamentale en case 7 de la corde 6, en barré forme de E. Quelle forme trouves-tu juste au-dessus ?",o:["La forme D, fondamentale en case 9 de la corde 4", "La forme A, fondamentale en case 7 de la corde 5", "La forme G, fondamentale en case 7 de la corde 6", "La forme C, fondamentale en case 14 de la corde 5"],a:0,exp:"C'est un B. Après E vient D : la fondamentale passe sur la corde 4, en case 9.",xp:40},
];
