// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-chanson-sans-tab-01", level: 8,
  title: "Apprendre une chanson sans tab",
  duration: 12,
  gropiTip: "Garde un carnet : une page par chanson, avec sa carte, sa tonalité et sa grille. Au bout de vingt pages, tu remarqueras que les mêmes grilles reviennent sans cesse.",
  cartes: [
    { type: "idee", titre: "Du plus gros au plus fin", texte: [
      "Tu sais trouver une tonalité, relever une grille, une mélodie, un lick. Une chanson entière, c'est tout cela dans le bon ordre.",
      "La structure, la tonalité, la grille, la rythmique, la mélodie, puis les détails. Chaque étape rend la suivante plus facile.",
    ] },
    { type: "idee", titre: "La carte de la chanson", texte: [
      "Première écoute sans guitare. Note les parties et compte leurs mesures : intro 4, couplet 8, refrain 8.",
      "Une partie qui revient ne s'apprend qu'une fois. Une chanson de trois minutes se résume souvent à deux ou trois morceaux courts.",
    ] },
    { type: "question", quizId: "q-impro-79" },
    { type: "a-toi", titre: "Dessine la carte",
      consigne: "Choisis une chanson que tu aimes, lente si possible. Écoute-la en entier et écris ses parties dans l'ordre, avec le nombre de mesures. Pas de guitare pour l'instant.",
      minuteur: 240 },
    { type: "idee", titre: "La grille, une seule fois par partie", texte: [
      "Trouve la note de repos, puis les basses, puis majeur ou mineur. Relève le premier couplet et le premier refrain.",
      "Au deuxième couplet, ne repars pas de zéro : joue par-dessus et vérifie. S'il change, tu l'entendras tout de suite.",
    ] },
    { type: "question", q: "Le couplet tourne sur quatre accords. Quelle grille entends-tu ?", o: ["I, V, vi, IV", "I, vi, IV, V", "I, IV, vi, V"], a: 2, exp: "Sol, Do, Mi mineur, Ré. La basse monte d'abord d'une quarte : c'est le IV. L'accord mineur n'arrive qu'en troisième.", audio: { type: "suite", accords: [["G2", "B2", "D3", "G3", "B3", "G4"], ["C3", "E3", "G3", "C4", "E4"], ["E2", "B2", "E3", "G3", "B3", "E4"], ["D3", "A3", "D4", "F#4"]] } },
    { type: "idee", titre: "Le rythme, puis les détails", texte: [
      "Pose la guitare et frappe la rythmique dans tes mains. Remets les accords dessus seulement quand elle tient.",
      "Le riff d'intro, la basse qui marche, l'accord joué plus haut : tout cela vient en dernier. Une chanson tient debout sans ses détails, jamais sans son rythme.",
    ] },
    { type: "question", quizId: "q-impro-80" },
    { type: "a-toi", titre: "Une chanson entière",
      consigne: "Reprends ta carte. Dans l'ordre : note de repos, basses, accords, rythmique. Joue avec l'enregistrement dès le premier couplet, même avec des trous. Une tab ne sert qu'à la fin, pour vérifier.",
      minuteur: 600 },
    { type: "recap", points: [
      "Structure, tonalité, grille, rythmique, mélodie, détails : du plus gros au plus fin.",
      "Une partie qui revient ne s'apprend qu'une fois.",
      "La tab sert à vérifier, après avoir cherché.",
    ] },
  ],
  quiz: ["q-impro-79", "q-impro-80", "q-impro-81"],
};

export const quiz = [
  {id:"q-impro-79",courseId:"impro",lessonId:"impro-chanson-sans-tab-01",lvl:3,q:"Intro, couplet, refrain, couplet, refrain, pont, refrain. Combien de parties différentes as-tu à apprendre ?",o:["3", "4", "5", "7"],a:1,exp:"Intro, couplet, refrain et pont. Le reste, ce sont des répétitions, à vérifier en jouant par-dessus.",xp:40},
  {id:"q-impro-80",courseId:"impro",lessonId:"impro-chanson-sans-tab-01",lvl:3,q:"Tu as vingt minutes pour pouvoir accompagner une chanson inconnue ce soir. Que laisses-tu de côté ?",o:["Le nombre de mesures du couplet", "La note de repos", "Les basses du refrain", "La petite phrase entre deux couplets"],a:3,exp:"Sans elle, la chanson se chante quand même. Sans la forme, la tonalité ou les basses, tu ne peux accompagner personne.",xp:40},
  {id:"q-impro-81",courseId:"impro",lessonId:"impro-chanson-sans-tab-01",lvl:3,q:"Capo en case 2, tes formes de Sol, Do et Ré tombent juste sur l'enregistrement. Dans quelle tonalité est la chanson ?",o:["En Sol", "En La", "En Fa", "En Ré"],a:1,exp:"Le capo monte tout de deux demi-tons : ta forme de Sol sonne La. Pour en parler à un autre musicien, c'est La qu'il faut dire.",xp:40},
];
