// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-penta-accords-01", level: 7,
  title: "La pentatonique qui suit les accords",
  duration: 10,
  gropiTip: "Écoute n'importe quel solo de blues et guette ce petit frottement de Do à Do#, tierce mineure vers majeure. Une fois que tu l'as repéré, tu l'entends partout.",
  cartes: [
    { type: "idee", titre: "Garde ta position, ajoute une note", texte: [
      "Sur un blues en La, ta pentatonique marche partout. Mais elle ne dit pas quel accord passe.",
      "Une seule note suffit à le dire : la tierce de l'accord. Il y en a une par accord, et toutes sont sous ta main.",
    ] },
    { type: "idee", titre: "Sur La7 : Do vers Do#", texte: [
      "Do (corde 3 case 5) est dans ta gamme. Do# (corde 3 case 6), juste à côté, est la tierce de La7.",
      "Glisse de l'un à l'autre en hammer-on. Mineur, puis majeur, en un seul geste : c'est le son du blues.",
    ], bloc: { type: "tab", caption: "Sur La7", text: "Tab — corde 3 : case 5 liée à 6 ; corde 2 : case 5 ; corde 1 : case 5. Les notes : Do Do# Mi La.", data: { lines: [
      "e|-----------5----|",
      "B|------5---------|",
      "G|-5h6------------|",
      "D|----------------|",
      "A|----------------|",
      "E|----------------|",
    ] } } },
    { type: "a-toi", titre: "Le frottement",
      consigne: "Joue la tab en boucle sur La7. Appuie sur le Do#, pas sur le Do : le premier ne fait que passer. Puis invente trois fins différentes après ces deux notes.",
      bloc: { type: "tab", caption: "Sur La7", text: "Tab — corde 3 : case 5 liée à 6 ; corde 2 : case 5 ; corde 1 : case 5. Les notes : Do Do# Mi La.", data: { lines: [
      "e|-----------5----|",
      "B|------5---------|",
      "G|-5h6------------|",
      "D|----------------|",
      "A|----------------|",
      "E|----------------|",
    ] } },
      bpm: 66, minuteur: 90 },
    { type: "idee", titre: "Sur Ré7 et Mi7", texte: [
      "Ré7 : Fa# (corde 2 case 7), coincé entre deux notes de ta gamme, Mi et Sol.",
      "Mi7 : Sol# (corde 4 case 6), juste sous le La de la case 7. Deux notes voisines, deux accords annoncés.",
    ], bloc: { type: "tab", caption: "Sur Ré7, puis sur Mi7", text: "Tab — corde 2 : cases 8, 7 ; corde 3 : case 7 ; corde 4 : cases 7, 6 ; corde 5 : case 7. Les notes : Sol Fa# Ré, puis La Sol# Mi.", data: { lines: [
      "e|-------------|-------------|",
      "B|-8---7-------|-------------|",
      "G|---------7---|-------------|",
      "D|-------------|-7---6-------|",
      "A|-------------|---------7---|",
      "E|-------------|-------------|",
    ] } } },
    { type: "question", quizId: "q-impro-70" },
    { type: "a-toi", titre: "Une cible par accord",
      consigne: "Quatre temps de La7, quatre de Ré7, quatre de La7, quatre de Mi7. Joue le motif de chaque accord, rien d'autre. Dis le nom de l'accord au moment où tu touches sa tierce.",
      bloc: { type: "tab", caption: "La7, Ré7, La7, Mi7", text: "Tab — corde 3 : case 5 liée à 6 ; corde 2 : case 5 ; corde 1 : case 5 ; corde 2 : cases 8, 7 ; corde 3 : cases 7, 5 liée à 6 ; corde 2 : case 5 ; corde 1 : case 5 ; corde 4 : cases 7, 6 ; corde 5 : case 7. Les notes : Do Do# Mi La, puis Sol Fa# Ré, puis Do Do# Mi La, puis La Sol# Mi.", data: { lines: [
      "e|-----------5----|----------------|-----------5----|----------------|",
      "B|------5---------|-8----7---------|------5---------|----------------|",
      "G|-5h6------------|-----------7----|-5h6------------|----------------|",
      "D|----------------|----------------|----------------|-7----6---------|",
      "A|----------------|----------------|----------------|-----------7----|",
      "E|----------------|----------------|----------------|----------------|",
    ] } },
      bpm: 66, minuteur: 120 },
    { type: "idee", titre: "À petites doses", texte: [
      "Joue ta pentatonique comme avant, et garde la tierce pour l'instant où l'accord change.",
      "Si tu la joues tout le temps, elle ne surprend plus. Une cible bien placée vaut mieux que dix.",
    ] },
    { type: "question", quizId: "q-impro-71" },
    { type: "a-toi", titre: "Trois grilles de blues",
      consigne: "Lance la Jam, Blues 12 mesures, en La. Grille 1 : pentatonique seule. Grille 2 : la tierce à chaque changement d'accord. Grille 3 : seulement quand tu en as envie.",
      minuteur: 300 },
    { type: "recap", points: [
      "La pentatonique sert toute la grille, la tierce dit l'accord.",
      "En La : Do# sur La7, Fa# sur Ré7, Sol# sur Mi7.",
      "Place-la au changement d'accord, avec parcimonie.",
    ] },
  ],
  quiz: ["q-impro-70", "q-impro-71", "q-impro-72"],
};

export const quiz = [
  {id:"q-impro-70",courseId:"impro",lessonId:"impro-penta-accords-01",lvl:3,q:"Blues en Mi : l'accord passe à La7. Quelle note annonce le mieux ce changement ?",o:["Do#", "Sol", "Ré", "Si"],a:0,exp:"Do# est la tierce de La7, et la pentatonique de Mi ne la contient pas : elle signe l'arrivée de l'accord.",xp:40},
  {id:"q-impro-71",courseId:"impro",lessonId:"impro-penta-accords-01",lvl:3,q:"Sur La7, tu tiens Do naturel quatre temps, et ça sonne étrange. Que se passe-t-il ?",o:["Do n'est pas dans ta gamme", "La corde est désaccordée", "La fondamentale manque", "Il frotte contre la tierce de l'accord"],a:3,exp:"La7 contient Do#. Do naturel est très beau en passant, ou tiré vers Do#, mais tenu longtemps, il se cogne à l'accord.",xp:40},
  {id:"q-impro-72",courseId:"impro",lessonId:"impro-penta-accords-01",lvl:2,q:"Tu débutes avec les cibles. À quel moment en placer une ?",o:["Sur chaque temps", "Quand l'accord change", "À la dernière mesure seulement", "Pendant les silences"],a:1,exp:"C'est là que l'oreille guette du nouveau. Une tierce au bon moment, et on entend la grille dans ton solo.",xp:35},
];
