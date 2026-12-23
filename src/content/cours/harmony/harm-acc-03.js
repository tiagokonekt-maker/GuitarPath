// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
// Fa par étapes : le petit Fa (xx3211), le changement Do–Fa, puis le Fa
// complet (133211) qui prépare le barré forme Mi (harm-acc-04).

const FA_PETIT = { type: "chord_diagram", caption: "Petit F — xx3211 : l'index appuie les cordes 1 et 2", data: { name: "F", frets: [-1, -1, 3, 2, 1, 1], fingers: [0, 0, 3, 2, 1, 1], startFret: 1, barre: { fret: 1, from: 4, to: 5 } } };
const DO = { type: "chord_diagram", caption: "C — x32010 : le point de départ", data: { name: "C", frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], startFret: 1 } };
const FA = { type: "chord_diagram", caption: "F complet — 133211 : l'index barre les six cordes", data: { name: "F", frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], startFret: 1, barre: { fret: 1, from: 0, to: 5 } } };

export default {
  id: "harm-acc-03", level: 4,
  title: "Le petit F, puis le F complet",
  duration: 9,
  gropiTip: "Si la corde 2 frise dans ton petit F, regarde où tombe le pli de ton index : déplace-le d'un millimètre vers la tête ou vers le chevalet, la corde trouvera la partie dure du doigt.",
  cartes: [
    { type: "idee", titre: "Pourquoi F fait peur", texte: [
      "F n'a pas de forme simple à vide : un doigt doit appuyer plusieurs cordes à la fois. C'est le premier vrai cap du guitariste.",
      "On y va par étapes : le petit F d'abord, le F complet ensuite.",
    ] },
    { type: "idee", titre: "Le petit F (xx3211)", texte: [
      "L'index se couche sur les cordes 1 et 2, case 1. Majeur sur la corde 3 case 2, annulaire sur la corde 4 case 3.",
      "Gratte seulement les quatre cordes aiguës : Fa, La, Do et Fa.",
    ], bloc: FA_PETIT },
    { type: "question", quizId: "q-harm-fa-new-01-app" },
    { type: "idee", titre: "Faire sonner les cordes 1 et 2", texte: [
      "Place l'index juste derrière la frette, un peu roulé sur son côté, côté pouce : la partie osseuse appuie mieux que la pulpe.",
      "Joue les cordes une par une. Une corde frise ? Rapproche l'index de la frette avant d'appuyer plus fort.",
    ] },
    { type: "idee", titre: "De C à F", texte: [
      "Bonne nouvelle : la forme de C se décale d'une corde vers l'aigu. L'annulaire passe de la corde 5 à la corde 4, le majeur de la corde 4 à la corde 3, en gardant leurs cases.",
      "L'index reste en case 1 et se couche sur la corde 1.",
    ], bloc: DO },
    { type: "question", quizId: "q-harm-fa-new-02-app" },
    { type: "a-toi", titre: "C ↔ petit F",
      consigne: "C, quatre coups, puis petit F, quatre coups. Déplace annulaire et majeur ensemble, d'un bloc. Deux minutes au clic : à la fin, le F doit sonner dès le premier coup.",
      bloc: FA_PETIT, bpm: 60, minuteur: 120 },
    { type: "idee", titre: "Vers le F complet", texte: [
      "C'est la forme de E décalée d'une case, l'index jouant le rôle du sillet sur les six cordes. Majeur sur la corde 3 case 2, annulaire sur la corde 5 case 3, auriculaire sur la corde 4 case 3.",
      "Étape intermédiaire : x33211, sans la corde 6. Le petit F suffit déjà pour la plupart des chansons.",
    ], bloc: FA },
    { type: "question", quizId: "q-harm-fa-new-03-app" },
    { type: "recap", points: [
      "Petit F (xx3211) : l'index couché sur les cordes 1 et 2, quatre cordes grattées.",
      "De C à F, la forme se décale d'une corde vers l'aigu ; l'index reste en case 1.",
      "F complet (133211) = la forme de E, une case plus haut, l'index en barré.",
    ] },
  ],
  quiz: ["q-harm-fa-new-01", "q-harm-fa-new-02", "q-harm-fa-new-03", "q-harm-fa-new-01-app", "q-harm-fa-new-02-app", "q-harm-fa-new-03-app"],
};

export const quiz = [
  {id:"q-harm-fa-new-01",courseId:"harmony",lessonId:"harm-acc-03",lvl:1,q:"Dans le petit F, quel doigt appuie deux cordes à la fois ?",o:["L'index","Le majeur","L'annulaire","L'auriculaire"],a:0,exp:"L'index se couche sur les cordes 1 et 2 en case 1 ; majeur et annulaire n'appuient qu'une corde chacun.",xp:25},
  {id:"q-harm-fa-new-01-app",courseId:"harmony",lessonId:"harm-acc-03",lvl:1,q:"Dans le petit F, l'index couché en case 1 appuie les cordes 1 et 2. Quelles notes fait-il sonner ?",o:["Fa et Do","Fa et La","Mi et Si","Fa# et Do#"],a:0,exp:"Corde 1 case 1 : Fa. Corde 2 case 1 : Do. Avec La (corde 3 case 2) et Fa (corde 4 case 3), on obtient Fa, La, Do : l'accord de F.",xp:25},
  {id:"q-harm-fa-new-02",courseId:"harmony",lessonId:"harm-acc-03",lvl:2,q:"Pour passer de C au petit F, que font l'annulaire et le majeur ?",o:["Ils se décalent d'une corde vers l'aigu","Ils montent de deux cases","Ils restent exactement en place","Ils se décalent vers les graves"],a:0,exp:"Annulaire de la corde 5 à la corde 4 (case 3), majeur de la corde 4 à la corde 3 (case 2) : même forme, une corde plus loin.",xp:30},
  {id:"q-harm-fa-new-03",courseId:"harmony",lessonId:"harm-acc-03",lvl:2,q:"Le F complet reprend la forme de quel accord ouvert, une case plus haut ?",o:["E","A","D","C"],a:0,exp:"E = 022100. Décale-le d'une case et barre la case 1 avec l'index : 133211, c'est F.",xp:30},
  {id:"q-harm-fa-new-02-app",courseId:"harmony",lessonId:"harm-acc-03",lvl:2,q:"Tu joues la forme du petit F deux cases plus haut : index couché en case 3 sur les cordes 1 et 2. Quel accord obtiens-tu ?",o:["G","A","E","F#"],a:0,exp:"Deux cases = un ton : F monte à G. Les notes deviennent Sol (corde 4 case 5), Si (corde 3 case 4), Ré (corde 2 case 3) et Sol (corde 1 case 3).",xp:30},
  {id:"q-harm-fa-new-03-app",courseId:"harmony",lessonId:"harm-acc-03",lvl:2,q:"Tu gardes la forme du F complet mais tu barres la case 5. Quel accord obtiens-tu ?",o:["A","G","B","C"],a:0,exp:"Le F complet a sa fondamentale sur la corde 6 case 1. Quatre cases plus haut, la corde 6 case 5 donne La : c'est un A.",xp:30},
];
