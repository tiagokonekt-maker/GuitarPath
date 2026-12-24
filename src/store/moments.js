// Tocaí — store/moments.js
// Les récompenses à montrer : file d'attente et règles, sans React.
//
// Un moment est soit { type: "serie", … } (première activité du jour), soit
// { type: "badges", ids } (badges gagnés). La série passe avant les badges :
// la semaine d'abord, puis ce qu'elle a débloqué.
import { BADGES } from "./badges.js";
import { GRADES } from "./grades.js";
import { estUnRetour, etatSemaine, serieSemaines, serieVisible } from "./serie.js";

const RARETES = ["commun", "rare", "epique", "legend"];
const PAR_ID = new Map(BADGES.map(b => [b.id, b]));
// Le grade de départ est acquis en ouvrant l'app : on ne fête pas ça.
const OFFERTS = new Set(GRADES.filter(g => g.minLevel <= 1).map(g => `grade_${g.id}`));

/** Au-delà, une suite de fenêtres lasse : on ne montre que le plus rare. */
export const MAX_BADGES_A_LA_SUITE = 3;

/**
 * Le moment « série » si l'action vient de compter un nouveau jour utile à la
 * semaine, sinon null : une fois l'objectif atteint, les jours en plus ne
 * font plus surgir de fenêtre. `avant` et `apres` : l'état autour de MARK_STREAK.
 */
export function momentDeSerie(avant, apres) {
  if (!apres || avant?.lastSessionDate === apres.lastSessionDate) return null;
  if (!serieVisible(apres)) return null;
  const jour = apres.lastSessionDate;
  const { cle, faits, objectif, tenue } = etatSemaine(apres, jour);
  if (faits > objectif || (avant?.semainesTenues || []).includes(cle)) return null;
  return {
    type: "serie", faits, objectif, tenue,
    semaines: serieSemaines(apres, jour),
    premiere: !avant?.lastSessionDate,
    retour: estUnRetour(avant, jour),
  };
}

/** Le moment « badges » pour des badges tout juste débloqués, sinon null. */
export function momentDeBadges(ids) {
  const gagnes = (ids || []).filter(id => PAR_ID.has(id) && !OFFERTS.has(id));
  return gagnes.length ? { type: "badges", ids: gagnes } : null;
}

/** Ajoute à la file : une seule série, un seul lot de badges, série en tête. */
export function ajouterMoment(file, moment) {
  if (!moment) return file;
  const serie = moment.type === "serie" ? moment : file.find(m => m.type === "serie");
  const ids = [...new Set([...file, moment].flatMap(m => m.ids || []))];
  return [...(serie ? [serie] : []), ...(ids.length ? [{ type: "badges", ids }] : [])];
}

/**
 * Ce qu'on montre d'un lot : jusqu'à trois badges, du plus courant au plus
 * rare (on finit sur le plus beau). Au-delà, le plus rare seul, et le nombre
 * de ceux qui attendent dans Progrès.
 */
export function badgesAMontrer(ids) {
  const rang = (b) => RARETES.indexOf(b.rarity);
  const tries = ids.map(id => PAR_ID.get(id)).filter(Boolean).sort((a, b) => rang(a) - rang(b));
  if (tries.length <= MAX_BADGES_A_LA_SUITE) return { badges: tries, autres: 0 };
  return { badges: tries.slice(-1), autres: tries.length - 1 };
}
