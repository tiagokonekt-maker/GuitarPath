// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-chanter-01", level: 8,
  title: "Improviser en chantant",
  duration: 10,
  gropiTip: "Tu n'oses pas chanter ? Fredonne bouche fermée, la guitare un peu plus fort que toi. Ce qui compte, c'est que la note existe dans ta tête avant de sortir des doigts.",
  cartes: [
    { type: "idee", titre: "Qui décide, toi ou tes doigts ?", texte: [
      "Tes doigts ont leurs chemins favoris. À force, ils jouent tout seuls, et tes solos se ressemblent.",
      "Ta voix ne connaît pas les positions : elle chante ce que tu entends. Chanter en jouant remet l'oreille aux commandes.",
    ] },
    { type: "a-toi", titre: "À l'unisson",
      consigne: "Position 1 de La. Joue une note, chante-la, passe à la suivante. Puis chante en même temps que tu joues. Un « da » à la bonne hauteur suffit.",
      bloc: { type: "tab", caption: "Cinq notes à chanter, en montant puis en descendant", text: "Tab — corde 4 : case 7 ; corde 3 : cases 5, 7 ; corde 2 : cases 5, 8, 8, 5 ; corde 3 : cases 7, 5 ; corde 4 : case 7. Les notes : La Do Ré Mi Sol, puis Sol Mi Ré Do La.", data: { lines: [
      "e|---------------------|---------------------|",
      "B|-------------5---8---|-8---5---------------|",
      "G|-----5---7-----------|---------7---5-------|",
      "D|-7-------------------|-----------------7---|",
      "A|---------------------|---------------------|",
      "E|---------------------|---------------------|",
    ] } },
      bpm: 60, minuteur: 90 },
    { type: "question", q: "Chante cette phrase avant de répondre. Sa dernière note est… par rapport à la première ?", o: ["Plus aiguë", "Plus grave", "La même"], a: 1, exp: "Mi, Sol, Mi, Ré, Do : elle monte un peu, puis finit sous son point de départ. Si tu as pu la chanter, tu peux la jouer.", audio: { type: "melodie", notes: ["E4", "G4", "E4", "D4", "C4"], durees: [1, 1, 1, 1, 2] } },
    { type: "idee", titre: "Trois étapes", texte: [
      "Un : jouer, puis chanter. Tu vérifies ce que tu entends.",
      "Deux : chanter, puis jouer. Tu cherches ta propre phrase.",
      "Trois : les deux ensemble. L'idée et le geste arrivent en même temps. Prends le temps de l'étape deux, c'est elle qui fait progresser.",
    ] },
    { type: "question", quizId: "q-impro-76" },
    { type: "a-toi", titre: "Dix phrases empruntées à ta voix",
      consigne: "Fais tourner un accord de La mineur. Guitare muette, chante trois à cinq notes. Joue-les. À côté ? Rechante, corrige une seule note. Recommence avec une autre phrase, dix fois.",
      bpm: 66, minuteur: 180 },
    { type: "idee", titre: "La voix respire", texte: [
      "La main droite peut jouer sans fin, pas la voix. Quand tu chantes en jouant, tes phrases s'arrêtent parce que tu n'as plus d'air.",
      "Les silences se placent tout seuls, là où une oreille les attend.",
    ] },
    { type: "question", quizId: "q-impro-77" },
    { type: "a-toi", titre: "Bouche ouverte, bouche fermée",
      consigne: "Improvise deux minutes en chantant tout ce que tu joues. Puis une minute en silence, en continuant à chanter dans ta tête. Enregistre les deux et compare.",
      bpm: 66, minuteur: 180 },
    { type: "recap", points: [
      "Une phrase chantée vient de l'oreille, pas des automatismes.",
      "Chanter, puis jouer : c'est l'étape qui fait progresser.",
      "Le souffle donne la longueur des phrases et la place des silences.",
    ] },
  ],
  quiz: ["q-impro-76", "q-impro-77", "q-impro-78"],
};

export const quiz = [
  {id:"q-impro-76",courseId:"impro",lessonId:"impro-chanter-01",lvl:3,q:"Tu chantes une phrase, puis tes doigts tombent à côté une fois sur deux. Que changes-tu ?",o:["Chanter des phrases de deux ou trois notes", "Chanter plus fort pour couvrir la guitare", "Jouer d'abord, sans chanter du tout", "Prendre une gamme avec plus de notes"],a:0,exp:"Moins de notes à la fois, et l'oreille guide de nouveau la main. Rallonge quand tu tombes juste presque à chaque fois.",xp:40},
  {id:"q-impro-77",courseId:"impro",lessonId:"impro-chanter-01",lvl:3,q:"Tu te réécoutes : quarante secondes de notes sans un seul trou. Quelle contrainte règle le problème ?",o:["Jouer deux fois plus vite", "Rester sur une seule corde", "Jouer chaque phrase d'un souffle", "Finir chaque phrase dans l'aigu"],a:2,exp:"Quand l'air manque, la phrase s'arrête. Le silence qui suit laisse à l'auditeur le temps de l'entendre.",xp:40},
  {id:"q-impro-78",courseId:"impro",lessonId:"impro-chanter-01",lvl:3,q:"La phrase que tu joues est trop aiguë pour ta voix. Comment la chanter sans perdre l'exercice ?",o:["Une quinte plus bas", "Une octave plus bas", "Un ton plus bas", "Sur une seule note"],a:1,exp:"À l'octave, ce sont les mêmes notes : l'oreille fait le même travail. À la quinte ou au ton, tu chanterais une autre phrase.",xp:40},
];
