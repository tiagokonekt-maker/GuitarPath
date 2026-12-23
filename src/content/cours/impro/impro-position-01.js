// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-position-01", level: 6,
  title: "Improviser dans une seule position",
  duration: 8,
  gropiTip: "Lance un minuteur de deux minutes et garde trois notes, pas une de plus. Au début tu t'ennuies, puis tu te mets à inventer des rythmes : c'est là que ça devient de la musique.",
  cartes: [
    { type: "idee", titre: "Un petit coin suffit", texte: [
      "Tu connais la position 1 par cœur. Ne cherche pas à la parcourir : installe-toi dans un coin.",
      "Ici, les trois cordes aiguës, cases 5 à 8. Six notes, toutes sous la main. La maison, c'est La (corde 1, case 5).",
    ], bloc: { type: "scale_pattern", caption: "Le petit coin : cordes 3, 2 et 1", data: { startFret: 4, endFret: 9, rootColor: "amber", noteColor: "primary", strings: [
      { frets: [], root: [] },
      { frets: [], root: [] },
      { frets: [], root: [] },
      { frets: [5, 7], root: [] },
      { frets: [5, 8], root: [] },
      { frets: [5, 8], root: [5] },
    ] } } },
    { type: "idee", titre: "Partir et revenir", texte: [
      "Une phrase, c'est un aller-retour. Tu quittes la maison, tu te promènes sur deux ou trois notes, tu rentres.",
      "Tant que tu sais où est ta note de repos, tu ne peux pas te perdre.",
    ] },
    { type: "a-toi", titre: "Un aller-retour",
      consigne: "Joue la tab au clic, une note par temps. Puis garde la première et la dernière note, et change ce qu'il y a entre les deux. Dix versions, sans chercher la meilleure.",
      bloc: { type: "tab", caption: "Partir de La, y revenir", text: "Tab — corde 1 : case 5 ; corde 2 : cases 8, 5 ; corde 3 : case 7 ; corde 2 : cases 5, 8 ; corde 1 : case 5. Les notes : La Sol Mi Ré, puis Mi Sol La.", data: { lines: [
      "e|-5---------------|---------5-------|",
      "B|-----8---5-------|-5---8-----------|",
      "G|-------------7---|-----------------|",
      "D|-----------------|-----------------|",
      "A|-----------------|-----------------|",
      "E|-----------------|-----------------|",
    ] } },
      bpm: 70, minuteur: 120 },
    { type: "question", quizId: "q-impro-46" },
    { type: "idee", titre: "Le vide compte double", texte: [
      "Joue sur les temps 1 et 2. Sur les temps 3 et 4, ne joue rien : écoute ce que tu viens de dire.",
      "Ce trou n'est pas une panne. C'est lui qui transforme une suite de notes en phrase.",
    ] },
    { type: "question", q: "Comment finit cette phrase ?", o: ["Elle est posée, sur La", "Elle est en suspens, sur Sol"], a: 1, exp: "La dernière note est Sol, juste sous la maison. On attend encore La.", audio: { type: "melodie", notes: ["A4", "C5", "A4", "G4", "E4", "G4"], durees: [1, 1, 1, 1, 1, 3] } },
    { type: "idee", titre: "Une fin claire", texte: [
      "Une fin se prépare. Ralentis, joue moins, puis pose La et laisse-le sonner jusqu'au bout.",
      "Deux arrivées sûres : par en dessous, Sol puis La ; par au-dessus, Do puis La.",
    ] },
    { type: "a-toi", titre: "Ton solo de huit mesures",
      consigne: "Enregistre La mineur, un coup par temps, pendant deux minutes. Improvise par-dessus dans le petit coin : une mesure jouée, une mesure vide. À la huitième mesure, pose La et laisse sonner.",
      bloc: { type: "scale_pattern", caption: "La pentatonique mineure, position 1 : les La en ambre", data: { startFret: 4, endFret: 9, rootColor: "amber", noteColor: "primary", strings: [
      { frets: [5, 8], root: [5] },
      { frets: [5, 7], root: [] },
      { frets: [5, 7], root: [7] },
      { frets: [5, 7], root: [] },
      { frets: [5, 8], root: [] },
      { frets: [5, 8], root: [5] },
    ] } },
      bpm: 70, minuteur: 180 },
    { type: "question", quizId: "q-impro-47" },
    { type: "recap", points: [
      "Un petit coin et peu de notes : la musique vient du rythme.",
      "Une phrase part, se promène et rentre à la maison.",
      "Laisse un vide après chaque phrase, et soigne la dernière note.",
    ] },
  ],
  quiz: ["q-impro-46", "q-impro-47", "q-impro-48"],
};

export const quiz = [
  {id:"q-impro-46",courseId:"impro",lessonId:"impro-position-01",lvl:1,q:"Tu improvises avec six notes seulement et tu tournes en rond. Que changes-tu d'abord ?",o:["Le rythme et la place des silences", "La position, plus haut sur le manche", "La vitesse, en doublant le tempo", "La gamme, pour une plus riche"],a:0,exp:"Avec les mêmes notes, un autre rythme donne une autre phrase. Une position de plus ne règle rien : tu tournerais en rond ailleurs.",xp:30},
  {id:"q-impro-47",courseId:"impro",lessonId:"impro-position-01",lvl:2,q:"Tu joues sur La mineur et tu veux une fin bien posée. Sur quelle note t'arrêtes-tu ?",o:["Sol", "Ré", "La", "Si"],a:2,exp:"La est la fondamentale de l'accord et de la gamme : c'est le repos le plus net. Sol et Ré laissent la phrase ouverte.",xp:35},
  {id:"q-impro-48",courseId:"impro",lessonId:"impro-position-01",lvl:2,q:"Pendant un solo, tu te perds dans la position. Quel est le meilleur réflexe ?",o:["Jouer plus vite jusqu'à retomber juste", "T'arrêter, puis repartir d'une fondamentale", "Monter jusqu'à la corde 1", "Rejouer toute la gamme depuis le grave"],a:1,exp:"Un silence ne s'entend pas comme une erreur. Repars d'une note que tu connais, et la phrase suivante est sauvée.",xp:35},
];
