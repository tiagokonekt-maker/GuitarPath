// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
// Les accords de septième, 1 sur 2 : les trois plus courants. Suite : harm-c3-02b.

export default {
  id: "harm-c3-02", level: 7,
  title: "Majeur 7, mineur 7 et 7",
  duration: 9,
  gropiTip: "Pars de Cmaj7 et baisse une note d'un demi-ton à chaque fois : la 7e donne C7, puis la tierce donne Cm7. Trois accords, un seul chemin.",
  cartes: [
    { type: "idee", titre: "Trois couleurs", texte: [
      "Une triade, plus une 7e mineure ou majeure. Trois combinaisons couvrent l'essentiel de la pop, du blues, de la soul et de la bossa.",
      "Écoute-les avant de les nommer : l'une rêve, l'autre pousse, la dernière se détend.",
    ], bloc: { type: "ecoute", caption: "Trois septièmes sur Do", data: { sons: [
      { titre: "Cmaj7", sous: "Do, Mi, Sol, Si", audio: { type: "accord", notes: ["C3", "G3", "B3", "E4"] } },
      { titre: "C7", sous: "Do, Mi, Sol, Si♭", audio: { type: "accord", notes: ["C3", "G3", "A#3", "E4"] } },
      { titre: "Cm7", sous: "Do, Mi♭, Sol, Si♭", audio: { type: "accord", notes: ["C3", "G3", "A#3", "D#4"] } },
    ] } } },
    { type: "idee", titre: "Maj7 et m7", texte: [
      "Maj7 = 1-3-5-7, Cmaj7 = Do Mi Sol Si : lumineux, rêveur. Sa place : le I et le IV en majeur.",
      "m7 = 1-♭3-5-♭7, Am7 = La Do Mi Sol : doux, détendu. Sa place : les ii, iii et vi en majeur.",
    ], bloc: { type: "chord_diagram", caption: "Fmaj7 — accord Maj7 (× × 3 2 1 0)", data: { name: "Fmaj7", frets: [-1, -1, 3, 2, 1, 0], fingers: [0, 0, 3, 2, 1, 0], startFret: 1 } } },
    { type: "question", quizId: "q-harm-05-app" },
    { type: "idee", titre: "7 : le moteur", texte: [
      "Dominante = 1-3-5-♭7, G7 = Sol Si Ré Fa. Tendu, bluesy, il veut avancer. Sa place : le V, en majeur comme en mineur.",
      "Tu en joues déjà plusieurs : E7, A7, D7, B7.",
    ], bloc: { type: "chord_diagram", caption: "D7 — accord dominante (× × 0 2 1 2)", data: { name: "D7", frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3], startFret: 1 } } },
    { type: "idee", titre: "Le triton qui se résout", texte: [
      "Entre la 3e et la 7e d'une dominante, il y a toujours un triton. Dans G7 : Si et Fa, 6 demi-tons.",
      "Vers Do, Si monte d'un demi-ton sur Do et Fa descend d'un demi-ton sur Mi. Ces deux petits pas rendent V7 → I si satisfaisant.",
    ] },
    { type: "question", quizId: "q-harm-06" },
    { type: "a-toi", titre: "Les trois sur Do",
      consigne: "Forme de La barrée en case 3 : Cmaj7, C7, Cm7. À chaque accord, une seule note descend d'un demi-ton. Quatre temps chacun, nomme le type à voix haute. Puis joue-les dans le désordre, yeux fermés.",
      bloc: { type: "tab", caption: "Cmaj7 (x35453), C7 (x35353), Cm7 (x35343)", text: "Tab — Cmaj7 : x-3-5-4-5-3 ; C7 : x-3-5-3-5-3 ; Cm7 : x-3-5-3-4-3, de la corde 6 à la corde 1.", data: { lines: [
      "e|-3---|-3---|-3---|",
      "B|-5---|-5---|-4---|",
      "G|-4---|-3---|-3---|",
      "D|-5---|-5---|-5---|",
      "A|-3---|-3---|-3---|",
      "E|-----|-----|-----|",
    ] } },
      bpm: 60, minuteur: 120 },
    { type: "question", q: "Quelle septième entends-tu ?", o: ["Majeur 7", "Mineur 7", "7 de dominante"], a: 0, exp: "C'est Fmaj7 : Fa, La, Do, Mi. Le Mi frotte juste sous le Fa, d'où ce côté rêveur.", audio: { type: "accord", notes: ["F3", "A3", "C4", "E4"] } },
    { type: "recap", points: [
      "Maj7 (1-3-5-7) lumineux, m7 (1-♭3-5-♭7) doux, 7 (1-3-5-♭7) tendu.",
      "Un demi-ton suffit pour passer de l'un à l'autre.",
      "La dominante contient un triton : il se résout par deux demi-tons.",
    ] },
  ],
  quiz: ["q-harm-05", "q-harm-06", "q-fret-harm-03", "q-fret-harm-04", "q-fret-harm-05", "q-harm-05-app", "q-harm-02"],
};

export const quiz = [
  {id:"q-harm-05",courseId:"harmony",lessonId:"harm-c3-02",lvl:1,q:"Un accord m7 (mineur 7) contient les degrés…",o:["1-♭3-5-♭7","1-3-5-7","1-3-5-♭7","1-♭3-5-7"],a:0,exp:"m7 = mineur + septième mineure = 1-♭3-5-♭7. Son funk, modal, jazz. Ex : Am7 = La-Do-Mi-Sol.",xp:30},
  {id:"q-harm-06",courseId:"harmony",lessonId:"harm-c3-02",lvl:2,q:"Quel accord contient Sol-Si-Ré-Fa ?",o:["Gmaj7","G7","Gm7","Gm7b5"],a:1,exp:"Sol-Si-Ré-Fa = 1-3-5-♭7 (Fa = 7e mineure de Sol). Donc G7 (dominante). Si c'était Fa#, ce serait Gmaj7.",xp:40},
  {id:"q-fret-harm-03",type:"fretboard",courseId:"harmony",lessonId:"harm-c3-02",lvl:3,q:"Trouve toutes les notes de Am7 (La Do Mi Sol)",concept:{type:"find_chord",root:"A",quality:"min7"},selectionRules:{mode:"all"},display:{showNotes:false},hint:"Am7 = Am + Sol (7e mineure). 4 notes sur tout le manche.",xp:55,exp:"Am7 : La-Do-Mi-Sol. La 7e mineure Sol est la couleur funk/jazz."},
  {id:"q-fret-harm-04",type:"fretboard",courseId:"harmony",lessonId:"harm-c3-02",lvl:3,q:"Trouve toutes les notes de G7 (Sol Si Ré Fa)",concept:{type:"find_chord",root:"G",quality:"dom7"},selectionRules:{mode:"all"},display:{showNotes:false},hint:"G7 : guide tones = Si (3e) et Fa (7e mineure).",xp:55,exp:"G7 : Sol-Si-Ré-Fa. Si et Fa sont les guide tones qui définissent la tension dominante."},
  {id:"q-fret-harm-05",type:"fretboard",courseId:"harmony",lessonId:"harm-c3-02",lvl:3,q:"Trouve toutes les notes de Cmaj7 (Do Mi Sol Si)",concept:{type:"find_chord",root:"C",quality:"maj7"},selectionRules:{mode:"all"},display:{showNotes:false},hint:"Cmaj7 : guide tones = Mi (3e) et Si (7e majeure).",xp:60,exp:"Cmaj7 : Do-Mi-Sol-Si. La 7e majeure Si (vs Sib de C7) donne la couleur douce."},
  {id:"q-harm-05-app",courseId:"harmony",lessonId:"harm-c3-02",lvl:1,q:"Quelles notes forment l'accord Dm7 ?",o:["Ré-Fa-La-Do","Ré-Fa#-La-Do","Ré-Fa-La-Do#","Ré-Fa#-La-Do#"],a:0,exp:"m7 = 1-♭3-5-♭7 : Ré, Fa (tierce mineure), La, Do (septième mineure).",xp:25},
];
