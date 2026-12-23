// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-sans-app-01", level: 9,
  title: "Progresser sans l'app",
  duration: 10,
  gropiTip: "Mets la date dans le nom de tes enregistrements, par exemple « 2027-03-14 blues en La ». Dans un an, écoute-les dans l'ordre : tu entendras tout le chemin.",
  cartes: [
    { type: "idee", titre: "C'est toi qui choisis", texte: [
      "Jusqu'ici, un parcours te disait quoi travailler. Il est temps de savoir le décider par toi-même.",
      "Trois gestes suffisent : t'enregistrer, choisir une seule chose à améliorer, la travailler deux semaines. Puis recommencer.",
    ] },
    { type: "idee", titre: "Le même test, chaque semaine", texte: [
      "Une fois par semaine : la même grille, au même tempo, deux minutes. Garde tout, avec la date.",
      "D'un jour à l'autre, tu n'entends pas tes progrès. À deux mois d'écart, tu les entendras dès la première phrase.",
    ] },
    { type: "a-toi", titre: "La prise zéro",
      consigne: "Choisis une grille simple, un blues en La par exemple, et un tempo confortable. Enregistre deux minutes d'improvisation, une seule prise. Bonne ou mauvaise, garde-la.",
      bpm: 70, minuteur: 120 },
    { type: "idee", titre: "Écouter avec trois questions", texte: [
      "Le rythme est-il régulier ? Les phrases arrivent-elles sur les accords ? Y a-t-il des silences ?",
      "Donne une note de 1 à 5 à chacune. La plus basse désigne ton prochain objectif. Un seul à la fois : en suivre trois, c'est n'en suivre aucun.",
    ] },
    { type: "question", quizId: "q-impro-88" },
    { type: "idee", titre: "Un objectif qu'on peut vérifier", texte: [
      "« Mieux improviser » ne se vérifie pas. « Viser la tierce à chaque accord, sur un blues en La, à 70 » se vérifie en une prise.",
      "Trois ingrédients : un geste, un endroit, un tempo. S'il en manque un, précise.",
    ] },
    { type: "question", quizId: "q-impro-89" },
    { type: "idee", titre: "Une séance de trente minutes", texte: [
      "Cinq minutes d'échauffement. Dix sur ton objectif. Dix de musique, un morceau ou une improvisation. Cinq pour chercher quelque chose à l'oreille.",
      "Moins de temps ? Garde l'objectif et la musique. Dix minutes chaque jour font plus que deux heures le dimanche.",
    ] },
    { type: "a-toi", titre: "Ton plan de deux semaines",
      consigne: "Écris trois lignes : ton objectif, tes jours de séance, la date de la prochaine prise. Puis fais la première séance tout de suite, en version dix minutes.",
      minuteur: 600 },
    { type: "recap", points: [
      "S'enregistrer chaque semaine, dans les mêmes conditions.",
      "Un seul objectif à la fois : un geste, un endroit, un tempo.",
      "Dans chaque séance : l'objectif, puis de la musique.",
    ] },
  ],
  quiz: ["q-impro-88", "q-impro-89", "q-impro-90"],
};

export const quiz = [
  {id:"q-impro-88",courseId:"impro",lessonId:"impro-sans-app-01",lvl:3,q:"Ta prise de la semaine : rythme 4, arrivées sur les accords 2, silences 3. Que travailles-tu maintenant ?",o:["Jouer au métronome à 60", "Compter deux temps vides par phrase", "Viser la tierce à chaque changement", "Un peu des trois chaque jour"],a:2,exp:"La note la plus basse décide. Le rythme va bien, les silences attendront deux semaines.",xp:40},
  {id:"q-impro-89",courseId:"impro",lessonId:"impro-sans-app-01",lvl:3,q:"Lequel de ces objectifs est le mieux posé ?",o:["Do, Fa et Sol en triades aiguës, à 80", "Connaître enfin tout le manche", "Être plus à l'aise en solo", "Travailler les triades plus souvent"],a:0,exp:"Un geste, un endroit, un tempo : dans deux semaines, tu sauras dire oui ou non. Les autres ne finissent jamais.",xp:40},
  {id:"q-impro-90",courseId:"impro",lessonId:"impro-sans-app-01",lvl:3,q:"Trois semaines que tu bloques sur le même objectif. Quelle est la meilleure décision ?",o:["Doubler le temps de travail", "Le découper et n'en garder qu'un morceau", "Attendre que cela vienne tout seul", "Passer à un objectif plus difficile"],a:1,exp:"Un objectif qui résiste est presque toujours trop gros. Moins de notes, un tempo plus lent, une seule mesure : tu avances de nouveau.",xp:40},
];
