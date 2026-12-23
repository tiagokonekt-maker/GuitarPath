// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const accord = (...notes) => ({ type: "accord", notes });
const LA = ["A2", "E3", "A3", "C#4", "E4"], LAM = ["A2", "E3", "A3", "C4", "E4"];
const MI = ["E2", "B2", "E3", "G#3", "B3", "E4"], MIM = ["E2", "B2", "E3", "G3", "B3", "E4"];
const RE = ["D3", "A3", "D4", "F#4"], REM = ["D3", "A3", "D4", "F4"];
const SOL = ["G2", "B2", "D3", "G3", "B3", "G4"], DO = ["C3", "E3", "G3", "C4", "E4"];

export default {
  id: "harm-oreille-01", level: 3,
  title: "Majeur ou mineur ?",
  duration: 8,
  gropiTip: "À la radio, joue à « majeur ou mineur » sur le refrain, avant la fin de la chanson. Tu n'as pas besoin de ta guitare, et tu entraînes ton oreille dix fois par jour.",
  cartes: [
    { type: "idee", titre: "Une seule case change tout", texte: [
      "La et La mineur ne diffèrent que d'une note : Do# devient Do. Cette note, c'est la tierce, et c'est elle qui donne la couleur.",
      "Écoute l'un, puis l'autre, plusieurs fois.",
    ], bloc: { type: "ecoute", caption: "La tierce descend d'un demi-ton", data: { sons: [
      { titre: "La majeur", sous: "La, Do#, Mi", audio: accord(...LA) },
      { titre: "La mineur", sous: "La, Do, Mi", audio: accord(...LAM) },
    ] } } },
    { type: "idee", titre: "Écoute la couleur, pas la hauteur", texte: [
      "On dit souvent « joyeux » et « triste ». Pense plutôt clair et sombre : il existe des chansons mineures pleines d'énergie.",
      "Un accord aigu n'est pas forcément majeur, un accord grave n'est pas forcément mineur. La preuve.",
    ], bloc: { type: "ecoute", caption: "La hauteur ne dit rien de la couleur", data: { sons: [
      { titre: "Mi majeur", sous: "Grave, et pourtant clair", audio: accord(...MI) },
      { titre: "Ré mineur", sous: "Plus aigu, et pourtant sombre", audio: accord(...REM) },
    ] } } },
    { type: "question", q: "Cet accord est…", o: ["Majeur", "Mineur"], a: 1, exp: "C'est Mi mineur. Sa tierce, Sol, est un demi-ton plus bas que celle de Mi majeur, Sol#.", audio: accord(...MIM) },
    { type: "question", q: "Et celui-ci ?", o: ["Majeur", "Mineur"], a: 0, exp: "C'est Ré majeur : sa tierce est Fa#. Avec Fa, tu aurais entendu Ré mineur.", audio: accord(...RE) },
    { type: "idee", titre: "Tu hésites ? Chante la tierce", texte: [
      "Chante la note la plus grave de l'accord, puis lance « Oh When the Saints » depuis cette note. La deuxième note se fond dans l'accord ? Il est majeur.",
      "Elle frotte ? Essaie le début de « Greensleeves ». S'il colle, l'accord est mineur.",
    ] },
    { type: "a-toi", titre: "Les trois paires", consigne: "Joue Mi puis Mi mineur, La puis La mineur, Ré puis Ré mineur, en écoutant la note qui bouge. Ensuite, enregistre dix accords dans le désordre sur ton téléphone. Réécoute demain, et devine.", bloc: { type: "chord_diagram", caption: "Mi majeur (E) — 022100 : lève l'index, il devient mineur", data: { name: "E", frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], startFret: 1 } } },
    { type: "idee", titre: "Et une chanson entière ?", texte: [
      "Une chanson mélange presque toujours les deux. Ne compte pas les accords : cherche celui où elle se repose, où elle pourrait s'arrêter.",
      "Sa couleur est celle de la chanson.",
    ], bloc: { type: "ecoute", caption: "Écoute surtout le dernier accord", data: { sons: [
      { titre: "Une suite majeure", sous: "Sol, Do, Ré, Sol", audio: { type: "suite", accords: [SOL, DO, RE, SOL] } },
      { titre: "Une suite mineure", sous: "La mineur, Ré mineur, Mi mineur, La mineur", audio: { type: "suite", accords: [LAM, REM, MIM, LAM] } },
    ] } } },
    { type: "question", q: "Cette suite d'accords se repose sur un accord…", o: ["Majeur", "Mineur"], a: 1, exp: "Mi mineur, Do, Ré, Mi mineur. Deux accords majeurs au milieu, mais elle part de Mi mineur et y revient : la couleur est mineure.", audio: { type: "suite", accords: [MIM, DO, RE, MIM] } },
    { type: "question", quizId: "q-harm-62" },
    { type: "recap", points: [
      "La tierce fait la couleur : un demi-ton plus bas, et le majeur devient mineur.",
      "Clair ou sombre : fie-toi à la couleur, jamais à la hauteur.",
      "Une chanson prend la couleur de l'accord où elle se repose.",
    ] },
  ],
  quiz: ["q-harm-62", "q-harm-63", "q-harm-64"],
};

export const quiz = [
  {id:"q-harm-62",courseId:"harmony",lessonId:"harm-oreille-01",lvl:2,q:"Une chanson tourne sur La mineur, Fa, Do, Sol, et se termine sur La mineur. Quelle est sa couleur ?",o:["Majeure : elle a plus d'accords majeurs","Mineure : elle se repose sur un accord mineur","Majeure : elle contient l'accord de Do","Ni l'une ni l'autre : elle mélange les deux"],a:1,exp:"Trois accords sur quatre sont majeurs, mais la chanson part de La mineur et y revient. C'est l'accord de repos qui décide.",xp:30},
  {id:"q-harm-63",courseId:"harmony",lessonId:"harm-oreille-01",lvl:1,q:"Pour passer d'un accord majeur à l'accord mineur du même nom, que fait la tierce ?",o:["Elle descend d'une case","Elle monte d'une case","Elle descend de deux cases","Elle disparaît de l'accord"],a:0,exp:"Un demi-ton, une case. Do# devient Do entre La et La mineur ; Sol# devient Sol entre Mi et Mi mineur.",xp:25},
  {id:"q-harm-64",courseId:"harmony",lessonId:"harm-oreille-01",lvl:2,q:"Quelqu'un te dit : « Cet accord est aigu, il est donc majeur. » Que réponds-tu ?",o:["C'est vrai pour tous les accords","C'est vrai, sauf sur la corde 6","C'est faux : un accord aigu est mineur","C'est faux : seule la tierce compte"],a:3,exp:"La hauteur n'y est pour rien. Ré mineur, joué sur les cordes fines, est aigu et mineur ; Mi, sur les six cordes, est grave et majeur.",xp:30},
];
