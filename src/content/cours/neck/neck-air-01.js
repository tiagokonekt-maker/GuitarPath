// Leçon du module « neck » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const DUREES = [1, 1, 1, 1, 1, 1, 2];
const air = (...notes) => ({ type: "melodie", notes, durees: DUREES });

export default {
  id: "neck-air-01", level: 2,
  title: "Un air connu, trois départs différents",
  duration: 8,
  gropiTip: "Chante l'air avant de choisir ta case : la note la plus confortable pour ta voix devient ton départ. C'est exactement ce que fait un guitariste qui accompagne un chanteur.",
  cartes: [
    { type: "idee", titre: "Un air, c'est une forme", texte: [
      "Frère Jacques chanté par un enfant ou par une voix grave reste Frère Jacques. Les notes changent, les distances restent.",
      "Déplacer un air sans toucher aux distances, ça s'appelle transposer. Sur une guitare, c'est un jeu d'enfant : on glisse la main.",
    ] },
    { type: "idee", titre: "La forme en cases", texte: [
      "Sur une corde, le début monte de deux cases, encore deux, puis revient. La suite reprend en haut : une case, puis deux.",
      "Retiens ces écarts, pas les numéros de case.",
    ], bloc: { type: "tab", caption: "Frère Jacques depuis Do (corde 5, case 3)", text: "Tab — corde 5 : cases 3, 5, 7, 3, puis 7, 8, 10. Les notes : Do Ré Mi Do, Mi Fa Sol.", data: { lines: [
      "e|-------------|----------|",
      "B|-------------|----------|",
      "G|-------------|----------|",
      "D|-------------|----------|",
      "A|-3--5--7--3--|-7--8--10-|",
      "E|-------------|----------|",
    ] } } },
    { type: "question", quizId: "q-neck-46" },
    { type: "a-toi", titre: "Trois départs, corde 5", consigne: "Joue l'air depuis la case 3, puis depuis la case 5, puis depuis la corde à vide. Même geste, autre endroit. Une note sonne faux ? Vérifie tes écarts, pas ta case. Écoute chaque version pour comparer.", bloc: { type: "ecoute", caption: "Le même air, trois hauteurs", data: { sons: [
      { titre: "Depuis Do", sous: "Corde 5, case 3", audio: air("C3", "D3", "E3", "C3", "E3", "F3", "G3") },
      { titre: "Depuis Ré", sous: "Corde 5, case 5", audio: air("D3", "E3", "F#3", "D3", "F#3", "G3", "A3") },
      { titre: "Depuis La", sous: "Corde 5 à vide", audio: air("A2", "B2", "C#3", "A2", "C#3", "D3", "E3") },
    ] } }, minuteur: 180 },
    { type: "idee", titre: "Les noms changent, pas la forme", texte: [
      "Depuis Do : Do, Ré, Mi. Depuis Ré : Ré, Mi, Fa#. Un dièse apparaît, et c'est normal : il garde l'écart de deux cases.",
      "Voilà à quoi servent les altérations. Elles gardent la forme intacte quand on change de départ.",
    ] },
    { type: "question", quizId: "q-neck-47" },
    { type: "idee", titre: "La même forme sur deux cordes", texte: [
      "Pas besoin de courir le long du manche. Depuis Sol (corde 6, case 3) : cases 3 et 5, puis la case 2 de la corde 5.",
      "Cette forme glisse, elle aussi, tant que tu restes sur les cordes 6 et 5.",
    ], bloc: { type: "tab", caption: "Frère Jacques depuis Sol (corde 6, case 3)", text: "Tab — corde 6 : cases 3 et 5, corde 5 : case 2, corde 6 : case 3 ; puis corde 5 : cases 2, 3 et 5. Les notes : Sol La Si Sol, Si Do Ré.", data: { lines: [
      "e|-------------|----------|",
      "B|-------------|----------|",
      "G|-------------|----------|",
      "D|-------------|----------|",
      "A|-------2-----|-2--3--5--|",
      "E|-3--5-----3--|----------|",
    ] } } },
    { type: "a-toi", titre: "Glisse la forme", consigne: "Joue cette forme depuis la case 3 de la corde 6, puis depuis la case 5, puis depuis la case 8. Avant chaque départ, dis le nom de ta première note : Sol, La, puis Do.", bpm: 70 },
    { type: "question", quizId: "q-neck-48" },
    { type: "recap", points: [
      "Un air, c'est une suite d'écarts : la case de départ est libre.",
      "Transposer, c'est déplacer toutes les notes de la même distance.",
      "Les dièses et les bémols gardent la forme intacte.",
    ] },
  ],
  quiz: ["q-neck-46", "q-neck-47", "q-neck-48"],
};

export const quiz = [
  {id:"q-neck-46",courseId:"neck",lessonId:"neck-air-01",lvl:1,q:"Sur une corde, un air se joue cases 3, 5, 7, 3. Tu veux le jouer depuis la case 5. Quelles cases ?",o:["5, 7, 9, 5","5, 6, 7, 5","5, 5, 7, 5","5, 8, 10, 5"],a:0,exp:"Les écarts restent les mêmes : deux cases, encore deux, puis retour. Tout monte de deux cases : 5, 7, 9, 5.",xp:25},
  {id:"q-neck-47",courseId:"neck",lessonId:"neck-air-01",lvl:2,q:"Do Ré Mi Do, transposé pour partir de Sol, devient…",o:["Sol La Si♭ Sol","Sol La Si Sol","Sol Si Ré Sol","Sol La Do Sol"],a:1,exp:"Un ton, puis un ton : Sol, La, Si. Si♭ serait un demi-ton trop bas : l'air deviendrait mineur.",xp:30},
  {id:"q-neck-48",courseId:"neck",lessonId:"neck-air-01",lvl:2,q:"Un chanteur trouve l'air trop aigu d'un ton. Que fais-tu ?",o:["Tu recules la première note de deux cases","Tu recules chaque note d'une seule case","Tu recules chaque note de deux cases","Tu avances chaque note de deux cases"],a:2,exp:"Un ton = deux cases, et toutes les notes bougent ensemble. Si tu ne déplaces que la première, l'air est cassé.",xp:30},
];
