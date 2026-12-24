// Leçon du module « neck » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const n = (string, fret) => ({ string, fret, label: "Sol", color: "primary", root: true });
const SOL = {
  type: "fretboard",
  caption: "Un Sol par corde, entre les cases 0 et 12",
  data: {
    frets: 12, startFret: 0,
    showStringNames: true, showFretNumbers: true,
    markerFrets: [3, 5, 7, 9, 12],
    notes: [n(6, 3), n(5, 10), n(4, 5), n(3, 12), n(2, 8), n(1, 3)],
  },
};

export default {
  id: "neck-defi-01", level: 4,
  title: "Une note, tout le manche : le défi",
  duration: 8,
  gropiTip: "Écris ton temps du jour au dos d'une carte. Si tu passes de 90 à 60 secondes en deux semaines, ton manche s'éclaire. Le chiffre du voisin, lui, ne compte pas.",
  cartes: [
    { type: "idee", titre: "Du savoir au réflexe", texte: [
      "Tu connais les notes des six cordes. Mais si tu dois compter depuis le sillet, la musique est déjà passée.",
      "Le défi : une note tirée au hasard, sa place sur chaque corde, en moins de 30 secondes. Pas aujourd'hui : dans quelques semaines.",
    ] },
    { type: "idee", titre: "Un chemin, toujours le même", texte: [
      "Commence par la corde 6, puis la corde 1 : même case. Ensuite la corde 4 : deux cases plus haut que sur la corde 6.",
      "Puis la corde 5, et la corde 3 : deux cases plus haut, encore. Finis par la corde 2.",
      "Au-delà de la case 12, recule de douze cases.",
    ], bloc: SOL },
    { type: "question", quizId: "q-neck-49" },
    { type: "a-toi", titre: "Trois notes, sans chrono", consigne: "Suis le chemin avec Sol : cordes 6, 1, 4, 5, 3, 2. Dis le numéro de case à voix haute. Puis fais pareil avec La, et enfin Mi. Ne cherche pas la vitesse : cherche à ne plus compter.", bloc: SOL },
    { type: "idee", titre: "Ton tirage au sort", texte: [
      "Découpe sept papiers : Do, Ré, Mi, Fa, Sol, La, Si. Mélange-les, pioche.",
      "Le hasard compte : si tu choisis toi-même, tu prendras toujours les notes que tu connais. Quand les sept sont faciles, ajoute Fa# et Si♭.",
    ] },
    { type: "a-toi", titre: "Le défi du jour", consigne: "Pioche une note et trouve-la sur les six cordes, une seule fois par corde. Repose le papier, pioche la suivante. Combien de notes complètes en trois minutes ? Écris ton score.", minuteur: 180 },
    { type: "question", quizId: "q-neck-50" },
    { type: "idee", titre: "Deux minutes par jour", texte: [
      "Ce réflexe vient avec la répétition, pas avec les longues séances. Deux minutes au début de chaque pratique suffisent.",
      "Repère ta corde la plus lente : c'est souvent la 3 ou la 2. Le lendemain, commence par elle.",
    ] },
    { type: "question", quizId: "q-neck-51" },
    { type: "recap", points: [
      "Un chemin fixe : cordes 6, 1, 4, 5, 3, 2.",
      "Le hasard choisit la note, pas toi.",
      "Deux minutes par jour, un score écrit : objectif 30 secondes par note.",
    ] },
  ],
  quiz: ["q-neck-49", "q-neck-50", "q-neck-51"],
};

export const quiz = [
  {id:"q-neck-49",courseId:"neck",lessonId:"neck-defi-01",lvl:1,q:"Fa se joue en case 1 sur la corde 6. En suivant le chemin, à quelle case le trouves-tu sur la corde 4 ?",o:["Case 1","Case 2","Case 3","Case 5"],a:2,manche:{cibles:[[4,3]],depart:[[6,1]]},exp:"Une octave plus haut : deux cordes plus loin, deux cases plus haut. Case 1 devient case 3.",xp:25},
  {id:"q-neck-50",courseId:"neck",lessonId:"neck-defi-01",lvl:2,q:"Sur quelle corde Do se trouve-t-il en case 1 ?",o:["La corde 3","La corde 2","La corde 4","La corde 5"],a:1,exp:"La corde 2 est un Si à vide : une case plus haut, c'est Do. C'est le doigt que tu poses dans l'accord de C.",xp:30},
  {id:"q-neck-51",courseId:"neck",lessonId:"neck-defi-01",lvl:2,q:"Ré est en case 5 de la corde 5. Où le retrouves-tu sur la corde 3 ?",o:["Case 5","Case 9","Case 3","Case 7"],a:3,manche:{cibles:[[3,7]],depart:[[5,5]]},exp:"De la corde 5 à la corde 3, on monte de deux cases pour l'octave : 5 devient 7.",xp:30},
];
