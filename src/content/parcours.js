// Tocaí — content/parcours.js
// L'ORDRE DU PARCOURS, écrit à la main : paliers → unités → leçons.
//
// C'est la seule source de l'ordre d'apprentissage (store/pathEngine.js la
// lit ; l'ordre des fichiers dans cours/<module>/index.js ne compte plus que
// pour l'affichage par module). Objectif de bout en bout : maîtriser son
// manche, improviser, apprendre un morceau sans tablature — voir
// docs/parcours-cible.md, d'où viendront les prochaines leçons.
//
// ── Règles (contrôlées par test/parcours.test.mjs) ────────────────────────
//   • une leçon apparaît une fois et une seule ; son champ `level` est le
//     numéro de son palier (0 pour Premiers pas) ;
//   • une unité compte 2 à 8 leçons ;
//   • une leçon vient toujours après ses prérequis (table PREREQUIS) ;
//   • l'`id` d'une unité est DÉFINITIF : la progression des utilisateurs
//     (vérification, coffre) y est attachée. On peut renommer un titre,
//     ajouter une leçon ou une unité, jamais changer ni réutiliser un id.
//     (`palier-N…` et `debut-N` sont réservés à l'ancien découpage.)
//
// Ajouter une leçon ou une unité au milieu ne bloque personne : un joueur
// déjà plus loin n'est ni reverrouillé ni renvoyé en arrière (buildPath).
export const PARCOURS = [
  {
    palier: 0, titre: "Premiers pas",
    but: "Jouer une vraie chanson, sans rien savoir au départ.",
    unites: [
      { id: "p0-premiers-sons", titre: "Tes premiers sons",
        lecons: ["debut-c1-01", "debut-c1-02", "debut-c1-03", "debut-c1-05", "debut-c2-01", "debut-c2-02"] },
      { id: "p0-premiere-chanson", titre: "Ta première chanson",
        lecons: ["debut-c1-04", "debut-c2-03", "debut-c2-03b", "debut-c2-04", "debut-c2-05", "debut-c2-06", "debut-c2-07"] },
      { id: "p0-lire-une-tab", titre: "Lire une tab, puis t'en passer",
        lecons: ["debut-c3-01", "debut-c3-02", "debut-c3-03", "debut-c1-06", "debut-c3-04"] },
    ],
  },
  {
    palier: 1, titre: "Palier 1",
    but: "Comprendre ce que tu joues déjà.",
    unites: [
      { id: "p1-sous-tes-doigts", titre: "La musique sous tes doigts",
        lecons: ["rhy-c1-01", "harm-acc-01", "neck-c1-01", "scales-c1-01", "harm-c1-01", "rhy-c1-02", "scales-oreille-01"] },
    ],
  },
  {
    palier: 2, titre: "Palier 2",
    but: "Prendre tes repères sur le manche et improviser tes premières notes.",
    unites: [
      { id: "p2-reperes", titre: "Tes repères",
        lecons: ["rhy-c1-03", "neck-c1-02", "scales-c1-02", "neck-c1-03", "scales-c1-03"] },
      { id: "p2-notes-libres", titre: "Tes premières notes libres",
        lecons: ["rhy-routine-01", "neck-c2-01", "scales-c1-04", "impro-intro-01", "neck-air-01"] },
    ],
  },
  {
    palier: 3, titre: "Palier 3",
    but: "Lire le rythme et mesurer les distances entre les notes.",
    unites: [
      { id: "p3-rythme-ecrit", titre: "Le rythme écrit",
        lecons: ["rhy-c2-01", "rhy-c2-02", "rhy-c2-02b", "rhy-c4-01", "rhy-c2-04", "rhy-med-01"] },
      { id: "p3-distances", titre: "Les distances",
        lecons: ["scales-c1-05", "scales-c1-06", "harm-c1-02", "scales-oreille-02", "harm-oreille-01"] },
      { id: "p3-premiers-riffs", titre: "Tes premiers riffs",
        lecons: ["neck-c2-02", "harm-acc-02", "neck-pow-01", "impro-intro-02", "impro-oreille-01"] },
    ],
  },
  {
    palier: 4, titre: "Palier 4",
    but: "Connaître toutes les notes du manche et déplacer tes accords.",
    unites: [
      { id: "p4-tout-le-manche", titre: "Tout le manche",
        lecons: ["neck-c2-03", "neck-c2-04", "neck-c2-05", "neck-03", "rhy-med-02", "neck-defi-01", "impro-accord-01"] },
      { id: "p4-accompagner", titre: "Accompagner",
        lecons: ["rhy-c4-02", "rhy-nuances-01", "harm-sus-01", "rhy-chant-01"] },
      { id: "p4-barres", titre: "Les barrés, par étapes",
        lecons: ["harm-barre-01", "harm-acc-03", "harm-acc-04", "harm-barre-02", "harm-acc-05", "harm-barre-03"] },
    ],
  },
  {
    palier: 5, titre: "Palier 5",
    but: "Comprendre une tonalité : sa gamme, ses accords, ses chansons.",
    unites: [
      { id: "p5-gamme-majeure", titre: "Octaves et gamme majeure",
        lecons: ["neck-c3-01", "scales-c2-01", "scales-c2-02", "neck-c3-02", "neck-c3-03", "scales-c2-05"] },
      { id: "p5-tonalites", titre: "D'une tonalité à l'autre",
        lecons: ["scales-c2-03", "scales-majeure-02", "scales-tonalites-01", "scales-air-01", "impro-majeure-01", "scales-c2-04"] },
      { id: "p5-arrangements", titre: "Rythmes et arrangements",
        lecons: ["rhy-c3-01", "rhy-doigts-01", "rhy-mes-01", "harm-capo-01"] },
      { id: "p5-accords-gamme", titre: "Les accords d'une tonalité",
        lecons: ["harm-c2-01", "harm-c2-02", "harm-c5-01", "harm-c5-02", "harm-c6-02", "harm-c6-01", "harm-oreille-02"] },
    ],
  },
  {
    palier: 6, titre: "Palier 6",
    but: "Improviser un vrai solo de blues, partout sur le manche.",
    unites: [
      { id: "p6-penta-position-1", titre: "La pentatonique, position 1",
        lecons: ["rhy-c2-03", "scales-c3-01", "scales-c3-02", "impro-position-01", "impro-01", "scales-penta-tonalites-01"] },
      { id: "p6-faire-parler", titre: "Faire parler tes notes",
        lecons: ["rhy-tech-01", "rhy-tech-02", "rhy-tech-03", "rhy-tech-04", "impro-voix-01"] },
      { id: "p6-blues", titre: "Le blues",
        lecons: ["scales-c3-04", "rhy-c5-01", "impro-06", "impro-relever-lick-01", "impro-solo-blues-01"] },
      { id: "p6-toutes-positions", titre: "Sortir de la position 1",
        lecons: ["scales-c3-05", "scales-c3-06", "scales-c3-07", "scales-c3-03", "impro-une-corde-01", "impro-traverser-01"] },
      { id: "p6-groove", titre: "Groove et triades",
        lecons: ["rhy-c3-02", "rhy-c3-03", "rhy-c4-03", "harm-c2-03", "harm-c2-04"] },
    ],
  },
  {
    palier: 7, titre: "Palier 7",
    but: "Voir accord, arpège et gamme au même endroit du manche.",
    unites: [
      { id: "p7-cinq-zones", titre: "Un accord, cinq zones",
        lecons: ["neck-04", "neck-04b", "neck-caged-02", "scales-majeure-cinq-01", "impro-cinq-zones-01"] },
      { id: "p7-triades", titre: "Les triades partout",
        lecons: ["neck-05", "neck-05b", "neck-triades-01", "harm-triades-grille-01", "impro-triades-01"] },
      { id: "p7-septiemes", titre: "Les septièmes",
        lecons: ["harm-c3-01", "harm-c3-02", "harm-c3-02b", "harm-c3-03", "harm-c5-03", "harm-c3-04"] },
      { id: "p7-suivre-accords", titre: "Suivre les accords",
        lecons: ["harmony-03", "harmony-03b", "impro-02", "harm-c8-01", "impro-penta-accords-01"] },
      { id: "p7-sans-tab", titre: "Te passer de la tab",
        lecons: ["scales-c4-01", "rhy-doigts-02", "harm-tonalite-01", "harm-relever-grille-01", "impro-relever-chant-01"] },
    ],
  },
  {
    palier: 8, titre: "Palier 8",
    but: "Improviser sur de vraies grilles et apprendre un morceau par toi-même.",
    unites: [
      { id: "p8-modes-utiles", titre: "Les modes utiles",
        lecons: ["scales-c4-02", "scales-c4-03", "scales-c5-01", "scales-c5-06", "scales-c5-02", "scales-c5-05"] },
      { id: "p8-changements", titre: "Jouer les changements",
        lecons: ["harm-c6-03", "impro-03", "impro-03b", "impro-04", "impro-04b"] },
      { id: "p8-construire-solo", titre: "Construire un solo",
        lecons: ["impro-05", "impro-05b", "scales-3nps-01", "impro-chanter-01"] },
      { id: "p8-morceau", titre: "Autonome sur un morceau",
        lecons: ["impro-chanson-sans-tab-01", "impro-relever-solo-01", "rhy-jouer-ensemble-01", "harm-guitare-seule-01"] },
      { id: "p8-grooves", titre: "D'autres grooves",
        lecons: ["rhy-c5-02", "rhy-c5-03", "rhy-c5-04", "rhy-c6-01"] },
    ],
  },
  {
    palier: 9, titre: "Palier 9",
    but: "Élargir ton langage et trouver ta façon de jouer.",
    unites: [
      { id: "p9-couleurs-modales", titre: "Couleurs modales",
        lecons: ["scales-c5-03", "scales-c5-04", "harm-c6-04", "scales-c5-07", "scales-c6-01", "scales-c6-02"] },
      { id: "p9-accords-riches", titre: "Accords riches",
        lecons: ["harm-c4-01", "harm-c4-02", "impro-06b", "rhy-c5-05", "neck-06"] },
      { id: "p9-surprendre", titre: "Surprendre l'oreille",
        lecons: ["harm-c7-01", "harm-c7-02", "harm-c7-03", "scales-c6-03", "harm-analyser-grille-01"] },
      { id: "p9-ta-facon", titre: "Ta façon de jouer",
        lecons: ["rhy-c6-02", "harm-c8-02", "impro-trois-guitaristes-01", "impro-sans-app-01", "impro-projet-final-01"] },
    ],
  },
];

/** Palier (0 à 9) de chaque leçon du parcours. Les annexes n'y sont pas. */
export const PALIER_DE_LECON = new Map(
  PARCOURS.flatMap(p => p.unites.flatMap(u => u.lecons.map(id => [id, p.palier]))),
);

/**
 * Paliers où l'on peut démarrer après le test de placement, et bande de
 * paliers que chaque niveau de question vérifie : réussir la bande 1
 * (paliers 1-2) permet de commencer au palier 3, et ainsi de suite.
 */
export const DEPARTS = [1, 3, 5, 7];
export const bandeDePalier = (palier) => (palier >= 1 && palier <= 6 ? Math.ceil(palier / 2) : null);
