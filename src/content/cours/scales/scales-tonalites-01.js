// Leçon du module « scales » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "scales-tonalites-01", level: 5,
  title: "Changer de tonalité sans réfléchir",
  duration: 8,
  gropiTip: "Joue sur un disque au hasard. Trouve sa note de repos sur la corde 6, pose ta forme dessus. La plupart des chansons tiendront dedans, sans que tu saches citer un seul dièse.",
  cartes: [
    { type: "idee", titre: "Une forme, une question", texte: [
      "Sol majeur a un dièse, La majeur trois, Si♭ majeur deux bémols. Faut-il tout réciter avant de jouer ? Non.",
      "La forme contient déjà les bonnes notes. La seule question : où est la fondamentale ?",
    ] },
    { type: "idee", titre: "Cinq cases à connaître", texte: [
      "Voici cinq tonalités très courantes, et leur case de départ sur la corde 6.",
      "Pose la position 1 sur l'une d'elles, et tu joues dans sa tonalité. Rien d'autre à changer.",
    ], bloc: { type: "note_grid", caption: "Corde 6 : cinq départs", data: { string: 6, stringName: "Mi grave", maxFret: 12, highlights: [
      { fret: 3, label: "Sol", color: "primary" },
      { fret: 5, label: "La", color: "green" },
      { fret: 6, label: "Si♭", color: "amber" },
      { fret: 8, label: "Do", color: "primary" },
      { fret: 10, label: "Ré", color: "green" },
    ] } } },
    { type: "question", quizId: "q-scales-74" },
    { type: "a-toi", titre: "Cinq départs", consigne: "Joue l'octave de la tab en Sol. Puis pose la même forme en case 5, 6, 8 et 10, sans pause entre deux. Annonce la tonalité avant la première note : « La », « Si bémol »…", bloc: { type: "tab", caption: "Une octave de Sol majeur, position 1", text: "Tab — corde 6 : cases 3, 5 ; corde 5 : cases 2, 3, 5 ; corde 4 : cases 2, 4, 5. Les notes : Sol La Si Do Ré Mi Fa# Sol.", data: { lines: [
      "e|-------------|-------------|",
      "B|-------------|-------------|",
      "G|-------------|-------------|",
      "D|-------------|----2--4--5--|",
      "A|-------2--3--|-5-----------|",
      "E|-3--5--------|-------------|",
    ] } }, bpm: 60 },
    { type: "idee", titre: "Pense en chiffres", texte: [
      "Dans la forme, chaque degré a sa place fixe. Le 1 sous ton majeur. Le 4 juste à côté, corde 5, même case. Le 5, deux cases plus loin que le 4.",
      "Tu ne cherches plus « Do dièse » : tu cherches « le 3 ». Il est au même endroit dans toutes les tonalités.",
    ] },
    { type: "question", quizId: "q-scales-75" },
    { type: "a-toi", titre: "Au tirage", consigne: "Écris Sol, La, Si♭, Do et Ré sur cinq papiers. Pioche. Tu as deux secondes pour poser la main, puis joue : 1, 3, 5, et l'octave complète. Pioche la suivante.", minuteur: 180 },
    { type: "idee", titre: "Le départ le plus proche", texte: [
      "Avec la position 2, chaque tonalité a une deuxième porte, sur la corde 5 : Si♭ en case 1, Ré en case 5.",
      "La musique change de tonalité en route ? Prends la porte la plus proche de ta main, pas celle que tu préfères.",
    ] },
    { type: "question", quizId: "q-scales-76" },
    { type: "recap", points: [
      "La forme contient les dièses et les bémols : cherche seulement la fondamentale.",
      "Corde 6 : Sol 3, La 5, Si♭ 6, Do 8, Ré 10.",
      "Pense en degrés : le 3 est à la même place dans toutes les tonalités.",
    ] },
  ],
  quiz: ["q-scales-74", "q-scales-75", "q-scales-76"],
};

export const quiz = [
  {id:"q-scales-74",courseId:"scales",lessonId:"scales-tonalites-01",lvl:2,q:"Tu poses la position 1 avec la fondamentale en case 7 de la corde 6. Dans quelle tonalité joues-tu ?",o:["Do majeur","Si majeur","Si♭ majeur","La majeur"],a:1,exp:"Entre Si♭ (case 6) et Do (case 8), la case 7 donne Si. La forme te donne ses cinq dièses sans que tu les récites.",xp:30},
  {id:"q-scales-75",courseId:"scales",lessonId:"scales-tonalites-01",lvl:2,q:"En La majeur, fondamentale en case 5 de la corde 6, où se trouve le degré 5 ?",o:["Corde 5, case 5","Corde 5, case 4","Corde 5, case 7","Corde 4, case 5"],a:2,exp:"Le 4 est corde 5, même case : Ré. Le 5 est deux cases plus loin : Mi, corde 5, case 7.",xp:30},
  {id:"q-scales-76",courseId:"scales",lessonId:"scales-tonalites-01",lvl:2,q:"Tu joues en Sol, en case 3 de la corde 6. Le morceau passe en Do. Quel départ est le plus proche ?",o:["Corde 5, case 3","Corde 6, case 8","Corde 5, case 10","Corde 6, case 10"],a:0,exp:"Do est juste à côté, sur la corde voisine, à la même case. La main ne bouge presque pas.",xp:30},
];
