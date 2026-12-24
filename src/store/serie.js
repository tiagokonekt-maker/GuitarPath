// Tocaí — store/serie.js
// La série se compte en SEMAINES : une semaine est tenue quand on a joué le
// nombre de jours visé (2, 3 ou 5 selon le temps choisi à l'inscription,
// modifiable dans les réglages). Logique pure.
//
// Avant, elle se comptait en jours d'affilée, avec des « gels » à gagner : un
// seul jour manqué pouvait effacer un mois de travail. Règles d'aujourd'hui :
//   • une semaine creuse ne casse rien, deux de suite font repartir de zéro ;
//   • une semaine tenue le reste, même si l'objectif change ensuite ;
//   • le total des jours joués, lui, ne baisse jamais.
//
// Dans l'état :
//   semaine        { cle, jours } : les jours joués de la semaine en cours
//   semainesTenues les semaines tenues (« 2026-W52 »)
//   joursPratique  nombre total de jours joués
//   rythme         { jours, visible, maj } : réglages (jours null = d'après
//                  l'inscription)
import { todayStr, weekStr, daysAgoStr, daysBetween, normalizeWeek } from "./dates.js";

/** Objectifs proposés dans les réglages, en jours par semaine. */
export const OBJECTIFS = [2, 3, 4, 5];
/** Semaines gardées en mémoire : un peu plus de deux ans. */
export const MAX_SEMAINES = 120;
/** Au-delà, on accueille un retour au lieu de parler de série. */
const ABSENCE_LONGUE = 14;

export const rythmeParDefaut = () => ({ jours: null, visible: true, maj: "" });

const midi = (jour) => new Date(`${jour}T12:00:00`);

/** Nombre de jours de pratique visé par semaine, d'après le temps indiqué au test d'accueil. */
export function objectifJoursSemaine(timePerWeek) {
  return { short: 2, medium: 3, long: 5 }[timePerWeek] ?? 3;
}

/** Objectif de cette personne : son réglage, sinon celui de l'inscription. */
export function objectifSemaine(state) {
  const choisi = state?.rythme?.jours;
  return OBJECTIFS.includes(choisi) ? choisi : objectifJoursSemaine(state?.onboarding?.timePerWeek);
}

/** La série s'affiche-t-elle ? (réglage) */
export const serieVisible = (state) => state?.rythme?.visible !== false;

/** Jours de pratique de la semaine en cours (dates locales "AAAA-MM-JJ"). */
export function joursDeLaSemaine(state, semaineCourante) {
  const s = state?.semaine;
  return s && s.cle === semaineCourante ? [...new Set(s.jours || [])] : [];
}

/** Lundi = 0 … dimanche = 6, pour une date locale "AAAA-MM-JJ". */
export function indexJour(dateStr) {
  const [a, m, j] = dateStr.split("-").map(Number);
  return (new Date(a, m - 1, j).getDay() + 6) % 7;
}

/** Rang absolu d'une semaine ISO : deux semaines qui se suivent ont deux rangs qui se suivent. */
export function rangSemaine(cle) {
  const m = /^(\d{4})-W(\d{2})$/.exec(normalizeWeek(cle));
  if (!m) return null;
  // Le 4 janvier est toujours dans la semaine 1.
  const janvier4 = new Date(Date.UTC(Number(m[1]), 0, 4));
  const lundi = janvier4.getTime() - ((janvier4.getUTCDay() + 6) % 7) * 86400000;
  return Math.round((lundi / 86400000 + 3) / 7) + Number(m[2]) - 1;   // 1er janvier 1970 : un jeudi
}

/** Liste propre de semaines : triée, sans doublon, bornée. */
export const unirSemaines = (...listes) =>
  [...new Set(listes.flat().filter(c => rangSemaine(c) !== null).map(normalizeWeek))].sort().slice(-MAX_SEMAINES);

/**
 * Semaines tenues d'affilée, vues depuis `aujourdhui`. Une semaine creuse
 * entre deux semaines tenues ne compte pas, mais ne casse pas la série. La
 * semaine en cours n'est jamais « manquée » : elle n'est pas finie.
 */
export function serieSemaines(state, aujourdhui = todayStr()) {
  const ici = rangSemaine(weekStr(midi(aujourdhui)));
  const rangs = unirSemaines(state?.semainesTenues || []).map(rangSemaine).filter(r => r <= ici).reverse();
  if (!rangs.length || ici - rangs[0] > 2) return 0;
  let n = 1;
  while (n < rangs.length && rangs[n - 1] - rangs[n] <= 2) n++;
  return n;
}

/** Où en est la semaine : jours joués, visés, qui manquent, et s'ils tiennent encore d'ici dimanche. */
export function etatSemaine(state, aujourdhui = todayStr()) {
  const cle = weekStr(midi(aujourdhui));
  const jours = joursDeLaSemaine(state, cle);
  const objectif = objectifSemaine(state);
  const faits = jours.length;
  const joueAujourdhui = jours.includes(aujourdhui);
  const tenue = faits >= objectif || (state?.semainesTenues || []).includes(cle);
  const manque = tenue ? 0 : objectif - faits;
  const joursRestants = 7 - indexJour(aujourdhui) - (joueAujourdhui ? 1 : 0);
  return { cle, faits, objectif, joueAujourdhui, tenue, manque, possible: manque <= joursRestants };
}

/** Une série court, et la semaine d'avant a été tenue : celle-ci peut rester creuse. */
const semaineCreusePermise = (state, cle) =>
  (state?.semainesTenues || []).some(c => rangSemaine(c) === rangSemaine(cle) - 1);

const jours = (n) => `${n} jour${n > 1 ? "s" : ""}`;

/** « 2 jours sur 3 ». Au-delà de l'objectif, le nombre seul : « 4 jours ». */
export const texteSemaine = ({ faits, objectif }) => faits > objectif ? jours(faits) : `${jours(faits)} sur ${objectif}`;

/** Une phrase : où en est la semaine, et ce qu'il reste à faire. Jamais de reproche. */
export function messageSerie(state, aujourdhui = todayStr()) {
  if (!state?.lastSessionDate) return "Une leçon, un quiz ou un exercice, et ta première flamme s'allume.";
  const s = etatSemaine(state, aujourdhui);
  if (s.tenue) return "Semaine tenue ! Le reste, c'est du bonus.";
  if (daysBetween(state.lastSessionDate, aujourdhui) >= ABSENCE_LONGUE) return "Te revoilà ! Reprends par quelque chose que tu sais déjà jouer.";
  if (!s.possible) return semaineCreusePermise(state, s.cle)
    ? "Une semaine plus légère ne casse pas ta série. L'objectif repart lundi."
    : "L'objectif repart lundi. D'ici là, chaque jour joué compte quand même.";
  const encore = `ncore ${jours(s.manque)} d'ici dimanche`;
  return s.joueAujourdhui ? `C'est fait pour aujourd'hui. E${encore}.` : `E${encore} pour tenir ta semaine.`;
}

/** Longue absence avant `aujourdhui` ? */
export const estUnRetour = (state, aujourdhui = todayStr()) =>
  (daysBetween(state?.lastSessionDate, aujourdhui) ?? 0) >= ABSENCE_LONGUE;

/** Ajoute la semaine en cours aux semaines tenues si l'objectif est atteint. */
export function validerSemaine(state) {
  const { cle, jours: faits = [] } = state?.semaine || {};
  const tenues = state?.semainesTenues || [];
  if (!cle || tenues.includes(cle) || new Set(faits).size < objectifSemaine(state)) return tenues;
  return unirSemaines(tenues, [cle]);
}

// ── Reprise des progressions d'avant ─────────────────────────────────────

const estDate = (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d);

/**
 * Jours de pratique qu'on peut prouver dans un ancien état : dates gardées
 * avec les leçons, exercices, quiz et révisions, et jours de l'ancienne série.
 */
export function joursConnus(state) {
  const v = (o) => Object.values(o && typeof o === "object" ? o : {});
  const dates = [
    ...v(state?.completedLessons),
    ...v(state?.completedExercises).flatMap(e => [e?.completedAt, e?.lastAt]),
    ...v(state?.quizResults).map(q => q?.lastAttempt),
    ...v(state?.reviewHistory).map(h => h?.lastSeen),
    ...v(state?.exerciseHistory).map(h => h?.lastSeen),
    ...(state?.semaine?.jours || []),
    state?.lastSessionDate,
  ];
  if (estDate(state?.lastSessionDate)) {
    for (let i = 1; i < Math.min(state.streak || 0, 800); i++) dates.push(daysAgoStr(i, midi(state.lastSessionDate)));
  }
  return [...new Set(dates.filter(estDate))].sort();
}

/** Série en semaines et total de jours, reconstruits depuis un ancien état. */
export function reprendreAncienneSerie(state) {
  const connus = joursConnus(state);
  const parSemaine = new Map();
  for (const d of connus) { const c = weekStr(midi(d)); parSemaine.set(c, (parSemaine.get(c) || 0) + 1); }
  const objectif = objectifSemaine(state);
  return {
    semainesTenues: unirSemaines([...parSemaine].filter(([, n]) => n >= objectif).map(([c]) => c)),
    joursPratique: connus.length,
  };
}

/** Réglages de rythme venus de deux appareils : le plus récemment changé. */
export const fusionnerRythmes = (local, cloud) =>
  ({ ...rythmeParDefaut(), ...((cloud?.maj || "") > (local?.maj || "") ? cloud : local) });

/**
 * Jours d'affilée (colonne `streak` du cloud, gardée mais plus affichée).
 * L'appareil qui a joué en dernier fait foi, sauf si les deux séries se
 * touchent : c'est alors une seule et même série.
 */
export function fusionnerSeries(a, b) {
  const n = (v) => Number(v) || 0;
  const da = a.lastSessionDate || "", db = b.lastSessionDate || "";
  if (da === db) return { streak: Math.max(n(a.streak), n(b.streak)) };
  const [recent, ancien] = da > db ? [a, b] : [b, a];
  const ecart = daysBetween(ancien.lastSessionDate, recent.lastSessionDate);
  const seTouchent = ecart !== null && ecart <= n(recent.streak);
  return { streak: seTouchent && n(ancien.streak) >= n(recent.streak) ? n(ancien.streak) + ecart : n(recent.streak) };
}
