// Leçon du module « neck » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
// Triades sur le manche, 2 sur 2 : le set du milieu, et le chemin le plus court. Précédente : neck-05.

export default {
  id: "neck-05b", level: 7,
  title: "Triades : les cordes 2 à 4",
  duration: 9,
  gropiTip: "Si une autre guitare joue des accords ouverts, prends ce set-là : il se glisse entre la basse et le chant, et personne ne se marche dessus.",
  cartes: [
    { type: "idee", titre: "Un son plus rond", texte: [
      "Même principe, un groupe de cordes plus bas. Le son perd du brillant et gagne du corps.",
      "Do à l'état fondamental : Do (corde 4 case 10), Mi (corde 3 case 9), Sol (corde 2 case 8). Une diagonale bien droite.",
    ], bloc: { type: "chord_diagram", caption: "Do majeur — état fondamental sur les cordes 4-3-2", data: { name: "Do", frets: [-1, -1, 10, 9, 8, -1], fingers: [0, 0, 3, 2, 1, 0], startFret: 8 } } },
    { type: "idee", titre: "Un seul doigt", texte: [
      "Sol à la basse, et tout s'aligne : Sol (corde 4 case 5), Do (corde 3 case 5), Mi (corde 2 case 5).",
      "Tu peux la jouer d'un seul doigt, couché. C'est la forme du La ouvert, sans la basse.",
    ], bloc: { type: "chord_diagram", caption: "Do majeur — 2e inversion, cordes 4-3-2, case 5", data: { name: "Do", frets: [-1, -1, 5, 5, 5, -1], fingers: [0, 0, 1, 1, 1, 0], startFret: 4 } } },
    { type: "question", quizId: "q-neck-59" },
    { type: "a-toi", titre: "Trois Do, set du milieu",
      consigne: "Case 5, case 8, case 12, puis redescends. Quatre temps par position au clic. Étouffe la corde 1 avec le bas de l'index : on ne doit entendre que trois notes.",
      bloc: { type: "tab", caption: "Do majeur sur les cordes 4-3-2", text: "Tab — accords de trois notes, cordes 4, 3, 2 : Do 5-5-5 ; Do 10-9-8 ; Do 14-12-13 ; Do 10-9-8 ; Do 5-5-5.", data: { lines: [
      "e|-----|-----|-----|-----|-----|",
      "B|-5---|-8---|-13--|-8---|-5---|",
      "G|-5---|-9---|-12--|-9---|-5---|",
      "D|-5---|-10--|-14--|-10--|-5---|",
      "A|-----|-----|-----|-----|-----|",
      "E|-----|-----|-----|-----|-----|",
    ] } },
      bpm: 60, minuteur: 90 },
    { type: "idee", titre: "Le chemin le plus court", texte: [
      "De Do à Sol, inutile de sauter. Reste en case 5 et cherche la forme de Sol la plus proche : 5-4-3.",
      "La note Sol ne bouge pas, les deux autres descendent d'une ou deux cases. Le changement s'entend, la main ne bouge presque pas.",
    ] },
    { type: "question", quizId: "q-neck-60" },
    { type: "a-toi", titre: "Do, Fa, Do, Sol",
      consigne: "Une mesure par accord, quatre petits coups chacun. Fais bouger les doigts le moins possible, et écoute la note commune qui reste en place.",
      bloc: { type: "tab", caption: "I, IV, I, V sans quitter la case 5", text: "Tab — accords de trois notes, cordes 4, 3, 2 : Do 5-5-5 ; Fa 7-5-6 ; Do 5-5-5 ; Sol 5-4-3.", data: { lines: [
      "e|-----|-----|-----|-----|",
      "B|-5---|-6---|-5---|-3---|",
      "G|-5---|-5---|-5---|-4---|",
      "D|-5---|-7---|-5---|-5---|",
      "A|-----|-----|-----|-----|",
      "E|-----|-----|-----|-----|",
    ] } },
      bpm: 70, minuteur: 120 },
    { type: "idee", titre: "Et plus grave encore", texte: [
      "Les cordes 5-4-3 donnent un son plus épais : Do (corde 5 case 3), Mi (corde 4 case 2), Sol sur la corde 3 à vide.",
      "Dans le grave, trois notes serrées deviennent vite boueuses. Garde ce set pour un riff, pas pour une nappe.",
    ] },
    { type: "question", quizId: "q-neck-61" },
    { type: "recap", points: [
      "Cordes 4-3-2 : 5-5-5, 10-9-8 et 14-12-13 pour Do.",
      "Entre deux accords, prends la forme la plus proche.",
      "Une note commune qui reste en place, et l'enchaînement devient fluide.",
    ] },
  ],
  quiz: ["q-neck-59", "q-neck-60", "q-neck-61"],
};

export const quiz = [
  {id:"q-neck-59",courseId:"neck",lessonId:"neck-05b",lvl:3,q:"Tu couches un doigt en case 7 sur les cordes 4, 3 et 2. Quel accord entends-tu ?",o:["Ré majeur", "Sol majeur", "La majeur", "Mi mineur"],a:0,exp:"La, Ré, Fa# : c'est Ré majeur, sa quinte à la basse. Case 5 donnait Do, deux cases plus haut donnent Ré.",xp:40},
  {id:"q-neck-60",courseId:"neck",lessonId:"neck-05b",lvl:3,q:"Tu passes de Do (Do, Mi, Sol) à Fa (Fa, La, Do) au plus court. Quelle note gardes-tu ?",o:["Mi", "Sol", "Do", "Fa"],a:2,exp:"Do est dans les deux accords. Mi monte d'un demi-ton vers Fa, et Sol d'un ton vers La.",xp:40},
  {id:"q-neck-61",courseId:"neck",lessonId:"neck-05b",lvl:2,q:"Une autre guitare tient des accords ouverts dans le grave. Où places-tu tes triades ?",o:["Sur les cordes 6-5-4", "Sur les cordes 5-4-3", "Au même endroit qu'elle", "Sur les cordes 4-3-2 ou 3-2-1"],a:3,exp:"Deux guitares dans le même registre se couvrent. Plus haut, tes trois notes s'entendent sans forcer.",xp:35},
];
