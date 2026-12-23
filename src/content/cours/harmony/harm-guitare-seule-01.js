// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "harm-guitare-seule-01", level: 8,
  title: "Une chanson à une seule guitare",
  duration: 12,
  gropiTip: "Joue ton arrangement à quelqu'un sans donner le titre. S'il est reconnu avant la fin de la première phrase, la mélodie passe bien devant. Sinon, allège le reste.",
  cartes: [
    { type: "idee", titre: "Trois rôles, une guitare", texte: [
      "La basse au pouce, l'accord au milieu, la mélodie en haut. Inutile de jouer les trois à chaque temps : l'oreille relie toute seule.",
      "L'ordre d'importance : la mélodie, puis la basse, puis l'accord. En cas de doute, enlève ce qui vient en dernier.",
    ] },
    { type: "idee", titre: "Choisir la tonalité pour la mélodie", texte: [
      "La mélodie doit tomber sur les cordes 1 et 2, au-dessus d'accords ouverts : le pouce reste libre pour les basses.",
      "L'Ode à la joie en Do s'y prête bien : Mi, Fa et Sol sont sur la corde 1, Do et Ré sur la corde 2.",
    ] },
    { type: "a-toi", titre: "La mélodie seule",
      consigne: "Aux doigts, une note par temps. Dernière mesure : Mi un peu long, Ré bref, Ré tenu. Chante-la en la jouant, elle doit déjà vivre sans rien autour.",
      bloc: { type: "tab", caption: "Ode à la joie en Do, la mélodie", text: "Tab — corde 1 : cases 0, 0, 1, 3, 3, 1, 0 ; corde 2 : cases 3, 1, 1, 3 ; corde 1 : cases 0, 0 ; corde 2 : cases 3, 3. Les notes : Mi Mi Fa Sol, puis Sol Fa Mi Ré, puis Do Do Ré Mi, puis Mi Ré Ré.", data: { lines: [
      "e|-0---0---1---3---|-3---1---0-------|-------------0---|-0---------------|",
      "B|-----------------|-------------3---|-1---1---3-------|-----3---3-------|",
      "G|-----------------|-----------------|-----------------|-----------------|",
      "D|-----------------|-----------------|-----------------|-----------------|",
      "A|-----------------|-----------------|-----------------|-----------------|",
      "E|-----------------|-----------------|-----------------|-----------------|",
    ] } },
      bpm: 66, minuteur: 120 },
    { type: "question", quizId: "q-harm-95" },
    { type: "idee", titre: "Une basse par mesure", texte: [
      "Pose les doigts en Do : la basse est Do (corde 5 case 3). Pour la deuxième mesure, Sol (corde 6 case 3). Puis Do, et un dernier retour vers Sol.",
      "Pouce et doigt pincent ensemble, sur le temps 1. La basse sonne pendant que la mélodie continue.",
    ] },
    { type: "a-toi", titre: "Mélodie et basse",
      consigne: "Très lentement. Repère d'abord les temps où deux cordes sonnent ensemble, puis relie-les. La basse reste plus douce que la mélodie.",
      bloc: { type: "tab", caption: "Ode à la joie : la mélodie et ses basses", text: "Tab — la mélodie Mi Mi Fa Sol, Sol Fa Mi Ré, Do Do Ré Mi, Mi Ré Ré, avec les basses au temps 1 : corde 5 case 3 aux mesures 1, 3 et 4, corde 6 case 3 à la mesure 2 et au temps 3 de la mesure 4.", data: { lines: [
      "e|-0---0---1---3---|-3---1---0-------|-------------0---|-0---------------|",
      "B|-----------------|-------------3---|-1---1---3-------|-----3---3-------|",
      "G|-----------------|-----------------|-----------------|-----------------|",
      "D|-----------------|-----------------|-----------------|-----------------|",
      "A|-3---------------|-----------------|-3---------------|-3---------------|",
      "E|-----------------|-3---------------|-----------------|---------3-------|",
    ] } },
      bpm: 56, minuteur: 180 },
    { type: "idee", titre: "Remplir, à peine", texte: [
      "Entre deux basses, glisse la corde 3 à vide, au pouce ou à l'index. Sol appartient aux deux accords, Do et Sol : elle passe partout ici.",
      "Ce remplissage se devine plus qu'il ne s'entend. C'est lui qui donne l'impression de deux guitares.",
    ] },
    { type: "a-toi", titre: "L'arrangement complet",
      consigne: "Trois niveaux : mélodie forte, basse moyenne, corde 3 très douce. Quand les quatre mesures tournent, cherche la suite de l'air à l'oreille et arrange-la de la même façon.",
      bloc: { type: "tab", caption: "Ode à la joie, arrangée pour une guitare", text: "Tab — la mélodie Mi Mi Fa Sol, Sol Fa Mi Ré, Do Do Ré Mi, Mi Ré Ré, avec les basses au temps 1 : corde 5 case 3 aux mesures 1, 3 et 4, corde 6 case 3 à la mesure 2 et au temps 3 de la mesure 4. Sur les temps 2 et 4 de chaque mesure, la corde 3 à vide s'ajoute.", data: { lines: [
      "e|-0---0---1---3---|-3---1---0-------|-------------0---|-0---------------|",
      "B|-----------------|-------------3---|-1---1---3-------|-----3---3-------|",
      "G|-----0-------0---|-----0-------0---|-----0-------0---|-----0-------0---|",
      "D|-----------------|-----------------|-----------------|-----------------|",
      "A|-3---------------|-----------------|-3---------------|-3---------------|",
      "E|-----------------|-3---------------|-----------------|---------3-------|",
    ] } },
      bpm: 60, minuteur: 300 },
    { type: "question", quizId: "q-harm-96" },
    { type: "recap", points: [
      "Mélodie en haut, basse au pouce, accord entre les deux.",
      "Choisis la tonalité pour que l'air tombe sur les cordes aiguës.",
      "Une basse par mesure et un peu de remplissage suffisent.",
    ] },
  ],
  quiz: ["q-harm-95", "q-harm-96", "q-harm-97"],
};

export const quiz = [
  {id:"q-harm-95",courseId:"harmony",lessonId:"harm-guitare-seule-01",lvl:3,q:"Tu arranges un air pour une guitare seule, mais sa mélodie descend jusqu'à la corde 4. Quelle est la meilleure solution ?",o:["Changer de tonalité pour la monter", "Jouer les basses plus fort", "Supprimer ses notes les plus graves", "Placer les accords au-dessus d'elle"],a:0,exp:"Plus haut, la mélodie retrouve les cordes aiguës et laisse la place aux basses. Un capo peut ensuite ajuster la hauteur à la voix.",xp:40},
  {id:"q-harm-96",courseId:"harmony",lessonId:"harm-guitare-seule-01",lvl:3,q:"Mélodie, basse, remplissage : tout y est, mais personne ne reconnaît l'air. Que retires-tu en premier ?",o:["La basse du temps 1", "Les notes du milieu", "Les notes longues de l'air", "Les silences"],a:1,exp:"Le milieu est le moins important des trois rôles. Une mélodie et sa basse racontent déjà toute la chanson.",xp:40},
  {id:"q-harm-97",courseId:"harmony",lessonId:"harm-guitare-seule-01",lvl:3,q:"Un air en Do majeur se pose sur un La, tenu toute la mesure. Quel accord peut le porter ?",o:["Do", "Sol", "Fa", "Mi mineur"],a:2,exp:"Fa contient Fa, La et Do : le La y est la tierce. Aucun des trois autres ne contient de La.",xp:40},
];
