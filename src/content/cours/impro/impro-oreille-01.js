// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
//
// Les deux riffs sont originaux, écrits pour Tocaí. Aucune tab affichée :
// l'élève cherche à l'oreille, et la correction arrive par une question.

const RIFF_1 = { type: "melodie", notes: ["E2", "G2", "A2", "G2", "E2"], durees: [1, 0.5, 0.5, 1, 1] };
const RIFF_2 = { type: "melodie", notes: ["A2", "C3", "D3", "C3", "A2", "G2", "A2"], durees: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1] };
const lent = (r) => ({ ...r, durees: r.durees.map(d => d * 2) });

export default {
  id: "impro-oreille-01", level: 3,
  title: "Relever un riff à l'oreille",
  duration: 10,
  gropiTip: "Un riff qui te plaît à la radio ? Chante-le tout de suite dans le dictaphone de ton téléphone. Tu le chercheras plus tard, guitare en main, sans l'avoir oublié.",
  cartes: [
    { type: "idee", titre: "Trois étapes, toujours les mêmes", texte: [
      "Relever un riff, c'est le retrouver sans tab. Tu l'as déjà fait avec Frère Jacques. Ici, tu découvres l'air en même temps.",
      "Chante le riff. Trouve la première note. Avance ensuite note par note. Le secret : ne touche pas la guitare avant de savoir le chanter.",
    ] },
    { type: "a-toi", titre: "Riff 1 : chante-le", consigne: "Écoute ce riff autant de fois qu'il faut, sans ta guitare, jusqu'à pouvoir le chanter seul. Ensuite, réponds à la question suivante de mémoire.", bloc: { type: "ecoute", caption: "Riff 1, sur la corde 6", data: { sons: [
      { titre: "Le riff", sous: "À vitesse normale", audio: RIFF_1 },
      { titre: "Le riff, au ralenti", sous: "Deux fois plus lent", audio: lent(RIFF_1) },
    ] } } },
    { type: "question", q: "Quel chemin suit le riff 1 ?", o: ["Il monte, puis redescend à son départ", "Il descend, puis remonte à son départ", "Il monte sans jamais redescendre", "Il reste sur la même note"], a: 0, exp: "Il monte par deux notes, puis redescend jusqu'à la première. Savoir ça, c'est déjà avoir la moitié du riff.", audio: RIFF_1 },
    { type: "a-toi", titre: "Riff 1 : trouve-le", consigne: "Tout se joue sur la corde 6, et la première note est la corde à vide. Cherche la deuxième : monte case par case jusqu'à ce qu'elle colle à ta voix. Puis la troisième. Joue ensuite le riff entier, en rythme.", bloc: { type: "ecoute", caption: "Pour comparer, note après note", data: { sons: [
      { titre: "Le riff, au ralenti", sous: "Départ : corde 6 à vide", audio: lent(RIFF_1) },
    ] } }, minuteur: 180 },
    { type: "question", q: "Quelles cases as-tu trouvées sur la corde 6 ?", o: ["0, 2, 3, 2, 0", "0, 3, 7, 3, 0", "0, 3, 5, 3, 0", "0, 5, 7, 5, 0"], a: 2, exp: "Mi (corde 6, case 0), Sol (corde 6, case 3), La (corde 6, case 5), puis retour. Tu as autre chose ? Rejoue ta version à côté de l'original : la différence saute aux oreilles.", audio: RIFF_1 },
    { type: "idee", titre: "Quand ça coince", texte: [
      "Coupe le riff en morceaux de deux ou trois notes. Ralentis. Pour chaque note, reviens à la question de base : plus haut, plus bas ou pareil ?",
      "Un grand saut te bloque ? Sers-toi de tes airs repères : la quarte et la quinte sont partout dans les riffs.",
    ] },
    { type: "a-toi", titre: "Riff 2 : à toi seul", consigne: "Première note : La, corde 5 à vide. Le riff monte, redescend, passe une fois sous son point de départ, puis y revient. Chante-le, puis cherche-le. Une seule note se joue sur la corde 6.", bloc: { type: "ecoute", caption: "Riff 2, sur les cordes 5 et 6", data: { sons: [
      { titre: "Le riff", sous: "À vitesse normale", audio: RIFF_2 },
      { titre: "Le riff, au ralenti", sous: "Deux fois plus lent", audio: lent(RIFF_2) },
    ] } }, minuteur: 240 },
    { type: "question", q: "Dans le riff 2, quelle est la note la plus grave ?", o: ["Mi", "Fa", "Sol", "La"], a: 2, exp: "Sol (corde 6, case 3), juste sous La. Le riff entier : La, Do, Ré, Do, La, Sol, La.", audio: RIFF_2 },
    { type: "question", quizId: "q-impro-38" },
    { type: "recap", points: [
      "Chante le riff, trouve la première note, avance note par note.",
      "Bloqué ? Ralentis et coupe en morceaux de deux ou trois notes.",
      "Compare toujours ta version à l'original : l'oreille corrige.",
    ] },
  ],
  quiz: ["q-impro-37", "q-impro-38", "q-impro-39"],
};

export const quiz = [
  {id:"q-impro-37",courseId:"impro",lessonId:"impro-oreille-01",lvl:1,q:"Tu veux relever un riff. Par quoi commences-tu ?",o:["Le chanter, sans la guitare","Chercher sa gamme sur le manche","Essayer des notes au hasard","Le jouer vite, puis corriger"],a:0,exp:"Si tu peux le chanter, tu l'as en tête : il ne reste qu'à trouver les cases. Sinon, tu cherches une cible que tu n'entends pas.",xp:25},
  {id:"q-impro-38",courseId:"impro",lessonId:"impro-oreille-01",lvl:2,q:"Un riff de dix notes va trop vite pour toi. Quelle est la meilleure façon d'avancer ?",o:["Le réécouter en entier jusqu'à comprendre","Le ralentir et l'apprendre par petits bouts","Deviner les notes d'après la gamme","Commencer par la fin et remonter"],a:1,exp:"Deux ou trois notes, au ralenti, jusqu'à ce qu'elles collent, puis le morceau suivant. C'est la méthode de tous ceux qui relèvent à l'oreille.",xp:30},
  {id:"q-impro-39",courseId:"impro",lessonId:"impro-oreille-01",lvl:2,q:"Ta note est un tout petit peu plus haute que celle du riff. Où cherches-tu ?",o:["Une case plus loin vers le corps","Sur la corde plus aiguë, même case","Cinq cases plus loin vers la tête","Une case plus près de la tête"],a:3,exp:"Un tout petit peu trop haut = un demi-ton : tu recules d'une case vers la tête de la guitare.",xp:30},
];
