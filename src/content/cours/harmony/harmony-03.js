// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
// Les arpèges, 1 sur 2 : trois notes. Suite : harmony-03b.

export default {
  id: "harmony-03", level: 7,
  title: "Arpèges : majeur et mineur",
  duration: 9,
  gropiTip: "Repère un arpège dans une chanson que tu connais : beaucoup d'intros célèbres ne sont rien d'autre qu'un accord joué note par note.",
  cartes: [
    { type: "idee", titre: "L'accord, note par note", texte: [
      "Un arpège, ce sont les notes d'un accord jouées une à une. C'est le pont entre l'harmonie, verticale, et la mélodie, horizontale.",
      "Un solo fait seulement de gamme peut flotter au-dessus des accords. Des fragments d'arpège le font tomber dessus aux moments clés.",
    ] },
    { type: "idee", titre: "Do majeur, deux octaves", texte: [
      "Pars du barré forme E, case 8, et joue ses notes une à une : Do, Mi, Sol, Do, Mi, Sol, Do.",
      "Un doigt par note, qui se lève dès que la suivante sonne. Si les notes se mélangent, tu joues encore un accord.",
    ] },
    { type: "a-toi", titre: "Do, en montant et en descendant",
      consigne: "Une note par temps au clic. Nomme les Do à voix haute. Quand c'est fluide, commence sur Mi, puis sur Sol, sans changer de forme.",
      bloc: { type: "tab", caption: "Arpège de Do majeur, cases 7 à 10", text: "Tab — corde 6 : case 8 ; corde 5 : cases 7, 10 ; corde 4 : case 10 ; corde 3 : case 9 ; corde 2 : case 8 ; corde 1 : case 8. Les notes : Do Mi Sol Do, puis Mi Sol Do.", data: { lines: [
      "e|-----------------|---------8-------|",
      "B|-----------------|-----8-----------|",
      "G|-----------------|-9---------------|",
      "D|-------------10--|-----------------|",
      "A|-----7---10------|-----------------|",
      "E|-8---------------|-----------------|",
    ] } },
      bpm: 60, minuteur: 90 },
    { type: "question", quizId: "q-harm-86" },
    { type: "idee", titre: "La mineur, dans ta position 1", texte: [
      "Tu l'as déjà sous les doigts : ce sont trois des cinq notes de la pentatonique, La, Do et Mi.",
      "Il suffit de sauter Ré et Sol. Tes phrases de solo contiennent sûrement déjà des morceaux de cet arpège.",
    ], bloc: { type: "tab", caption: "Arpège de La mineur, position 1", text: "Tab — corde 6 : cases 5, 8 ; corde 5 : case 7 ; corde 4 : case 7 ; corde 3 : case 5 ; corde 2 : case 5 ; corde 1 : case 5. Les notes : La Do Mi La, puis Do Mi La.", data: { lines: [
      "e|-----------------|---------5-------|",
      "B|-----------------|-----5-----------|",
      "G|-----------------|-5---------------|",
      "D|-------------7---|-----------------|",
      "A|---------7-------|-----------------|",
      "E|-5---8-----------|-----------------|",
    ] } } },
    { type: "question", quizId: "q-harm-87" },
    { type: "a-toi", titre: "Arpège, puis gamme",
      consigne: "Sur La mineur tenu : commence chaque phrase par deux ou trois notes de l'arpège, puis termine avec la pentatonique. Écoute comme le début accroche l'accord.",
      bloc: { type: "tab", caption: "Arpège de La mineur, position 1", text: "Tab — corde 6 : cases 5, 8 ; corde 5 : case 7 ; corde 4 : case 7 ; corde 3 : case 5 ; corde 2 : case 5 ; corde 1 : case 5. Les notes : La Do Mi La, puis Do Mi La.", data: { lines: [
      "e|-----------------|---------5-------|",
      "B|-----------------|-----5-----------|",
      "G|-----------------|-5---------------|",
      "D|-------------7---|-----------------|",
      "A|---------7-------|-----------------|",
      "E|-5---8-----------|-----------------|",
    ] } },
      bpm: 66, minuteur: 120 },
    { type: "idee", titre: "Arpège et gamme ensemble", texte: [
      "En solo, ouvre ta phrase par deux ou trois notes d'arpège, puis remplis avec la gamme entre elles.",
      "Pose la fin sur une note de l'accord, sur un temps fort. Le solo suit l'harmonie et reste chantant.",
    ] },
    { type: "question", quizId: "q-harm-10" },
    { type: "recap", points: [
      "Un arpège = les notes de l'accord, une à une.",
      "Do majeur part du barré case 8 ; La mineur se cache dans ta position 1.",
      "Commence par l'arpège, relie avec la gamme.",
    ] },
  ],
  quiz: ["q-harm-10", "q-harm-86", "q-harm-87"],
};

export const quiz = [
  {id:"q-harm-10",courseId:"harmony",lessonId:"harmony-03",lvl:3,q:"Pourquoi les arpèges sont-ils essentiels en improvisation jazz ?",o:["Pour montrer sa technique au public", "Pour sonner « sur l'accord » à coup sûr", "Pour pouvoir jouer plus vite qu'avec une gamme", "Pour transposer plus facilement"],a:1,exp:"Les notes d'un arpège = les notes de l'accord = celles qui sonnent immédiatement 'juste' sur cet accord. Construire ses phrases autour des arpèges = solo qui suit l'harmonie.",xp:45},
  {id:"q-harm-86",courseId:"harmony",lessonId:"harmony-03",lvl:3,q:"Tu glisses l'arpège de Do majeur de deux cases vers l'aigu. Quelles notes joues-tu ?",o:["Ré, Fa, La", "Mi, Sol#, Si", "Ré, Sol, Si", "Ré, Fa#, La"],a:3,exp:"Deux cases plus haut, Do devient Ré. L'arpège reste majeur : Ré, Fa# et La.",xp:40},
  {id:"q-harm-87",courseId:"harmony",lessonId:"harmony-03",lvl:2,q:"Quelles notes de la pentatonique mineure de Mi forment l'arpège de Mi mineur ?",o:["Mi, Sol, Si", "Mi, La, Ré", "Sol, La, Ré", "Mi, La, Si"],a:0,exp:"Mi pentatonique mineure : Mi, Sol, La, Si, Ré. Le 1, la ♭3 et le 5 donnent Mi, Sol et Si.",xp:35},
];
