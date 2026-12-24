// Leçon du module « neck » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
// CAGED, 2 sur 2. Précédente : neck-04.

export default {
  id: "neck-04b", level: 7,
  title: "CAGED : les formes G et D, et le tour complet",
  duration: 10,
  gropiTip: "Après la forme D de l'accord C (case 10), la forme C revient en case 12, pile une octave au-dessus de la position ouverte. Le tour recommence toutes les douze cases.",
  cartes: [
    { type: "idee", titre: "La plus étirée", texte: [
      "Le G ouvert (320003) remonté de cinq cases : 8-7-5-5-5-8. Do est à la basse, Do (corde 6 case 8), et au milieu, Do (corde 3 case 5).",
      "Trop étirée ? Joue seulement les quatre cordes aiguës : index en barré case 5 sur les cordes 4, 3 et 2, auriculaire en case 8 sur la corde 1.",
    ], bloc: { type: "chord_diagram", caption: "Forme G : 875558, fondamentales Do (corde 6 case 8) et Do (corde 3 case 5)", data: { name: "C", frets: [8, 7, 5, 5, 5, 8], fingers: [3, 2, 1, 1, 1, 4], startFret: 5, barre: { fret: 5, from: 2, to: 4 } } } },
    { type: "question", quizId: "q-neck-52" },
    { type: "idee", titre: "La plus petite", texte: [
      "Le D ouvert (xx0232) remonté de dix cases, sur quatre cordes. La fondamentale est sur la corde 4 : Do (corde 4 case 10).",
      "Index case 10, majeur case 12 sur la corde 3, auriculaire case 13 sur la corde 2, annulaire case 12 sur la corde 1.",
    ], bloc: { type: "chord_diagram", caption: "Forme D : x-x-10-12-13-12, fondamentale Do (corde 4 case 10)", data: { name: "C", frets: [-1, -1, 10, 12, 13, 12], fingers: [0, 0, 1, 2, 4, 3], startFret: 10 } } },
    { type: "question", quizId: "q-neck-53" },
    { type: "idee", titre: "Elles s'emboîtent", texte: [
      "Deux formes voisines partagent toujours un Do. C et A : corde 5, case 3. A et G : corde 3, case 5.",
      "G et E : corde 6, case 8. E et D : corde 4, case 10. Ce Do commun est ta charnière : garde-le, et change de forme autour.",
    ], bloc: { type: "fretboard_interactive", mode: "chord", root: "C", chord: "maj", caption: "C : Do, Mi et Sol sur tout le manche", displayMode: "notes", lang: "fr", compact: true } },
    { type: "a-toi", titre: "Le tour complet",
      consigne: "Ouvert, case 3, case 5, case 8, case 10 : quatre coups par forme au clic, puis redescends. Pose d'abord la fondamentale. La forme G te résiste ? Garde ses quatre cordes aiguës.",
      bloc: { type: "tab", caption: "L'accord C dans ses cinq formes : C, A, G, E, D", text: "Tab — forme C : x-3-2-0-1-0 ; forme A : x-3-5-5-5-3 ; forme G : 8-7-5-5-5-8 ; forme E : 8-10-10-9-8-8 ; forme D : x-x-10-12-13-12, de la corde 6 à la corde 1.", data: { lines: [
      "e|-0---|-3---|-8---|-8---|-12--|",
      "B|-1---|-5---|-5---|-8---|-13--|",
      "G|-0---|-5---|-5---|-9---|-12--|",
      "D|-2---|-5---|-5---|-10--|-10--|",
      "A|-3---|-3---|-7---|-10--|-----|",
      "E|-----|-----|-8---|-8---|-----|",
    ] } },
      bpm: 60, minuteur: 180 },
    { type: "question", quizId: "q-neck-54" },
    { type: "recap", points: [
      "Pour l'accord C : forme C ouverte, A case 3, G case 5, E case 8, D case 10, puis C en case 12.",
      "Fondamentales : corde 5 pour C et A, corde 6 pour G et E, corde 4 pour D.",
      "Deux formes voisines partagent une fondamentale : c'est la charnière.",
    ] },
  ],
  quiz: ["q-neck-52", "q-neck-53", "q-neck-13", "q-neck-54", "q-fret-neck-05"],
};

export const quiz = [
  {id:"q-neck-52",courseId:"neck",lessonId:"neck-04b",lvl:3,q:"Tu joues Bb en forme de G. Où tombe la fondamentale de la corde 6 ?",o:["Case 3", "Case 8", "Case 6", "Case 1"],a:2,manche:{cibles:[[6,6]]},exp:"Si♭ est en case 6 de la corde 6. L'accord s'écrit 6-5-3-3-3-6 : le G ouvert, trois cases plus haut.",xp:40},
  {id:"q-neck-53",courseId:"neck",lessonId:"neck-04b",lvl:3,q:"Et F, avec cette petite forme sur quatre cordes : où est la fondamentale ?",o:["Corde 4, case 3", "Corde 4, case 5", "Corde 3, case 3", "Corde 5, case 8"],a:0,exp:"Fa est trois demi-tons au-dessus de Ré : corde 4, case 3. L'accord devient x-x-3-5-6-5.",xp:40},
  {id:"q-neck-13",courseId:"neck",lessonId:"neck-04b",lvl:2,q:"Quelle forme du CAGED a sa fondamentale la plus grave sur la corde 4 ?",o:["La forme D","La forme A","La forme E","La forme G"],a:0,exp:"Comme le D ouvert (xx0232), la forme D part de la corde 4. Les formes C et A ont leur fondamentale grave sur la corde 5, les formes G et E sur la corde 6.",xp:40},
  {id:"q-neck-54",courseId:"neck",lessonId:"neck-04b",lvl:3,q:"Tu joues C en forme de A, case 3, et tu veux monter d'une seule forme. Quelle note commune te sert de charnière ?",o:["Mi, corde 2 case 5", "Do, corde 5 case 3", "Sol, corde 4 case 5", "Do, corde 3 case 5"],a:3,exp:"Après A vient G. Les deux formes contiennent Do en case 5 de la corde 3 : c'est de là que tu pivotes.",xp:40},
  {id:"q-fret-neck-05",type:"fretboard",courseId:"neck",lessonId:"neck-04b",lvl:3,q:"CAGED : trouve tous les Do du manche, les fondamentales des cinq formes de l'accord C",concept:{type:"find_note",root:"C"},selectionRules:{mode:"all"},display:{showNotes:false},hint:"Do est en case 3 sur la corde 5 et en case 8 sur la corde 6 : cherche ensuite leurs octaves.",xp:50,exp:"Do en : corde 6 case 8, corde 5 case 3, corde 4 case 10, corde 3 case 5, corde 2 case 1, corde 1 case 8. Chaque forme du CAGED s'accroche à l'un d'eux."},
];
