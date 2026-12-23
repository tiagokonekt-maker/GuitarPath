// Leçon du module « rhythm » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "rhy-jouer-ensemble-01", level: 8,
  title: "Jouer avec d'autres",
  duration: 10,
  gropiTip: "En répétition, enregistre une minute avec un téléphone posé au milieu de la pièce. Si tu n'entends que toi, joue moins fort. Si tu ne t'entends pas, joue autre chose.",
  cartes: [
    { type: "idee", titre: "Trouve la place libre", texte: [
      "Deux guitares qui jouent la même chose au même endroit ne sonnent pas plus grand, juste plus épais.",
      "Change de hauteur : l'autre est en bas, monte. Change de rythme : l'autre gratte sans arrêt, joue peu. Change de moment : la voix chante, tais-toi ; elle respire, réponds.",
    ] },
    { type: "question", quizId: "q-rhy-65" },
    { type: "idee", titre: "Lire une grille", texte: [
      "Une case, une mesure. Une barre oblique dans une case : deux accords, deux temps chacun. Le signe % : on rejoue la mesure d'avant.",
      "| Sol | % | Do / Ré | Sol | se lit donc : deux mesures de Sol, une mesure partagée entre Do et Ré, une mesure de Sol.",
    ] },
    { type: "question", quizId: "q-rhy-66" },
    { type: "a-toi", titre: "Lis et joue",
      consigne: "| Sol | % | Do / Ré | Sol |, quatre fois de suite. Un coup par temps au premier tour. Change de rythmique aux tours suivants, sans jamais t'arrêter.",
      bloc: { type: "tab", caption: "La grille, mesure par mesure : Sol, Sol, Do puis Ré, Sol", text: "Tab — mesure 1 : Sol (3-2-0-0-0-3) ; mesure 2 : Sol (3-2-0-0-0-3) ; mesure 3 : Do (x-3-2-0-1-0) puis Ré (x-x-0-2-3-2) ; mesure 4 : Sol (3-2-0-0-0-3).", data: { lines: [
      "e|-3-------|-3-------|-0---2---|-3-------|",
      "B|-0-------|-0-------|-1---3---|-0-------|",
      "G|-0-------|-0-------|-0---2---|-0-------|",
      "D|-0-------|-0-------|-2---0---|-0-------|",
      "A|-2-------|-2-------|-3-------|-2-------|",
      "E|-3-------|-3-------|---------|-3-------|",
    ] } },
      bpm: 72, minuteur: 120 },
    { type: "idee", titre: "Se perdre, puis revenir", texte: [
      "Tout le monde se perd un jour. Étouffe les cordes, continue à gratter, écoute la basse. Le début du refrain est l'endroit le plus facile pour rentrer.",
      "Un accord faux s'oublie en une seconde. Un arrêt, tout le monde le remarque.",
    ] },
    { type: "idee", titre: "Se mettre d'accord", texte: [
      "Avant de jouer : le tempo, la tonalité, la forme et la fin. Ces quatre mots évitent presque tous les accidents.",
      "Pendant : lève la tête. Un regard ou un signe du menton annonce souvent le changement de partie, et la fin se prépare une mesure avant.",
    ] },
    { type: "question", quizId: "q-rhy-67" },
    { type: "a-toi", titre: "Un partenaire patient",
      consigne: "Personne sous la main ? Ouvre la Jam Session dans Pratique, ou enregistre une grille. Tour 1 : accords. Tour 2 : triades aiguës, peu de coups. Tour 3 : une phrase courte dans chaque trou. Tour 4 : ne joue pas, écoute.",
      minuteur: 240 },
    { type: "recap", points: [
      "Cherche la place libre : une autre hauteur, un autre rythme, un autre moment.",
      "Une case vaut une mesure. La barre oblique la partage, le signe % la répète.",
      "Perdu ? Garde le rythme, écoute la basse, rentre au refrain.",
    ] },
  ],
  quiz: ["q-rhy-65", "q-rhy-66", "q-rhy-67"],
};

export const quiz = [
  {id:"q-rhy-65",courseId:"rhythm",lessonId:"rhy-jouer-ensemble-01",lvl:3,q:"L'autre guitare gratte des accords ouverts en croches. Que joues-tu pour que l'ensemble gagne en relief ?",o:["Les mêmes accords, plus fort", "Des triades aiguës, deux coups par mesure", "Les mêmes accords, avec un médiator plus dur", "Des accords ouverts, en doubles croches"],a:1,exp:"Autre hauteur, autre densité : chaque guitare s'entend. Doubler la même partie ne fait qu'épaissir le son.",xp:40},
  {id:"q-rhy-66",courseId:"rhythm",lessonId:"rhy-jouer-ensemble-01",lvl:3,q:"Tu lis | La mineur | % | Fa / Sol | Do | en mesure à quatre temps. Combien de temps joues-tu La mineur ?",o:["2 temps", "4 temps", "8 temps", "12 temps"],a:2,exp:"Le signe % répète la mesure : deux mesures de quatre temps. Fa et Sol, eux, n'ont que deux temps chacun.",xp:40},
  {id:"q-rhy-67",courseId:"rhythm",lessonId:"rhy-jouer-ensemble-01",lvl:3,q:"Au milieu du couplet, tu ne sais plus où tu en es. Quel est ton premier réflexe ?",o:["T'arrêter et chercher la bonne mesure", "Garder la pulsation, cordes étouffées", "Rejouer le couplet depuis le début", "Tenir le dernier accord jusqu'à la fin"],a:1,exp:"Le rythme continue, personne n'entend l'accident. Pendant ce temps, la basse te redit où en est la grille.",xp:40},
];
