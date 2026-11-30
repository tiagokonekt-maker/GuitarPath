// GuitarPath -- screens/jam/mixage.js

// ── Mixage ───────────────────────────────────────────────────────────────
// Avant : tous les instruments au centre, sans égalisation ni limiteur. Le
// piano et la basse se disputaient les graves, et les pics pouvaient saturer
// sur un haut-parleur de téléphone. Gestes classiques, volontairement
// mesurés, et regroupés ici pour être ajustés à l'oreille.
export const MIXAGE = {
  pianoPasseHaut: 110,   // Hz — sous ce seuil, le piano laisse la place à la basse (à 160, il perdait le corps de ses notes graves : piano maigre)
  pianoPan: 0.18,        // −1 gauche … +1 droite — légèrement à droite
  charlestonPan: -0.22,  // légèrement à gauche (basse et grosse caisse restent au centre)
  bassePasseHaut: 45,    // Hz — infra-basses : inaudibles au téléphone, elles font pomper le compresseur
  rhodesDb: -3,          // Rhodes par rapport au volume de piano du style : il tient ses accords, plus dense qu'un comping de jazz (mesuré : ~13 dB sous le mix)
  basseSalle: 0.3,       // part de la basse HD envoyée dans sa petite pièce (sans le grave)
  batterieReverb: 0.14,  // part de la batterie envoyée dans la réverbération : même « pièce » que le piano
  limiteurDb: -1,        // plafond final : aucun pic ne dépasse −1 dB
};
