// Tocaí — store/autoEvaluation.js
// Exercices guitare en main : « propre », « presque » ou « à revoir », et la
// date à laquelle l'exercice revient. Logique pure, sans écran.
//
// Avant, cocher toutes les étapes comptait toujours comme une réussite, et la
// date calculée n'était lue nulle part : un exercice terminé ne revenait jamais.
//
// Les intervalles sont ceux d'un GESTE, plus courts à remonter que ceux d'une
// question de quiz (reviewEngine.js) :
//   propre    4 jours, puis de plus en plus loin
//   presque   2 jours, ou un peu plus tôt que la dernière fois
//   à revoir  demain
// Ces durées sont des réglages raisonnables, pas des valeurs démontrées.
import { QUALITY, EASE_MIN, EASE_MAX, EASE_START, INTERVAL_MAX } from "./reviewEngine.js";
import { todayStr, daysAgoStr, daysBetween } from "./dates.js";

/** Les trois réponses, de la plus sûre à la moins sûre. */
export const CHOIX = [
  { id: QUALITY.GOOD,  titre: "Propre",   detail: "Je le refais sans hésiter" },
  { id: QUALITY.HARD,  titre: "Presque",  detail: "Ça passe, avec des accrocs" },
  { id: QUALITY.AGAIN, titre: "À revoir", detail: "Pas encore en place" },
];

const DELTA_AISANCE = { good: +0.05, hard: -0.15, again: -0.30 };
const borner = (v, min, max) => Math.max(min, Math.min(max, v));
const midi = (jour) => new Date(`${jour}T12:00:00`);

/** Nombre de jours avant le prochain passage, selon la réponse. */
export function prochainIntervalle(prev, choix, today = todayStr()) {
  if (choix === QUALITY.AGAIN) return 1;
  const avant = prev?.interval || 0;
  if (choix === QUALITY.HARD) return Math.max(2, Math.round(avant * 0.6));
  // Refait avant la date (ou deux fois le même jour) : seul le temps vraiment
  // passé compte, sinon enchaîner les passages repousserait la date sans preuve.
  const passes = borner(daysBetween(prev?.lastSeen, today) ?? 0, 0, avant);
  const aisance = borner(prev?.ease ?? EASE_START, EASE_MIN, EASE_MAX);
  return Math.min(INTERVAL_MAX, Math.max(4, avant, Math.round(passes * aisance)));
}

/** Historique mis à jour après une réponse (même format que le quiz). */
export function noterExercice(history, id, choix, today = todayStr()) {
  const prev = history?.[id];
  const ok = choix !== QUALITY.AGAIN;
  const interval = prochainIntervalle(prev, choix, today);
  return {
    ...history,
    [id]: {
      attempts: (prev?.attempts || 0) + 1,
      successes: (prev?.successes || 0) + (ok ? 1 : 0),
      streak: ok ? (prev?.streak || 0) + 1 : 0,
      lastSeen: today,
      ease: borner((prev?.ease ?? EASE_START) + (DELTA_AISANCE[choix] ?? 0), EASE_MIN, EASE_MAX),
      interval,
      due: daysAgoStr(-interval, midi(today)),
      quality: choix,
    },
  };
}

/** Exercice sur le manche : l'app connaît le résultat, elle ne pose pas la question. */
export function choixSelonScore(reussies, total) {
  const part = total > 0 ? reussies / total : 0;
  return part >= 1 ? QUALITY.GOOD : part >= 0.7 ? QUALITY.HARD : QUALITY.AGAIN;
}

/**
 * Prochain passage d'un exercice, ou null s'il n'a pas de date.
 * `jours` : 0 ou moins quand il est à reprendre.
 */
export function prochainPassage(history, id, today = todayStr()) {
  const h = history?.[id];
  const date = h?.due || (h?.lastSeen ? daysAgoStr(-(h.interval || 0), midi(h.lastSeen)) : null);
  if (!date) return null;
  const jours = daysBetween(today, date);
  return jours == null ? null : { date, jours, du: jours <= 0 };
}

/** « demain », « dans 4 jours », « dans 3 semaines », « dans 2 mois ». */
export function dansCombien(jours) {
  if (jours <= 0) return "aujourd'hui";
  if (jours === 1) return "demain";
  if (jours < 14) return `dans ${jours} jours`;
  if (jours < 60) return `dans ${Math.round(jours / 7)} semaines`;
  return `dans ${Math.round(jours / 30)} mois`;
}

/** « dimanche 28 décembre » */
export const dateLongue = (jour) =>
  midi(jour).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });

/**
 * Exercices à reprendre aujourd'hui : les moins sûrs d'abord, puis ceux qui
 * attendent depuis le plus longtemps.
 */
export function exercicesAReprendre(exercices, history, today = todayStr()) {
  const rang = { again: 0, hard: 1 };
  return (exercices || [])
    .map(e => ({ e, p: prochainPassage(history, e.id, today), r: rang[history?.[e.id]?.quality] ?? 2 }))
    .filter(x => x.p?.du)
    .sort((a, b) => a.r - b.r || a.p.jours - b.p.jours)
    .map(x => x.e);
}
