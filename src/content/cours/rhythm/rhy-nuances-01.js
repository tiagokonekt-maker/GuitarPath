// Leçon du module « rhythm » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const SOL = ["G2", "B2", "D3", "G3", "B3", "G4"], RE = ["D3", "A3", "D4", "F#4"], MI_M = ["E2", "B2", "E3", "G3", "B3", "E4"], DO = ["C3", "E3", "G3", "C4", "E4"];
const boucle = (forces) => ({ type: "suite", accords: [SOL, RE, MI_M, DO], forces });

export default {
  id: "rhy-nuances-01", level: 4,
  title: "Jouer avec des nuances",
  duration: 8,
  gropiTip: "Enregistre-toi une minute, puis réécoute sans ta guitare. On croit toujours jouer avec de grands écarts de volume. L'enregistrement, lui, dit la vérité.",
  cartes: [
    { type: "idee", titre: "Le volume raconte", texte: [
      "Quatre accords joués toujours aussi fort, c'est une phrase dite sur un seul ton. On décroche vite.",
      "Les mêmes accords, du plus doux au plus fort, et l'on attend la suite. Rien d'autre n'a changé.",
    ], bloc: { type: "ecoute", caption: "La même boucle, deux intentions", data: { sons: [
      { titre: "Toujours pareil", sous: "Sol, Ré, Mi mineur, Do", audio: boucle([0.7, 0.7, 0.7, 0.7]) },
      { titre: "Ça monte", sous: "Sol, Ré, Mi mineur, Do", audio: boucle([0.2, 0.4, 0.7, 1]) },
    ] } } },
    { type: "idee", titre: "Trois réglages, sans ampli", texte: [
      "L'ampleur du geste : petit mouvement, petit son. Le nombre de cordes : trois, puis toutes.",
      "Et l'endroit où tu grattes : près du manche, le son est rond ; près du chevalet, il devient sec et brillant.",
    ] },
    { type: "question", q: "Que fait cette boucle ?", o: ["Elle monte en puissance", "Elle garde la même force", "Elle s'éteint peu à peu"], a: 2, exp: "Le premier accord est franc, le dernier presque chuchoté. Parfait pour amener un couplet calme ou finir une chanson.", audio: boucle([1, 0.7, 0.4, 0.18]) },
    { type: "idee", titre: "L'accent", texte: [
      "Un accent, c'est un coup qui ressort parmi les autres. En pop et en rock, il tombe souvent sur le 2 et le 4, avec la caisse claire.",
      "Le piège : taper plus fort. Un accent n'existe que par contraste.",
    ], bloc: { type: "strum_pattern", caption: "Huit croches, accents sur le 2 et le 4", data: { pattern: ["B", "H", "B", "H", "B", "H", "B", "H"], beats: 4, style: "folk", bpm: 80, accents: [2, 6] } } },
    { type: "a-toi", titre: "2 et 4", consigne: "Sur Sol, quatre coups vers le bas par mesure, les plus légers possible. Puis appuie seulement le 2 et le 4. Quand c'est stable, passe en croches, en gardant les accents au même endroit.", bpm: 70, minuteur: 120 },
    { type: "question", quizId: "q-rhy-59" },
    { type: "idee", titre: "Faire monter un refrain", texte: [
      "Couplet : petits gestes, trois cordes graves. Fin du couplet : le geste s'agrandit, mesure après mesure. Refrain : toutes les cordes, franchement.",
      "Garde toujours une réserve : si le couplet est déjà à fond, le refrain n'a nulle part où aller.",
    ] },
    { type: "a-toi", titre: "Douze mesures, trois volumes", consigne: "Sol, Ré, Mi mineur, Do, une mesure chacun. Premier tour tout doux, deuxième tour qui monte, troisième tour à pleine voix. Puis recommence sans accélérer : jouer fort donne envie de courir.", bpm: 72, minuteur: 180 },
    { type: "question", quizId: "q-rhy-60" },
    { type: "recap", points: [
      "Trois réglages : l'ampleur du geste, le nombre de cordes, l'endroit où l'on gratte.",
      "Un accent ressort parce que les autres coups s'effacent.",
      "Un refrain monte si le couplet lui laisse de la place.",
    ] },
  ],
  quiz: ["q-rhy-59", "q-rhy-60", "q-rhy-61"],
};

export const quiz = [
  {id:"q-rhy-59",courseId:"rhythm",lessonId:"rhy-nuances-01",lvl:1,q:"Tes accents ne s'entendent pas, alors que tu appuies déjà fort. Que fais-tu ?",o:["Tu allèges tous les autres coups","Tu montes encore le volume des accents","Tu accélères un peu le tempo","Tu ajoutes un accent sur le 1"],a:0,exp:"C'est l'écart qui crée l'accent. Si les autres coups baissent, il ressort sans effort.",xp:25},
  {id:"q-rhy-60",courseId:"rhythm",lessonId:"rhy-nuances-01",lvl:2,q:"Ton refrain ne décolle pas, et tu joues déjà au maximum. Que changes-tu ?",o:["Le refrain, plus rapide","Le refrain, avec un médiator plus dur","Le couplet, plus doux","Le couplet, plus court"],a:2,exp:"On perçoit la différence, pas le volume lui-même. Un couplet plus doux fait grandir le refrain.",xp:30},
  {id:"q-rhy-61",courseId:"rhythm",lessonId:"rhy-nuances-01",lvl:1,q:"Tu veux un son plus rond, sans toucher à ta force. Où grattes-tu ?",o:["Tout contre le chevalet","Près du manche","Sur le sillet","Derrière le chevalet"],a:1,exp:"Près du manche, la corde vibre plus largement et le son s'arrondit. Près du chevalet, il devient sec.",xp:25},
];
