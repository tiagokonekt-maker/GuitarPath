// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const DO = ["C3", "E3", "G3", "C4", "E4"], FA = ["F2", "C3", "F3", "A3", "C4", "F4"], SOL = ["G2", "B2", "D3", "G3", "B3", "G4"], RE = ["D3", "A3", "D4", "F#4"];
const suite = (...accords) => ({ type: "suite", accords });

export default {
  id: "harm-oreille-02", level: 5,
  title: "Reconnaître I, IV et V à l'oreille",
  duration: 9,
  gropiTip: "Dans la voiture ou sous la douche, chante la note de repos de la chanson qui passe et tiens-la. Tu sentiras les accords tourner autour, sans toucher une guitare.",
  cartes: [
    { type: "idee", titre: "Trois sensations", texte: [
      "Le I, c'est la maison : tout est posé. Le IV, un départ : on s'ouvre, sans urgence. Le V, une tension : il faut rentrer.",
      "Écoute chaque départ et son retour, plusieurs fois. Cherche la sensation, pas le nom des notes.",
    ], bloc: { type: "ecoute", caption: "Partir et revenir, en Do majeur", data: { sons: [
      { titre: "I, IV, I", sous: "Do, Fa, Do", audio: suite(DO, FA, DO) },
      { titre: "I, V, I", sous: "Do, Sol, Do", audio: suite(DO, SOL, DO) },
    ] } } },
    { type: "idee", titre: "L'astuce de la note tenue", texte: [
      "Chante la note de repos et ne la lâche plus. Sur le I, elle se fond dans l'accord. Sur le IV aussi, elle en fait partie.",
      "Sur l'autre, elle frotte : elle se cogne à sa voisine, un demi-ton plus bas. Ce frottement ne trompe pas.",
    ] },
    { type: "question", q: "On part du I. Quel accord arrive ensuite ?", o: ["Le IV", "Le V"], a: 1, exp: "C'est Do, puis Sol : le V. Si tu tiens Do en chantant, il frotte contre le Si de l'accord.", audio: suite(DO, SOL) },
    { type: "question", q: "Autre tonalité. On part encore du I. Où va-t-on ?", o: ["Vers le IV", "Vers le V"], a: 0, exp: "C'est Sol, puis Do : le IV de Sol majeur. La note tenue, Sol, appartient aux deux accords.", audio: suite(SOL, DO) },
    { type: "idee", titre: "La basse confirme", texte: [
      "Un doute ? Écoute la note la plus grave. De la maison vers le IV, elle monte d'une quarte. Vers le V, d'une quinte.",
      "Tu as déjà un air repère pour chacune : chante-le depuis la première basse.",
    ] },
    { type: "a-toi", titre: "Tiens la note", consigne: "Joue Do, Fa, Sol, Do, quatre coups chacun, en chantant Do sans t'arrêter. Repère le moment où ta voix frotte. Puis refais-le en Sol : Sol, Do, Ré, Sol, en tenant Sol.", bloc: { type: "ecoute", caption: "Les deux boucles", data: { sons: [
      { titre: "En Do", sous: "Do, Fa, Sol, Do", audio: suite(DO, FA, SOL, DO) },
      { titre: "En Sol", sous: "Sol, Do, Ré, Sol", audio: suite(SOL, DO, RE, SOL) },
    ] } }, bpm: 70 },
    { type: "idee", titre: "Dans une vraie chanson", texte: [
      "Trouve d'abord le I : c'est souvent le dernier accord du refrain, là où tu pourrais t'arrêter.",
      "Ensuite, à chaque changement, pose-toi une seule question : est-ce que ça s'ouvre, ou est-ce que ça tire ?",
    ] },
    { type: "question", q: "Comment se termine cette suite ?", o: ["Posée, sur le I", "En suspens, sur le V"], a: 1, exp: "Do, Fa, Do, Sol : on s'arrête sur le V. L'oreille réclame un dernier Do.", audio: suite(DO, FA, DO, SOL) },
    { type: "question", quizId: "q-harm-77" },
    { type: "recap", points: [
      "I : repos. IV : ouverture. V : tension qui appelle le retour.",
      "Tiens la note de repos : elle frotte sur le V, pas sur le IV.",
      "Un doute ? La basse monte d'une quarte vers le IV, d'une quinte vers le V.",
    ] },
  ],
  quiz: ["q-harm-77", "q-harm-78", "q-harm-79"],
};

export const quiz = [
  {id:"q-harm-77",courseId:"harmony",lessonId:"harm-oreille-02",lvl:2,q:"Dans une chanson en Ré majeur, tu entends I, IV, V, I. Quels accords joues-tu ?",o:["Ré, Fa, La, Ré","Ré, Sol, La, Ré","Ré, La, Sol, Ré","Ré, Sol, Si, Ré"],a:1,exp:"En Ré : le I est Ré, le IV est Sol, le V est La. Tu viens de relever une grille sans tablature.",xp:30},
  {id:"q-harm-78",courseId:"harmony",lessonId:"harm-oreille-02",lvl:2,q:"Tu tiens la note de repos en chantant, et elle frotte contre l'accord. Lequel est-ce, parmi I, IV et V ?",o:["Le I","Le IV","Le V","Aucun des trois"],a:2,exp:"Le V contient la sensible, un demi-ton sous la note de repos. En Do : tu chantes Do, l'accord de Sol joue Si.",xp:30},
  {id:"q-harm-79",courseId:"harmony",lessonId:"harm-oreille-02",lvl:2,q:"Depuis l'accord de repos, la basse monte d'une quarte. Où arrives-tu ?",o:["Sur le IV","Sur le V","Sur le vi","Sur le ii"],a:0,exp:"Une quarte au-dessus de Do, c'est Fa : le IV. Une quinte aurait mené à Sol, le V.",xp:30},
];
