// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-cinq-zones-01", level: 7,
  title: "Improviser dans les cinq zones",
  duration: 10,
  gropiTip: "Écris les cinq zones sur cinq papiers et tire au sort où commencer ton solo. Fini le réflexe de toujours démarrer au même endroit.",
  cartes: [
    { type: "idee", titre: "Un accord tenu, cinq endroits", texte: [
      "Un seul accord, Do majeur, qui dure. Tu peux improviser dessus à cinq hauteurs différentes, sans changer de gamme.",
      "En bas, ça raconte. En haut, ça chante. Choisir sa zone, c'est déjà choisir une ambiance.",
    ] },
    { type: "idee", titre: "Vois l'accord, puis joue", texte: [
      "Dans chaque zone, imagine d'abord la forme de l'accord sous tes doigts. Ses notes sont tes points d'arrivée.",
      "Les notes de la gamme servent à aller de l'une à l'autre. Tu sais déjà le faire : il n'y a que l'endroit qui change.",
    ] },
    { type: "question", quizId: "q-impro-64" },
    { type: "a-toi", titre: "La même phrase, cinq fois",
      consigne: "Sol, Mi, Ré, Do : une mesure par zone, de bas en haut. Avant chaque mesure, regarde où sera le Do final. Puis redescends les cinq zones, sans la tab.",
      bloc: { type: "tab", caption: "5, 3, 2, 1 dans les cinq zones", text: "Tab — corde 3 : case 0 ; corde 4 : cases 2, 0 ; corde 5 : case 3 ; corde 1 : case 3 ; corde 2 : cases 5, 3 ; corde 3 : case 5 ; corde 2 : cases 8, 5 ; corde 3 : cases 7, 5 ; corde 2 : case 8 ; corde 3 : cases 9, 7 ; corde 4 : case 10 ; corde 3 : cases 12, 9 ; corde 4 : cases 12, 10. Les notes : Sol Mi Ré Do, puis Sol Mi Ré Do, puis Sol Mi Ré Do, puis Sol Mi Ré Do, puis Sol Mi Ré Do.", data: { lines: [
      "e|-----------------|-3---------------|-----------------|-----------------|-----------------|",
      "B|-----------------|-----5---3-------|-8---5-----------|-8---------------|-----------------|",
      "G|-0---------------|-------------5---|---------7---5---|-----9---7-------|-12--9-----------|",
      "D|-----2---0-------|-----------------|-----------------|-------------10--|---------12--10--|",
      "A|-------------3---|-----------------|-----------------|-----------------|-----------------|",
      "E|-----------------|-----------------|-----------------|-----------------|-----------------|",
    ] } },
      bpm: 60, minuteur: 120 },
    { type: "idee", titre: "Les charnières", texte: [
      "Deux zones voisines ont des notes en commun. Do (corde 3 case 5) appartient à deux formes, Do (corde 6 case 8) aussi.",
      "Finis une phrase sur une charnière, et la suivante peut partir dans la zone d'à côté.",
    ] },
    { type: "question", quizId: "q-impro-65" },
    { type: "a-toi", titre: "Traverse le manche",
      consigne: "Enregistre Do majeur pendant quatre minutes. Une phrase par zone en montant, puis en descendant. Au deuxième tour, change de zone pendant la phrase, en passant par une charnière.",
      bloc: { type: "fretboard_interactive", mode: "chord", root: "C", chord: "maj", caption: "Do, Mi et Sol sur tout le manche : tes points d'arrivée", displayMode: "notes", lang: "fr", compact: true },
      minuteur: 240 },
    { type: "idee", titre: "Deux zones valent mieux que cinq", texte: [
      "Dans un vrai solo, personne ne visite tout le manche par principe. Deux zones bien choisies suffisent : une pour commencer, une pour monter.",
      "Connaître les cinq sert à une chose : ne plus jamais être coincé.",
    ] },
    { type: "question", quizId: "q-impro-66" },
    { type: "recap", points: [
      "Même accord, même gamme : la zone change l'ambiance.",
      "Vois l'accord sous tes doigts, vise ses notes.",
      "Passe d'une zone à l'autre par une note commune.",
    ] },
  ],
  quiz: ["q-impro-64", "q-impro-65", "q-impro-66"],
};

export const quiz = [
  {id:"q-impro-64",courseId:"impro",lessonId:"impro-cinq-zones-01",lvl:2,q:"Tu veux que ton solo monte en intensité sans jouer plus vite. Que peux-tu faire ?",o:["Rester dans la même zone", "Passer dans une zone plus haute", "Changer de tonalité", "Jouer seulement des cordes à vide"],a:1,exp:"Une même phrase, plus aiguë, attire davantage l'oreille. C'est le ressort le plus simple d'un solo.",xp:35},
  {id:"q-impro-65",courseId:"impro",lessonId:"impro-cinq-zones-01",lvl:3,q:"Tu poses une phrase sur Do, corde 6, case 8. Entre quelles formes peux-tu choisir pour la suite ?",o:["G ou E", "C ou A", "D ou C", "A ou D"],a:0,exp:"Ce Do est la fondamentale des deux formes : la forme G s'étend vers le bas du manche, la forme E vers le haut.",xp:40},
  {id:"q-impro-66",courseId:"impro",lessonId:"impro-cinq-zones-01",lvl:2,q:"On te demande un solo de huit mesures sur un accord de Do. Quel plan est le plus musical ?",o:["Une mesure dans chaque zone, dans l'ordre", "Les cinq zones, le plus vite possible", "Une seule note dans chaque zone", "Une idée dans une zone, sa suite plus haut"],a:3,exp:"Huit mesures, c'est court : une idée et sa réponse remplissent bien l'espace. Le tour complet est un exercice, pas un solo.",xp:35},
];
