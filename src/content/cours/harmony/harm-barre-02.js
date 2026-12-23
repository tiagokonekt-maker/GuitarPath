// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const barre = (name, caption, fret, frets, fingers) => ({ type: "chord_diagram", caption, data: { name, frets, fingers, startFret: fret, barre: { fret, from: 0, to: 5 } } });
const SOLM = barre("Gm", "Sol mineur (Gm) barré, case 3 — 355333", 3, [3, 5, 5, 3, 3, 3], [1, 3, 4, 1, 1, 1]);
const LAM = barre("Am", "La mineur (Am) barré, case 5 — 577555", 5, [5, 7, 7, 5, 5, 5], [1, 3, 4, 1, 1, 1]);
const LA7 = barre("A7", "La 7 (A7) barré, case 5 — 575655", 5, [5, 7, 5, 6, 5, 5], [1, 3, 1, 2, 1, 1]);
const SOL = ["G2", "D3", "G3", "B3", "D4", "G4"], SOL_M = ["G2", "D3", "G3", "A#3", "D4", "G4"];

export default {
  id: "harm-barre-02", level: 4,
  title: "Les barrés mineurs et 7, forme Mi",
  duration: 9,
  gropiTip: "Apprends la famille, pas les accords un par un. Pose un barré majeur, lève un doigt, repose-le, lève l'autre : trois accords sans bouger la main.",
  cartes: [
    { type: "idee", titre: "Un doigt en moins", texte: [
      "Ton barré forme Mi copie l'accord de Mi. Pour passer de Mi à Mi mineur, tu lèves un doigt : celui de la corde 3.",
      "Ici, c'est pareil. Lève le majeur : l'index, déjà couché dessous, prend le relais. Sol devient Sol mineur.",
    ], bloc: SOLM },
    { type: "question", quizId: "q-harm-68" },
    { type: "idee", titre: "Tout se joue sur la corde 3", texte: [
      "Dans Sol, elle donne Si (corde 3, case 4). Dans Sol mineur, Si♭, une case plus bas. Un demi-ton, et la couleur change.",
      "Vérifie donc cette corde en premier : si elle se tait, on n'entend plus si l'accord est majeur ou mineur.",
    ], bloc: { type: "ecoute", caption: "Le même barré, le majeur posé puis levé", data: { sons: [
      { titre: "Sol majeur", sous: "Sol, Si, Ré", audio: { type: "accord", notes: SOL } },
      { titre: "Sol mineur", sous: "Sol, Si♭, Ré", audio: { type: "accord", notes: SOL_M } },
    ] } } },
    { type: "question", q: "Barré en case 1, forme Mi. Cet accord est…", o: ["Majeur", "Mineur"], a: 1, exp: "C'est Fa mineur : l'index tient seul la corde 3. Le La de Fa majeur est descendu sur La♭.", audio: { type: "accord", notes: ["F2", "C3", "F3", "G#3", "C4", "F4"] } },
    { type: "a-toi", titre: "Pose, lève, repose", consigne: "Tiens La barré en case 5. Quatre coups, lève le majeur : La mineur, quatre coups. Repose-le. Le reste de la main ne bouge pas. Deux minutes, puis descends en case 3.", bloc: LAM, bpm: 60, minuteur: 120 },
    { type: "idee", titre: "Le barré 7", texte: [
      "Repars de La majeur, case 5. Cette fois, lève l'auriculaire : l'index fait sonner Sol (corde 4, case 5), la septième.",
      "Tu connais ce geste : c'est Mi 7, la corde 4 à vide, déplacé sur le manche. Le son du blues, sans corde à vide.",
    ], bloc: LA7 },
    { type: "question", quizId: "q-harm-69" },
    { type: "a-toi", titre: "La descente", consigne: "La mineur (case 5), Sol (case 3), Fa (case 1), puis Mi ouvert. Quatre coups chacun. Le majeur se repose dès le deuxième accord. Relâche la main sur Mi : c'est ta respiration.", bloc: { type: "ecoute", caption: "Une descente entendue dans mille chansons", data: { sons: [
      { titre: "La boucle", sous: "La mineur, Sol, Fa, Mi", audio: { type: "suite", accords: [["A2", "E3", "A3", "C4", "E4", "A4"], SOL, ["F2", "C3", "F3", "A3", "C4", "F4"], ["E2", "B2", "E3", "G#3", "B3", "E4"]] } },
    ] } }, bpm: 60, minuteur: 180 },
    { type: "question", quizId: "q-harm-70" },
    { type: "recap", points: [
      "Forme Mi mineur : le majeur se lève, l'index tient la corde 3.",
      "Forme Mi 7 : l'auriculaire se lève, la corde 4 donne la septième.",
      "La case de l'index sur la corde 6 donne toujours le nom.",
    ] },
  ],
  quiz: ["q-harm-68", "q-harm-69", "q-harm-70"],
};

export const quiz = [
  {id:"q-harm-68",courseId:"harmony",lessonId:"harm-barre-02",lvl:2,q:"Barré forme Mi mineur, index en case 7. Quel accord joues-tu ?",o:["La mineur","Do mineur","Si mineur","Si majeur"],a:2,exp:"La corde 6 en case 7 donne Si, et la forme est mineure : Si mineur.",xp:30},
  {id:"q-harm-69",courseId:"harmony",lessonId:"harm-barre-02",lvl:2,q:"Dans Sol 7 barré en case 3, l'index fait sonner la corde 4. Quelle note ajoute-t-il ?",o:["Fa","Si","Mi","Fa#"],a:0,exp:"Ré à vide plus trois cases : Fa. C'est la septième mineure de Sol, un ton sous l'octave.",xp:30},
  {id:"q-harm-70",courseId:"harmony",lessonId:"harm-barre-02",lvl:2,q:"Tu passes de Si mineur barré (case 7) à La majeur barré (case 5), en forme Mi. Que fait ta main ?",o:["Elle recule de deux cases et lève le majeur","Elle avance de deux cases et pose le majeur","Elle recule de deux cases et pose le majeur","Elle reste en case 7 et lève l'auriculaire"],a:2,exp:"De Si à La, un ton : deux cases vers la tête. Et du mineur au majeur, le majeur vient se poser sur la corde 3.",xp:30},
];
