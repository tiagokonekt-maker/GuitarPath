// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "harm-relever-grille-01", level: 7,
  title: "Relever une grille à l'oreille",
  duration: 11,
  gropiTip: "Relève une chanson par semaine, même toute simple, sans regarder sur internet avant d'avoir une réponse complète. Vérifie après : tes erreurs t'apprendront plus que la grille.",
  cartes: [
    { type: "idee", titre: "La basse d'abord", texte: [
      "Un accord entier, c'est beaucoup d'informations. Sa basse, une seule note. C'est elle qu'on relève en premier.",
      "Chante la note la plus grave à chaque changement, puis cherche-la sur les cordes 6 et 5. Tu as déjà le squelette.",
    ] },
    { type: "question", q: "On part du I. Vers quel accord va la basse ?", o: ["Vers le IV", "Vers le V", "Vers le vi"], a: 2, exp: "Do, puis La mineur : le vi. La basse descend un peu, et l'accord s'assombrit.", audio: { type: "suite", accords: [["C3", "E3", "G3", "C4", "E4"], ["A2", "E3", "A3", "C4", "E4"]] } },
    { type: "idee", titre: "Majeur ou mineur, ensuite", texte: [
      "Sur chaque basse, essaie l'accord majeur, puis le mineur. Un seul des deux colle.",
      "Note tout de suite ce que tu trouves, même incomplet : Sol, ?, Do, Ré. Les trous se remplissent mieux quand on voit le reste.",
    ] },
    { type: "idee", titre: "La tonalité devine la suite", texte: [
      "En Sol majeur, il y a six accords probables : Sol, La mineur, Si mineur, Do, Ré, Mi mineur.",
      "Une basse sur Mi ? C'est presque sûrement Mi mineur. Tu ne cherches plus parmi des centaines d'accords, mais parmi six.",
    ] },
    { type: "question", quizId: "q-harm-92" },
    { type: "a-toi", titre: "La grille mystère",
      consigne: "Quatre accords, en Sol majeur. Écoute, chante les basses, trouve-les, puis essaie majeur ou mineur. Écris ta réponse : la solution est sur la carte suivante.",
      bloc: { type: "ecoute", caption: "Écoute autant que tu veux", data: { sons: [
      { titre: "Grille mystère", sous: "quatre accords", audio: { type: "suite", accords: [["G2", "B2", "D3", "G3", "B3", "G4"], ["E2", "B2", "E3", "G3", "B3", "E4"], ["C3", "E3", "G3", "C4", "E4"], ["D3", "A3", "D4", "F#4"]] } },
    ] } },
      minuteur: 240 },
    { type: "idee", titre: "La solution", texte: [
      "I, vi, IV, V : des milliers de chansons tournent là-dessus. Si tu avais trouvé les quatre basses, tu avais fait le plus dur.",
      "Tu l'as reconnue à la couleur, sans chercher ? Encore mieux.",
    ], bloc: { type: "ecoute", caption: "La grille mystère", data: { sons: [
      { titre: "En Sol majeur", sous: "Sol, Mi mineur, Do, Ré", audio: { type: "suite", accords: [["G2", "B2", "D3", "G3", "B3", "G4"], ["E2", "B2", "E3", "G3", "B3", "E4"], ["C3", "E3", "G3", "C4", "E4"], ["D3", "A3", "D4", "F#4"]] } },
    ] } } },
    { type: "question", q: "Quelle grille entends-tu ?", o: ["I, V, vi, IV", "I, IV, V, IV", "I, vi, IV, V"], a: 0, exp: "Do, Sol, La mineur, Fa. Le premier départ tire fort : c'est le V.", audio: { type: "suite", accords: [["C3", "E3", "G3", "C4", "E4"], ["G2", "B2", "D3", "G3", "B3", "G4"], ["A2", "E3", "A3", "C4", "E4"], ["F2", "C3", "F3", "A3", "C4", "F4"]] } },
    { type: "a-toi", titre: "Une vraie chanson",
      consigne: "Choisis une chanson lente, à la guitare ou au piano. Trouve la tonalité, puis les basses du couplet, puis les accords. Joue par-dessus l'enregistrement pour vérifier. Dix minutes, puis pause.",
      minuteur: 600 },
    { type: "recap", points: [
      "La basse, puis majeur ou mineur, puis la logique de la tonalité.",
      "Six accords probables : la recherche devient petite.",
      "Vérifie toujours en jouant par-dessus la chanson.",
    ] },
  ],
  quiz: ["q-harm-92", "q-harm-93", "q-harm-94"],
};

export const quiz = [
  {id:"q-harm-92",courseId:"harmony",lessonId:"harm-relever-grille-01",lvl:3,q:"Une chanson est en Do majeur, et tu entends une basse sur Ré. Quel accord essaies-tu en premier ?",o:["Ré majeur", "Ré mineur", "Ré 7", "Si diminué"],a:1,exp:"Dans la gamme de Do, l'accord construit sur Ré est mineur : Ré, Fa, La. C'est le plus probable, à vérifier à l'oreille.",xp:40},
  {id:"q-harm-93",courseId:"harmony",lessonId:"harm-relever-grille-01",lvl:2,q:"Tu relèves une grille et le troisième accord te résiste. Que fais-tu ?",o:["Noter un point d'interrogation et continuer", "Recommencer depuis le début", "Changer de chanson", "Mettre un accord au hasard"],a:0,exp:"Le reste de la grille t'aidera : avec la tonalité et les accords voisins, le trou se devine souvent tout seul.",xp:35},
  {id:"q-harm-94",courseId:"harmony",lessonId:"harm-relever-grille-01",lvl:3,q:"En Sol majeur, tu essaies Do sur un passage. La basse colle, mais une note grince. Que testes-tu ?",o:["Un accord dans une autre tonalité", "La même grille, plus vite", "Do mineur, ou un Do avec une note ajoutée", "Un Do joué plus haut sur le manche"],a:2,exp:"Basse juste, couleur fausse : c'est donc la qualité de l'accord qu'il faut changer, pas sa fondamentale.",xp:40},
];
