// Leçon du module « scales » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "scales-penta-tonalites-01", level: 6,
  title: "La pentatonique dans toutes les tonalités",
  duration: 8,
  gropiTip: "Avant de lancer un accompagnement, pose le doigt sur la fondamentale et dis son nom. Deux secondes, et tu ne démarres plus jamais ton solo une case à côté.",
  cartes: [
    { type: "idee", titre: "La case 5 n'a rien de sacré", texte: [
      "La position 1 est une forme sans corde à vide : elle se pose où tu veux. La note sous l'index, corde 6, donne la tonalité.",
      "Les notes de la corde 6, tu les connais déjà. Il n'y a donc rien de neuf à apprendre.",
    ], bloc: { type: "note_grid", caption: "Corde 6 : où poser l'index", data: { string: 6, stringName: "Mi grave", maxFret: 12, highlights: [{ fret: 3, label: "Sol", color: "primary" }, { fret: 5, label: "La", color: "green" }, { fret: 7, label: "Si", color: "primary" }, { fret: 8, label: "Do", color: "green" }, { fret: 12, label: "Mi", color: "primary" }] } } },
    { type: "question", quizId: "q-scales-80" },
    { type: "idee", titre: "Le cas de Mi", texte: [
      "Mi, c'est la case 12… ou le bas du manche. Là, les cordes à vide remplacent l'index.",
      "Même forme, même gamme, douze cases plus bas. C'est le son de beaucoup de riffs de rock et de blues.",
    ], bloc: { type: "scale_pattern", caption: "Mi pentatonique mineure, avec les cordes à vide", data: { startFret: 0, endFret: 4, rootColor: "amber", noteColor: "primary", strings: [
      { frets: [0, 3], root: [0] },
      { frets: [0, 2], root: [] },
      { frets: [0, 2], root: [2] },
      { frets: [0, 2], root: [] },
      { frets: [0, 3], root: [] },
      { frets: [0, 3], root: [0] },
    ] } } },
    { type: "a-toi", titre: "Mi, tout en bas",
      consigne: "Joue la tab au clic, une note par temps, majeur en case 2 et annulaire en case 3. Laisse sonner les cordes à vide sans qu'elles se mélangent.",
      bloc: { type: "tab", caption: "Mi pentatonique mineure, en montant", text: "Tab — corde 6 : cases 0, 3 ; corde 5 : cases 0, 2 ; corde 4 : cases 0, 2 ; corde 3 : cases 0, 2 ; corde 2 : cases 0, 3 ; corde 1 : cases 0, 3. Les notes : Mi Sol La Si, puis Ré Mi Sol La, puis Si Ré Mi Sol.", data: { lines: [
      "e|-----------------|-----------------|---------0---3---|",
      "B|-----------------|-----------------|-0---3-----------|",
      "G|-----------------|---------0---2---|-----------------|",
      "D|-----------------|-0---2-----------|-----------------|",
      "A|---------0---2---|-----------------|-----------------|",
      "E|-0---3-----------|-----------------|-----------------|",
    ] } },
      bpm: 60 },
    { type: "idee", titre: "Le morceau choisit pour toi", texte: [
      "Quelqu'un joue, tu veux le rejoindre. Cherche sa note de repos sur la corde 6, en montant case par case.",
      "Tu l'as trouvée ? Ta main est déjà au bon endroit pour improviser.",
    ] },
    { type: "question", quizId: "q-scales-81" },
    { type: "a-toi", titre: "Une phrase, trois tonalités",
      consigne: "La même phrase en La, en Do, puis en Sol. Joue-la en boucle, sans pause entre les mesures. Ensuite, remplace-la par une phrase à toi et fais-lui faire le même voyage.",
      bloc: { type: "tab", caption: "Quatre notes en La, en Do et en Sol", text: "Tab — corde 3 : cases 7, 5 ; corde 4 : cases 7, 7 ; corde 3 : cases 10, 8 ; corde 4 : cases 10, 10 ; corde 3 : cases 5, 3 ; corde 4 : cases 5, 5. Les notes : Ré Do La La, puis Fa Mi♭ Do Do, puis Do Si♭ Sol Sol.", data: { lines: [
      "e|-----------------|-----------------|-----------------|",
      "B|-----------------|-----------------|-----------------|",
      "G|-7---5-----------|-10--8-----------|-5---3-----------|",
      "D|---------7---7---|---------10--10--|---------5---5---|",
      "A|-----------------|-----------------|-----------------|",
      "E|-----------------|-----------------|-----------------|",
    ] } },
      bpm: 70 },
    { type: "question", quizId: "q-scales-82" },
    { type: "recap", points: [
      "La note sous l'index, corde 6, donne la tonalité de la position 1.",
      "Mi se joue en case 12, ou en bas avec les cordes à vide.",
      "Une phrase apprise en La existe dans toutes les tonalités.",
    ] },
  ],
  quiz: ["q-scales-80", "q-scales-81", "q-scales-82"],
};

export const quiz = [
  {id:"q-scales-80",courseId:"scales",lessonId:"scales-penta-tonalites-01",lvl:1,q:"Tu veux jouer Fa# pentatonique mineure en position 1. Où poses-tu l'index sur la corde 6 ?",o:["Case 1", "Case 2", "Case 4", "Case 9"],a:1,manche:{cibles:[[6,2]]},exp:"Fa est en case 1 de la corde 6, Fa# une case plus haut. Toute la forme se pose là.",xp:30},
  {id:"q-scales-81",courseId:"scales",lessonId:"scales-penta-tonalites-01",lvl:2,q:"Un accompagnement se repose sur Bm. Quelles cases couvre ta position 1 ?",o:["Cases 5 à 8", "Cases 8 à 11", "Cases 7 à 10", "Cases 2 à 5"],a:2,exp:"La fondamentale de Bm, Si, est en case 7 de la corde 6, et la forme s'étale sur quatre cases : de la 7 à la 10.",xp:35},
  {id:"q-scales-82",courseId:"scales",lessonId:"scales-penta-tonalites-01",lvl:2,q:"Ta phrase en La commence en case 7 de la corde 3. En Ré, où commence-t-elle ?",o:["Case 9 de la corde 3", "Case 7 de la corde 4", "Case 10 de la corde 3", "Case 12 de la corde 3"],a:3,exp:"De La à Ré, l'index passe de la case 5 à la case 10 : cinq cases. Tout le reste monte d'autant.",xp:35},
];
