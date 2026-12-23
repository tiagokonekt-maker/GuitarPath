// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "harm-triades-grille-01", level: 7,
  title: "Accompagner avec des triades",
  duration: 9,
  gropiTip: "En groupe, demande-toi toujours ce que joue l'autre guitare, et va ailleurs : plus haut, plus rare, plus court. On te remarquera davantage en jouant moins.",
  cartes: [
    { type: "idee", titre: "La seconde guitare", texte: [
      "Une guitare joue Sol, Ré, Mi mineur, Do en accords ouverts. Si tu fais pareil, on entend une seule grosse guitare.",
      "Joue la même grille en triades, plus haut : l'oreille entend deux instruments.",
    ] },
    { type: "idee", titre: "Quatre accords, quatre cases", texte: [
      "Tout tient entre les cases 2 et 5, sur les cordes 3-2-1.",
      "Regarde la corde 1 : Sol, Fa#, Sol, Sol. Elle bouge d'une case, puis plus du tout. C'est elle que l'on suit.",
    ], bloc: { type: "tab", caption: "Sol, Ré, Mi mineur, Do, cordes 3-2-1", text: "Tab — accords de trois notes, cordes 3, 2, 1 : Sol 4-3-3 ; Ré 2-3-2 ; Mi mineur 4-5-3 ; Do 5-5-3.", data: { lines: [
      "e|-3---|-2---|-3---|-3---|",
      "B|-3---|-3---|-5---|-5---|",
      "G|-4---|-2---|-4---|-5---|",
      "D|-----|-----|-----|-----|",
      "A|-----|-----|-----|-----|",
      "E|-----|-----|-----|-----|",
    ] } } },
    { type: "question", quizId: "q-harm-81" },
    { type: "a-toi", titre: "La grille sans accord ouvert",
      consigne: "Un coup par temps, une mesure par accord, au clic. Prépare la forme suivante pendant le temps 4. Quatre tours sans t'arrêter, même si une note se tait.",
      bloc: { type: "tab", caption: "Sol, Ré, Mi mineur, Do, cordes 3-2-1", text: "Tab — accords de trois notes, cordes 3, 2, 1 : Sol 4-3-3 ; Ré 2-3-2 ; Mi mineur 4-5-3 ; Do 5-5-3.", data: { lines: [
      "e|-3---|-2---|-3---|-3---|",
      "B|-3---|-3---|-5---|-5---|",
      "G|-4---|-2---|-4---|-5---|",
      "D|-----|-----|-----|-----|",
      "A|-----|-----|-----|-----|",
      "E|-----|-----|-----|-----|",
    ] } },
      bpm: 70, minuteur: 120 },
    { type: "idee", titre: "Moins, mais mieux placé", texte: [
      "Deux coups secs, sur les temps 2 et 4. Entre les deux, relâche la main sans quitter les cordes : silence.",
      "Ou un seul coup par mesure, que tu laisses sonner. Les deux marchent : la place libre fait le groove.",
    ] },
    { type: "a-toi", titre: "Un étage plus haut",
      consigne: "La même grille, entre les cases 5 et 9. Joue-la deux fois en bas, deux fois en haut : couplet, refrain. Tu n'as rien changé, et la chanson s'est ouverte.",
      bloc: { type: "tab", caption: "La même grille, un étage plus haut", text: "Tab — accords de trois notes, cordes 3, 2, 1 : Sol 7-8-7 ; Ré 7-7-5 ; Mi mineur 9-8-7 ; Do 9-8-8.", data: { lines: [
      "e|-7---|-5---|-7---|-8---|",
      "B|-8---|-7---|-8---|-8---|",
      "G|-7---|-7---|-9---|-9---|",
      "D|-----|-----|-----|-----|",
      "A|-----|-----|-----|-----|",
      "E|-----|-----|-----|-----|",
    ] } },
      bpm: 70, minuteur: 120 },
    { type: "question", quizId: "q-harm-82" },
    { type: "question", quizId: "q-harm-83" },
    { type: "recap", points: [
      "Une grille en triades fait une vraie seconde guitare.",
      "Choisis des formes voisines : la note du dessus dessine une mélodie.",
      "Joue peu et court ; change d'étage pour le refrain.",
    ] },
  ],
  quiz: ["q-harm-81", "q-harm-82", "q-harm-83"],
};

export const quiz = [
  {id:"q-harm-81",courseId:"harmony",lessonId:"harm-triades-grille-01",lvl:3,q:"Tu joues Sol en cases 4-3-3. Quelle triade de Do choisis-tu pour bouger le moins possible ?",o:["12-13-12", "9-8-8", "5-5-3", "0-1-0"],a:2,exp:"En 5-5-3, le Sol de la corde 1 reste en place et les deux autres doigts bougent d'une ou deux cases.",xp:40},
  {id:"q-harm-82",courseId:"harmony",lessonId:"harm-triades-grille-01",lvl:2,q:"Le chant est dense et l'autre guitare gratte sans arrêt. Que joues-tu ?",o:["La même rythmique, plus fort", "Deux coups courts par mesure, plus haut", "Des accords ouverts à six cordes", "Un solo pendant le couplet"],a:1,exp:"Il reste de la place dans l'aigu et dans les silences. Un accompagnement se glisse là où les autres ne sont pas.",xp:35},
  {id:"q-harm-83",courseId:"harmony",lessonId:"harm-triades-grille-01",lvl:2,q:"Tu veux que le refrain s'ouvre, sans changer d'accords. Quelle solution est la plus simple avec tes triades ?",o:["Prendre les mêmes accords, un étage plus haut", "Descendre sur les cordes graves", "Accélérer le tempo", "Ajouter des accords au milieu"],a:0,exp:"Monter de registre éclaire la chanson tout de suite. L'harmonie ne bouge pas, le chant garde ses repères.",xp:35},
];
