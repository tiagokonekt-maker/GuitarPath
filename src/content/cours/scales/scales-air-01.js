// Leçon du module « scales » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "scales-air-01", level: 5,
  title: "Jouer un air avec la gamme",
  duration: 9,
  gropiTip: "Prends une berceuse, un générique, un chant de stade. Cherche ses degrés dans la forme et note-les : 3, 2, 1, 5… Un carnet de chiffres remplace un classeur de tablatures.",
  cartes: [
    { type: "idee", titre: "Un air en chiffres", texte: [
      "Une gamme, ce n'est pas un exercice de doigts : c'est une réserve de mélodies. Presque tous les airs que tu connais tiennent dans la gamme majeure.",
      "Au clair de la lune : 1, 1, 1, 2, 3, 2. Puis 1, 3, 2, 2, 1. Rien d'autre à retenir.",
    ], bloc: { type: "ecoute", caption: "Les chiffres, en musique", data: { sons: [
      { titre: "Au clair de la lune", sous: "1 1 1 2 3 2, puis 1 3 2 2 1", audio: { type: "melodie", notes: ["C4", "C4", "C4", "D4", "E4", "D4", "C4", "E4", "D4", "D4", "C4"], durees: [1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 4] } },
    ] } } },
    { type: "idee", titre: "Trouve le 1 d'abord", texte: [
      "Le 1, c'est la note de repos. Chante l'air jusqu'au bout : la toute dernière note est presque toujours lui.",
      "Pose ta forme avec la fondamentale sur cette note. Tout le reste de l'air est sous tes doigts.",
    ] },
    { type: "question", quizId: "q-scales-77" },
    { type: "a-toi", titre: "Au clair de la lune, en Sol", consigne: "Joue la tab, en chantant les chiffres et pas les notes. Quand c'est facile, ferme les yeux : tes doigts connaissent la distance entre le 1 et le 3.", bloc: { type: "tab", caption: "Au clair de la lune en Sol, position 1", text: "Tab — corde 6 : cases 3, 3, 3, 5 ; corde 5 : case 2 ; corde 6 : cases 5, 3 ; corde 5 : case 2 ; corde 6 : cases 5, 5, 3. Les notes : Sol Sol Sol La Si La Sol Si La La Sol.", data: { lines: [
      "e|-------------------|----------------|",
      "B|-------------------|----------------|",
      "G|-------------------|----------------|",
      "D|-------------------|----------------|",
      "A|-------------2-----|----2-----------|",
      "E|-3--3--3--5-----5--|-3-----5--5--3--|",
    ] } }, bpm: 80 },
    { type: "question", q: "La troisième phrase de Frère Jacques part du 5. Quels degrés entends-tu ?", o: ["5, 6, 7, 6, 5, 1", "5, 4, 3, 4, 5, 1", "5, 6, 5, 4, 3, 1", "5, 5, 6, 5, 4, 3"], a: 2, exp: "Elle monte d'un pas, redescend trois marches, puis saute du 3 au 1 : 5, 6, 5, 4, 3, 1.", audio: { type: "melodie", notes: ["G4", "A4", "G4", "F4", "E4", "C4"], durees: [0.5, 0.5, 0.5, 0.5, 1, 1] } },
    { type: "idee", titre: "Même air, autre tonalité", texte: [
      "Glisse la forme de deux cases : te voilà en La. Rejoue les mêmes chiffres, sans rien recalculer.",
      "Voilà pourquoi on apprend les degrés : tu ne retiens pas douze versions d'un air, mais une seule.",
    ] },
    { type: "a-toi", titre: "Ton air, deux tonalités", consigne: "Choisis un air simple que tu aimes. Trouve ses degrés en Sol, position 1, et écris-les. Puis rejoue-le en La, et enfin en Do avec la position 2.", minuteur: 300 },
    { type: "question", quizId: "q-scales-78" },
    { type: "question", quizId: "q-scales-79" },
    { type: "recap", points: [
      "Un air se retient en degrés : une seule version pour toutes les tonalités.",
      "La dernière note d'un air est presque toujours le 1.",
      "Trouve le 1, pose la forme, chante les chiffres.",
    ] },
  ],
  quiz: ["q-scales-77", "q-scales-78", "q-scales-79"],
};

export const quiz = [
  {id:"q-scales-77",courseId:"scales",lessonId:"scales-air-01",lvl:1,q:"Frère Jacques commence par Do, Ré, Mi, Do, en Do majeur. Que donnent ces notes en degrés ?",o:["1, 2, 3, 1","1, 3, 5, 1","3, 4, 5, 3","1, 2, 4, 1"],a:0,exp:"Do est le 1, Ré le 2, Mi le 3. En Sol, les mêmes degrés donneraient Sol, La, Si, Sol.",xp:25},
  {id:"q-scales-78",courseId:"scales",lessonId:"scales-air-01",lvl:2,q:"Un air commence par 3, 2, 1. Tu le joues en Ré majeur. Quelles notes joues-tu ?",o:["Fa, Mi, Ré","Mi, Ré, Do","La, Sol, Fa#","Fa#, Mi, Ré"],a:3,exp:"En Ré majeur : 1 = Ré, 2 = Mi, 3 = Fa#. Avec Fa naturel, l'air passerait en mineur.",xp:30},
  {id:"q-scales-79",courseId:"scales",lessonId:"scales-air-01",lvl:2,q:"Tu connais un air en degrés. De quoi as-tu besoin pour le jouer dans une autre tonalité ?",o:["Une nouvelle tablature","La case de la nouvelle fondamentale","La liste de ses altérations","Un nouveau doigté pour la gamme"],a:1,exp:"La forme et les degrés ne changent pas. Tu poses la fondamentale ailleurs, et tout suit.",xp:30},
];
