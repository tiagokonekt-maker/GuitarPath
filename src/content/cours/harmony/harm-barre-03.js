// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const SIM = { type: "chord_diagram", caption: "Si mineur (Bm) — x24432", data: { name: "Bm", frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], startFret: 2, barre: { fret: 2, from: 1, to: 5 } } };
const SOL = ["G2", "B2", "D3", "G3", "B3", "G4"], SI_M = ["B2", "F#3", "B3", "D4", "F#4"], DO = ["C3", "E3", "G3", "C4", "E4"], RE = ["D3", "A3", "D4", "F#4"];

export default {
  id: "harm-barre-03", level: 4,
  title: "Une chanson avec des barrés",
  duration: 9,
  gropiTip: "Un barré étouffé mais en rythme passe inaperçu. Un barré parfait qui arrive en retard, tout le monde l'entend. Choisis ton camp : le rythme.",
  cartes: [
    { type: "idee", titre: "Un barré parmi les autres", texte: [
      "Dans une vraie chanson, on enchaîne rarement quatre barrés. Le plus souvent, il y en a un seul, au milieu d'accords ouverts.",
      "Notre grille : Sol, Si mineur, Do, Ré. Un accord par mesure, un seul barré.",
    ], bloc: { type: "ecoute", caption: "La grille du jour", data: { sons: [
      { titre: "Un tour complet", sous: "Sol, Si mineur, Do, Ré", audio: { type: "suite", accords: [SOL, SI_M, DO, RE] } },
    ] } } },
    { type: "idee", titre: "Appuie seulement quand ça sonne", texte: [
      "Le barré demande de la force pendant quatre temps, pas une seconde de plus. Dès l'accord suivant, la main se détend.",
      "Vois les accords ouverts comme des pauses : c'est là que tu récupères, sans arrêter de jouer.",
    ] },
    { type: "question", quizId: "q-harm-71" },
    { type: "idee", titre: "Le « et » du 4", texte: [
      "Voici le secret des guitaristes qui changent sans trou : sur le tout dernier « et » de la mesure, la main gauche est déjà partie.",
      "La droite gratte alors les cordes à vide. Une demi-seconde de flou, personne ne l'entend. Un silence, si.",
    ] },
    { type: "a-toi", titre: "Sol ↔ Si mineur", consigne: "Quatre coups sur Sol, quatre sur Si mineur. Lève la main sur le « et » du 4 et vise l'index d'abord : il se couche, les autres suivent. Deux minutes, sans jamais arrêter la main droite.", bloc: SIM, bpm: 60, minuteur: 120 },
    { type: "question", quizId: "q-harm-72" },
    { type: "idee", titre: "Do ouvert, ou Do barré ?", texte: [
      "Après Si mineur, Do barré (forme La) est juste à côté : l'index avance d'une case. Le son est serré, plus rock.",
      "Do ouvert sonne plus large et repose la main. Les deux sont justes : choisis selon la chanson, et selon ta fatigue.",
    ] },
    { type: "a-toi", titre: "La chanson entière", consigne: "Sol, Si mineur, Do, Ré, avec ta rythmique passe-partout. Quatre tours sans t'arrêter. Un barré raté ? Continue. Ensuite, joue-la avec le morceau proposé à la fin de la leçon.", bloc: { type: "strum_pattern", caption: "La passe-partout : B-, BH, -H, BH", data: { pattern: ["B", "-", "B", "H", "-", "H", "B", "H"], beats: 4, style: "folk", bpm: 70 } }, bpm: 70, minuteur: 180 },
    { type: "question", quizId: "q-harm-73" },
    { type: "recap", points: [
      "Un barré par grille suffit : les accords ouverts reposent la main.",
      "La main gauche part sur le « et » du 4, la droite ne s'arrête jamais.",
      "Ouvert ou barré : choisis l'accord le plus proche ou le plus reposant.",
    ] },
  ],
  quiz: ["q-harm-71", "q-harm-72", "q-harm-73"],
};

export const quiz = [
  {id:"q-harm-71",courseId:"harmony",lessonId:"harm-barre-03",lvl:1,q:"Une grille compte trois accords ouverts et un barré. Quand reposes-tu ta main ?",o:["Pendant le barré, en appuyant moins","Entre deux tours, en t'arrêtant","Après la chanson, seulement","Sur les accords ouverts, sans t'arrêter"],a:3,exp:"Un accord ouvert demande peu de force : la main récupère pendant que la chanson continue.",xp:25},
  {id:"q-harm-72",courseId:"harmony",lessonId:"harm-barre-03",lvl:1,q:"Le temps 1 arrive et ton Si mineur n'est pas prêt. Que fais-tu ?",o:["Tu ralentis le temps de le poser","Tu gardes le rythme et tu le poses en route","Tu reprends la grille depuis Sol","Tu arrêtes la main droite un temps"],a:1,exp:"La main droite porte la chanson. Un accord posé au temps 2 passe très bien ; un trou, non.",xp:25},
  {id:"q-harm-73",courseId:"harmony",lessonId:"harm-barre-03",lvl:2,q:"Tu joues Do barré en forme La, case 3. L'accord suivant est Ré, et tu veux garder la même forme. Où vas-tu ?",o:["En case 4","En case 5","En case 7","En case 2"],a:1,exp:"De Do à Ré, un ton : deux cases. La forme glisse de la case 3 à la case 5 sans changer un doigt.",xp:30},
];
