// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-relever-solo-01", level: 8,
  title: "Relever un solo court",
  duration: 12,
  gropiTip: "Commence par des solos lents de huit à douze mesures. Un seul, compris note par note, t'apprend davantage que dix joués à peu près.",
  cartes: [
    { type: "idee", titre: "La grille avant les notes", texte: [
      "Un solo se comprend sur ses accords. Trouve d'abord la grille, écris une case par mesure, puis relève les notes deux mesures à la fois.",
      "Dans chaque mesure, cherche en premier la note longue : c'est là que la phrase voulait aller.",
    ] },
    { type: "a-toi", titre: "Les quatre premières mesures",
      consigne: "Sous ce solo : La mineur, Fa, Do, Sol, une mesure chacun. Tout se joue autour de la position 1 de La. Chante, trouve les quatre notes longues, puis les autres. La réponse est sur la carte suivante.",
      bloc: { type: "ecoute", caption: "Mesures 1 à 4", data: { sons: [
      { titre: "Le solo, première moitié", sous: "Autant de fois que tu veux", audio: { type: "melodie", notes: ["C4", "D4", "E4", "D4", "C4", "A3", "C4", "D4", "E4", "D4", "C4", "B3"], durees: [1, 1, 2, 1, 1, 2, 1, 1, 2, 1, 1, 2] } },
    ] } },
      minuteur: 300 },
    { type: "idee", titre: "Quatre petites phrases", texte: [
      "Deux notes brèves, une longue, quatre fois. Les mesures 1 et 3 sont identiques : seul l'accord dessous a changé.",
      "Sur La mineur, Mi est la quinte. Sur Fa, La est la tierce. Sur Do, Mi devient la tierce. Sur Sol, Si aussi.",
    ], bloc: { type: "tab", caption: "Mesures 1 à 4 : La mineur, Fa, Do, Sol", text: "Tab — corde 3 : cases 5, 7 ; corde 2 : case 5 ; corde 3 : cases 7, 5 ; corde 4 : case 7 ; corde 3 : cases 5, 7 ; corde 2 : case 5 ; corde 3 : cases 7, 5, 4. Les notes : Do Ré Mi, puis Ré Do La, puis Do Ré Mi, puis Ré Do Si.", data: { lines: [
      "e|-------------|-------------|-------------|-------------|",
      "B|---------5---|-------------|---------5---|-------------|",
      "G|-5---7-------|-7---5-------|-5---7-------|-7---5---4---|",
      "D|-------------|---------7---|-------------|-------------|",
      "A|-------------|-------------|-------------|-------------|",
      "E|-------------|-------------|-------------|-------------|",
    ] } } },
    { type: "question", quizId: "q-impro-82" },
    { type: "a-toi", titre: "Les quatre dernières",
      consigne: "La grille devient La mineur, Fa, Sol, La mineur. Même méthode : les notes longues d'abord. La première est la plus haute du solo.",
      bloc: { type: "ecoute", caption: "Mesures 5 à 8", data: { sons: [
      { titre: "Le solo, seconde moitié", sous: "Autant de fois que tu veux", audio: { type: "melodie", notes: ["E4", "G4", "A4", "G4", "E4", "C4", "D4", "C4", "B3", "D4", "C4", "A3"], durees: [1, 1, 2, 1, 1, 2, 1, 1, 2, 1, 1, 2] } },
    ] } },
      minuteur: 300 },
    { type: "idee", titre: "Le solo raconte sa grille", texte: [
      "Le sommet arrive à la mesure 5, puis tout redescend jusqu'au La grave. Les deux dernières mesures partent des mêmes notes et changent seulement d'arrivée.",
      "Si en suspens sur Sol, La posé sur La mineur : c'est une question et sa réponse.",
    ], bloc: { type: "tab", caption: "Mesures 5 à 8 : La mineur, Fa, Sol, La mineur", text: "Tab — corde 2 : cases 5, 8 ; corde 1 : case 5 ; corde 2 : cases 8, 5 ; corde 3 : cases 5, 7, 5, 4, 7, 5 ; corde 4 : case 7. Les notes : Mi Sol La, puis Sol Mi Do, puis Ré Do Si, puis Ré Do La.", data: { lines: [
      "e|---------5---|-------------|-------------|-------------|",
      "B|-5---8-------|-8---5-------|-------------|-------------|",
      "G|-------------|---------5---|-7---5---4---|-7---5-------|",
      "D|-------------|-------------|-------------|---------7---|",
      "A|-------------|-------------|-------------|-------------|",
      "E|-------------|-------------|-------------|-------------|",
    ] } } },
    { type: "question", quizId: "q-impro-83" },
    { type: "a-toi", titre: "À ta façon",
      consigne: "Fais tourner les huit mesures, enregistrées ou en boucle. Joue le solo, puis garde sa forme, deux brèves et une longue, en changeant les notes. Vise une note de l'accord à chaque arrivée.",
      bloc: { type: "tab", caption: "Les huit arrivées, une par mesure", text: "Tab — corde 2 : case 5 ; corde 4 : case 7 ; corde 2 : case 5 ; corde 3 : case 4 ; corde 1 : case 5 ; corde 3 : cases 5, 4 ; corde 4 : case 7. Les notes : Mi La Mi Si, puis La Do Si La.", data: { lines: [
      "e|-----------------|-5---------------|",
      "B|-5-------5-------|-----------------|",
      "G|-------------4---|-----5---4-------|",
      "D|-----7-----------|-------------7---|",
      "A|-----------------|-----------------|",
      "E|-----------------|-----------------|",
    ] } },
      bpm: 70, minuteur: 180 },
    { type: "recap", points: [
      "La grille d'abord, puis les notes longues, puis le reste.",
      "Chaque arrivée se nomme par rapport à son accord : tierce, quinte, fondamentale.",
      "Un solo relevé te donne une forme, à remplir avec tes propres notes.",
    ] },
  ],
  quiz: ["q-impro-82", "q-impro-83", "q-impro-84"],
};

export const quiz = [
  {id:"q-impro-82",courseId:"impro",lessonId:"impro-relever-solo-01",lvl:3,q:"Dans un autre solo, une phrase se pose sur Fa# pendant un accord de Ré. Quelle note de l'accord est-ce ?",o:["Sa fondamentale", "Sa tierce majeure", "Sa quinte juste", "Sa septième mineure"],a:1,exp:"Ré, Fa#, La : Fa# est la tierce. C'est elle qui fait entendre que l'accord est majeur.",xp:40},
  {id:"q-impro-83",courseId:"impro",lessonId:"impro-relever-solo-01",lvl:3,q:"Une même phrase revient sur Do, puis sur La mineur, et sonne juste les deux fois. Elle finit sur Mi. Pourquoi ça marche ?",o:["Mi est la fondamentale des deux", "Mi n'appartient à aucun des deux", "Mi appartient aux deux accords", "Les deux accords ont la même basse"],a:2,exp:"Mi est la tierce de Do et la quinte de La mineur. Une note commune permet de répéter une idée pendant que l'harmonie bouge.",xp:40},
  {id:"q-impro-84",courseId:"impro",lessonId:"impro-relever-solo-01",lvl:3,q:"Dans un solo relevé, une note est étrangère à l'accord, et pourtant elle sonne bien. Que regardes-tu ?",o:["La note qui vient juste après", "La marque de la guitare", "La tonalité du morceau suivant", "Le nombre de notes de la phrase"],a:0,exp:"Une note étrangère prend son sens par sa résolution : si la suivante est une note de l'accord, un demi-ton plus loin, c'était une approche.",xp:40},
];
