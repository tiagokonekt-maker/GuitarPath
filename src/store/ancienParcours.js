// Tocaí — store/ancienParcours.js
// Instantané FIGÉ du contenu tel que l'app le découpait jusqu'au 22/12/2026
// (paliers découpés et entrelacés automatiquement, unités `palier-N-M` et
// `debut-N`). Ne pas mettre à jour : il ne sert qu'à relire la progression
// acquise sous cet ancien découpage (store/pathEngine.js, « Reprise de
// l'ancien parcours ») et aux tests de compatibilité.
//
// Par module : [identifiant de leçon, palier d'alors], dans l'ordre d'alors.
// Pour `debut`, le nombre est le numéro d'unité (1 à 3).
const MODULES = {
  debut: [
    ["debut-c1-01", 1], ["debut-c1-02", 1], ["debut-c1-03", 1], ["debut-c1-04", 1],
    ["debut-c1-05", 1], ["debut-c1-06", 1], ["debut-c2-01", 2], ["debut-c2-02", 2],
    ["debut-c2-03", 2], ["debut-c2-04", 2], ["debut-c2-05", 2], ["debut-c2-06", 2],
    ["debut-c3-01", 3], ["debut-c3-02", 3], ["debut-c3-03", 3],
  ],
  neck: [
    ["neck-03", 4], ["neck-04", 7], ["neck-05", 7], ["neck-06", 9],
    ["neck-c1-01", 1], ["neck-c1-02", 2], ["neck-c1-03", 3], ["neck-c2-01", 3],
    ["neck-c2-02", 3], ["neck-pow-01", 3], ["neck-c2-03", 4], ["neck-c2-04", 4],
    ["neck-c2-05", 4], ["neck-c3-01", 5], ["neck-c3-02", 5], ["neck-c3-03", 5],
  ],
  scales: [
    ["scales-c1-01", 1], ["scales-c1-02", 2], ["scales-c1-03", 2], ["scales-c1-04", 3],
    ["scales-c1-05", 3], ["scales-c1-06", 3], ["scales-c2-01", 5], ["scales-c2-02", 5],
    ["scales-c2-03", 5], ["scales-c2-04", 6], ["scales-c2-05", 5], ["scales-c3-01", 6],
    ["scales-c3-02", 6], ["scales-c3-03", 6], ["scales-c3-04", 6], ["scales-c3-05", 6],
    ["scales-c3-06", 6], ["scales-c3-07", 6], ["scales-c4-01", 7], ["scales-c4-02", 8],
    ["scales-c4-03", 8], ["scales-c5-01", 8], ["scales-c5-02", 8], ["scales-c5-03", 8],
    ["scales-c5-04", 8], ["scales-c5-05", 8], ["scales-c5-06", 8], ["scales-c5-07", 8],
    ["scales-3nps-01", 8], ["scales-c6-01", 9], ["scales-c6-02", 9], ["scales-c6-03", 9],
  ],
  harmony: [
    ["harm-c1-01", 1], ["harm-c1-02", 2], ["harm-acc-01", 2], ["harm-acc-02", 3],
    ["harm-acc-03", 4], ["harm-acc-04", 4], ["harm-acc-05", 4], ["harm-c2-01", 5],
    ["harm-c2-02", 5], ["harm-c2-03", 6], ["harm-c2-04", 6], ["harm-c3-01", 7],
    ["harm-c3-02", 7], ["harmony-03", 7], ["harm-c3-03", 7], ["harm-c3-04", 8],
    ["harm-c4-01", 9], ["harm-c4-02", 9], ["harm-c5-01", 7], ["harm-c5-02", 7],
    ["harm-c5-03", 8], ["harm-c6-01", 5], ["harm-capo-01", 5], ["harm-c6-02", 7],
    ["harm-c6-03", 8], ["harm-c6-04", 8], ["harm-c7-01", 9], ["harm-c7-02", 9],
    ["harm-c7-03", 9], ["harm-c8-01", 7], ["harm-c8-02", 9],
  ],
  rhythm: [
    ["rhy-c1-01", 1], ["rhy-c1-02", 2], ["rhy-c1-03", 2], ["rhy-routine-01", 2],
    ["rhy-c2-01", 3], ["rhy-c2-02", 4], ["rhy-c2-03", 6], ["rhy-c2-04", 4],
    ["rhy-c3-01", 5], ["rhy-doigts-01", 5], ["rhy-mes-01", 5], ["rhy-doigts-02", 7],
    ["rhy-c3-02", 6], ["rhy-c3-03", 6], ["rhy-tech-01", 6], ["rhy-tech-02", 6],
    ["rhy-c4-01", 3], ["rhy-med-01", 3], ["rhy-c4-02", 4], ["rhy-med-02", 4],
    ["rhy-c4-03", 6], ["rhy-tech-03", 6], ["rhy-tech-04", 6], ["rhy-c5-01", 6],
    ["rhy-c5-02", 8], ["rhy-c5-03", 8], ["rhy-c5-04", 9], ["rhy-c5-05", 9],
    ["rhy-c6-01", 9], ["rhy-c6-02", 9],
  ],
  impro: [
    ["impro-intro-01", 2], ["impro-intro-02", 4], ["impro-01", 6], ["impro-02", 7],
    ["impro-03", 8], ["impro-03b", 8], ["impro-04", 9], ["impro-04b", 9],
    ["impro-05", 9], ["impro-05b", 9], ["impro-06", 8], ["impro-06b", 8],
  ],
};

/** Les anciens modules, sous la forme attendue par buildUnits. */
export const ANCIENS_COURS = Object.entries(MODULES).map(([id, lecons]) => ({
  id, title: id, ...(id === "debut" ? { prelude: true } : null),
  lessons: lecons.map(([lid, n]) => (id === "debut" ? { id: lid, level: 0, unite: n } : { id: lid, level: n })),
}));
