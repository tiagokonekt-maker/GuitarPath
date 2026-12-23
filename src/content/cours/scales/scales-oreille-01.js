// Leçon du module « scales » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "scales-oreille-01", level: 1,
  title: "Écouter avant de jouer",
  duration: 7,
  gropiTip: "Deux minutes par jour suffisent. Avant chaque séance, joue une corde à vide, chante-la, puis vérifie. Au bout d'une semaine, tu tombes juste bien plus vite.",
  cartes: [
    { type: "idee", titre: "Trois questions suffisent", texte: [
      "Improviser, relever un morceau, jouer avec d'autres : tout commence par l'oreille. Et elle se travaille, comme les doigts.",
      "Pour deux notes, pose-toi trois questions. Est-ce la même ? Sinon, ça monte ou ça descend ? Et de peu, ou de beaucoup ?",
    ] },
    { type: "idee", titre: "Grave et aigu", texte: [
      "Grave ou aigu parle du son, jamais de la position. Tu baisses les yeux : la corde la plus haute vers toi, la 6, est la plus grave.",
    ], bloc: { type: "ecoute", caption: "Les deux Mi à vide, puis deux notes voisines", data: { sons: [
      { titre: "Grave", sous: "Corde 6 à vide", audio: { type: "melodie", notes: ["E2"], durees: [3] } },
      { titre: "Aigu", sous: "Corde 1 à vide", audio: { type: "melodie", notes: ["E4"], durees: [3] } },
      { titre: "Une seule case d'écart", sous: "Le plus petit pas possible", audio: { type: "intervalle", notes: ["A3", "Bb3"] } },
    ] } } },
    { type: "question", q: "La deuxième note est…", o: ["Plus aiguë", "Plus grave", "La même"], a: 1, exp: "Le son descend : la deuxième note est plus grave que la première.", audio: { type: "intervalle", notes: ["A3", "E3"] } },
    { type: "question", q: "Et cette fois, la deuxième note est…", o: ["Plus aiguë", "Plus grave", "La même"], a: 0, exp: "Elle monte, d'une seule case. C'est le plus petit écart de la guitare : si tu l'as entendu, ton oreille est déjà précise.", audio: { type: "intervalle", notes: ["E3", "F3"] } },
    { type: "idee", titre: "Chante, même mal", texte: [
      "Chanter une note oblige ton oreille à la saisir. Pas besoin d'une belle voix : un « la » ou un « mmm » suffit.",
      "La note est trop grave ou trop aiguë pour toi ? Chante-la à l'octave : même note, à une hauteur confortable.",
    ] },
    { type: "a-toi", titre: "Chante, puis trouve", consigne: "Joue la corde 3 à vide, laisse-la s'éteindre, chante-la, puis rejoue-la pour vérifier. Pareil avec les cordes 4 et 2. Ensuite, l'inverse : chante une note au hasard et cherche-la case par case sur la corde 3.", bloc: { type: "ecoute", caption: "Les trois cordes de l'exercice", data: { sons: [
      { titre: "Corde 4 à vide", sous: "Ré", audio: { type: "melodie", notes: ["D3"], durees: [3] } },
      { titre: "Corde 3 à vide", sous: "Sol", audio: { type: "melodie", notes: ["G3"], durees: [3] } },
      { titre: "Corde 2 à vide", sous: "Si", audio: { type: "melodie", notes: ["B3"], durees: [3] } },
    ] } }, minuteur: 180 },
    { type: "question", quizId: "q-scales-66" },
    { type: "idee", titre: "Un pas ou un saut", texte: [
      "Troisième question : de peu ou de beaucoup ? Une mélodie avance surtout par petits pas, d'une ou deux cases. De temps en temps, un saut la réveille.",
      "Repérer les sauts, c'est repérer les moments qui comptent.",
    ], bloc: { type: "ecoute", caption: "Les deux partent de la même note", data: { sons: [
      { titre: "Un pas", sous: "Deux cases", audio: { type: "intervalle", notes: ["C4", "D4"] } },
      { titre: "Un saut", sous: "Neuf cases", audio: { type: "intervalle", notes: ["C4", "A4"] } },
    ] } } },
    { type: "question", q: "Entre ces deux notes, il y a…", o: ["Un petit pas", "Un grand saut"], a: 1, exp: "Neuf cases d'écart : c'est un saut. Un pas aurait donné une note toute proche.", audio: { type: "intervalle", notes: ["D3", "B3"] } },
    { type: "recap", points: [
      "Deux notes, trois questions : la même ? plus haut ou plus bas ? un pas ou un saut ?",
      "Grave et aigu parlent du son, pas de la place des cordes.",
      "Chante avant de chercher : ta voix fixe la note à trouver.",
    ] },
  ],
  quiz: ["q-scales-65", "q-scales-66", "q-scales-67"],
};

export const quiz = [
  {id:"q-scales-65",courseId:"scales",lessonId:"scales-oreille-01",lvl:1,q:"Sur une corde, tu veux une note plus aiguë. Où va ta main gauche ?",o:["Vers la tête de la guitare","Vers le corps de la guitare","Vers la corde la plus épaisse","Elle reste en place et appuie plus fort"],a:1,exp:"Plus tu avances vers le corps, plus la partie de corde qui vibre est courte, et plus le son est aigu.",xp:25},
  {id:"q-scales-66",courseId:"scales",lessonId:"scales-oreille-01",lvl:1,q:"La corde 6 à vide est trop grave pour ta voix. Que chantes-tu pour la retenir ?",o:["Un Mi plus aigu, à ta hauteur","La note la plus grave que tu peux","La note de la corde voisine, La","Rien : tu l'écoutes seulement"],a:0,exp:"La corde 6 donne Mi. Un Mi plus aigu porte le même nom et sonne « pareil, en plus haut » : c'est l'octave. Une autre note te ferait chercher au mauvais endroit.",xp:25},
  {id:"q-scales-67",courseId:"scales",lessonId:"scales-oreille-01",lvl:1,q:"Tu joues la corde 2 à vide, puis la corde 3 à vide. Que fait le son ?",o:["Il monte","Il descend","Il reste pareil"],a:1,exp:"Corde 2 = Si, corde 3 = Sol, plus grave. Le numéro de la corde monte, mais le son descend.",xp:25},
];
