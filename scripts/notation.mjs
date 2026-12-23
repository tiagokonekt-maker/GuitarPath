// Tocaí — scripts/notation.mjs
// Contrôle « Accords en lettres, notes en français » (src/content/README.md) :
// un accord s'écrit B7, Am, G ; une note, une corde ou une tonalité se dit Si,
// La mineur, Sol majeur. Utilisé par verifier-contenu.mjs et par le test.
//
// Seules les formes qui ne peuvent désigner QU'UN accord sont refusées :
// « Lam », « Sol7 », « l'accord de Do », « la forme de La ». « La mineur »
// seul est permis : c'est le plus souvent une tonalité ou une gamme. « Dom »
// et « Dom7 » aussi : c'est la fonction de dominante.

const NOTE = "(?:Do|Ré|Mi|Fa|Sol|La|Si)(?:#|b|♭|♯)?";
const AVANT = "(?<![\\p{L}\\d_])", APRES = "(?![\\p{L}\\d_])";
const REGLES = [
  // Lam, Fa#m7, Sol7, Dom7, Ré sus4, Mi5…
  new RegExp(`${AVANT}(?!Dom7?${APRES})${NOTE}(?:m(?:aj)?(?:6|7|9|11|13)?(?:♭5|b5)?|M7|[5679]|11|13|dim7?|aug|°7?|ø7?| ?sus[24]| ?add9)${APRES}`, "u"),
  // l'accord de Do, l'accord La mineur, la triade de Fa, la forme de La, l'arpège de Mi mineur
  // (mais pas « la triade Do-Mi-Sol », qui énumère des notes)
  new RegExp(`(?:\\b[Aa]ccord|\\b[Tt]riade|\\b[Ff]orme|\\b[Pp]ower chord|\\b[Bb]arré)(?: ouvert| barré)?(?: de| du)? ${NOTE}${APRES}(?! ?[-–,] ?${NOTE})`, "u"),
  new RegExp(`\\b[Aa]rpège (?:de|du) ${NOTE}${APRES}`, "u"),
];

/** L'extrait fautif d'un texte (nom d'accord en français), ou null. */
export function accordEnFrancais(texte) {
  for (const r of REGLES) { const m = r.exec(texte); if (m) return m[0]; }
  return null;
}

/** Tous les textes fautifs d'un objet de contenu : [{ chemin, extrait }]. */
export function controlerNotation(objet, chemin = "") {
  if (typeof objet === "string") { const extrait = accordEnFrancais(objet); return extrait ? [{ chemin, extrait }] : []; }
  if (!objet || typeof objet !== "object") return [];
  return Object.entries(objet).flatMap(([k, v]) => controlerNotation(v, chemin ? `${chemin}.${k}` : k));
}
