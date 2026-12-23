// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "harm-c7-01", level: 9,
  title: "Les accords empruntés",
  duration: 9,
  gropiTip: "En Do majeur, un accord qui contient Mib, Lab ou Sib vient en général de Do mineur : Fm (Lab), Bb (Sib), Ab (Lab, Mib). Écoute comme ces notes assombrissent la couleur.",
  cartes: [
    { type: "idee", titre: "Le mineur parallèle", texte: [
      "Do majeur : Do Ré Mi Fa Sol La Si. Do mineur : Do Ré Mi♭ Fa Sol La♭ Si♭. Même tonique, trois notes différentes.",
      "Un morceau en Do majeur peut emprunter un accord à Do mineur le temps d'une mesure : c'est l'emprunt.",
    ] },
    { type: "question", quizId: "q-harm-45" },
    { type: "idee", titre: "Le iv mineur", texte: [
      "F devient Fm : son La♭ apporte une couleur soul, mélancolique, même dans un morceau majeur.",
      "C - F - Fm - C : le La de F descend sur La♭, puis sur Sol dans l'accord de C.",
    ], bloc: {
      type: "chord_diagram",
      caption: "Fm — sous-dominante mineure empruntée (1 3 3 1 1 1, barré case 1)",
      data: { name: "Fm (iv)", frets: [1,3,3,1,1,1], fingers: [1,3,4,1,1,1], startFret: 1, barre: { fret: 1, from: 0, to: 5 } },
    } },
    { type: "idee", titre: "Le ♭VI", texte: [
      "Sur le 6e degré de Do mineur, La♭ : Ab (La♭ Do Mi♭), un accord majeur absent de Do majeur.",
      "Placé avant un retour à C, il donne une touche dramatique, épique.",
    ] },
    { type: "question", quizId: "q-harm-44" },
    { type: "idee", titre: "Le ♭VII", texte: [
      "Bb (Si♭ - Ré - Fa) en Do majeur : un emprunt très fréquent. C - Bb - F - C sonne rock, brut, presque modal.",
      "Associé au ♭VI, il forme une montée qui revient à la tonique : C - Ab - Bb - C.",
    ], bloc: {
      type: "chord_diagram",
      caption: "Bb — ♭VII emprunté (× 1 3 3 3 1 barré case 1)",
      data: { name: "Bb (♭VII)", frets: [-1,1,3,3,3,1], fingers: [0,1,2,3,4,1], startFret: 1, barre: { fret: 1, from: 1, to: 5 } },
    } },
    { type: "a-toi", titre: "Deux emprunts au clic",
      consigne: "Quatre temps par accord. Tour 1 : C, F, Fm, C. Tour 2 : C, Ab, Bb, C. Les barrés sont dans la tab. Puis rejoue C, F, G, C : entends ce que chaque emprunt change à la couleur.",
      bloc: {
        type: "tab",
        caption: "C (x32010), F (133211), Fm (133111), C ; puis C, Ab (466544), Bb (x13331), C",
        text: "Tab — huit accords de la corde 6 à la corde 1 : C x-3-2-0-1-0 ; F 1-3-3-2-1-1 ; Fm 1-3-3-1-1-1 ; C ; C ; Ab 4-6-6-5-4-4 ; Bb x-1-3-3-3-1 ; C.",
        data: { lines: [
          "e|-0---1---1---0---0---4---1---0---|",
          "B|-1---1---1---1---1---4---3---1---|",
          "G|-0---2---1---0---0---5---3---0---|",
          "D|-2---3---3---2---2---6---3---2---|",
          "A|-3---3---3---3---3---6---1---3---|",
          "E|-----1---1-----------4-----------|",
        ] },
      }, bpm: 70, minuteur: 180 },
    { type: "idee", titre: "Dominantes secondaires", texte: [
      "Autre façon de sortir de la gamme : faire précéder un accord de sa propre dominante. D7 → G : le Fa# de D7 tire vers Sol comme une sensible.",
      "E7 → Am marche de même. L'accord visé sonne un instant comme une tonique.",
    ] },
    { type: "question", quizId: "q-harm-46" },
    { type: "recap", points: [
      "Emprunter = prendre un accord au mineur parallèle (Do mineur pour Do majeur).",
      "Les classiques : iv (Fm), ♭VI (Ab), ♭VII (Bb).",
      "Une dominante secondaire prépare un accord de la tonalité comme une mini-tonique.",
    ] },
  ],
  quiz: ["q-harm-44", "q-harm-45", "q-harm-46", "q-impro-03"],
};

export const quiz = [
  {id:"q-harm-44",courseId:"harmony",lessonId:"harm-c7-01",lvl:1,q:"En Do majeur, quel est l'accord ♭VII emprunté à Do mineur ?",o:["B°","Bm","Bb","Ab"],a:2,exp:"Le VII de Do majeur est B° ; emprunté à Do mineur, le ♭VII devient Bb (Si♭-Ré-Fa).",xp:30},
  {id:"q-harm-45",courseId:"harmony",lessonId:"harm-c7-01",lvl:2,q:"D'où vient l'accord Fm dans une chanson en Do majeur ?",o:["De La mineur, la relative de Do","De Fa majeur, la sous-dominante","D'une simple erreur de transcription","De Do mineur, la tonalité parallèle"],a:3,exp:"Fm est le iv de Do mineur, la tonalité parallèle (même tonique) : c'est un accord emprunté.",xp:40},
  {id:"q-harm-46",courseId:"harmony",lessonId:"harm-c7-01",lvl:2,q:"En Do majeur, quel accord prépare Dm comme une dominante ?",o:["A7","G7","E7","D7"],a:0,exp:"A7 est la dominante de Ré : une dominante secondaire, qui fait de Dm une mini-résolution.",xp:40},
];
