// Tocaí — store/reponseManche.js
// Répondre en touchant la case, au lieu de choisir « Case 5 » dans une liste.
// Logique pure (aucun React, aucun audio), partagée par la révision, le quiz,
// la vérification d'unité et les cartes de leçon.
//
// Une question se répond sur le manche quand elle porte `manche` :
//   cibles   [[corde, case], …]  les cases justes (une seule suffit)
//   suite    [[corde, case], …]  OU une phrase : ces cases, dans cet ordre
//   depart   [[corde, case], …]  notes déjà posées (le repère de l'énoncé)
//   choix    [[corde, case], …]  seules cases proposées (facultatif)
//   fenetre  [min, max]          cases affichées (0 = cordes à vide)
//   noms     { classe: "Sib" }   noms à montrer à la correction (sinon dièses)
//
// Une question écrite garde ses options `o` et sa réponse `a` : `manche` ne
// change que la façon de répondre. Une question générée n'a pas d'options
// (`o: []`, `a: 0`). Dans les deux cas, la réponse donnée est un index :
// `a` si c'est juste, RATE sinon — les écrans comparent comme d'habitude.
import { NOTES_DIESES_EN } from "../music/notes.js";

/** Index renvoyé pour une réponse fausse sur le manche. */
export const RATE = -1;

const CORDE_MIDI = { 6: 40, 5: 45, 4: 50, 3: 55, 2: 59, 1: 64 };
export const DERNIERE_CASE = 12;

export const midiCase = ([corde, cas]) => CORDE_MIDI[corde] + cas;
export const toneCase = (p) => `${NOTES_DIESES_EN[midiCase(p) % 12]}${Math.floor(midiCase(p) / 12) - 1}`;
export const memeCase = (a, b) => a[0] === b[0] && a[1] === b[1];
export const contient = (liste, p) => (liste || []).some(x => memeCase(x, p));

/** Combien de cases il faut toucher avant de pouvoir valider. */
export const nbATrouver = (manche) => manche?.suite?.length || 1;

/** Toutes les cases d'une même note (classe de hauteur) dans une fenêtre. */
export function casesDeLaNote(classe, [min, max] = [0, DERNIERE_CASE], cordes = [6, 5, 4, 3, 2, 1]) {
  const out = [];
  for (const c of cordes) for (let f = min; f <= max; f++) if (midiCase([c, f]) % 12 === classe) out.push([c, f]);
  return out;
}

/** La réponse touchée est-elle juste ? Une phrase se juge à la HAUTEUR : la même note ailleurs sur le manche est juste aussi. */
export function jugerManche(manche, touchees) {
  if (!manche || !Array.isArray(touchees) || touchees.length !== nbATrouver(manche)) return false;
  if (manche.suite) return manche.suite.every((p, i) => midiCase(p) === midiCase(touchees[i]));
  return contient(manche.cibles, touchees[0]);
}

/**
 * Cases à afficher. Sept cases tiennent sur un téléphone sans faire défiler :
 * on s'y tient dès que l'énoncé et la réponse le permettent. La place de la
 * réponse dans la fenêtre varie d'une question à l'autre, pour ne pas la
 * désigner.
 */
export function fenetreManche(manche) {
  if (manche?.fenetre) return manche.fenetre;
  const cases = [...(manche?.cibles || []), ...(manche?.suite || []), ...(manche?.depart || []), ...(manche?.choix || [])].map(p => p[1]);
  if (!cases.length) return [0, DERNIERE_CASE];
  const min = Math.min(...cases), max = Math.max(...cases);
  if (max <= 7) return [0, 7];
  if (min < 1 || max - min > 6) return [0, DERNIERE_CASE];
  const auPlusTot = Math.max(1, max - 6), auPlusTard = Math.min(min, DERNIERE_CASE - 6);
  if (auPlusTard < auPlusTot) return [0, DERNIERE_CASE];
  const debut = auPlusTot + (cases.reduce((s, c) => s + c, 0) % (auPlusTard - auPlusTot + 1));
  return [debut, debut + 6];
}

/** Une réponse sur le manche est-elle jouable ? null si oui, sinon ce qui cloche. */
export function defautManche(manche) {
  if (!manche || typeof manche !== "object") return "manche absent";
  const valide = (p) => Array.isArray(p) && p.length === 2 && CORDE_MIDI[p[0]] !== undefined && Number.isInteger(p[1]) && p[1] >= 0 && p[1] <= DERNIERE_CASE;
  const reponse = manche.suite || manche.cibles;
  if (!Array.isArray(reponse) || !reponse.length) return "aucune case juste";
  if (manche.suite && manche.cibles) return "« suite » ou « cibles », pas les deux";
  for (const cle of ["cibles", "suite", "depart", "choix"]) {
    if (manche[cle] && !(Array.isArray(manche[cle]) && manche[cle].every(valide))) return `${cle} : cases invalides`;
  }
  if (manche.choix && !reponse.every(p => contient(manche.choix, p))) return "une case juste n'est pas proposée";
  if (!manche.suite && reponse.some(p => contient(manche.depart, p))) return "la réponse est déjà posée sur le manche";
  const [min, max] = fenetreManche(manche);
  if (min < 0 || max > DERNIERE_CASE || min >= max) return "fenêtre invalide";
  const visibles = [...reponse, ...(manche.depart || []), ...(manche.choix || [])];
  if (visibles.some(([, f]) => f < min || f > max)) return "une case sort de la fenêtre affichée";
  return null;
}
