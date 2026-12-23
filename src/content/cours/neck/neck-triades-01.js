// Leçon du module « neck » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "neck-triades-01", level: 7,
  title: "Triades mineures et enchaînements",
  duration: 9,
  gropiTip: "Joue une grille en triades et chante seulement la note la plus aiguë de chaque accord. Si ça fait une mélodie, ton enchaînement est bon.",
  cartes: [
    { type: "idee", titre: "Une case, et tout change", texte: [
      "Pour passer de majeur à mineur, seule la tierce descend, d'une case.",
      "Sur les cordes 3-2-1, le Mi (corde 2 case 5) recule en case 4 : Mi♭. Do devient Do mineur, les deux autres doigts restent.",
    ], bloc: { type: "chord_diagram", caption: "Do mineur — cordes 3-2-1 : Do, Mi♭, Sol", data: { name: "Cm", frets: [-1, -1, -1, 5, 4, 3], fingers: [0, 0, 0, 3, 2, 1], startFret: 3 } } },
    { type: "idee", titre: "Trouve la tierce", texte: [
      "La tierce n'est pas toujours sur la même corde : elle voyage avec l'inversion.",
      "Fondamentale en bas : elle est au milieu. Tierce en bas : c'est la basse elle-même. Quinte en bas : c'est la note la plus aiguë.",
    ] },
    { type: "question", quizId: "q-neck-62" },
    { type: "a-toi", titre: "Majeur, mineur",
      consigne: "Deux coups majeurs, deux coups mineurs, dans les trois positions. Un seul doigt bouge à chaque fois. Dis « tierce » au moment où elle descend.",
      bloc: { type: "tab", caption: "Do majeur puis Do mineur, trois positions", text: "Tab — accords de trois notes, cordes 3, 2, 1 : Do 5-5-3 ; Do mineur 5-4-3 ; Do 9-8-8 ; Do mineur 8-8-8 ; Do 12-13-12 ; Do mineur 12-13-11.", data: { lines: [
      "e|-3---3---|-8---8---|-12--11--|",
      "B|-5---4---|-8---8---|-13--13--|",
      "G|-5---5---|-9---8---|-12--12--|",
      "D|---------|---------|---------|",
      "A|---------|---------|---------|",
      "E|---------|---------|---------|",
    ] } },
      bpm: 60, minuteur: 90 },
    { type: "idee", titre: "Deux accords à une note près", texte: [
      "Do majeur : Do, Mi, Sol. La mineur : La, Do, Mi. Deux notes communes !",
      "Il suffit de monter Sol jusqu'à La, corde 1, de la case 3 à la case 5. Une triade et sa relative mineure sont toujours aussi proches.",
    ] },
    { type: "question", quizId: "q-neck-63" },
    { type: "a-toi", titre: "La grille au plus court",
      consigne: "Do, La mineur, Fa, Sol, une mesure chacun. Quatre petits coups par accord, cordes 3-2-1. Repère à chaque changement ce qui reste et ce qui bouge.",
      bloc: { type: "tab", caption: "Do, La mineur, Fa, Sol entre les cases 3 et 6", text: "Tab — accords de trois notes, cordes 3, 2, 1 : Do 5-5-3 ; La mineur 5-5-5 ; Fa 5-6-5 ; Sol 4-3-3.", data: { lines: [
      "e|-3---|-5---|-5---|-3---|",
      "B|-5---|-5---|-6---|-3---|",
      "G|-5---|-5---|-5---|-4---|",
      "D|-----|-----|-----|-----|",
      "A|-----|-----|-----|-----|",
      "E|-----|-----|-----|-----|",
    ] } },
      bpm: 70, minuteur: 120 },
    { type: "question", quizId: "q-neck-16" },
    { type: "recap", points: [
      "De majeur à mineur, seule la tierce descend d'une case.",
      "La tierce change de corde avec l'inversion.",
      "Do et La mineur ont deux notes communes : un seul doigt bouge.",
    ] },
  ],
  quiz: ["q-neck-62", "q-neck-63", "q-neck-16"],
};

export const quiz = [
  {id:"q-neck-62",courseId:"neck",lessonId:"neck-triades-01",lvl:3,q:"Sol majeur en cases 4-3-3, sur les cordes 3, 2 et 1 : Si, Ré, Sol. Quelle note baisses-tu pour obtenir Sol mineur ?",o:["Le Sol de la corde 1", "Le Ré de la corde 2", "Le Si de la corde 3", "Les trois à la fois"],a:2,exp:"Si est la tierce de Sol. Une case plus bas, c'est Si♭ : l'accord devient 3-3-3, Sol mineur.",xp:40},
  {id:"q-neck-63",courseId:"neck",lessonId:"neck-triades-01",lvl:3,q:"Tu tiens Fa majeur : Fa, La, Do. Quelle seule note bouges-tu pour obtenir Ré mineur ?",o:["Do, qui monte sur Ré", "Fa, qui monte sur Sol", "La, qui descend sur Sol", "Do, qui descend sur Si"],a:0,exp:"Ré mineur : Ré, Fa, La. Fa et La restent, Do monte d'un ton.",xp:40},
  {id:"q-neck-16",courseId:"neck",lessonId:"neck-triades-01",lvl:3,q:"Quelle triade contient les notes Mi-Sol-Si ?",o:["Mi majeur","Sol majeur","Mi mineur","Si diminué"],a:2,exp:"Mi-Sol-Si : intervalle Mi→Sol = 3dt (tierce mineure), Mi→Si = 7dt (quinte juste). Triade mineure = 1-♭3-5. Donc Em (Mi mineur).",xp:45},
];
