// Leçon du module « debut » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const PASSE_PARTOUT = { type: "strum_pattern", caption: "Le refrain : bas, bas-haut, haut-bas-haut", data: { pattern: ["B", "-", "B", "H", "-", "H", "B", "H"], beats: 4, style: "folk", bpm: 60 } };
const MIM = ["E2", "B2", "E3", "G3", "B3", "E4"], DO = ["C3", "E3", "G3", "C4", "E4"];
const SOL = ["G2", "B2", "D3", "G3", "B3", "G4"], RE = ["D3", "A3", "D4", "F#4"];

export default {
  id: "debut-c2-07", level: 0,
  title: "Une chanson du début à la fin",
  duration: 10,
  gropiTip: "Enregistre-toi une fois, même avec des erreurs, et garde le fichier. Dans un mois, rejoue la même chanson et compare : c'est la meilleure preuve de tes progrès.",
  cartes: [
    { type: "idee", titre: "Une chanson a un plan", texte: [
      "Intro, couplet, refrain, couplet, refrain, fin : la plupart des chansons suivent un plan de ce genre.",
      "Le couplet raconte l'histoire. Le refrain est le moment fort, celui qu'on retient. Tu vas jouer les deux, avec les accords que tu connais.",
    ] },
    { type: "idee", titre: "Deux boucles, quatre accords", texte: [
      "Couplet : Mi mineur, Do, Sol, Ré. Refrain : Sol, Ré, Mi mineur, Do. Une mesure par accord.",
      "Ce sont les mêmes accords. Seul l'ordre change, et l'ambiance avec.",
    ], bloc: { type: "ecoute", caption: "Les deux boucles de ta chanson", data: { sons: [
      { titre: "Le couplet", sous: "Mi mineur, Do, Sol, Ré", audio: { type: "suite", accords: [MIM, DO, SOL, RE] } },
      { titre: "Le refrain", sous: "Sol, Ré, Mi mineur, Do", audio: { type: "suite", accords: [SOL, RE, MIM, DO] } },
    ] } } },
    { type: "question", quizId: "q-debut-56" },
    { type: "idee", titre: "Fais entendre la différence", texte: [
      "Intro : la boucle du couplet une fois, un seul coup par mesure, qu'on laisse sonner.",
      "Couplet : la boucle deux fois, quatre coups vers le bas. Refrain : la boucle deux fois, avec la passe-partout. La chanson grandit toute seule.",
    ], bloc: PASSE_PARTOUT },
    { type: "a-toi", titre: "Du couplet au refrain", consigne: "Joue seulement le passage délicat : une boucle de couplet en quatre coups, puis une boucle de refrain en passe-partout, sans t'arrêter entre les deux. Le couplet finit sur Ré, le refrain part sur Sol. Recommence cinq fois.", bloc: PASSE_PARTOUT, bpm: 60 },
    { type: "idee", titre: "Tu te trompes ? Continue", texte: [
      "Personne n'entend un accord raté. Tout le monde entend un arrêt.",
      "Ta main droite continue son balancier, même si l'accord n'est pas posé. Compte la fin de la mesure, et repars avec l'accord qui suit.",
    ] },
    { type: "question", quizId: "q-debut-57" },
    { type: "idee", titre: "Une vraie fin", texte: [
      "Une chanson ne s'éteint pas toute seule. Après le dernier refrain, joue l'accord de Sol, un seul coup vers le bas.",
      "Laisse-le sonner en comptant jusqu'à quatre, puis pose la paume sur les cordes. Silence. C'est fini, et ça s'entend.",
    ] },
    { type: "a-toi", titre: "La chanson entière", consigne: "Intro, couplet, refrain, couplet, refrain, fin. Environ deux minutes et demie au clic. Interdiction de t'arrêter, quoi qu'il arrive. Deux essais aujourd'hui, et tu gardes le meilleur.", bloc: { type: "chord_diagram", caption: "Le premier accord : Mi mineur (Em) — 022000", data: { name: "Em", frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], startFret: 1 } }, bpm: 60 },
    { type: "recap", points: [
      "Intro, couplet, refrain, couplet, refrain, fin : connais ton plan avant de jouer.",
      "Un accord raté passe, un arrêt s'entend : la main droite continue toujours.",
      "Finis sur Sol : un seul coup, laisse sonner, puis étouffe.",
    ] },
  ],
  quiz: ["q-debut-56", "q-debut-57", "q-debut-58"],
};

export const quiz = [
  {id:"q-debut-56",courseId:"debut",lessonId:"debut-c2-07",lvl:1,q:"Ton couplet fait tourner quatre accords, une mesure chacun, deux fois de suite. Combien de mesures dure-t-il ?",o:["4 mesures","6 mesures","8 mesures","16 mesures"],a:2,exp:"Quatre mesures par boucle, deux boucles : 8 mesures. Beaucoup de couplets et de refrains durent 8 ou 16 mesures.",xp:25},
  {id:"q-debut-57",courseId:"debut",lessonId:"debut-c2-07",lvl:1,q:"Tu rates un accord au milieu du couplet. Où reprends-tu ?",o:["Au début de la chanson","Au début de la mesure suivante","À l'accord raté, en le rejouant","Au refrain, en attendant sans jouer"],a:1,exp:"Tu comptes jusqu'à la fin de la mesure et tu repars sur le 1, avec l'accord prévu à cet endroit. La chanson, elle, ne s'est jamais arrêtée.",xp:25},
  {id:"q-debut-58",courseId:"debut",lessonId:"debut-c2-07",lvl:2,q:"Ton refrain tourne sur Sol, Ré, Mi mineur, Do. Quel dernier accord donne la fin la plus reposée ?",o:["Ré","Do","Sol","Mi mineur"],a:2,exp:"Sol est la « maison » de cette boucle : y revenir donne une impression d'arrivée. Finir sur Ré laisserait la chanson en suspens.",xp:30},
];
