// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const accord = (name, caption, frets, fingers) => ({ type: "chord_diagram", caption, data: { name, frets, fingers } });
const son = (...notes) => ({ type: "accord", notes });
const RE = ["D3", "A3", "D4", "F#4"], RE4 = ["D3", "A3", "D4", "G4"], RE2 = ["D3", "A3", "D4", "E4"];

export default {
  id: "harm-sus-01", level: 4,
  title: "Les accords sus2, sus4 et add9",
  duration: 9,
  gropiTip: "Une chanson reste longtemps sur D et tu t'ennuies ? Glisse un sus4 au milieu de la mesure, reviens sur D. Deux doigts, et l'accord se met à respirer.",
  cartes: [
    { type: "idee", titre: "Ni majeur, ni mineur", texte: [
      "Dans D, c'est Fa# qui donne la couleur. Remplace-le par sa voisine : Sol, au-dessus, ou Mi, au-dessous.",
      "La couleur disparaît, l'accord reste en l'air. On l'appelle « suspendu », sus en abrégé.",
    ], bloc: { type: "ecoute", caption: "La tierce, puis ses deux voisines", data: { sons: [
      { titre: "D", sous: "Ré, Fa#, La", audio: son(...RE) },
      { titre: "Dsus4", sous: "Ré, Sol, La", audio: son(...RE4) },
      { titre: "Dsus2", sous: "Ré, Mi, La", audio: son(...RE2) },
    ] } } },
    { type: "idee", titre: "Dsus4, sous les doigts", texte: [
      "Garde ton accord de D. Ajoute l'auriculaire en case 3 de la corde 1 : c'est fait.",
      "Le chiffre 4 compte depuis la fondamentale : Ré, Mi, Fa, Sol. Sol est la quarte.",
    ], bloc: accord("Dsus4", "Dsus4 — xx0233", [-1, -1, 0, 2, 3, 3], [0, 0, 0, 1, 3, 4]) },
    { type: "idee", titre: "Dsus2 : un doigt de moins", texte: [
      "Même départ. Cette fois, lève le majeur : la corde 1 sonne à vide, sur Mi.",
      "Ré, Mi : la seconde. D'où le 2.",
    ], bloc: accord("Dsus2", "Dsus2 — xx0230", [-1, -1, 0, 2, 3, 0], [0, 0, 0, 1, 3, 0]) },
    { type: "question", quizId: "q-harm-74" },
    { type: "a-toi", titre: "Suspends, puis résous", consigne: "Deux coups par accord : D, Dsus4, D, Dsus2, puis D pour finir. L'index et l'annulaire ne quittent jamais les cordes. Écoute le soulagement à chaque retour sur D.", bloc: { type: "ecoute", caption: "La boucle à jouer", data: { sons: [
      { titre: "D qui respire", sous: "D, Dsus4, D, Dsus2, D", audio: { type: "suite", accords: [RE, RE4, RE, RE2, RE] } },
    ] } }, bpm: 70 },
    { type: "idee", titre: "La même chose avec A", texte: [
      "Asus4 : pose l'auriculaire en case 3 de la corde 2, à côté de tes trois doigts. Asus2 : lève simplement le doigt de la corde 2.",
      "Ces deux-là, tu les as déjà entendus dans des dizaines d'intros folk et pop.",
    ], bloc: accord("Asus4", "Asus4 — x02230", [-1, 0, 2, 2, 3, 0], [0, 0, 1, 2, 4, 0]) },
    { type: "question", quizId: "q-harm-75" },
    { type: "idee", titre: "Add9 : on ajoute, on n'enlève rien", texte: [
      "Cadd9, c'est Do, Mi, Sol, avec un Ré en plus. L'accord reste majeur, mais il s'ouvre.",
      "Pose Ré (corde 2, case 3) à la place du Do de cette corde. Le Do grave, lui, reste là.",
    ], bloc: accord("Cadd9", "Cadd9 — x32030", [-1, 3, 2, 0, 3, 0], [0, 2, 1, 0, 3, 0]) },
    { type: "question", quizId: "q-harm-76" },
    { type: "recap", points: [
      "Sus4 et sus2 remplacent la tierce par sa voisine du dessus ou du dessous.",
      "Un sus se résout sur l'accord simple : Dsus4, puis D.",
      "Add9 ajoute une note et garde toutes les autres.",
    ] },
  ],
  quiz: ["q-harm-74", "q-harm-75", "q-harm-76"],
};

export const quiz = [
  {id:"q-harm-74",courseId:"harmony",lessonId:"harm-sus-01",lvl:2,q:"L'accord A contient La, Do# et Mi. Quelle note remplace Do# dans Asus4 ?",o:["Si","Ré","Fa#","Sol"],a:1,exp:"On compte depuis La : La, Si, Do#, Ré. La quarte est Ré, un demi-ton au-dessus de Do#.",xp:30},
  {id:"q-harm-75",courseId:"harmony",lessonId:"harm-sus-01",lvl:2,q:"Tu termines un couplet sur Dsus4. Que ressent l'auditeur ?",o:["Une fin triste, en mineur","Une fin nette, bien posée","Une attente : il manque la suite","Une fausse note dans l'accord"],a:2,exp:"Sans tierce, l'accord ne se pose pas. C'est idéal pour amener un refrain qui démarre sur D.",xp:30},
  {id:"q-harm-76",courseId:"harmony",lessonId:"harm-sus-01",lvl:2,q:"Gsus2 et Gadd9 contiennent tous deux un La. Qu'est-ce qui les distingue ?",o:["Le add9 contient aussi Si, la tierce","Le add9 contient aussi Do, la quarte","Le sus2 contient aussi Si, la tierce","Le sus2 contient aussi Fa, la septième"],a:0,exp:"Gsus2 : Sol, La, Ré. Gadd9 : Sol, Si, Ré et La. Le sus remplace la tierce, le add la garde.",xp:30},
];
