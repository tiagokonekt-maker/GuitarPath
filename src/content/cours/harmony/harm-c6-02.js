// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "harm-c6-02", level: 5,
  title: "I-V-vi-IV : la progression pop",
  duration: 7,
  gropiTip: "Joue la boucle en Sol (G-D-Em-C) avec un capodaste en case 2 : mêmes doigtés, mais tu sonnes en La (A-E-F#m-D). Le réflexe idéal pour s'adapter à la voix d'un chanteur.",
  cartes: [
    { type: "idee", titre: "La grille de la pop", texte: [
      "Si I-IV-V est l'ADN du blues, I-V-vi-IV est celui de la pop : d'innombrables chansons reposent dessus.",
      "En Do : C, G, Am, F. En Sol : G, D, Em, C.",
    ], bloc: {
      type: "degree_chart",
      caption: "I-V-vi-IV en Do majeur",
      data: {
        boxes: [
          { top: "I",  label: "C — Tonique",         sub: "T",  tint: "green" },
          { top: "V",  label: "G — Dominante",       sub: "D",  tint: "coral" },
          { top: "vi", label: "Am — Tonique",   sub: "T",  tint: "green" },
          { top: "IV", label: "F — Sous-dominante",   sub: "SD", tint: "amber" },
        ],
      },
    } },
    { type: "question", quizId: "q-harm-30" },
    { type: "idee", titre: "Pourquoi elle marche", texte: [
      "Le vi, relatif mineur, apporte une touche de mélancolie sans casser l'ambiance majeure.",
      "La boucle est circulaire : le IV ramène vers le I sans jamais conclure pour de bon. Elle peut tourner tout un couplet, tout un refrain.",
    ] },
    { type: "question", quizId: "q-harm-31" },
    { type: "idee", titre: "Mêmes accords, autre ordre", texte: [
      "Commence sur le mineur, vi-IV-I-V, et la même palette sonne plus sombre. IV-I-V-vi part de la sous-dominante et laisse la boucle en suspens.",
      "Quatre accords, plusieurs émotions.",
    ] },
    { type: "a-toi", titre: "La boucle en trois tonalités",
      consigne: "Une mesure par accord, au clic : en Do (C G Am F), en Sol (G D Em C), en Ré (D A Bm G). Puis capo case 2 sur la version en Sol : tu sonnes en La (A E F#m D), pour suivre la voix d'un chanteur.",
      bloc: {
        type: "chord_diagram",
        caption: "Bm — barré forme de Am, case 2 (le vi de Ré)",
        data: { name: "Bm", frets: [-1,2,4,4,3,2], fingers: [0,1,3,4,2,1], startFret: 1 },
      }, bpm: 70, minuteur: 180 },
    { type: "question", quizId: "q-harm-59" },
    { type: "idee", titre: "Le support, pas la star", texte: [
      "Une grille aussi courante peut sembler paresseuse. Mais sa simplicité laisse toute la place à la mélodie, aux paroles et à l'arrangement.",
      "Change la main droite : grattée, arpégée, en palm mute, lente ou rapide. Même grille, autre morceau.",
    ] },
    { type: "a-toi", titre: "Change la main droite",
      consigne: "Garde la boucle en Do et joue-la trois fois : d'abord grattée, puis arpégée note à note, puis en accords courts et étouffés. Une mesure par accord. Écoute à quel point le morceau change.",
      bpm: 80, minuteur: 120 },
    { type: "recap", points: [
      "I-V-vi-IV : en Do, C G Am F ; en Sol, G D Em C ; en Ré, D A Bm G.",
      "Le vi apporte la mélancolie, le IV relance la boucle vers le I.",
      "Le capo transpose sans changer de doigtés ; la main droite fait le style.",
    ] },
  ],
  quiz: ["q-harm-30", "q-harm-31", "q-harm-59"],
};

export const quiz = [
  {id:"q-harm-30",courseId:"harmony",lessonId:"harm-c6-02",lvl:1,q:"En Fa majeur, que donne la progression I-V-vi-IV ?",o:["F-Bb-C-Dm", "F-C-Dm-Bb", "F-Dm-Bb-C", "F-C-Bb-Am"],a:1,exp:"I = F, V = C, vi = Dm, IV = Bb.",xp:30},
  {id:"q-harm-31",courseId:"harmony",lessonId:"harm-c6-02",lvl:2,q:"Dans I-V-vi-IV, quel rôle joue l'accord vi ?",o:["Il crée la tension principale", "Il change de tonalité", "Il apporte une touche mélancolique", "Il remplace la tonique à la fin de la grille"],a:2,exp:"Le vi, relatif mineur, ajoute une couleur mélancolique sans casser l'ambiance majeure du morceau.",xp:40},
  {id:"q-harm-59",courseId:"harmony",lessonId:"harm-c6-02",lvl:2,q:"En Mi majeur, que donne la progression I-V-vi-IV ?",o:["E - B - C#m - A","E - A - C#m - B","E - B - G#m - A","E - F#m - C#m - A"],a:0,exp:"Mi majeur : I = E, V = B, vi = C#m, IV = A.",xp:40},
];
