// Tocaí — morceaux/accords.js
// Formes d'accords ouverts utilisées par les morceaux, au format attendu
// par ChordDiagram (diagrams.jsx) : frets[0] = corde 6 (Mi grave) …
// frets[5] = corde 1 (Mi aigu), -1 = corde non jouée, 0 = à vide.
// Le test test/morceaux.test.mjs vérifie que chaque note des morceaux
// « accords » appartient bien à la forme de l'accord de sa mesure.
// La clé est le nom affiché : les accords s'écrivent en lettres.

export const FORMES_ACCORDS = {
  C:  { frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
  Am: { frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
  D:  { frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2] },
  // Petite forme de F : un mini-barré sur les deux cordes aiguës, sans grand barré.
  F:  { frets: [-1, -1, 3, 2, 1, 1], fingers: [0, 0, 3, 2, 1, 1], barre: { fret: 1, from: 4, to: 5 } },
  E:  { frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0] },
  G:  { frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3] },
  Em: { frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0] },
  // Le premier barré qu'on croise en chanson : forme de Am, case 2.
  Bm: { frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 2, from: 1, to: 5 } },
  A:  { frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0] },
  Dm: { frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1] },
  // Septièmes ouvertes (blues, bossa).
  E7:  { frets: [0, 2, 0, 1, 0, 0],   fingers: [0, 2, 0, 1, 0, 0] },
  A7:  { frets: [-1, 0, 2, 0, 2, 0],  fingers: [0, 0, 2, 0, 3, 0] },
  B7:  { frets: [-1, 2, 1, 2, 0, 2],  fingers: [0, 2, 1, 3, 0, 4] },
  D7:  { frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3] },
  // Am7 avec la corde 6 à vide : le pouce alterne La (corde 5) et Mi (corde 6).
  Am7: { frets: [0, 0, 2, 0, 1, 0],   fingers: [0, 0, 2, 0, 1, 0] },
};
