// Tocaí — store/serie.js
// Série de jours : valeur à afficher aujourd'hui, et fusion entre appareils.
import { todayStr, daysBetween } from "./dates.js";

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
