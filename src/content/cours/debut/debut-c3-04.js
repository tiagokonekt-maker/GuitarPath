// Leçon du module « debut » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
//
// Airs du domaine public (traditionnels), notes seules, sans paroles. Pas de
// tab dans cette leçon : c'est l'oreille qui cherche, le son qui corrige.

const AU_CLAIR = { type: "melodie", notes: ["C4", "C4", "C4", "D4", "E4", "D4", "C4", "E4", "D4", "D4", "C4"], durees: [1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 4] };
const FRERE_JACQUES = { type: "melodie", notes: ["C4", "D4", "E4", "C4", "C4", "D4", "E4", "C4", "E4", "F4", "G4", "E4", "F4", "G4"], durees: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2] };
const DEPART = { type: "melodie", notes: ["C4"], durees: [3] };

export default {
  id: "debut-c3-04", level: 0,
  title: "Rejouer un air sans la tab",
  duration: 9,
  gropiTip: "Défi : trouve « Ah ! vous dirai-je, maman » sur la corde 2, départ à vide. Le premier saut est grand : 7 cases. Ensuite, compare avec la tab dans Outils → Morceaux.",
  cartes: [
    { type: "idee", titre: "Ton oreille connaît déjà l'air", texte: [
      "Tu peux fredonner Au clair de la lune sans réfléchir. Ton oreille connaît donc chaque note : il reste à les trouver sur le manche.",
      "Sur une seule corde, tout se résume à une question : la note suivante est-elle plus haute, plus basse ou pareille ?",
    ] },
    { type: "idee", titre: "Vers le corps, ça monte", texte: [
      "Avance vers le corps de la guitare : le son monte. Recule vers la tête : il descend. Écoute les trois cas.",
    ], bloc: { type: "ecoute", caption: "La deuxième note par rapport à la première", data: { sons: [
      { titre: "Ça monte", audio: { type: "intervalle", notes: ["C4", "E4"] } },
      { titre: "Ça descend", audio: { type: "intervalle", notes: ["E4", "C4"] } },
      { titre: "C'est pareil", audio: { type: "intervalle", notes: ["C4", "C4"] } },
    ] } } },
    { type: "question", q: "Écoute deux notes. La deuxième est…", o: ["Plus haute", "Plus basse", "La même"], a: 1, exp: "Le son descend : sur une corde, tu reculerais vers la tête de la guitare.", audio: { type: "intervalle", notes: ["D4", "B3"] } },
    { type: "idee", titre: "Chante, cherche, compare", texte: [
      "Fredonne la note suivante. Décide si elle monte ou descend. Essaie la case d'à côté, puis une case plus loin.",
      "Compare avec ta voix. Une note fausse n'est pas un échec : elle te dit « trop haut » ou « trop bas ». C'est exactement l'information qu'il te faut.",
    ] },
    { type: "a-toi", titre: "Au clair de la lune, corde 2", consigne: "Pars de la corde 2, case 1. Joue cette note trois fois, puis cherche la suite à l'oreille, sur cette corde seulement. L'air entier est là pour vérifier : essaie d'abord sans.", bloc: { type: "ecoute", caption: "Première phrase, air traditionnel", data: { sons: [
      { titre: "La note de départ", sous: "Do (corde 2, case 1)", audio: DEPART },
      { titre: "La phrase entière", sous: "Pour vérifier, après avoir cherché", audio: AU_CLAIR },
    ] } }, minuteur: 180 },
    { type: "question", quizId: "q-debut-59" },
    { type: "idee", titre: "Quand tu te perds", texte: [
      "Rejoue seulement les deux dernières notes sûres, et fredonne la suivante. L'air revient par petits bouts.",
      "Tout s'embrouille ? Repars du début de la phrase : ta mémoire marche par phrases, pas note par note.",
    ] },
    { type: "a-toi", titre: "Frère Jacques, à ton tour", consigne: "Même corde, même case de départ. Trouve d'abord les quatre premières notes, puis la suite, qui continue de monter. Note tes cases sur un papier : tu viens d'écrire ta première tab.", bloc: { type: "ecoute", caption: "Début de l'air, traditionnel", data: { sons: [
      { titre: "La note de départ", sous: "Do (corde 2, case 1)", audio: DEPART },
      { titre: "Le début de l'air", sous: "Pour vérifier, après avoir cherché", audio: FRERE_JACQUES },
    ] } }, minuteur: 180 },
    { type: "question", quizId: "q-debut-60" },
    { type: "recap", points: [
      "Un air connu se retrouve note après note : plus haut, plus bas ou pareil.",
      "Chante, cherche, compare : la voix guide, les doigts suivent.",
      "Une note fausse te dit dans quel sens corriger.",
    ] },
  ],
  quiz: ["q-debut-59", "q-debut-60", "q-debut-61"],
};

export const quiz = [
  {id:"q-debut-59",courseId:"debut",lessonId:"debut-c3-04",lvl:2,q:"Sur la corde 2, Au clair de la lune part de la case 1. À quelle case trouves-tu sa note la plus haute, dans la première phrase ?",o:["Case 3","Case 4","Case 5","Case 8"],a:2,exp:"La phrase tient en trois notes : Do (corde 2, case 1), Ré (corde 2, case 3) et Mi (corde 2, case 5). On monte de deux cases à chaque fois.",xp:30},
  {id:"q-debut-60",courseId:"debut",lessonId:"debut-c3-04",lvl:1,q:"Tu cherches une note. Celle que tu joues sonne plus bas que celle que tu chantes. Que fais-tu ?",o:["Tu recules d'une case vers la tête","Tu avances d'une case vers le corps","Tu rejoues la même case plus fort","Tu passes à une corde plus grave"],a:1,exp:"Trop bas ? Il faut monter : une case de plus vers le corps de la guitare, et tu compares à nouveau.",xp:25},
  {id:"q-debut-61",courseId:"debut",lessonId:"debut-c3-04",lvl:1,q:"Quel ordre marche le mieux pour retrouver un air connu ?",o:["Fredonner la note, la chercher, comparer","Chercher au hasard, puis fredonner l'air","Lire la tab, puis fredonner ce qu'on lit","Jouer vite, puis corriger à la fin"],a:0,exp:"La voix d'abord : elle fixe la note à trouver. Sans elle, tu cherches au hasard et tu ne sais pas si tu es trop haut ou trop bas.",xp:25},
];
