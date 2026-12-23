// Leçon du module « neck » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
// Triades sur le manche, 1 sur 2 : le set aigu. Suite : neck-05b.

export default {
  id: "neck-05", level: 7,
  title: "Triades : les cordes 1 à 3",
  duration: 9,
  gropiTip: "Gratte les trois cordes d'un coup sec, juste derrière le temps, et étouffe aussitôt. Ces petits accords aigus, c'est le son de la guitare reggae et funk.",
  cartes: [
    { type: "idee", titre: "Trois cordes, un accord", texte: [
      "Tu connais les triades et leurs inversions. Ici, on les pose sur le manche, trois cordes voisines à la fois.",
      "Le set le plus utilisé : cordes 3-2-1, aigu et brillant. C à l'état fondamental : Do (corde 3 case 5), Mi (corde 2 case 5), Sol (corde 1 case 3).",
    ], bloc: { type: "chord_diagram", caption: "C — état fondamental sur les cordes 3-2-1 (Do, Mi, Sol)", data: { name: "C", frets: [-1, -1, -1, 5, 5, 3], fingers: [0, 0, 0, 3, 4, 1], startFret: 3 } } },
    { type: "idee", titre: "Un cran plus haut", texte: [
      "Les mêmes trois notes, avec Mi en bas : Mi (corde 3 case 9), Sol (corde 2 case 8), Do (corde 1 case 8).",
      "C'est la 1re inversion. La note la plus grave nomme toujours la position.",
    ], bloc: { type: "chord_diagram", caption: "C — 1re inversion, Mi à la basse (cordes 3-2-1, case 8)", data: { name: "C", frets: [-1, -1, -1, 9, 8, 8], fingers: [0, 0, 0, 2, 1, 1], startFret: 8 } } },
    { type: "question", quizId: "q-neck-15" },
    { type: "idee", titre: "Encore un cran", texte: [
      "Sol passe en bas : Sol (corde 3 case 12), Do (corde 2 case 13), Mi (corde 1 case 12).",
      "Trois positions, et la boucle est bouclée : la suivante est la première, une octave plus haut.",
    ], bloc: { type: "chord_diagram", caption: "C — Sol à la basse (cordes 3-2-1, case 12)", data: { name: "C", frets: [-1, -1, -1, 12, 13, 12], fingers: [0, 0, 0, 1, 3, 2], startFret: 11 } } },
    { type: "a-toi", titre: "Trois C sur le set aigu",
      consigne: "Joue les trois positions en montant, puis redescends. Quatre temps chacune au clic, en grattant seulement les cordes 3-2-1. Dis à voix haute la note de basse de chaque position.",
      bloc: { type: "tab", caption: "C sur les cordes 3-2-1, en montant et en descendant", text: "Tab — accords de trois notes, cordes 3, 2, 1 : C 5-5-3 ; C 9-8-8 ; C 12-13-12 ; C 9-8-8 ; C 5-5-3.", data: { lines: [
      "e|-3---|-8---|-12--|-8---|-3---|",
      "B|-5---|-8---|-13--|-8---|-5---|",
      "G|-5---|-9---|-12--|-9---|-5---|",
      "D|-----|-----|-----|-----|-----|",
      "A|-----|-----|-----|-----|-----|",
      "E|-----|-----|-----|-----|-----|",
    ] } },
      bpm: 60, minuteur: 90 },
    { type: "idee", titre: "Où est la fondamentale ?", texte: [
      "Suis Do dans les trois positions : il est sur la corde 3, puis la corde 1, puis la corde 2.",
      "C'est ton repère pour changer d'accord. Déplace la forme pour que cette note devienne la fondamentale voulue.",
    ] },
    { type: "question", quizId: "q-neck-58" },
    { type: "a-toi", titre: "Et maintenant, G",
      consigne: "Trouve les trois triades de G sur le même set, en t'aidant des Sol que tu connais. Vérifie avec la tab : la plus grave est en case 3, la plus aiguë en case 10.",
      bloc: { type: "tab", caption: "G sur les cordes 3-2-1", text: "Tab — accords de trois notes, cordes 3, 2, 1 : G 4-3-3 ; G 7-8-7 ; G 12-12-10.", data: { lines: [
      "e|-3---|-7---|-10--|",
      "B|-3---|-8---|-12--|",
      "G|-4---|-7---|-12--|",
      "D|-----|-----|-----|",
      "A|-----|-----|-----|",
      "E|-----|-----|-----|",
    ] } },
      bpm: 60, minuteur: 120 },
    { type: "question", quizId: "q-neck-17" },
    { type: "recap", points: [
      "Une triade tient sur trois cordes voisines.",
      "C, cordes 3-2-1 : cases 5-5-3, 9-8-8 et 12-13-12.",
      "Repère la fondamentale dans chaque forme : elle te sert à transposer.",
    ] },
  ],
  quiz: ["q-neck-15", "q-neck-17", "q-neck-58"],
};

export const quiz = [
  {id:"q-neck-15",courseId:"neck",lessonId:"neck-05",lvl:3,q:"Sur les cordes 3-2-1, quelle note est sur la corde 3 dans C en 1re inversion ?",o:["Mi","Do","Sol","Si"],a:0,exp:"1re inversion = la tierce à la basse. Sur le set 3-2-1 : Mi (corde 3 case 9), Sol (corde 2 case 8), Do (corde 1 case 8). La note la plus grave nomme la position.",xp:45},
  {id:"q-neck-17",courseId:"neck",lessonId:"neck-05",lvl:3,q:"Tu joues une triade Sol-Do-Mi. Quel accord et quelle inversion ?",o:["C, état fondamental","G, 1ère inversion","Em, 2e inversion","C, 2e inversion"],a:3,exp:"Notes Sol-Do-Mi = Do-Mi-Sol réordonné. C'est C. Basse = Sol (la 5e), donc 2e inversion. Indication 'C/G' en symbole.",xp:55},
  {id:"q-neck-58",courseId:"neck",lessonId:"neck-05",lvl:3,q:"Tu joues C en cases 9-8-8, sur les cordes 3, 2 et 1. Tu montes la même forme de deux cases. Quel accord obtiens-tu ?",o:["E", "D", "G", "C, autre inversion"],a:1,exp:"Tout monte d'un ton : Do devient Ré, sur la corde 1 en case 10. Les cases sont 11-10-10.",xp:40},
];
