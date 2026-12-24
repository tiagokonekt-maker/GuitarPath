// GuitarPath — store/badges.js
// Système de badges, conditions de déverrouillage

import { LIGHT } from "../design/tokens.js";
import { masteryStats } from "./mastery.js";
import { GRADES } from "./grades.js";
import { niveauFamille, idQuestion } from "./generateurs.js";

const buildBadgeTints = (C) => ({
  primary: { bg: C.primaryL, border: C.primaryBorder, icon: C.primary, text: C.primaryD },
  green:   { bg: C.greenL,   border: C.greenBorder,   icon: C.green,   text: C.greenD },
  amber:   { bg: C.amberL,   border: C.amberBorder,   icon: C.amber,   text: C.amberD },
  coral:   { bg: C.coralL,   border: C.coralBorder,   icon: C.coral,   text: C.coralD },
  pink:    { bg: C.pinkL,    border: "#EFC4D5",        icon: C.pink,    text: "#85304E" },
  blue:    { bg: C.blueL,    border: C.blueBorder,     icon: C.blue,    text: C.blueD },
});
const buildBadgeRarities = (C) => ({
  commun:    { label: "commun",   bg: "#E5E3DC", fg: "#5F5E5A" },
  rare:      { label: "rare",     bg: "#D8D3F6", fg: C.primaryD },
  epique:    { label: "épique",   bg: C.coralBorder, fg: C.coralD },
  legend:    { label: "légend.",  bg: C.primary, fg: "#FFFFFF" },
});

// Alias legacy (light) — pour compatibilité
const BADGE_TINTS = buildBadgeTints(LIGHT);
const BADGE_RARITIES = buildBadgeRarities(LIGHT);

const skillMastery = (state, content, courseId) => {
  const exs = content.exercises.filter(e => e.mod === courseId);
  const qzs = content.quiz.filter(q => q.courseId === courseId);
  if (exs.length === 0 && qzs.length === 0) return 0;
  const exDone = exs.length > 0 ? exs.filter(e => state.completedExercises[e.id]).length / exs.length : null;
  const qzOk = qzs.length > 0 ? qzs.filter(q => state.quizResults[q.id]?.correct).length / qzs.length : null;
  // Pondération 60/40 quand exercices ET quiz existent ; sinon on s'appuie
  // entièrement sur celui qui existe — évite qu'un module sans quiz (Impro)
  // plafonne structurellement à 60% même à 100% des exercices complétés.
  if (exDone !== null && qzOk !== null) return Math.round((exDone * 0.6 + qzOk * 0.4) * 100);
  return Math.round((exDone ?? qzOk) * 100);
};
// Le module d'initiation « Premiers pas » (debut) est facultatif pour qui joue
// déjà : il ne compte pas dans « 5 modules finis », sinon un joueur confirmé
// devrait refaire « tenir sa guitare » pour obtenir le badge.
const estModuleInitiation = (c) => !!c.prelude || c.id === "debut";
const debutTermine = (state, content) => {
  const c = content.courses.find(estModuleInitiation);
  return !!c && c.lessons.length > 0 && c.lessons.every(l => state.completedLessons[l.id]);
};
// Les Annexes (module `facultatif`) ne comptent pas non plus.
const allModulesMastered = (state, content) =>
  content.courses.filter(c => !estModuleInitiation(c) && !c.facultatif).every(c => {
    const total = c.lessons.length;
    const done = c.lessons.filter(l => state.completedLessons[l.id]).length;
    return total > 0 && done === total;
  });
const perfectQuizCount = (state) =>
  Object.values(state.quizResults).filter(r => r.correct && r.attempts === 1).length;

// Un badge par grade, généré depuis grades.js — le seuil et le libellé ne
// vivent qu'à un seul endroit (grades.js), pas dupliqués ici.
const GRADE_BADGES = GRADES.map(g => ({
  id: `grade_${g.id}`,
  cat: "Grade",
  tint: g.tint,
  rarity: g.rarity,
  icon: g.icon,
  label: g.label,
  cond: s => s.level >= g.minLevel,
}));

const BADGES = [
  // ── Premiers pas
  { id: "first_lesson",   cat: "Premiers pas", tint: "primary", rarity: "commun", icon: "ti-flag",          label: "Première leçon",   cond: s => Object.keys(s.completedLessons).length >= 1 },
  { id: "first_exercise", cat: "Premiers pas", tint: "green",   rarity: "commun", icon: "ti-guitar-pick",   label: "Premier exercice", cond: s => Object.keys(s.completedExercises).length >= 1 },
  { id: "first_quiz",     cat: "Premiers pas", tint: "amber",   rarity: "commun", icon: "ti-help-circle",   label: "Premier quiz",     cond: s => Object.keys(s.quizResults).length >= 1 },
  { id: "debut_done",     cat: "Premiers pas", tint: "blue",    rarity: "commun", icon: "ti-guitar-pick",   label: "Premiers pas franchis", cond: (s, ctx) => debutTermine(s, ctx) },

  // ── Jours de pratique (au total : un jour manqué n'enlève rien)
  { id: "streak_3",  cat: "Jours de pratique", tint: "amber", rarity: "commun", icon: "ti-flame", label: "3 jours",  cond: s => s.joursPratique >= 3 },
  { id: "streak_7",  cat: "Jours de pratique", tint: "coral", rarity: "rare",   icon: "ti-flame", label: "7 jours",  cond: s => s.joursPratique >= 7 },
  { id: "streak_30", cat: "Jours de pratique", tint: "coral", rarity: "epique", icon: "ti-flame", label: "30 jours", cond: s => s.joursPratique >= 30 },

  // ── Expérience
  { id: "xp_500",  cat: "Expérience", tint: "primary", rarity: "commun", icon: "ti-star",   label: "500 XP",   cond: s => s.xp >= 500 },
  { id: "xp_2000", cat: "Expérience", tint: "primary", rarity: "rare",   icon: "ti-bolt",   label: "2 000 XP", cond: s => s.xp >= 2000 },
  { id: "xp_5000", cat: "Expérience", tint: "primary", rarity: "legend", icon: "ti-trophy", label: "5 000 XP", cond: s => s.xp >= 5000 },

  // ── Maîtrise exercices
  { id: "ex_10",  cat: "Maîtrise", tint: "green", rarity: "commun", icon: "ti-circle-check",  label: "10 exercices",  cond: s => Object.keys(s.completedExercises).length >= 10 },
  { id: "ex_25",  cat: "Maîtrise", tint: "green", rarity: "rare",   icon: "ti-target-arrow",  label: "25 exercices",  cond: s => Object.keys(s.completedExercises).length >= 25 },
  // « 100 exercices » était impossible : l'app n'en compte que 36. On
  // récompense désormais le fait de TOUS les avoir faits, quel que soit leur nombre.
  { id: "ex_all", cat: "Maîtrise", tint: "green", rarity: "legend", icon: "ti-medal",         label: "Tous les exercices", cond: (s, ctx) => ctx.exercises.length > 0 && ctx.exercises.every(e => s.completedExercises[e.id]) },

  // ── Skill (par module)
  { id: "skill_neck",    cat: "Skill", tint: "amber",   rarity: "rare", icon: "ti-map-2",   label: "Manche maîtrisé",   cond: (s, ctx) => skillMastery(s, ctx, "neck")    >= 80 },
  { id: "skill_scales",  cat: "Skill", tint: "green",   rarity: "rare", icon: "ti-music",   label: "Gammes maîtrisées", cond: (s, ctx) => skillMastery(s, ctx, "scales")  >= 80 },
  { id: "skill_harmony", cat: "Skill", tint: "primary", rarity: "rare", icon: "ti-stack-2", label: "Harmonie pro",       cond: (s, ctx) => skillMastery(s, ctx, "harmony") >= 80 },
  { id: "skill_rhythm",  cat: "Skill", tint: "blue",    rarity: "rare", icon: "ti-metronome", label: "Rythme solide",    cond: (s, ctx) => skillMastery(s, ctx, "rhythm")  >= 80 },
  { id: "skill_impro",   cat: "Skill", tint: "pink",    rarity: "rare", icon: "ti-wand",    label: "Improvisateur",     cond: (s, ctx) => skillMastery(s, ctx, "impro")   >= 80 },

  // ── Quiz
  { id: "quiz_perfect", cat: "Quiz", tint: "amber", rarity: "commun", icon: "ti-circle-check", label: "Quiz parfait",      cond: s => perfectQuizCount(s) >= 1 },
  { id: "quiz_50",      cat: "Quiz", tint: "amber", rarity: "rare",   icon: "ti-target-arrow", label: "50 quiz réussis",   cond: s => Object.values(s.quizResults).filter(r => r.correct).length >= 50 },
  { id: "quiz_100",     cat: "Quiz", tint: "amber", rarity: "epique", icon: "ti-crown",        label: "100 quiz réussis",  cond: s => Object.values(s.quizResults).filter(r => r.correct).length >= 100 },

  // ── Leçons
  { id: "lessons_25", cat: "Leçons", tint: "primary", rarity: "commun", icon: "ti-book-2",      label: "25 leçons", cond: s => Object.keys(s.completedLessons).length >= 25 },
  { id: "lessons_50", cat: "Leçons", tint: "primary", rarity: "rare",   icon: "ti-books",       label: "50 leçons", cond: s => Object.keys(s.completedLessons).length >= 50 },

  // ── Pratique
  { id: "practice_10",   cat: "Pratique", tint: "coral", rarity: "rare",   icon: "ti-dice-5",   label: "10 défis libres",   cond: s => (s.practiceLibre?.count || 0) >= 10 },
  { id: "daily_30",      cat: "Pratique", tint: "coral", rarity: "epique", icon: "ti-bolt",     label: "30 défis du jour",  cond: s => (s.dailyChallengeCount || 0) >= 30 },
  { id: "all_modules",   cat: "Pratique", tint: "green", rarity: "legend", icon: "ti-mountain", label: "5 modules finis",   cond: (s, ctx) => allModulesMastered(s, ctx) },

  // ── Régularité
  { id: "full_week", cat: "Régularité", tint: "pink", rarity: "rare", icon: "ti-calendar-check", label: "Semaine pleine", cond: s => (s.semaine?.jours || []).length >= 7 },

  // ── Maîtrise (paliers) ──────────────────────────────────────────────────
  // Le palier « ancré » ne s'obtient qu'en revenant sur une leçon plusieurs
  // fois sur plusieurs semaines : c'est le seul indicateur de l'app qu'on ne
  // peut pas obtenir en une soirée. Sans badge dédié, cet effort resterait
  // invisible — noyé dans le total d'XP, indiscernable d'une leçon lue une
  // seule fois.
  { id: "anchor_1",   cat: "Maîtrise", tint: "green", rarity: "commun", icon: "ti-anchor",  label: "Premier ancrage",  cond: (s, ctx) => anchoredCount(s, ctx) >= 1 },
  { id: "anchor_10",  cat: "Maîtrise", tint: "green", rarity: "rare",   icon: "ti-anchor",  label: "10 leçons ancrées", cond: (s, ctx) => anchoredCount(s, ctx) >= 10 },
  { id: "anchor_30",  cat: "Maîtrise", tint: "green", rarity: "epique", icon: "ti-anchor",  label: "30 leçons ancrées", cond: (s, ctx) => anchoredCount(s, ctx) >= 30 },

  // ── Compétences ─────────────────────────────────────────────────────────
  // Fondées sur les compétences générées (store/generateurs.js) : chacune a
  // 3 niveaux, gagnés par des réussites répétées en révision, et perdus d'un
  // cran après une erreur. Le niveau 3 ne s'obtient donc qu'en maîtrisant
  // réellement la compétence — et jamais avant sa leçon, puisque la
  // compétence n'existe pas tant que la leçon n'est pas faite.
  { id: "comp_first",   cat: "Compétences", tint: "primary", rarity: "rare",   icon: "ti-target-arrow", label: "Première compétence au niveau 3", cond: s => competencesAuMax(s) >= 1 },
  { id: "comp_10",      cat: "Compétences", tint: "primary", rarity: "epique", icon: "ti-sparkles",     label: "10 compétences au niveau 3",      cond: s => competencesAuMax(s) >= 10 },
  { id: "comp_manche",  cat: "Compétences", tint: "amber",   rarity: "epique", icon: "ti-map-2",        label: "Manche cartographié",             cond: s => toutesAuMax(s, ["notes-corde-6", "notes-corde-5", "notes-corde-4", "notes-corde-3", "notes-corde-2", "notes-corde-1"]) },
  { id: "comp_oreille", cat: "Compétences", tint: "green",   rarity: "epique", icon: "ti-ear",          label: "Oreille affûtée",                 cond: s => toutesAuMax(s, ["oreille-hauteur", "oreille-intervalles", "oreille-accords"]) },
  { id: "comp_accords", cat: "Compétences", tint: "coral",   rarity: "epique", icon: "ti-stack-2",      label: "Bâtisseur d'accords",             cond: s => toutesAuMax(s, ["triades", "accords-7", "guide-tones"]) },

  // ── Jam Session ─────────────────────────────────────────────────────────
  // Du jeu réel, guitare en main : une séance ne compte qu'après 3 minutes
  // de jeu (décompte exclu), et le temps total ne tourne que pendant la lecture.
  { id: "jam_1",   cat: "Improviser", tint: "pink", rarity: "commun", icon: "ti-music-plus",   label: "Première impro",          cond: s => (s.jam?.seances || 0) >= 1 },
  { id: "jam_10",  cat: "Improviser", tint: "pink", rarity: "rare",   icon: "ti-music-plus",   label: "10 impros",               cond: s => (s.jam?.seances || 0) >= 10 },
  { id: "jam_5h",  cat: "Improviser", tint: "pink", rarity: "epique", icon: "ti-clock",        label: "5 heures d'impro",       cond: s => (s.jam?.secondes || 0) >= 5 * 3600 },
  { id: "jam_c10", cat: "Improviser", tint: "amber", rarity: "rare",  icon: "ti-target-arrow", label: "10 contraintes tenues", cond: s => (s.jam?.contraintes || 0) >= 10 },
  { id: "jam_c50", cat: "Improviser", tint: "amber", rarity: "epique", icon: "ti-trophy",      label: "50 contraintes tenues", cond: s => (s.jam?.contraintes || 0) >= 50 },

  // ── Grade (généré depuis grades.js)
  ...GRADE_BADGES,
];

// Pourquoi le badge a été obtenu, au passé (vue trophée de Progrès). Tiré
// de `cond` : à garder d'accord avec elle. Les grades sont générés plus bas.
const RAISONS = {
  first_lesson:   "Tu as terminé ta toute première leçon.",
  first_exercise: "Tu as fait ton premier exercice, guitare en main.",
  first_quiz:     "Tu as répondu à ta première question de quiz.",
  debut_done:     "Tu as terminé toutes les leçons de Premiers pas.",
  streak_3:  "Tu as pratiqué 3 jours.",
  streak_7:  "Tu as pratiqué 7 jours en tout.",
  streak_30: "Tu as pratiqué 30 jours en tout.",
  xp_500:  "Tu as cumulé 500 XP.",
  xp_2000: "Tu as cumulé 2 000 XP.",
  xp_5000: "Tu as cumulé 5 000 XP.",
  ex_10:  "Tu as terminé 10 exercices différents.",
  ex_25:  "Tu as terminé 25 exercices différents.",
  ex_all: "Tu as terminé tous les exercices de l'app.",
  skill_neck:    "Tu as atteint 80 % de maîtrise du module Manche (exercices et quiz).",
  skill_scales:  "Tu as atteint 80 % de maîtrise du module Gammes & modes (exercices et quiz).",
  skill_harmony: "Tu as atteint 80 % de maîtrise du module Harmonie (exercices et quiz).",
  skill_rhythm:  "Tu as atteint 80 % de maîtrise du module Rythme (exercices et quiz).",
  skill_impro:   "Tu as atteint 80 % de maîtrise du module Improvisation.",
  quiz_perfect: "Tu as trouvé une réponse de quiz du premier coup.",
  quiz_50:      "Tu as réussi 50 questions de quiz.",
  quiz_100:     "Tu as réussi 100 questions de quiz.",
  lessons_25: "Tu as terminé 25 leçons.",
  lessons_50: "Tu as terminé 50 leçons.",
  practice_10: "Tu as relevé 10 défis libres.",
  daily_30:    "Tu as relevé 30 défis du jour.",
  all_modules: "Tu as terminé toutes les leçons des 5 grands modules.",
  full_week: "Tu as pratiqué tous les jours d'une même semaine.",
  anchor_1:  "Tu as ancré ta première leçon en y revenant sur plusieurs semaines.",
  anchor_10: "Tu as ancré 10 leçons en y revenant sur plusieurs semaines.",
  anchor_30: "Tu as ancré 30 leçons en y revenant sur plusieurs semaines.",
  comp_first:   "Tu as mené une compétence au niveau 3 en révision.",
  comp_10:      "Tu as mené 10 compétences au niveau 3 en révision.",
  comp_manche:  "Tu connais les notes des 6 cordes au niveau 3.",
  comp_oreille: "Hauteur, intervalles et accords à l'oreille : tout est au niveau 3.",
  comp_accords: "Triades, accords de septième et notes guides : tout est au niveau 3.",
  jam_1:   "Tu as improvisé ta première séance (3 minutes au moins).",
  jam_10:  "Tu as joué 10 séances d'impro.",
  jam_5h:  "Tu as cumulé 5 heures de jeu dans Improviser.",
  jam_c10: "Tu as tenu 10 contraintes dans Improviser.",
  jam_c50: "Tu as tenu 50 contraintes dans Improviser.",
};

/** Raison du déblocage d'un badge, ou null. */
const raisonBadge = (b) => b.cat === "Grade"
  ? `Tu as atteint le niveau ${GRADES.find(g => `grade_${g.id}` === b.id)?.minLevel ?? "?"}.`
  : (RAISONS[b.id] ?? null);

// Compétences générées au niveau 3 (niveau maximal).
const auMax = (s, familleId) => {
  const h = s.reviewHistory?.[idQuestion(familleId)];
  return !!h && niveauFamille(h) === 3;
};
const competencesAuMax = (s) =>
  Object.keys(s.reviewHistory || {}).filter(k => k.startsWith("gen:") && niveauFamille(s.reviewHistory[k]) === 3).length;
const toutesAuMax = (s, familles) => familles.every(f => auMax(s, f));

// Mise en cache légère : `anchoredCount` peut être appelée plusieurs fois par
// cycle de calcul de badges (trois seuils la consultent) ; on ne recalcule
// qu'une fois par état de progression distinct, `masteryStats` parcourant les
// leçons et toutes leurs questions.
let _cacheEtat = null, _cacheValeur = 0;

function anchoredCount(state, content) {
  if (state === _cacheEtat) return _cacheValeur;
  _cacheEtat = state;
  _cacheValeur = masteryStats(content, state).ancrees;
  return _cacheValeur;
}

const computeNewBadges = (state, content) => {
  return BADGES
    .filter(b => !state.unlockedBadges.includes(b.id))
    .filter(b => {
      try { return b.cond(state, content); } catch { return false; }
    })
    .map(b => b.id);
};

// ═══════════════════════════════════════════════════════════════════════════
// REDUCER
// ═══════════════════════════════════════════════════════════════════════════

export { buildBadgeTints, buildBadgeRarities, BADGE_TINTS, BADGE_RARITIES, BADGES, computeNewBadges, skillMastery, raisonBadge };
