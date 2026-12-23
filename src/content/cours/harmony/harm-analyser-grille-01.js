// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "harm-analyser-grille-01", level: 9,
  title: "Analyser une grille inconnue",
  duration: 12,
  gropiTip: "Fais-le sans guitare, dans les transports : une grille, un crayon, cinq minutes. Le jour où tu la joueras, tu ne la découvriras plus.",
  cartes: [
    { type: "idee", titre: "Quatre questions, un crayon", texte: [
      "On te tend une grille. Avant la première note, demande-toi : où est la maison ? Quels accords n'y habitent pas ? D'où viennent-ils ? Quelle note viser dans chacun ?",
      "Cinq minutes d'analyse valent mieux que dix tours à tâtonner.",
    ] },
    { type: "idee", titre: "Une grille pour s'entraîner", texte: [
      "| Do | La7 | Ré mineur | Sol7 |",
      "| Do | Fa | Fa mineur | Do |",
      "Écoute-la d'abord sans rien analyser. Repère seulement les deux moments où ton oreille se dit : tiens, on sort.",
    ], bloc: { type: "ecoute", caption: "Huit mesures, en deux moitiés", data: { sons: [
      { titre: "Mesures 1 à 4", sous: "Do, La 7, Ré mineur, Sol 7", audio: { type: "suite", accords: [["C3", "E3", "G3", "C4", "E4"], ["A2", "E3", "G3", "C#4", "E4"], ["D3", "A3", "D4", "F4"], ["G2", "B2", "D3", "G3", "B3", "F4"]] } },
      { titre: "Mesures 5 à 8", sous: "Do, Fa, Fa mineur, Do", audio: { type: "suite", accords: [["C3", "E3", "G3", "C4", "E4"], ["F2", "C3", "F3", "A3", "C4", "F4"], ["F2", "C3", "F3", "G#3", "C4", "F4"], ["C3", "E3", "G3", "C4", "E4"]] } },
    ] } } },
    { type: "idee", titre: "La maison et les intrus", texte: [
      "Elle commence et finit sur Do, et Sol7 y ramène : Do majeur.",
      "Entoure ce qui sort de la gamme. La7 contient un Do#. Fa mineur contient un La♭. Deux intrus, tous les autres habitent là.",
    ] },
    { type: "question", quizId: "q-harm-98" },
    { type: "idee", titre: "D'où viennent-ils ?", texte: [
      "Un accord 7 suivi d'un accord une quarte plus haut est sa dominante : La7 annonce Ré mineur.",
      "Un accord mineur là où tu attends du majeur est souvent un emprunt au mineur de même tonique.",
      "Et si tout un passage se repose ailleurs, la maison a déménagé : c'est une modulation.",
    ] },
    { type: "question", quizId: "q-harm-99" },
    { type: "idee", titre: "Une cible par accord", texte: [
      "Choisis une note par accord et relie-les au plus court. Sur un intrus, vise la note étrangère : elle annonce le changement à elle seule.",
      "Ici, Do# sur La7 et La♭ sur Fa mineur. Les quatre dernières cibles descendent alors presque sans saut : Mi, La, La♭, Sol.",
    ], bloc: { type: "tab", caption: "Une cible par mesure : Mi, Do#, Fa, Si, puis Mi, La, La♭, Sol", text: "Tab — corde 2 : case 5 ; corde 3 : case 6 ; corde 2 : case 6 ; corde 3 : case 4 ; corde 2 : case 5 ; corde 1 : cases 5, 4, 3. Les notes : Mi Do# Fa Si, puis Mi La La♭ Sol.", data: { lines: [
      "e|-----------------|-----5---4---3---|",
      "B|-5-------6-------|-5---------------|",
      "G|-----6-------4---|-----------------|",
      "D|-----------------|-----------------|",
      "A|-----------------|-----------------|",
      "E|-----------------|-----------------|",
    ] } } },
    { type: "a-toi", titre: "Les cibles, puis le chemin",
      consigne: "Enregistre la grille, une mesure par accord. Tour 1 : la cible seule, sur le temps 1. Tour 2 : deux notes avant chaque cible. Tour 3 : improvise, en gardant les deux notes étrangères.",
      bloc: { type: "tab", caption: "Do, La7, Ré mineur, Sol7, puis Do, Fa, Fa mineur, Do", text: "Tab — Do : x-3-2-0-1-0 ; La7 : x-0-2-0-2-0 ; Ré mineur : x-x-0-2-3-1 ; Sol7 : 3-2-0-0-0-1 ; Do : x-3-2-0-1-0 ; Fa : 1-3-3-2-1-1 ; Fa mineur : 1-3-3-1-1-1 ; Do : x-3-2-0-1-0, de la corde 6 à la corde 1.", data: { lines: [
      "e|-0---|-0---|-1---|-1---|-0---|-1---|-1---|-0---|",
      "B|-1---|-2---|-3---|-0---|-1---|-1---|-1---|-1---|",
      "G|-0---|-0---|-2---|-0---|-0---|-2---|-1---|-0---|",
      "D|-2---|-2---|-0---|-0---|-2---|-3---|-3---|-2---|",
      "A|-3---|-0---|-----|-2---|-3---|-3---|-3---|-3---|",
      "E|-----|-----|-----|-3---|-----|-1---|-1---|-----|",
    ] } },
      bpm: 70, minuteur: 240 },
    { type: "a-toi", titre: "Cinq minutes, une vraie grille",
      consigne: "Prends une grille que tu n'as jamais jouée. Réponds aux quatre questions par écrit, sans guitare. Puis joue-la, et improvise trois tours.",
      minuteur: 300 },
    { type: "recap", points: [
      "Maison, intrus, origine, cibles : quatre questions avant de jouer.",
      "Un accord 7 annonce souvent l'accord une quarte plus haut ; un mineur inattendu est souvent un emprunt.",
      "Sur un intrus, vise la note étrangère.",
    ] },
  ],
  quiz: ["q-harm-98", "q-harm-99", "q-harm-100"],
};

export const quiz = [
  {id:"q-harm-98",courseId:"harmony",lessonId:"harm-analyser-grille-01",lvl:3,q:"Une grille en Sol majeur : Sol, Mi7, La mineur, Ré7. Quel accord entoures-tu ?",o:["Sol", "Mi7", "La mineur", "Ré7"],a:1,exp:"Mi7 contient Sol#, qui n'est pas dans Sol majeur. C'est la dominante de La mineur, l'accord qui suit.",xp:40},
  {id:"q-harm-99",courseId:"harmony",lessonId:"harm-analyser-grille-01",lvl:3,q:"En Ré majeur, tu lis : Ré, Sol, Sol mineur, Ré. D'où vient Sol mineur ?",o:["De Ré mineur", "De La majeur", "De Si mineur", "De Sol majeur"],a:0,exp:"C'est le iv de Ré mineur, le mineur de même tonique. Son Si♭ remplace le Si de Ré majeur.",xp:40},
  {id:"q-harm-100",courseId:"harmony",lessonId:"harm-analyser-grille-01",lvl:3,q:"Une chanson en Do passe quatre mesures sur Mi♭, La♭, Si♭7, Mi♭, puis revient. De quoi s'agit-il ?",o:["D'un accord emprunté", "D'une dominante secondaire", "D'une substitution tritonique", "D'une modulation"],a:3,exp:"I, IV, V7, I en Mi♭ : tout le passage se repose sur Mi♭. La maison a changé, ce n'est plus un accord isolé.",xp:40},
];
