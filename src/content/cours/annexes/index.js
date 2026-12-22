// ═══════════════════════════════════════════════════════════════════════════
// ANNEXES — leçons pratiques facultatives
// ═══════════════════════════════════════════════════════════════════════════
// Hors progression : changer ses cordes, régler son ampli, écrire un premier
// morceau. Elles se lisent dans Outils › Guides, pas dans le Parcours.
// `facultatif: true` en fait une unité à part, toujours ouverte, sans
// vérification ni coffre, jamais proposée comme prochaine leçon
// (voir `estModuleAnnexe` dans src/store/pathEngine.js). Leurs questions
// (courseId "annexes", ids suffixés `-annexe`) n'entrent pas dans le test de
// placement. Les leçons n'ont pas de `level` (pas de palier) et portent
// `annexe: true`.
//
// Ordre des leçons = ordre de cette liste.
import * as cordes from "./annexes-cordes.js";
import * as ampli from "./annexes-ampli.js";
import * as morceau from "./annexes-morceau.js";

export const LECONS = [
  cordes,
  ampli,
  morceau,
];

export default {
  id: "annexes",
  title: "Annexes",
  icon: "📎",
  color: "#7A6F66",
  colorL: "#F1EEEA",
  desc: "Changer ses cordes, régler son ampli, écrire ton premier morceau",
  facultatif: true,
};
