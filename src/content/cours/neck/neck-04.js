// Leçon du module « neck » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
// CAGED, 1 sur 2 : les trois formes déjà connues, sur un seul accord. Suite : neck-04b.

export default {
  id: "neck-04", level: 7,
  title: "CAGED : les formes C, A et E",
  duration: 9,
  gropiTip: "Joue le même accord de C trois fois, dans ses trois formes, sur une chanson que tu connais. Le nom ne change pas, mais la couleur si : grave et ample, medium, brillante.",
  cartes: [
    { type: "idee", titre: "Un accord, plusieurs adresses", texte: [
      "C, A, G, E, D : tu connais ces cinq accords ouverts. Leurs noms mis bout à bout donnent le mot CAGED.",
      "Chaque forme se déplace comme un barré. Un même accord existe donc à cinq endroits du manche. Aujourd'hui, les trois que tu as déjà sous les doigts.",
    ], bloc: { type: "chord_diagram", caption: "Forme C : le C ouvert (x32010), fondamentale Do (corde 5 case 3)", data: { name: "C", frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], startFret: 1 } } },
    { type: "idee", titre: "Forme A : le barré case 3", texte: [
      "C'est le barré forme A, index en case 3.",
      "La fondamentale est sur la corde 5, sous l'index : Do (corde 5 case 3). La même que dans le C ouvert : les deux formes se touchent.",
    ], bloc: { type: "chord_diagram", caption: "Forme A : barré case 3 (x35553), fondamentale Do (corde 5 case 3)", data: { name: "C", frets: [-1, 3, 5, 5, 5, 3], fingers: [0, 1, 2, 3, 4, 1], startFret: 3, barre: { fret: 3, from: 1, to: 5 } } } },
    { type: "question", quizId: "q-neck-14-app" },
    { type: "idee", titre: "Forme E : le barré case 8", texte: [
      "Le barré forme E, index en case 8. Cette fois, la fondamentale est sur la corde 6 : Do (corde 6 case 8).",
      "Le même accord, plus haut, avec un son plus plein.",
    ], bloc: { type: "caged_form", caption: "Forme E : barré case 8 (8-10-10-9-8-8), fondamentale Do (corde 6 case 8)", data: { form: "E", root: "C", rootFret: 8, startFret: 7, frets: 5, notes: [{ string: 6, fret: 8, label: "Do", color: "amber", root: true }, { string: 5, fret: 10, label: "Sol", color: "primary" }, { string: 4, fret: 10, label: "Do", color: "amber", root: true }, { string: 3, fret: 9, label: "Mi", color: "primary" }, { string: 2, fret: 8, label: "Sol", color: "primary" }, { string: 1, fret: 8, label: "Do", color: "amber", root: true }] } } },
    { type: "a-toi", titre: "Trois fois C",
      consigne: "C ouvert, barré case 3, barré case 8 : quatre coups par forme au clic, puis redescends. Avant chaque forme, pose d'abord le doigt de la fondamentale et dis « Do ».",
      bloc: { type: "tab", caption: "L'accord C : formes C, A et E", text: "Tab — forme C : x-3-2-0-1-0 ; forme A : x-3-5-5-5-3 ; forme E : 8-10-10-9-8-8, de la corde 6 à la corde 1.", data: { lines: [
      "e|-0---|-3---|-8---|",
      "B|-1---|-5---|-8---|",
      "G|-0---|-5---|-9---|",
      "D|-2---|-5---|-10--|",
      "A|-3---|-3---|-10--|",
      "E|-----|-----|-8---|",
    ] } },
      bpm: 60, minuteur: 120 },
    { type: "question", quizId: "q-neck-12" },
    { type: "idee", titre: "Le mot donne l'ordre", texte: [
      "En montant le manche, les formes se suivent toujours dans l'ordre du mot : C, A, G, E, D, puis C de nouveau.",
      "Entre tes barrés des cases 3 et 8, il y a donc une place à prendre. Et une autre au-dessus : c'est la prochaine leçon.",
    ] },
    { type: "question", quizId: "q-neck-11" },
    { type: "recap", points: [
      "CAGED : cinq accords ouverts, cinq formes qui se déplacent.",
      "Pour l'accord C : forme C ouverte, A en case 3, E en case 8.",
      "La fondamentale guide : corde 5 pour C et A, corde 6 pour E.",
    ] },
  ],
  quiz: ["q-neck-11", "q-neck-12", "q-neck-14", "q-neck-14-app"],
};

export const quiz = [
  {id:"q-neck-11",courseId:"neck",lessonId:"neck-04",lvl:2,q:"En partant de la forme de C et en montant le manche, quelle forme vient juste après ?",o:["La forme de G","La forme de A","La forme de E","La forme de D"],a:1,exp:"Ordre fixe et cyclique : C → A → G → E → D, puis retour à C une octave plus haut. Cet ordre est valable pour TOUS les accords majeurs.",xp:30},
  {id:"q-neck-12",courseId:"neck",lessonId:"neck-04",lvl:3,q:"La forme E barrée case 7 donne quel accord majeur ?",o:["A","G","B","E"],a:2,exp:"Forme E ouverte = E. Décalée case 7, on monte de 7 demi-tons : Mi + 7dt = Si. Donc B. Vérification : la fondamentale est sur corde 6 case 7 = Si.",xp:45},
  {id:"q-neck-14",courseId:"neck",lessonId:"neck-04",lvl:3,q:"Tu joues un C en forme de A barrée. À quelle case se trouve le barré ?",o:["Case 3","Case 5","Case 8","Case 10"],a:0,exp:"En forme de A, la fondamentale est sur la corde 5, sous le barré. Do est à la case 3 de la corde 5 : barré case 3. La case 8 donnerait C en forme de E, fondamentale sur la corde 6.",xp:55},
  {id:"q-neck-14-app",courseId:"neck",lessonId:"neck-04",lvl:3,q:"Tu joues un E en forme de A barrée. À quelle case se trouve le barré ?",o:["Case 7","Case 5","Case 9","Case 12"],a:0,exp:"En forme de A, la fondamentale est sur la corde 5, sous le barré. Mi est à la case 7 de la corde 5 : barré case 7. La case 12 donnerait E en forme de E, fondamentale sur la corde 6.",xp:35},
];
