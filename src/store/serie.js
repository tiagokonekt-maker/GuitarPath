// Tocaí — store/serie.js
// Série de jours : valeur à afficher aujourd'hui, et fusion entre appareils.
import { todayStr, daysBetween } from "./dates.js";

/** Gels de série en réserve, au plus. Un de gagné tous les 7 jours. */
export const MAX_GELS = 2;

/**
 * Série en cours AUJOURD'HUI. `streak` n'est recalculé qu'à la séance suivante
 * (MARK_STREAK) : après une longue absence, il garde l'ancienne valeur. Mêmes
 * règles que le reducer : un jour d'écart continue la série, un jour manqué
 * reste rattrapable avec un gel.
 */
export function serieActuelle(s, aujourdhui = todayStr()) {
  const serie = s?.streak || 0;
  const ecart = daysBetween(s?.lastSessionDate, aujourdhui);
  if (ecart === null || ecart <= 1) return serie;   // sans date connue : valeur telle quelle
  if (ecart === 2 && (s.streakFreezes || 0) > 0) return serie;
  return 0;
}

/**
 * Prochain cap de la série : un badge pas encore gagné (3, 7, 30 jours), un gel
 * tous les 7 jours tant que la réserve n'est pas pleine, sinon la dizaine.
 * Renvoie { dans, pct, texte }.
 */
export function prochainJalon(state) {
  const serie = state?.streak || 0;
  const caps = [3, 7, 30]
    .filter(n => n > serie && !(state?.unlockedBadges || []).includes(`streak_${n}`))
    .map(n => ({ cible: n, depart: 0, quoi: `le badge « ${n} jours »` }));
  if ((state?.streakFreezes || 0) < MAX_GELS) {
    const depart = Math.floor(serie / 7) * 7;
    caps.push({ cible: depart + 7, depart, quoi: "gagner un gel" });
  }
  const dizaine = Math.floor(serie / 10) * 10;
  if (caps.length === 0) caps.push({ cible: dizaine + 10, depart: dizaine, quoi: `atteindre ${dizaine + 10} jours` });
  const c = caps.reduce((a, b) => b.cible < a.cible ? b : a);
  const dans = c.cible - serie;
  return {
    dans,
    pct: Math.round((serie - c.depart) / (c.cible - c.depart) * 100),
    texte: `Encore ${dans} jour${dans > 1 ? "s" : ""} pour ${c.quoi}`,
  };
}

/** Une phrase : où en est la série, et ce qu'il reste à faire aujourd'hui. */
export function messageSerie(state, aujourdhui = todayStr()) {
  const serie = state?.streak || 0;
  if (!state?.lastSessionDate) return "Une leçon, un quiz ou un exercice, et ta première flamme s'allume.";
  if (serie === 0) return "Ta série s'est arrêtée. Une seule séance suffit pour la relancer.";
  const ecart = daysBetween(state.lastSessionDate, aujourdhui);
  if (ecart <= 0) return "C'est fait pour aujourd'hui. À demain !";
  if (ecart === 1) return `Joue aujourd'hui pour passer à ${serie + 1} jours.`;
  return "Un gel protège ta série. Joue aujourd'hui pour ne pas la perdre.";
}

/**
 * Fusion : l'appareil qui a joué en dernier fait foi. Prendre le maximum
 * ressuscitait une série cassée dès qu'un vieil appareil se synchronisait.
 *
 * Exception : les jours joués de l'autre côté touchent ou recouvrent la série
 * la plus récente (lundi et mardi sur le téléphone, mercredi sur l'ordinateur).
 * C'est alors une seule et même série, comptée depuis le début de la plus
 * longue.
 */
export function fusionnerSeries(a, b) {
  const n = (v) => Number(v) || 0;
  const da = a.lastSessionDate || "", db = b.lastSessionDate || "";
  if (da === db) {
    return { streak: Math.max(n(a.streak), n(b.streak)), streakFreezes: Math.max(n(a.streakFreezes), n(b.streakFreezes)) };
  }
  const [recent, ancien] = da > db ? [a, b] : [b, a];
  const ecart = daysBetween(ancien.lastSessionDate, recent.lastSessionDate);
  const seTouchent = ecart !== null && ecart <= n(recent.streak);
  const streak = seTouchent && n(ancien.streak) >= n(recent.streak)
    ? n(ancien.streak) + ecart
    : n(recent.streak);
  return { streak, streakFreezes: n(recent.streakFreezes) };
}
