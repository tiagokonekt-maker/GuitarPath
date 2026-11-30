// Groply — jam/music/basseHumaine.js
// Jeu de la basse : ce qu'un bassiste fait des notes que le générateur
// choisit (src/music/walkingBass.js).
//
// Rendu brut, la ligne sonnait mécanique pour trois raisons :
//   • chaque note tombait PILE sur la grille, alors que la batterie et le
//     piano flottent légèrement (humanize de groove.js) : la basse seule
//     sonnait « séquencée » ;
//   • les nuances étaient identiques d'une mesure à l'autre ;
//   • toutes les noires duraient une noire pleine, plus 0,9 s de relâchement
//     de l'échantillonneur : chaque note bavait sur les deux suivantes. Une
//     basse ne joue qu'une note à la fois — le doigt qui attaque la suivante
//     étouffe la précédente — et un bassiste de shuffle détache légèrement
//     ses noires : c'est ce silence entre les notes qui fait « marcher » la
//     ligne.
//
// JavaScript pur, testable en Node.

/** Longueur en temps des durées Tone.js utilisées par les générateurs. */
const TEMPS_PAR_DUREE = { "1n": 4, "2n.": 3, "2n": 2, "4n.": 1.5, "4n": 1, "8n.": 0.75, "8n": 0.5, "16n": 0.25 };

/** Tirage gaussien borné, à partir d'un générateur injectable. */
function gauss(rng, sigma) {
  let u = 0, v = 0;
  while (u === 0) u = rng();
  while (v === 0) v = rng();
  const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  return Math.max(-2.5, Math.min(2.5, z)) * sigma;
}

/**
 * Transforme une mesure de basse (notes du générateur, `beat` droit) en
 * notes jouées : instant, durée et nuance d'un bassiste.
 *
 * @param notes   [{ beat, note, dur, velocity, ghost?, passing? }]
 * @param opts.instant      (beat) => temps absolu (s), swing déjà appliqué
 * @param opts.secParTemps  durée d'un temps (s)
 * @param opts.energy       1..5
 * @param opts.feel         { offsetMs, jitterMs, velSigma } : placement du
 *                          bassiste (légèrement derrière le temps en blues)
 * @param opts.rng          générateur aléatoire (tests reproductibles)
 * @returns [{ note, time, durSec, velocity }]
 */
export function articulerBasse(notes, opts) {
  const {
    instant, secParTemps, energy = 3, rng = Math.random,
    feel = {},
  } = opts;
  const { offsetMs = 3, jitterMs = 5, velSigma = 0.045 } = feel;
  const tries = [...notes].sort((a, b) => a.beat - b.beat);
  // Intensité : une ligne calme est jouée plus doucement, pas seulement
  // avec moins de notes (et la nuance choisit l'échantillon : douce,
  // moyenne ou forte).
  const gainEnergie = 0.88 + (energy - 3) * 0.05;

  return tries.map((n, i) => {
    const suivante = tries[i + 1];
    const ecart = (suivante ? suivante.beat : 4) - n.beat;
    const declaree = TEMPS_PAR_DUREE[n.dur] ?? 1;
    // Une seule note à la fois : jamais au-delà de l'attaque suivante.
    const temps = Math.min(declaree, ecart);
    const courte = n.ghost || n.passing || temps <= 0.5;
    const articulation = n.ghost ? 0.5
      : temps >= 2 ? 0.96                       // note tenue (ballade)
      : courte ? 0.7 + rng() * 0.15
      : 0.8 + rng() * 0.14;                     // noires détachées, jamais deux pareilles
    const decalage = (offsetMs + gauss(rng, jitterMs / 2)) / 1000;
    const velocite = n.ghost
      ? n.velocity
      : n.velocity * gainEnergie + gauss(rng, velSigma);
    return {
      note: n.note,
      time: instant(n.beat) + decalage,
      durSec: Math.max(0.04, temps * secParTemps * articulation),
      velocity: Math.max(0.05, Math.min(1, velocite)),
    };
  });
}
