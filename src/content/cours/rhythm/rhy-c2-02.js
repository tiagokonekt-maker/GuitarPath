// Leçon du module « rhythm » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const CROCHES = { type: "strum_pattern", caption: "8 croches — bas sur les chiffres, haut sur les « et »", data: { pattern: ["B", "H", "B", "H", "B", "H", "B", "H"], beats: 4, style: "folk", bpm: 70 } };
const MELANGE = { type: "strum_pattern", caption: "« 1, 2 et, 3, 4 et » — noire, deux croches, noire, deux croches", data: { pattern: ["B", "-", "B", "H", "B", "-", "B", "H"], beats: 4, style: "folk", bpm: 70 } };

export default {
  id: "rhy-c2-02", level: 3,
  title: "Les croches",
  duration: 7,
  gropiTip: "Tape du pied sur les chiffres et regarde-le : quand il est en l'air, c'est le « et ». Ton pied et ta main droite font le même mouvement, au même moment.",
  cartes: [
    { type: "idee", titre: "La croche : un demi-temps", texte: [
      "La croche vaut la moitié d'une noire : on en joue deux par temps.",
      "On compte « 1 et 2 et 3 et 4 et » : les chiffres tombent sur les temps, les « et » entre eux, sur les contretemps.",
    ], bloc: { type: "rhythm_grid", caption: "1 mesure de croches en 4/4", data: { beats: 4, subdivision: 8, accents: [0, 2, 4, 6], label: "1 · et · 2 · et · 3 · et · 4 · et" } } },
    { type: "question", quizId: "q-rhy-01" },
    { type: "idee", titre: "Le balancier en croches", texte: [
      "Bas sur chaque chiffre, haut sur chaque « et ». Tu connais ce geste depuis Premiers pas : maintenant, tu sais écrire ce qu'il joue.",
      "Les coups hauts comptent autant que les bas. C'est la base du rock et de la pop.",
    ], bloc: CROCHES },
    { type: "question", quizId: "q-rhy-57" },
    { type: "idee", titre: "Deux moitiés égales", texte: [
      "Le piège : un « et » qui arrive trop tôt ou trop tard. Le rythme boite.",
      "Compte à voix haute, sans accent sur les « et », en donnant exactement la même place à chaque syllabe. Ce que tu dis bien, ta main le joue bien.",
    ] },
    { type: "a-toi", titre: "Noires, puis croches", consigne: "Sur La mineur, au clic : deux mesures de noires, deux mesures de croches, et ainsi de suite sans t'arrêter. Compte tout haut. Le clic reste le même : seule la densité change.", bloc: CROCHES, bpm: 70 },
    { type: "idee", titre: "Mélanger les deux", texte: [
      "Presque tous les rythmes mélangent noires et croches. Ici : « 1, 2 et, 3, 4 et ».",
      "Sur les noires, ta main remonte quand même, dans le vide. Le balancier reste régulier et tu choisis quand toucher les cordes.",
    ], bloc: MELANGE },
    { type: "a-toi", titre: "Le mélange au clic", consigne: "Joue « 1, 2 et, 3, 4 et » pendant une minute sur La mineur. Puis inverse : « 1 et, 2, 3 et, 4 ». Enfin, invente ta propre mesure, dis-la à voix haute, et joue-la.", bloc: MELANGE, bpm: 70, minuteur: 60 },
    { type: "question", quizId: "q-rhy-58" },
    { type: "recap", points: [
      "Croche = un demi-temps : deux par temps, huit par mesure de 4/4.",
      "On compte « 1 et 2 et » : bas sur les chiffres, haut sur les « et ».",
      "Sur une noire, la main remonte dans le vide : le balancier continue.",
    ] },
  ],
  quiz: ["q-rhy-01", "q-rhy-16", "q-rhy-57", "q-rhy-58"],
};

export const quiz = [
  {id:"q-rhy-01",courseId:"rhythm",lessonId:"rhy-c2-02",lvl:1,q:"Une mesure à 4/4 contient combien de croches ?",o:["4","8","6","16"],a:1,exp:"4/4 = 4 noires par mesure. 1 noire = 2 croches. Donc 8 croches par mesure de 4/4.",xp:25},
  {id:"q-rhy-16",courseId:"rhythm",lessonId:"rhy-c2-02",lvl:1,q:"Une croche dure combien par rapport à une noire ?",o:["Le double","La moitié","Le quart","La même chose"],a:1,exp:"Chaque valeur vaut la moitié de la précédente : ronde, blanche, noire, croche, double-croche. Deux croches remplissent exactement un temps en 4/4.",xp:25},
  {id:"q-rhy-57",courseId:"rhythm",lessonId:"rhy-c2-02",lvl:1,q:"Une figure en croches occupe seulement « 2 et ». Quels coups joues-tu ?",o:["Bas, puis haut","Haut, puis bas","Bas, puis bas","Haut, puis haut"],a:0,exp:"Le chiffre tombe sur le temps : la main descend. Le « et » tombe entre deux temps : elle remonte.",xp:25},
  {id:"q-rhy-58",courseId:"rhythm",lessonId:"rhy-c2-02",lvl:2,q:"Tu comptes « 1 et, 2, 3 et, 4 ». Combien de fois touches-tu les cordes dans la mesure ?",o:["4 fois","5 fois","6 fois","8 fois"],a:2,exp:"« 1 et » = 2 coups, « 2 » = 1, « 3 et » = 2, « 4 » = 1. Six coups, et deux remontées dans le vide.",xp:30},
];
