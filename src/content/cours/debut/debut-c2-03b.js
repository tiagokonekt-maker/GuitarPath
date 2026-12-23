// Leçon du module « debut » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const DO = { type: "chord_diagram", caption: "Do majeur (C) — x32010, cordes 5 à 1", data: { name: "C", frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], startFret: 1 } };
const LAM = ["A2", "E3", "A3", "C4", "E4"];

export default {
  id: "debut-c2-03b", level: 0,
  title: "Do, et tes cinq accords ensemble",
  duration: 7,
  gropiTip: "Do et La mineur ont deux notes en commun, Do et Mi. C'est pour ça qu'ils se remplacent souvent dans les chansons : essaie l'un à la place de l'autre et écoute l'ambiance changer.",
  cartes: [
    { type: "idee", titre: "Do (C) : x32010", texte: [
      "Annulaire (3) sur la corde 5 en case 3, majeur (2) sur la corde 4 en case 2, index (1) sur la corde 2 en case 1. On ne joue pas la corde 6. Notes : Do, Mi, Sol.",
      "Tes doigts descendent en escalier : une case de moins à chaque fois.",
    ], bloc: DO },
    { type: "a-toi", titre: "L'escalier", consigne: "Pose Do et joue ses cinq cordes une par une, en commençant par l'annulaire. Toutes doivent sonner. Relâche la main, repose l'accord, recommence. Cinq fois, sans clic.", bloc: DO },
    { type: "question", quizId: "q-debut-30" },
    { type: "idee", titre: "Pars de la bonne corde", texte: [
      "Mi mineur et Sol se grattent sur six cordes. La mineur et Do sur cinq. Ré sur quatre.",
      "La corde de départ joue la note qui donne son nom à l'accord. C'est elle que l'oreille attend en premier.",
    ] },
    { type: "question", quizId: "q-debut-54" },
    { type: "idee", titre: "Sombre ou lumineux", texte: [
      "Mi mineur et La mineur sont mineurs : une couleur sombre. Do, Sol et Ré sont majeurs : une couleur claire.",
      "Compare Do et La mineur : un seul doigt change de place, et l'ambiance change avec lui.",
    ], bloc: { type: "ecoute", caption: "Deux accords voisins, deux couleurs", data: { sons: [
      { titre: "Do", sous: "Majeur, plutôt lumineux", audio: { type: "accord", notes: ["C3", "E3", "G3", "C4", "E4"] } },
      { titre: "La mineur", sous: "Mineur, plutôt sombre", audio: { type: "accord", notes: LAM } },
    ] } } },
    { type: "question", q: "Lequel de ces deux accords entends-tu ?", o: ["Do", "La mineur"], a: 1, exp: "C'est La mineur. Il est plus sombre, et sa note la plus grave est plus basse que celle de Do.", audio: { type: "accord", notes: LAM } },
    { type: "a-toi", titre: "Les cinq à la suite", consigne: "Mi mineur, La mineur, Do, Sol, Ré : quatre coups chacun. Entre deux accords, prends tout le temps qu'il te faut : aujourd'hui on vise des accords propres. La prochaine leçon s'occupe de l'enchaînement.", bloc: DO },
    { type: "question", quizId: "q-debut-55" },
    { type: "recap", points: [
      "Do = x32010 : trois doigts en escalier, depuis la corde 5.",
      "Départ : corde 6 pour Mi mineur et Sol, corde 5 pour La mineur et Do, corde 4 pour Ré.",
      "Mi mineur et La mineur sont sombres ; Do, Sol et Ré sont lumineux.",
    ] },
  ],
  quiz: ["q-debut-30", "q-debut-54", "q-debut-55"],
};

export const quiz = [
  {id:"q-debut-30",courseId:"debut",lessonId:"debut-c2-03b",lvl:1,q:"Dans l'accord de Do, quelle corde reste à vide entre deux doigts posés ?",o:["La corde 3","La corde 5","La corde 6","La corde 4"],a:0,exp:"Corde 4 case 2, corde 3 à vide, corde 2 case 1 : la corde 3 doit sonner entre deux doigts, d'où l'importance de bien les arrondir.",xp:25},
  {id:"q-debut-54",courseId:"debut",lessonId:"debut-c2-03b",lvl:1,q:"Tu enchaînes La mineur, Ré, puis Sol. De quelles cordes pars-tu, dans l'ordre ?",o:["5, puis 4, puis 6","5, puis 5, puis 6","6, puis 4, puis 5","4, puis 5, puis 6"],a:0,exp:"La mineur part de la corde 5 (La), Ré de la corde 4 (Ré), Sol de la corde 6 en case 3 (Sol). À chaque fois, la première note donne son nom à l'accord.",xp:25},
  {id:"q-debut-55",courseId:"debut",lessonId:"debut-c2-03b",lvl:2,q:"Quelles sont les notes de l'accord de Do majeur ?",o:["Do, Ré, Mi","Do, Fa, La","Do, Mi, Sol","Do, Mi, La"],a:2,exp:"Do majeur = Do, Mi, Sol. Avec La à la place de Sol, on obtient les notes de La mineur : les deux accords sont voisins.",xp:30},
];
