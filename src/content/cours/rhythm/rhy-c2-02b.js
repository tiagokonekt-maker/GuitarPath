// Leçon du module « rhythm » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const DOUBLES = {
  type: "strum_pattern",
  caption: "Balancier en doubles-croches — bas sur le chiffre et le « et », haut sur le « e » et le « a »",
  data: { pattern: ["B","H","B","H","B","H","B","H","B","H","B","H","B","H","B","H"], beats: 4, style: "funk", bpm: 60 },
};

export default {
  id: "rhy-c2-02b", level: 3,
  title: "Les doubles-croches",
  duration: 8,
  gropiTip: "Dis les syllabes à voix haute avant de jouer : « 1 e et a » à 60 BPM. Ta main descend sur le chiffre et le « et », remonte sur le « e » et le « a ». Toujours dans cet ordre.",
  cartes: [
    { type: "idee", titre: "La double-croche : un quart de temps", texte: [
      "La moitié d'une croche : quatre par temps. On compte « 1 e et a, 2 e et a… ».",
      "Chaque syllabe nomme un emplacement : c'est ce qui permet de placer une note exactement où tu veux.",
    ], bloc: { type: "rhythm_grid", caption: "1 mesure de doubles-croches en 4/4", data: { beats: 4, subdivision: 16, accents: [0, 4, 8, 12], label: "1 e et a · 2 e et a · 3 e et a · 4 e et a" } } },
    { type: "question", quizId: "q-rhy-17-app" },
    { type: "idee", titre: "Un balancier deux fois plus rapide", texte: [
      "Quatre coups par temps : bas, haut, bas, haut. La main fait deux allers-retours par clic au lieu d'un.",
      "Réduis le geste au lieu de forcer : quelques centimètres suffisent, et tout vient du poignet.",
    ], bloc: DOUBLES },
    { type: "a-toi", titre: "Une corde, tout doucement", consigne: "Corde 5 à vide. Une mesure de croches, une mesure de doubles-croches, au clic. Compte tout haut : « 1 et, 2 et… », puis « 1 e et a… ». Si le tempo bouge, reste sur les croches et recommence.", bloc: DOUBLES, bpm: 60, minuteur: 120 },
    { type: "question", quizId: "q-rhy-02" },
    { type: "idee", titre: "Le galop : 1, et, a", texte: [
      "On touche rarement les quatre. Ici, la main passe dans le vide sur le « e » : un coup long, puis deux courts.",
      "C'est le galop, moteur de mille riffs de rock et de metal. Bas, bas, haut.",
    ], bloc: { type: "strum_pattern", caption: "Le galop — on touche sur le chiffre, le « et » et le « a »", data: { pattern: ["B","-","B","H","B","-","B","H","B","-","B","H","B","-","B","H"], beats: 4, style: "rock", bpm: 60 } } },
    { type: "idee", titre: "Longue, courte : 1, a", texte: [
      "On garde seulement le chiffre et le « a » : une croche pointée, puis une double-croche.",
      "Le point ajoute la moitié de la valeur, comme pour la blanche pointée. La première note dure donc trois doubles.",
    ], bloc: { type: "strum_pattern", caption: "Croche pointée et double — on touche sur le chiffre et le « a »", data: { pattern: ["B","-","-","H","B","-","-","H","B","-","-","H","B","-","-","H"], beats: 4, style: "rock", bpm: 60 } } },
    { type: "a-toi", titre: "Noires, croches, doubles", consigne: "Sur La mineur, au clic : 2 mesures de noires, 2 de croches, 2 de doubles-croches, puis le chemin inverse, sans t'arrêter. Ensuite, une minute de galop.", bloc: DOUBLES, bpm: 60 },
    { type: "question", quizId: "q-rhy-18" },
    { type: "recap", points: [
      "Double-croche = un quart de temps : quatre par temps, seize par mesure de 4/4.",
      "« 1 e et a » : bas sur le chiffre et le « et », haut sur le « e » et le « a ».",
      "Le balancier ne s'arrête jamais : on choisit seulement quand toucher.",
    ] },
  ],
  quiz: ["q-rhy-02", "q-rhy-17", "q-rhy-18", "q-rhy-17-app"],
};

export const quiz = [
  {id:"q-rhy-02",courseId:"rhythm",lessonId:"rhy-c2-02b",lvl:2,q:"Combien de doubles-croches dans une mesure de 4/4 ?",o:["8","12","16","24"],a:2,exp:"4/4 = 4 noires. 1 noire = 4 doubles-croches. Donc 16 doubles-croches par mesure.",xp:30},
  {id:"q-rhy-17",courseId:"rhythm",lessonId:"rhy-c2-02b",lvl:2,q:"Comment compte-t-on à voix haute une mesure de doubles-croches ?",o:["1-et, 2-et, 3-et, 4-et", "1-2-3-4, en accélérant", "1-e-et-a, 2-e-et-a…", "1-2-3, 1-2-3, 1-2-3"],a:2,exp:"Quatre syllabes par temps, une par double-croche. Ce comptage n'est pas décoratif : il donne un nom à chaque emplacement, et c'est ce qui permet de placer une note exactement où tu veux.",xp:30},
  {id:"q-rhy-17-app",courseId:"rhythm",lessonId:"rhy-c2-02b",lvl:2,q:"En comptant « 1 e et a », sur quelle syllabe tombe la 3e double-croche du temps ?",o:["Sur « et »","Sur « e »","Sur « a »","Sur le chiffre"],a:0,exp:"1 (1re), e (2e), et (3e), a (4e) : la 3e double-croche tombe sur « et », exactement là où tomberait la 2e croche.",xp:30},
  {id:"q-rhy-18",courseId:"rhythm",lessonId:"rhy-c2-02b",lvl:3,q:"Une croche pointée suivie d'une double-croche occupe…",o:["Deux temps, soit la moitié d'une mesure","Un temps et demi, comme la blanche pointée","Un demi-temps, comme deux doubles-croches","Un temps, découpé en trois quarts puis un quart"],a:3,exp:"Le point ajoute la moitié de la valeur : la croche pointée vaut trois doubles-croches, la double qui suit en vaut une. Total : un temps. C'est le rythme de base du rock des années 50 et de quantité de riffs.",xp:40},
];
