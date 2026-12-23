// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
// Les arpèges, 2 sur 2 : quatre notes, et un arpège par accord. Précédente : harmony-03.

export default {
  id: "harmony-03b", level: 7,
  title: "Arpèges de septième",
  duration: 9,
  gropiTip: "Sur Cmaj7, joue l'arpège de Mim (Mi-Sol-Si) : tu obtiens la 3e, la 5e et la 7e de l'accord, sans la fondamentale. Un son plus moderne, parfait quand la basse joue déjà le Do.",
  cartes: [
    { type: "idee", titre: "Une note de plus", texte: [
      "Ajoute la 7e, et l'arpège dit tout de l'accord en quatre notes. Cmaj7 : Do, Mi, Sol, Si.",
      "Change une seule note, et tu changes d'accord : avec Si♭, c'est C7.",
    ], bloc: { type: "fretboard_interactive", mode: "chord", root: "C", chord: "maj7", caption: "Arpège Cmaj7 — Do Mi Sol Si sur tout le manche", displayMode: "notes", lang: "fr", compact: true } },
    { type: "question", quizId: "q-harm-09-app" },
    { type: "idee", titre: "Un arpège dans une position", texte: [
      "Cmaj7 entre les cases 7 et 10, sur deux octaves : Do (corde 6 case 8), Mi (corde 5 case 7), Sol (corde 5 case 10), Si (corde 4 case 9), Do (corde 4 case 10).",
      "Puis Mi (corde 3 case 9), Sol (corde 2 case 8), Si (corde 1 case 7), Do (corde 1 case 8). Un doigt par case, la main ne bouge pas.",
    ] },
    { type: "a-toi", titre: "Monte et descends Cmaj7",
      consigne: "Joue l'arpège en noires au clic, en montant puis en descendant. Nomme les Do à voix haute. Quand c'est fluide, commence sur le Mi ou le Sol plutôt que sur le Do.",
      bloc: { type: "tab", caption: "Arpège de Cmaj7, cases 7 à 10, deux octaves en montant", text: "Tab — corde 6 : case 8 ; corde 5 : cases 7, 10 ; corde 4 : cases 9, 10 ; corde 3 : case 9 ; corde 2 : case 8 ; corde 1 : cases 7, 8. Les notes : Do Mi Sol Si, puis Do Mi Sol Si, puis Do.", data: { lines: [
      "e|-----------------|-------------7---|-8---------------|",
      "B|-----------------|---------8-------|-----------------|",
      "G|-----------------|-----9-----------|-----------------|",
      "D|-------------9---|-10--------------|-----------------|",
      "A|-----7---10------|-----------------|-----------------|",
      "E|-8---------------|-----------------|-----------------|",
    ] } },
      bpm: 60, minuteur: 90 },
    { type: "idee", titre: "Un arpège par accord", texte: [
      "Sur Dm7 - G7 - Cmaj7, change d'arpège à chaque mesure : Ré Fa La Do, puis Sol Si Ré Fa, puis Do Mi Sol Si.",
      "Tes phrases bougent avec l'harmonie : c'est ce qui sonne jazz.",
    ], bloc: { type: "fretboard_interactive", mode: "chord", root: "D", chord: "min7", caption: "Arpège Dm7 — Ré Fa La Do sur tout le manche", displayMode: "notes", lang: "fr", compact: true } },
    { type: "question", quizId: "q-harm-88" },
    { type: "a-toi", titre: "Trois accords, trois arpèges",
      consigne: "Une mesure par accord, une note par temps, sans quitter les cases 2 à 5. Fais-en une boucle. Puis joue les notes de chaque arpège dans un autre ordre.",
      bloc: { type: "tab", caption: "Dm7, G7, Cmaj7 entre les cases 2 et 5", text: "Tab — corde 5 : case 5 ; corde 4 : case 3 ; corde 3 : cases 2, 5 ; corde 6 : case 3 ; corde 5 : cases 2, 5 ; corde 4 : case 3 ; corde 5 : case 3 ; corde 4 : cases 2, 5 ; corde 3 : case 4. Les notes : Ré Fa La Do, puis Sol Si Ré Fa, puis Do Mi Sol Si.", data: { lines: [
      "e|-----------------|-----------------|-----------------|",
      "B|-----------------|-----------------|-----------------|",
      "G|---------2---5---|-----------------|-------------4---|",
      "D|-----3-----------|-------------3---|-----2---5-------|",
      "A|-5---------------|-----2---5-------|-3---------------|",
      "E|-----------------|-3---------------|-----------------|",
    ] } },
      bpm: 60, minuteur: 120 },
    { type: "question", quizId: "q-harm-11" },
    { type: "recap", points: [
      "Un arpège de septième dit tout de l'accord en quatre notes.",
      "Cmaj7 en case 7 : Do Mi Sol Si, un doigt par case.",
      "Change d'arpège quand l'accord change, sans changer de zone.",
    ] },
  ],
  quiz: ["q-harm-09", "q-harm-11", "q-fret-harm-06", "q-harm-09-app", "q-harm-88"],
};

export const quiz = [
  {id:"q-harm-09",courseId:"harmony",lessonId:"harmony-03b",lvl:2,q:"L'arpège d'un accord Cmaj7 contient quelles notes ?",o:["Do-Mi-Sol-Si","Do-Mi-Sol","Do-Mi-Sol-Sib","Do-Mib-Sol-Si"],a:0,exp:"Cmaj7 = Do(1)-Mi(3)-Sol(5)-Si(7). L'arpège = ces 4 notes jouées en mélodie. Tu peux les jouer dans n'importe quel ordre, sur plusieurs octaves.",xp:35},
  {id:"q-harm-11",courseId:"harmony",lessonId:"harmony-03b",lvl:3,q:"Sur la progression Dm7-G7-Cmaj7, quelle stratégie d'arpèges fonctionne ?",o:["Arpège Dm7 sur les trois accords", "Pentatonique de Do sur toute la grille", "Arpège Dm7, puis G7, puis Cmaj7", "Arpège Cmaj7 sur les trois accords"],a:2,exp:"Changer d'arpège à chaque accord = solo qui suit l'harmonie. C'est la base du jazz. Sur Dm7 : Ré-Fa-La-Do. Sur G7 : Sol-Si-Ré-Fa. Sur Cmaj7 : Do-Mi-Sol-Si.",xp:55},
  {id:"q-fret-harm-06",type:"fretboard",courseId:"harmony",lessonId:"harmony-03b",lvl:3,q:"Trouve toutes les notes de l'arpège Dm7 (Ré Fa La Do)",concept:{type:"find_chord",root:"D",quality:"min7"},selectionRules:{mode:"all"},display:{showNotes:false},hint:"Dm7 = ii de Do majeur. Guide tones : Fa (3e) + Do (7e).",xp:55,exp:"Dm7 : Ré-Fa-La-Do. C'est le ii du ii-V-I en Do."},
  {id:"q-harm-09-app",courseId:"harmony",lessonId:"harmony-03b",lvl:2,q:"L'arpège d'un accord Fmaj7 contient quelles notes ?",o:["Fa-La-Do-Mi","Fa-La-Do-Mi♭","Fa-La♭-Do-Mi","Fa-La-Do"],a:0,exp:"Maj7 = 1-3-5-7 : Fa (1), La (3), Do (5), Mi (7). Avec Mi♭, ce serait F7 ; avec La♭, la tierce deviendrait mineure ; sans Mi, il manque la 7e.",xp:30},
  {id:"q-harm-88",courseId:"harmony",lessonId:"harmony-03b",lvl:3,q:"Dans l'arpège de Fmaj7, tu baisses la 7e d'un demi-ton. Quel arpège joues-tu ?",o:["Fm7", "F majeur, trois notes", "F7", "Dm7"],a:2,exp:"Fa, La, Do, Mi devient Fa, La, Do, Mi♭ : triade majeure et 7e mineure, c'est F7.",xp:40},
];
