// Leçon du module « rhythm » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const DO = { type: "chord_diagram", caption: "Do (C) — x32010 : le seul accord de l'exercice", data: { name: "C", frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] } };

export default {
  id: "rhy-chant-01", level: 4,
  title: "Chanter en jouant",
  duration: 8,
  gropiTip: "Ta voix ne te plaît pas ? Personne n'aime la sienne en enregistrement. On chante d'abord pour tenir la chanson, et le reste vient avec le temps.",
  cartes: [
    { type: "idee", titre: "Une seule attention", texte: [
      "On ne pense pas à deux choses en même temps. Ceux qui chantent en jouant ne pensent plus à leur main droite : elle tourne toute seule.",
      "Ton travail n'est donc pas de chanter. C'est de rendre ta rythmique automatique.",
    ] },
    { type: "idee", titre: "Quatre marches", texte: [
      "Un : la grille seule, jusqu'à ne plus y penser. Deux : dis les paroles, sans mélodie, en rythme.",
      "Trois : fredonne l'air, bouche fermée. Quatre : chante. Si ça casse, redescends d'une marche, pas de quatre.",
    ] },
    { type: "question", quizId: "q-rhy-62" },
    { type: "a-toi", titre: "Raconte ta journée", consigne: "Quatre coups vers le bas par mesure sur Do, sans t'arrêter. Quand la main tourne, raconte à voix haute ce que tu as fait aujourd'hui. Si elle s'arrête, simplifie : deux coups par mesure.", bloc: DO, bpm: 70, minuteur: 120 },
    { type: "idee", titre: "Où tombe le 1 ?", texte: [
      "Avant de chanter, trouve la syllabe qui tombe sur le premier temps. Dans Frère Jacques, c'est la toute première : « Frè ».",
      "Beaucoup de chansons démarrent un peu avant. Frappe le 1 du pied, dis la phrase : la syllabe se montre d'elle-même.",
    ] },
    { type: "a-toi", titre: "Frère Jacques sur un seul accord", consigne: "Reste sur Do, quatre coups par mesure. Écoute l'air, fredonne-le par-dessus, puis chante-le. Un seul accord suffit pour toute la chanson : ta main gauche n'a rien à faire.", bloc: { type: "ecoute", caption: "L'air à chanter, en Do", data: { sons: [
      { titre: "Le début de l'air", sous: "Do Ré Mi Do, deux fois", audio: { type: "melodie", notes: ["C4", "D4", "E4", "C4", "C4", "D4", "E4", "C4"] } },
      { titre: "La suite", sous: "Mi Fa Sol, deux fois", audio: { type: "melodie", notes: ["E4", "F4", "G4", "E4", "F4", "G4"], durees: [1, 1, 2, 1, 1, 2] } },
    ] } }, bpm: 80, minuteur: 180 },
    { type: "question", quizId: "q-rhy-63" },
    { type: "idee", titre: "Ta tonalité, pas celle du disque", texte: [
      "Une chanson t'étrangle ? Elle est trop haute pour toi, voilà tout. Cherche sa note la plus aiguë, souvent dans le refrain.",
      "Si tu forces, descends tous les accords du même nombre de cases. C'est la transposition que tu connais déjà, appliquée à ta voix.",
    ] },
    { type: "question", quizId: "q-rhy-64" },
    { type: "recap", points: [
      "La main droite doit tourner sans toi avant de chanter.",
      "Jouer, parler, fredonner, chanter : une marche à la fois.",
      "Déplace la chanson dans ta voix, pas l'inverse.",
    ] },
  ],
  quiz: ["q-rhy-62", "q-rhy-63", "q-rhy-64"],
};

export const quiz = [
  {id:"q-rhy-62",courseId:"rhythm",lessonId:"rhy-chant-01",lvl:1,q:"À quoi reconnais-tu une rythmique prête pour le chant ?",o:["Tu peux la jouer plus vite que le disque","Tu peux répondre à quelqu'un en la jouant","Tu peux la jouer avec un médiator dur","Tu peux la jouer les yeux fixés sur la main"],a:1,exp:"Si parler ne la dérange pas, elle est automatique : ton attention est libre pour la mélodie.",xp:25},
  {id:"q-rhy-63",courseId:"rhythm",lessonId:"rhy-chant-01",lvl:1,q:"Tu oublies les paroles au milieu d'un couplet. Que fait ta main droite ?",o:["Elle s'arrête pour repartir ensemble","Elle ralentit jusqu'au refrain","Elle continue comme si de rien n'était","Elle reprend le couplet au début"],a:2,exp:"Tant que la guitare tourne, la chanson vit. Fredonne, et rattrape les paroles à la phrase suivante.",xp:25},
  {id:"q-rhy-64",courseId:"rhythm",lessonId:"rhy-chant-01",lvl:2,q:"Une chanson en Do, Sol, La mineur est trop aiguë d'un ton pour ta voix. Quels accords joues-tu ?",o:["Si♭, Fa, Sol mineur","Ré, La, Si mineur","Si, Fa#, Sol# mineur","Si♭, Fa, Sol majeur"],a:0,exp:"Tout descend d'un ton : Do devient Si♭, Sol devient Fa, La mineur devient Sol mineur. Le mineur reste mineur.",xp:35},
];
