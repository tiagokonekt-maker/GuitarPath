// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
// Les accords de septième, 2 sur 2 : les deux instables. Précédente : harm-c3-02.

export default {
  id: "harm-c3-02b", level: 7,
  title: "Demi-diminué et diminué",
  duration: 9,
  gropiTip: "Tu croises un dim7 impossible à jouer dans une grille ? Déplace-le de trois cases, dans un sens ou dans l'autre : c'est le même accord.",
  cartes: [
    { type: "idee", titre: "Deux accords de passage", texte: [
      "Une tierce mineure et une quinte diminuée : la base est instable. Selon la 7e qu'on ajoute, on obtient deux accords.",
      "On ne s'arrête pas dessus. On les traverse, pour aller quelque part.",
    ], bloc: { type: "ecoute", caption: "Les deux instables sur Do", data: { sons: [
      { titre: "Cm7♭5", sous: "Do, Mi♭, Sol♭, Si♭", audio: { type: "accord", notes: ["C3", "F#3", "A#3", "D#4"] } },
      { titre: "Cdim7", sous: "Do, Mi♭, Sol♭, La", audio: { type: "accord", notes: ["C3", "F#3", "A3", "D#4"] } },
    ] } } },
    { type: "idee", titre: "m7♭5, le demi-diminué", texte: [
      "1-♭3-♭5-♭7. Bm7♭5 = Si Ré Fa La : c'est l'accord du vii en Do majeur.",
      "On le rencontre surtout en mineur, où il prépare la dominante : Bm7♭5, puis E7, puis La mineur.",
    ], bloc: { type: "chord_diagram", caption: "Bm7♭5 — x2323x : Si, Fa, La, Ré", data: { name: "Bm7b5", frets: [-1, 2, 3, 2, 3, -1], fingers: [0, 1, 3, 2, 4, 0], startFret: 1 } } },
    { type: "a-toi", titre: "Vers La mineur",
      consigne: "Deux mesures de La mineur, une de Bm7♭5, une de E7, en boucle. Écoute : le premier assombrit, le deuxième tire, La mineur repose.",
      bloc: { type: "tab", caption: "La mineur, La mineur, Bm7♭5, E7", text: "Tab — La mineur : x-0-2-2-1-0 ; La mineur : x-0-2-2-1-0 ; Bm7♭5 : x-2-3-2-3-x ; E7 : 0-2-0-1-0-0, de la corde 6 à la corde 1.", data: { lines: [
      "e|-0---|-0---|-----|-0---|",
      "B|-1---|-1---|-3---|-0---|",
      "G|-2---|-2---|-2---|-1---|",
      "D|-2---|-2---|-3---|-0---|",
      "A|-0---|-0---|-2---|-2---|",
      "E|-----|-----|-----|-0---|",
    ] } },
      bpm: 60, minuteur: 90 },
    { type: "question", quizId: "q-harm-84" },
    { type: "idee", titre: "dim7, l'accord symétrique", texte: [
      "1-♭3-♭5-𝄫7. Toutes ses notes sont à trois demi-tons l'une de l'autre.",
      "Déplace la forme de trois cases : tu retombes sur les mêmes notes. Une seule forme donne donc quatre accords.",
    ], bloc: { type: "chord_diagram", caption: "Cdim7 — xx1212 : Mi♭, La, Do, Sol♭", data: { name: "Cdim7", frets: [-1, -1, 1, 2, 1, 2], fingers: [0, 0, 1, 3, 2, 4], startFret: 1 } } },
    { type: "question", quizId: "q-harm-08" },
    { type: "a-toi", titre: "Le pont chromatique",
      consigne: "Do, Do#dim7, Ré mineur, Sol7, une mesure chacun. La basse monte pas à pas : Do, Do#, Ré. Le dim7 sert de marche entre les deux accords.",
      bloc: { type: "tab", caption: "Do, Do#dim7, Ré mineur, Sol7", text: "Tab — Do : x-3-2-0-1-0 ; Do#dim7 : x-4-5-3-5-x ; Ré mineur : x-x-0-2-3-1 ; Sol7 : 3-2-0-0-0-1, de la corde 6 à la corde 1.", data: { lines: [
      "e|-0---|-----|-1---|-1---|",
      "B|-1---|-5---|-3---|-0---|",
      "G|-0---|-3---|-2---|-0---|",
      "D|-2---|-5---|-0---|-0---|",
      "A|-3---|-4---|-----|-2---|",
      "E|-----|-----|-----|-3---|",
    ] } },
      bpm: 66, minuteur: 120 },
    { type: "question", quizId: "q-logic-09" },
    { type: "recap", points: [
      "m7♭5 = 1-♭3-♭5-♭7 : il prépare la dominante en mineur.",
      "dim7 = 1-♭3-♭5-𝄫7 : symétrique, il se répète toutes les trois cases.",
      "Les deux sont instables : on les traverse.",
    ] },
  ],
  quiz: ["q-harm-84", "q-harm-08", "q-logic-09", "q-harm-85"],
};

export const quiz = [
  {id:"q-harm-84",courseId:"harmony",lessonId:"harm-c3-02b",lvl:3,q:"Une chanson en Ré mineur prépare sa dominante, La7. Quel accord demi-diminué places-tu juste avant ?",o:["Bm7♭5", "Em7♭5", "Am7♭5", "Dm7♭5"],a:1,exp:"C'est le ii de la gamme mineure : Mi en Ré mineur, comme Si en La mineur. Em7♭5, La7, Ré mineur.",xp:40},
  {id:"q-harm-08",courseId:"harmony",lessonId:"harm-c3-02b",lvl:3,q:"Quelle est la différence entre m7b5 et dim7 ?",o:["Aucune, ce sont deux noms du même accord", "La quinte : juste pour l'un, diminuée pour l'autre", "La fondamentale, un demi-ton plus haut", "La 7e : mineure pour m7♭5, diminuée pour dim7"],a:3,exp:"m7b5 = 1-♭3-♭5-♭7. dim7 = 1-♭3-♭5-bb7 (= 6 enharmonique). Sur Si : Bm7b5 = Si-Ré-Fa-La. Bdim7 = Si-Ré-Fa-Lab.",xp:55},
  {id:"q-logic-09",courseId:"harmony",lessonId:"harm-c3-02b",lvl:3,q:"Lequel de ces accords ne contient aucun triton ?",o:["Cmaj7","G7","Bm7♭5","Bdim7"],a:0,exp:"G7 et Bm7♭5 contiennent Si-Fa, Bdim7 en contient deux (Si-Fa et Ré-La♭). Cmaj7 (Do Mi Sol Si) n'en a aucun : c'est un accord de repos, alors que le triton d'une dominante demande à se résoudre.",xp:65},
  {id:"q-harm-85",courseId:"harmony",lessonId:"harm-c3-02b",lvl:3,q:"Tu joues un dim7 en case 1. Où retrouves-tu exactement les mêmes notes, avec la même forme ?",o:["En case 2", "En case 3", "En case 4", "En case 6"],a:2,exp:"Trois cases plus haut, chaque note prend la place d'une autre. Même accord en cases 1, 4, 7 et 10.",xp:40},
];
