// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const V = "-----------";
const tab = (caption, text, lignes) => ({ type: "tab", caption, text, data: { lines: ["e", "B", "G", "D", "A", "E"].map((c, i) => `${c}|${lignes[i] || V}|`) } });
const DEUX = tab("Index couché sur deux cordes, case 5", "Tab — case 5 : corde 2, corde 1, puis les deux ensemble. Les notes : Mi, La.", ["----5---5--", "-5------5--"]);
const TROIS = tab("Index couché sur trois cordes, case 5", "Tab — case 5 : corde 3, corde 2, corde 1, puis les trois ensemble. Les notes : Do, Mi, La.", ["-------5--5", "----5-----5", "-5--------5"]);

export default {
  id: "harm-barre-01", level: 4,
  title: "Préparer le barré",
  duration: 8,
  gropiTip: "Personne ne réussit un barré le premier jour. Compte les cordes qui sonnent, pas celles qui manquent : une de plus que la semaine dernière, et tu avances.",
  cartes: [
    { type: "idee", titre: "Un doigt, plusieurs cordes", texte: [
      "Un barré, c'est l'index couché sur plusieurs cordes à la fois. Il remplace le sillet, et tes accords peuvent enfin voyager sur le manche.",
      "Aujourd'hui, aucun accord complet : seulement l'index, en case 5. Les cordes y sont plus souples que près de la tête.",
    ] },
    { type: "idee", titre: "Le côté, pas le ventre", texte: [
      "Roule un peu l'index vers le pouce : son bord est osseux, il appuie mieux que la partie tendre.",
      "Le pouce se place derrière le manche, face à l'index. Laisse le bras tirer doucement vers l'arrière : son poids fait la moitié du travail.",
    ] },
    { type: "question", quizId: "q-harm-65" },
    { type: "a-toi", titre: "Deux cordes", consigne: "Couche l'index sur les cordes 1 et 2, case 5. Joue-les une par une, puis ensemble. Tiens trois secondes, relâche trois secondes. Dix fois.", bloc: DEUX },
    { type: "a-toi", titre: "Trois cordes, une surprise", consigne: "Ajoute la corde 3, toujours en case 5. Une corde se tait ? Fais glisser l'index d'un ou deux millimètres dans sa longueur : elle était dans un pli. Écoute bien : ces trois notes forment un La mineur.", bloc: TROIS },
    { type: "question", quizId: "q-harm-66" },
    { type: "idee", titre: "La force minimale", texte: [
      "Appuie, puis relâche peu à peu jusqu'à ce que ça frise. Remonte d'un rien : voilà la force qu'il te faut. Presque toujours, tu en mettais le double.",
      "Une main qui tire, c'est normal. Une douleur vive, non : arrête-toi et reprends demain.",
    ] },
    { type: "a-toi", titre: "Trois minutes, chaque jour", consigne: "Première minute : deux cordes, case 5. Deuxième : trois cordes, case 5. Troisième : trois cordes en case 7, puis 5, puis 3. Plus tu descends vers la tête, plus c'est dur. Secoue la main entre chaque minute.", minuteur: 180 },
    { type: "question", quizId: "q-harm-67" },
    { type: "recap", points: [
      "L'index se roule sur son côté, le bras tire, le pouce ne serre pas.",
      "Commence en case 5 : deux cordes, puis trois.",
      "Trois minutes par jour valent mieux qu'une heure le dimanche.",
    ] },
  ],
  quiz: ["q-harm-65", "q-harm-66", "q-harm-67"],
};

export const quiz = [
  {id:"q-harm-65",courseId:"harmony",lessonId:"harm-barre-01",lvl:1,q:"Ta corde frise alors que tu appuies déjà fort. Que changes-tu en premier ?",o:["La place de l'index, plus près de la frette","La force du pouce, encore plus grande","La main droite, qui gratte plus doucement","La case, plus proche de la tête"],a:0,exp:"Juste derrière la frette, il faut bien moins de force. Serrer davantage fatigue la main sans régler le problème.",xp:25},
  {id:"q-harm-66",courseId:"harmony",lessonId:"harm-barre-01",lvl:2,q:"Index couché sur les cordes 3, 2 et 1, cette fois en case 7. Quelles notes sonnent ?",o:["Do, Mi, La","Mi, Sol#, Do#","Ré, Sol, Si","Ré, Fa#, Si"],a:3,exp:"Deux cases plus haut, chaque note monte d'un ton : Do devient Ré, Mi devient Fa#, La devient Si. C'est un Si mineur.",xp:30},
  {id:"q-harm-67",courseId:"harmony",lessonId:"harm-barre-01",lvl:1,q:"Ta main se crispe au bout d'une minute de barré. Que fais-tu ?",o:["Tu serres plus fort pour t'habituer","Tu relâches et tu reprends reposé","Tu tiens jusqu'à la fin du minuteur","Tu appuies avec deux doigts"],a:1,exp:"Le muscle progresse pendant le repos. Une main crispée apprend surtout à se crisper.",xp:25},
];
