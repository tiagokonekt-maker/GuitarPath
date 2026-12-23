// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-traverser-01", level: 6,
  title: "Changer de position au milieu d'une phrase",
  duration: 10,
  gropiTip: "Si le passage accroche, c'est presque toujours le pouce : il reste collé derrière le manche. Décolle-le juste avant le slide, et toute la main part avec le doigt.",
  cartes: [
    { type: "idee", titre: "Une couture invisible", texte: [
      "Tu connais les cinq positions et leurs départs. Souvent, on les joue l'une après l'autre, comme cinq petits solos.",
      "Le secret : changer pendant la phrase, pas entre deux phrases. Personne n'entend la couture.",
    ] },
    { type: "idee", titre: "Trois passages utiles", texte: [
      "Corde 3, de Ré à Mi (cases 7 et 9) : position 1 vers 2.",
      "Corde 2, de La à Do (cases 10 et 13) : position 2 vers 3.",
      "Corde 1, de Mi à Sol (cases 12 et 15) : position 3 vers 4.",
    ] },
    { type: "a-toi", titre: "Un passage à la fois",
      consigne: "Une mesure par passage, en slide. Répète chacun quatre fois avant le suivant. La main entière voyage, et le doigt garde sa pression jusqu'à l'arrivée.",
      bloc: { type: "tab", caption: "Les trois passages", text: "Tab — corde 3 : cases 5, 7 glissée jusqu'à 9 ; corde 2 : cases 8, 8, 10 glissée jusqu'à 13 ; corde 1 : cases 10, 10, 12 glissée jusqu'à 15, 12. Les notes : Do Ré Mi Sol, puis Sol La Do Ré, puis Ré Mi Sol Mi.", data: { lines: [
      "e|----------------------|---------------10-----|-10-----12/15--12-----|",
      "B|---------------8------|-8------10/13---------|----------------------|",
      "G|-5------7/9-----------|----------------------|----------------------|",
      "D|----------------------|----------------------|----------------------|",
      "A|----------------------|----------------------|----------------------|",
      "E|----------------------|----------------------|----------------------|",
    ] } },
      bpm: 60 },
    { type: "question", quizId: "q-impro-61" },
    { type: "idee", titre: "Regarde l'arrivée", texte: [
      "Pendant que la note de départ sonne, tes yeux sont déjà sur la case d'arrivée.",
      "Si tu suis ton doigt du regard, tu arrives en retard, ou une case à côté.",
    ] },
    { type: "a-toi", titre: "La grande traversée",
      consigne: "Une seule phrase, de la case 5 à la case 17. Joue-la d'abord sans clic, puis à 60. Cherche un son égal : à l'oreille, on ne doit pas deviner où tu changes de position.",
      bloc: { type: "tab", caption: "Position 1, 2, 3, puis tout en haut", text: "Tab — corde 3 : cases 5, 7 glissée jusqu'à 9 ; corde 2 : cases 8, 10 glissée jusqu'à 13 ; corde 1 : cases 10, 12 glissée jusqu'à 15, 17. Les notes : Do Ré Mi Sol, puis La Do Ré, puis Mi Sol La.", data: { lines: [
      "e|----------------------|--------10------------|-12/15--17------------|",
      "B|---------------8------|-10/13----------------|----------------------|",
      "G|-5------7/9-----------|----------------------|----------------------|",
      "D|----------------------|----------------------|----------------------|",
      "A|----------------------|----------------------|----------------------|",
      "E|----------------------|----------------------|----------------------|",
    ] } },
      bpm: 60, minuteur: 120 },
    { type: "question", quizId: "q-impro-62" },
    { type: "a-toi", titre: "Le solo qui voyage",
      consigne: "Ouvre « Improviser » ou enregistre Am. Improvise en partant de la position 1. Règle du jeu : chaque phrase finit dans une autre position que celle où elle a commencé. Quatre minutes.",
      bloc: { type: "fretboard_interactive", mode: "scale", root: "A", scale: "pentatonic_minor", caption: "La pentatonique mineure sur tout le manche", displayMode: "notes", lang: "fr", compact: true },
      minuteur: 240 },
    { type: "question", quizId: "q-impro-63" },
    { type: "recap", points: [
      "Change de position pendant la phrase, pas entre deux.",
      "Trois passages : corde 3 (7 à 9), corde 2 (10 à 13), corde 1 (12 à 15).",
      "Regarde la case d'arrivée avant de partir.",
    ] },
  ],
  quiz: ["q-impro-61", "q-impro-62", "q-impro-63"],
};

export const quiz = [
  {id:"q-impro-61",courseId:"impro",lessonId:"impro-traverser-01",lvl:2,q:"Tu joues la même chose en Do pentatonique mineure. Le passage de la position 1 à la 2, corde 3, va…",o:["De la case 7 à la 9", "De la case 9 à la 11", "De la case 12 à la 14", "De la case 10 à la 12"],a:3,exp:"De La à Do, tout monte de trois cases : 7 et 9 deviennent 10 et 12.",xp:35},
  {id:"q-impro-62",courseId:"impro",lessonId:"impro-traverser-01",lvl:2,q:"Tu finis chaque phrase avant de changer de zone. Qu'est-ce que ça donne à l'écoute ?",o:["Un solo plus fluide", "Des morceaux séparés, un par position", "Un changement de tonalité", "Un rythme plus régulier"],a:1,exp:"Chaque position devient un petit solo à part. En passant pendant la phrase, tu gardes une seule histoire.",xp:35},
  {id:"q-impro-63",courseId:"impro",lessonId:"impro-traverser-01",lvl:1,q:"Ton slide arrive souvent une case trop loin. Que corriges-tu en premier ?",o:["Ton regard, posé d'avance sur l'arrivée", "La pression, en appuyant plus fort", "Le tempo, en accélérant", "Le doigt, en prenant l'auriculaire"],a:0,exp:"La main suit les yeux. Regarde la case visée avant de bouger, et le doigt s'arrête au bon endroit.",xp:30},
];
