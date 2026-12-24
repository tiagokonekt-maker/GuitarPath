// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-relever-chant-01", level: 7,
  title: "Relever une mélodie de chant",
  duration: 10,
  gropiTip: "Joue une mélodie connue à quelqu'un, sans dire le titre. Si on la reconnaît en trois secondes, ton phrasé est bon. Sinon, réécoute les longueurs de notes, pas les notes.",
  cartes: [
    { type: "idee", titre: "Tout ce que tu sais déjà", texte: [
      "Tu sais trouver une tonalité, chanter des degrés, placer une gamme. Relever une mélodie, c'est faire les trois à la suite.",
      "Une seule règle : une phrase à la fois. La phrase finit là où le chant respire.",
    ] },
    { type: "question", q: "Le chant commence sur la note de repos. Quels degrés entends-tu ?", o: ["1, 2, 3, 1", "1, 4, 5, 4", "1, 3, 5, 3"], a: 2, exp: "Sol, Si, Ré, Si : l'arpège du I, aller et retour. Beaucoup de chants commencent sur les notes de l'accord.", audio: { type: "melodie", notes: ["G3", "B3", "D4", "B3"], durees: [1, 1, 1, 2] } },
    { type: "idee", titre: "Des chiffres avant des cases", texte: [
      "Chante la phrase, puis écris ses degrés. Tu n'as pas encore touché la guitare, et le plus dur est fait.",
      "Bloqué sur une note ? Pars de la note de repos et monte la gamme en chantant, jusqu'à elle.",
    ] },
    { type: "a-toi", titre: "Relève cette phrase",
      consigne: "Un air très connu, en Do. Première note : le 3. Chante-la, écris les huit degrés, puis joue-la en Sol. Deux solutions sur la carte suivante.",
      bloc: { type: "ecoute", caption: "Huit notes", data: { sons: [
      { titre: "La phrase à relever", sous: "huit notes", audio: { type: "melodie", notes: ["E4", "E4", "F4", "G4", "G4", "F4", "E4", "D4"] } },
    ] } },
      minuteur: 240 },
    { type: "idee", titre: "Une phrase, deux endroits", texte: [
      "C'était l'Ode à la joie. La voici en Sol, d'abord dans le grave, puis une octave plus haut.",
      "Mêmes chiffres, deux couleurs : la première sonne comme une voix grave, la seconde passe au-dessus d'une rythmique.",
    ], bloc: { type: "tab", caption: "Ode à la joie en Sol, à deux hauteurs", text: "Tab — corde 5 : cases 2, 2, 3, 5, 5, 3, 2 ; corde 6 : case 5 ; corde 3 : cases 4, 4 ; corde 2 : cases 1, 3, 3, 1 ; corde 3 : cases 4, 2. Les notes : Si Si Do Ré, puis Ré Do Si La, puis Si Si Do Ré, puis Ré Do Si La.", data: { lines: [
      "e|-----------------|-----------------|-----------------|-----------------|",
      "B|-----------------|-----------------|---------1---3---|-3---1-----------|",
      "G|-----------------|-----------------|-4---4-----------|---------4---2---|",
      "D|-----------------|-----------------|-----------------|-----------------|",
      "A|-2---2---3---5---|-5---3---2-------|-----------------|-----------------|",
      "E|-----------------|-------------5---|-----------------|-----------------|",
    ] } } },
    { type: "question", quizId: "q-impro-73" },
    { type: "idee", titre: "Le rythme fait la chanson", texte: [
      "Avec les bonnes notes et un rythme plat, personne ne reconnaît l'air. Avec le bon rythme et une note fausse, tout le monde le reconnaît.",
      "Frappe la mélodie dans tes mains avant de la jouer. Puis pense aux gestes de la voix : slide, vibrato, silence.",
    ] },
    { type: "a-toi", titre: "Le refrain que tu aimes",
      consigne: "Prends un refrain que tu connais par cœur. Tonalité, degrés, puis deux endroits du manche. Joue-le par-dessus la chanson, à l'unisson avec la voix.",
      minuteur: 600 },
    { type: "question", quizId: "q-impro-74" },
    { type: "recap", points: [
      "Une phrase à la fois : chanter, chiffrer, jouer.",
      "La même phrase se joue à deux endroits du manche.",
      "Le rythme compte autant que les notes.",
    ] },
  ],
  quiz: ["q-impro-73", "q-impro-74", "q-impro-75"],
};

export const quiz = [
  {id:"q-impro-73",courseId:"impro",lessonId:"impro-relever-chant-01",lvl:3,q:"Une phrase fait 3, 2, 1, en La majeur. Tu la joues avec le 1 en case 5 de la corde 6, sans quitter la position. Où commence-t-elle ?",o:["Corde 5, case 4", "Corde 5, case 5", "Corde 6, case 9", "Corde 4, case 4"],a:0,exp:"Le 3 de La est Do#. Il est en case 4 de la corde 5. La case 9 de la corde 6 existe aussi, mais elle sort de la position.",xp:40},
  {id:"q-impro-74",courseId:"impro",lessonId:"impro-relever-chant-01",lvl:1,q:"Tes notes sont justes, et pourtant personne ne reconnaît l'air. Que vérifies-tu en premier ?",o:["La tonalité choisie", "Le son de la guitare", "La position sur le manche", "La durée des notes et les silences"],a:3,exp:"Une mélodie se reconnaît d'abord à son rythme. Réécoute les notes tenues et les respirations du chant.",xp:30},
  {id:"q-impro-75",courseId:"impro",lessonId:"impro-relever-chant-01",lvl:2,q:"Où couper une mélodie de chant pour la relever ?",o:["Toutes les quatre notes", "Là où la voix respire", "À chaque changement d'accord", "Au milieu de chaque mesure"],a:1,exp:"Une respiration, une phrase. Elle a un début et une fin : ta mémoire la garde beaucoup mieux.",xp:35},
];
