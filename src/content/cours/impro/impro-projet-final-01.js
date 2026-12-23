// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-projet-final-01", level: 9,
  title: "Projet final : ton solo, ton morceau",
  duration: 20,
  gropiTip: "Fais écouter ta prise à une personne, une seule. Jouer pour quelqu'un change tout, et c'est pour ça que tu as appris.",
  cartes: [
    { type: "idee", titre: "Ce que tu vas faire", texte: [
      "Une grille que tu n'as jamais jouée, un accompagnement, un solo improvisé, un enregistrement. Sans aucune tab.",
      "Tu as déjà tout ce qu'il faut. Prends une semaine si tu veux : ce n'est pas une épreuve, c'est ton morceau.",
    ] },
    { type: "idee", titre: "La grille", texte: [
      "| Sol | Mi mineur | Do | Do mineur |",
      "| Sol | Mi7 | La mineur | Ré7 |",
      "Écoute-la deux fois avant de prendre la guitare. Tu préfères la tienne ? Huit mesures, avec au moins un accord qui surprend.",
    ], bloc: { type: "ecoute", caption: "Huit mesures, en boucle", data: { sons: [
      { titre: "Mesures 1 à 4", sous: "Sol, Mi mineur, Do, Do mineur", audio: { type: "suite", accords: [["G2", "B2", "D3", "G3", "B3", "G4"], ["E2", "B2", "E3", "G3", "B3", "E4"], ["C3", "E3", "G3", "C4", "E4"], ["C3", "G3", "C4", "D#4", "G4"]] } },
      { titre: "Mesures 5 à 8", sous: "Sol, Mi 7, La mineur, Ré 7", audio: { type: "suite", accords: [["G2", "B2", "D3", "G3", "B3", "G4"], ["E2", "B2", "D3", "G#3", "B3", "E4"], ["A2", "E3", "A3", "C4", "E4"], ["D3", "A3", "C4", "F#4"]] } },
    ] } } },
    { type: "a-toi", titre: "Étape 1 : analyser",
      consigne: "Sur papier : la maison, les intrus, leur origine, une cible par accord. Prends ton temps, la réponse est sur la carte suivante.",
      minuteur: 300 },
    { type: "idee", titre: "Une analyse possible", texte: [
      "Maison : Sol majeur. Do mineur vient de Sol mineur. Mi7 est la dominante de La mineur.",
      "Les cibles : surtout des tierces. Deux fois, une autre note donne une plus belle ligne : Ré sur le second Sol, La sur La mineur. Joue-les seules, elles chantent déjà.",
    ], bloc: { type: "tab", caption: "Une cible par mesure : Si, Sol, Mi, Mi♭, puis Ré, Sol#, La, Fa#", text: "Tab — corde 3 : case 4 ; corde 1 : case 3 ; corde 2 : cases 5, 4, 3 ; corde 1 : cases 4, 5, 2. Les notes : Si Sol Mi Mi♭, puis Ré Sol# La Fa#.", data: { lines: [
      "e|-----3-----------|-----4---5---2---|",
      "B|---------5---4---|-3---------------|",
      "G|-4---------------|-----------------|",
      "D|-----------------|-----------------|",
      "A|-----------------|-----------------|",
      "E|-----------------|-----------------|",
    ] } } },
    { type: "a-toi", titre: "Étape 2 : l'accompagnement",
      consigne: "Choisis un feel et une zone du manche : accords ouverts, barrés ou triades. Enregistre quatre tours de suite. Un accord raté ? Continue, comme en groupe.",
      bloc: { type: "tab", caption: "Sol, Mi mineur, Do, Do mineur, puis Sol, Mi7, La mineur, Ré7", text: "Tab — Sol : 3-2-0-0-0-3 ; Mi mineur : 0-2-2-0-0-0 ; Do : x-3-2-0-1-0 ; Do mineur : x-3-5-5-4-3 ; Sol : 3-2-0-0-0-3 ; Mi7 : 0-2-0-1-0-0 ; La mineur : x-0-2-2-1-0 ; Ré7 : x-x-0-2-1-2, de la corde 6 à la corde 1.", data: { lines: [
      "e|-3---|-0---|-0---|-3---|-3---|-0---|-0---|-2---|",
      "B|-0---|-0---|-1---|-4---|-0---|-0---|-1---|-1---|",
      "G|-0---|-0---|-0---|-5---|-0---|-1---|-2---|-2---|",
      "D|-0---|-2---|-2---|-5---|-0---|-0---|-2---|-0---|",
      "A|-2---|-2---|-3---|-3---|-2---|-2---|-0---|-----|",
      "E|-3---|-0---|-----|-----|-3---|-0---|-----|-----|",
    ] } },
      bpm: 72, minuteur: 300 },
    { type: "question", quizId: "q-impro-91" },
    { type: "idee", titre: "Étape 3 : le plan", texte: [
      "Quatre tours, un rôle chacun. Un : les cibles, presque seules. Deux : un motif, répété puis changé.",
      "Trois : le sommet, plus haut sur le manche. Quatre : tu redescends, et tu finis sur Sol. Écris-le en quatre mots, puis oublie la feuille.",
    ] },
    { type: "a-toi", titre: "Étape 4 : trois prises",
      consigne: "Improvise sur ton enregistrement, trois prises de suite, sans les écouter entre elles. Puis choisis-en une. Pas la plus propre : celle qui raconte quelque chose.",
      bpm: 72, minuteur: 600 },
    { type: "question", quizId: "q-impro-92" },
    { type: "recap", points: [
      "Analyser, accompagner, planifier, trois prises : la méthode marche sur n'importe quelle grille.",
      "Explique trois de tes choix à voix haute : une cible, un silence, le sommet.",
      "Tonalité, grille, mélodie, solo : tu les trouves sans tab. La suite t'appartient.",
    ] },
  ],
  quiz: ["q-impro-91", "q-impro-92", "q-impro-93"],
};

export const quiz = [
  {id:"q-impro-91",courseId:"impro",lessonId:"impro-projet-final-01",lvl:3,q:"L'accompagnement passe de Do à Do mineur. Tu tiens un Mi sur les deux accords. Qu'entend-on sur le second ?",o:["Le même repos que sur le premier", "La fondamentale de l'accord", "Une septième majeure", "Un frottement avec sa tierce"],a:3,exp:"La tierce de Do mineur est Mi♭, un demi-ton plus bas. Descends d'une case au changement, et la couleur apparaît.",xp:40},
  {id:"q-impro-92",courseId:"impro",lessonId:"impro-projet-final-01",lvl:3,q:"Sur une grille en Sol majeur, tu as joué Mi♭ pendant l'accord de Do mineur. Quelle explication est juste ?",o:["C'est la quinte de Do mineur", "C'est la tierce, empruntée à Sol mineur", "C'est la sensible de Sol majeur", "C'est la tierce, prise dans Sol majeur"],a:1,exp:"Do mineur est le iv de Sol mineur : son Mi♭ n'existe pas dans Sol majeur. Savoir le dire, c'est pouvoir le refaire ailleurs.",xp:40},
  {id:"q-impro-93",courseId:"impro",lessonId:"impro-projet-final-01",lvl:3,q:"Demain, on te donne une grille inconnue. Quelle est la première chose que tu cherches ?",o:["L'accord où elle se repose", "La gamme qui a le plus de notes", "L'accord le plus difficile à jouer", "Le tempo le plus rapide possible"],a:0,exp:"La maison d'abord. Sans elle, tu ne peux dire ni quels accords sont étrangers, ni où finir ton solo.",xp:40},
];
