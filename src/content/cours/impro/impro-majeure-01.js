// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const SOL = ["G2", "B2", "D3", "G3", "B3", "G4"], DO = ["C3", "E3", "G3", "C4", "E4"], RE = ["D3", "A3", "D4", "F#4"];

export default {
  id: "impro-majeure-01", level: 5,
  title: "Improviser avec la gamme majeure",
  duration: 9,
  gropiTip: "Interdis-toi plus de cinq notes par phrase pendant une semaine. Tu vas pester le premier jour, et jouer de vraies mélodies le septième.",
  cartes: [
    { type: "idee", titre: "Sept notes, deux familles", texte: [
      "Toutes les notes de la gamme sont justes, mais elles ne pèsent pas pareil. Le 1, le 3 et le 5 se posent.",
      "Le 2, le 4, le 6 et le 7 passent : ils mènent quelque part. Une mélodie, c'est un trajet d'une note posée à une autre.",
    ] },
    { type: "idee", titre: "Trois accords pour commencer", texte: [
      "En Sol majeur, les accords I, IV et V sont Sol, Do et Ré. Une seule gamme suffit pour les trois.",
      "Mais les notes de repos changent avec l'accord : ce sont toujours les trois siennes.",
    ], bloc: { type: "ecoute", caption: "I, IV et V en Sol majeur", data: { sons: [
      { titre: "Sol", sous: "Sol, Si, Ré", audio: { type: "accord", notes: SOL } },
      { titre: "Do", sous: "Do, Mi, Sol", audio: { type: "accord", notes: DO } },
      { titre: "Ré", sous: "Ré, Fa#, La", audio: { type: "accord", notes: RE } },
    ] } } },
    { type: "question", quizId: "q-impro-43" },
    { type: "a-toi", titre: "Pars de la maison", consigne: "Fais sonner l'accord de Sol, puis improvise dans la position 1. Chaque phrase part du 1 et finit sur le 1, le 3 ou le 5. Cinq notes au plus, puis deux temps de silence.", bloc: { type: "scale_pattern", caption: "Sol majeur — Position 1 (fondamentale case 3, corde 6)", data: { startFret: 1, endFret: 5, rootColor: "green", noteColor: "primary", strings: [
      { frets: [3, 5], root: [3] }, { frets: [2, 3, 5], root: [] }, { frets: [2, 4, 5], root: [5] }, { frets: [2, 4], root: [] }, { frets: [1, 3, 5], root: [] }, { frets: [2, 3], root: [3] },
    ] } }, bpm: 70 },
    { type: "idee", titre: "Vise la note d'arrivée", texte: [
      "L'accord change sur le temps 1 ? Choisis d'avance une de ses notes, et glisse-toi jusqu'à elle depuis la voisine.",
      "Ici, la phrase monte sur Sol, et tombe pile sur Mi, la tierce de Do, quand l'accord arrive.",
    ], bloc: { type: "tab", caption: "Une mesure de Sol, puis Do", text: "Tab — sur Sol : corde 6 cases 3, 5 ; corde 5 cases 2, 5. Sur Do : corde 4 case 2, corde 5 cases 5, 3. Les notes : Sol La Si Ré, puis Mi Ré Do.", data: { lines: [
      "e|-------------|-----------|",
      "B|-------------|-----------|",
      "G|-------------|-----------|",
      "D|-------------|-2---------|",
      "A|-------2--5--|----5--3---|",
      "E|-3--5--------|-----------|",
    ] } } },
    { type: "question", quizId: "q-impro-44" },
    { type: "a-toi", titre: "Le tour des trois accords", consigne: "Enregistre la grille sur ton téléphone, plusieurs tours, une mesure par accord. Improvise par-dessus : une phrase courte par accord, et une note de l'accord sur chaque temps 1.", bloc: { type: "ecoute", caption: "La grille à enregistrer", data: { sons: [
      { titre: "Un tour", sous: "Sol, Do, Ré, Sol", audio: { type: "suite", accords: [SOL, DO, RE, SOL] } },
    ] } }, bpm: 70, minuteur: 180 },
    { type: "idee", titre: "Chante, puis joue", texte: [
      "Tes doigts connaissent des chemins tout faits, ta voix non. Fredonne une phrase de quelques notes, puis cherche-la dans la forme.",
      "Au début, tu tomberas à côté. C'est exactement l'exercice : relier ce que tu imagines à ta main.",
    ] },
    { type: "question", quizId: "q-impro-45" },
    { type: "recap", points: [
      "Le 1, le 3 et le 5 se posent, les autres notes y mènent.",
      "Sur chaque accord, vise une de ses trois notes au temps 1.",
      "Chante la phrase d'abord : c'est elle qui guide la main.",
    ] },
  ],
  quiz: ["q-impro-43", "q-impro-44", "q-impro-45"],
};

export const quiz = [
  {id:"q-impro-43",courseId:"impro",lessonId:"impro-majeure-01",lvl:2,q:"L'accord de Ré majeur sonne. Laquelle de ces notes demande le plus à bouger ?",o:["La","Fa#","Ré","Sol"],a:3,exp:"Ré, Fa# et La sont dans l'accord : elles se posent. Sol frotte contre Fa# et veut y descendre.",xp:30},
  {id:"q-impro-44",courseId:"impro",lessonId:"impro-majeure-01",lvl:2,q:"L'accord passe de Do à Ré. Quelle arrivée sur le temps 1 fait le mieux entendre le changement ?",o:["Do, tenu depuis la mesure d'avant","Fa#, en montant depuis Mi","Sol, en montant depuis Mi","Mi, en montant depuis Ré"],a:1,exp:"Fa# est la tierce de Ré et n'existe pas dans l'accord de Do : à elle seule, elle annonce le nouvel accord.",xp:35},
  {id:"q-impro-45",courseId:"impro",lessonId:"impro-majeure-01",lvl:1,q:"Ton solo sonne comme une gamme récitée. Que changes-tu en premier ?",o:["Le rythme, avec des silences","La gamme, pour une plus rare","Le tempo, en accélérant","La position, plus haut sur le manche"],a:0,exp:"Une gamme récitée, ce sont des notes égales et sans pause. Casse le rythme, laisse respirer, et les mêmes notes deviennent une mélodie.",xp:25},
];
