// Groply — jam/music/compRhythm.js
// Rythme de l'accompagnement.
//
// L'accompagnement plaquait jusqu'ici UN accord tenu sur la mesure entière
// ("1m"). C'est ce qui reste de plus "amateur" dans le rendu : un vrai
// accompagnateur ne tient pas un accord quatre temps durant, il place des
// accents, il laisse du silence, et surtout il ANTICIPE — il joue le
// changement d'accord une croche AVANT la mesure suivante.
//
// C'est aussi ce qui rend un playback jouable : le soliste a besoin de
// repères rythmiques auxquels s'accrocher. Un bourdon continu n'en donne
// aucun.
//
// JavaScript pur, testable en Node.

/**
 * Vocabulaire rythmique, en temps fractionnaires (0 = temps 1), écrits
 * DROITS : le swing du style (blues, funk…) est appliqué au rendu par
 * swingBeat() (jam/music/groove.js), le même calcul que la batterie.
 * `anticipate: true` signifie que l'accord joué est celui de la mesure
 * SUIVANTE — l'anticipation est le geste le plus caractéristique du
 * comping jazz et funk.
 */
const COMP_PATTERNS = {
  jazz: [
    { id: "charleston", weight: 0.28, hits: [
      { beat: 0,   dur: "8n",  vel: 0.72 },
      { beat: 1.5, dur: "4n",  vel: 0.62 },
    ]},
    { id: "anticipe", weight: 0.24, hits: [
      { beat: 0,   dur: "4n",  vel: 0.70 },
      { beat: 2,   dur: "8n",  vel: 0.58 },
      { beat: 3.5, dur: "8n",  vel: 0.66, anticipate: true },
    ]},
    { id: "sparse", weight: 0.20, hits: [
      { beat: 1,   dur: "4n",  vel: 0.60 },
      { beat: 3,   dur: "4n",  vel: 0.64 },
    ]},
    { id: "deuxquatre", weight: 0.16, hits: [
      { beat: 1,   dur: "8n",  vel: 0.66 },
      { beat: 2.5, dur: "8n",  vel: 0.55 },
      { beat: 3,   dur: "4n",  vel: 0.62 },
    ]},
    // Freddie Green : quatre noires courtes et légères, le tapis du swing.
    { id: "quatre", weight: 0.12, hits: [0, 1, 2, 3].map(b => (
      { beat: b, dur: "8n", vel: b % 2 === 1 ? 0.62 : 0.56 }
    ))},
    { id: "respire", weight: 0.12, hits: [
      { beat: 0,   dur: "2n",  vel: 0.66 },
    ]},
  ],
  blues: [
    { id: "shuffle-stab", weight: 0.30, hits: [
      { beat: 0,   dur: "8n", vel: 0.70 },
      { beat: 1,   dur: "8n", vel: 0.58 },
      { beat: 2,   dur: "8n", vel: 0.66 },
      { beat: 3,   dur: "8n", vel: 0.58 },
    ]},
    { id: "backbeat", weight: 0.26, hits: [
      { beat: 1,   dur: "4n", vel: 0.70 },
      { beat: 3,   dur: "4n", vel: 0.70 },
    ]},
    { id: "charleston", weight: 0.22, hits: [
      { beat: 0,   dur: "8n", vel: 0.72 },
      { beat: 1.5, dur: "4n", vel: 0.60 },
    ]},
    { id: "anticipe", weight: 0.14, hits: [
      { beat: 0,   dur: "4n", vel: 0.68 },
      { beat: 2,   dur: "8n", vel: 0.56 },
      { beat: 3.5, dur: "8n", vel: 0.64, anticipate: true },
    ]},
    { id: "respire", weight: 0.08, hits: [
      { beat: 0,   dur: "2n", vel: 0.64 },
    ]},
  ],

  // ── Rock : croches « étouffées » (durées courtes = palm mute) ─────────
  rock8: [
    { id: "croches", weight: 0.36, hits: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5].map(b => (
      { beat: b, dur: "16n", vel: b % 1 === 0 ? 0.72 : 0.56 }
    ))},
    { id: "pousse", weight: 0.24, hits: [
      { beat: 0,   dur: "8n",  vel: 0.74 },
      { beat: 0.5, dur: "16n", vel: 0.56 },
      { beat: 1,   dur: "16n", vel: 0.62 },
      { beat: 1.5, dur: "16n", vel: 0.56 },
      { beat: 2,   dur: "8n",  vel: 0.72 },
      { beat: 3.5, dur: "8n",  vel: 0.68, anticipate: true },
    ]},
    { id: "temps", weight: 0.22, hits: [0, 1, 2, 3].map(b => (
      { beat: b, dur: "8n", vel: b % 2 === 0 ? 0.74 : 0.64 }
    ))},
    { id: "accents", weight: 0.18, hits: [
      { beat: 0,   dur: "4n",  vel: 0.76 },
      { beat: 1.5, dur: "16n", vel: 0.6 },
      { beat: 2,   dur: "16n", vel: 0.62 },
      { beat: 2.5, dur: "16n", vel: 0.58 },
      { beat: 3,   dur: "8n",  vel: 0.7 },
    ]},
    { id: "respire", weight: 0.08, hits: [
      { beat: 0, dur: "2n", vel: 0.7 },
      { beat: 2, dur: "2n", vel: 0.62 },
    ]},
  ],

  // ── Funk 16 : « chank » secs en doubles-croches ──────────────────────
  chank16: [
    { id: "backbeat16", weight: 0.30, hits: [
      { beat: 1,    dur: "16n", vel: 0.74 },
      { beat: 3,    dur: "16n", vel: 0.74 },
      { beat: 3.75, dur: "16n", vel: 0.56 },
    ]},
    { id: "syncope", weight: 0.28, hits: [
      { beat: 0,    dur: "16n", vel: 0.72 },
      { beat: 0.75, dur: "16n", vel: 0.6 },
      { beat: 1.5,  dur: "16n", vel: 0.62 },
      { beat: 2.25, dur: "16n", vel: 0.58 },
      { beat: 3,    dur: "16n", vel: 0.7 },
    ]},
    { id: "double", weight: 0.24, hits: [
      { beat: 1,    dur: "16n", vel: 0.72 },
      { beat: 1.25, dur: "16n", vel: 0.56 },
      { beat: 3,    dur: "16n", vel: 0.72 },
      { beat: 3.25, dur: "16n", vel: 0.56 },
    ]},
    { id: "anticipe", weight: 0.18, hits: [
      { beat: 0,    dur: "16n", vel: 0.7 },
      { beat: 2,    dur: "16n", vel: 0.6 },
      { beat: 3.75, dur: "16n", vel: 0.66, anticipate: true },
    ]},
    { id: "respire", weight: 0.08, hits: [
      { beat: 0, dur: "4n", vel: 0.64 },
    ]},
  ],

  // ── Bossa : la « batida » de guitare, sur deux mesures ───────────────
  // `phase` : 0 = 1re mesure du cycle, 1 = 2e. Ensemble, A puis B donnent
  // la figure syncopée classique (x.x..x.x | .x..x.x.) ; l'anticipation du
  // & du 4 annonce l'accord suivant.
  bossa: [
    { id: "batida-a", weight: 0.34, phase: 0, hits: [
      { beat: 0,   dur: "8n", vel: 0.64 },
      { beat: 1,   dur: "8n", vel: 0.58 },
      { beat: 2.5, dur: "8n", vel: 0.62 },
      { beat: 3.5, dur: "8n", vel: 0.6, anticipate: true },
    ]},
    { id: "batida-b", weight: 0.34, phase: 1, hits: [
      { beat: 0.5, dur: "8n", vel: 0.6 },
      { beat: 2,   dur: "8n", vel: 0.62 },
      { beat: 3,   dur: "8n", vel: 0.58 },
    ]},
    { id: "batida-a2", weight: 0.16, phase: 0, hits: [
      { beat: 0,   dur: "4n", vel: 0.64 },
      { beat: 1.5, dur: "8n", vel: 0.58 },
      { beat: 3,   dur: "8n", vel: 0.62 },
    ]},
    { id: "batida-b2", weight: 0.16, phase: 1, hits: [
      { beat: 0.5, dur: "8n", vel: 0.6 },
      { beat: 1.5, dur: "8n", vel: 0.56 },
      { beat: 3,   dur: "8n", vel: 0.6 },
      { beat: 3.5, dur: "8n", vel: 0.6, anticipate: true },
    ]},
    { id: "respire", weight: 0.08, hits: [
      { beat: 0, dur: "2n", vel: 0.62 },
    ]},
  ],

  // ── Clavier (Rhodes) ─────────────────────────────────────────────────
  // Un claviériste ne gratte pas : il TIENT ses accords, les relance, et
  // place des coups secs sur le 2 et le 4. Les motifs de guitare (chanks
  // étouffés, croches palm mute) joués au clavier sonnaient faux.
  clavierBlues: [
    { id: "tenue", weight: 0.22, hits: [
      { beat: 0,   dur: "1n",  vel: 0.62 },
    ]},
    { id: "tenue-relance", weight: 0.22, hits: [
      { beat: 0,   dur: "2n.", vel: 0.64 },
      { beat: 3.5, dur: "8n",  vel: 0.62, anticipate: true },
    ]},
    // Les coups du shuffle, sur le 2 et le 4, avec la caisse claire.
    { id: "deuxquatre", weight: 0.22, hits: [
      { beat: 1,   dur: "8n",  vel: 0.68 },
      { beat: 3,   dur: "8n",  vel: 0.68 },
    ]},
    { id: "shuffle", weight: 0.14, hits: [
      { beat: 0,   dur: "4n",  vel: 0.66 },
      { beat: 1.5, dur: "8n",  vel: 0.58 },
      { beat: 2,   dur: "4n",  vel: 0.64 },
      { beat: 3.5, dur: "8n",  vel: 0.6, anticipate: true },
    ]},
    { id: "blanches", weight: 0.20, hits: [
      { beat: 0,   dur: "2n",  vel: 0.64 },
      { beat: 2,   dur: "2n",  vel: 0.6 },
    ]},
    { id: "respire", weight: 0.08, hits: [
      { beat: 0,   dur: "2n",  vel: 0.6 },
    ]},
  ],
  clavierRock: [
    { id: "tenue", weight: 0.20, hits: [
      { beat: 0,   dur: "1n",  vel: 0.66 },
    ]},
    { id: "pousse", weight: 0.24, hits: [
      { beat: 0,   dur: "2n",  vel: 0.68 },
      { beat: 2,   dur: "4n.", vel: 0.62 },
      { beat: 3.5, dur: "8n",  vel: 0.66, anticipate: true },
    ]},
    { id: "noires", weight: 0.18, hits: [0, 1, 2, 3].map(b => (
      { beat: b, dur: "8n.", vel: b % 2 === 0 ? 0.7 : 0.62 }
    ))},
    { id: "blanches", weight: 0.24, hits: [
      { beat: 0,   dur: "2n",  vel: 0.68 },
      { beat: 2,   dur: "2n",  vel: 0.64 },
    ]},
    { id: "respire", weight: 0.08, hits: [
      { beat: 0,   dur: "1n",  vel: 0.62 },
    ]},
  ],
  clavierFunk: [
    { id: "coups", weight: 0.26, hits: [
      { beat: 1,    dur: "16n", vel: 0.74 },
      { beat: 3,    dur: "16n", vel: 0.74 },
      { beat: 3.75, dur: "16n", vel: 0.58 },
    ]},
    { id: "syncope", weight: 0.24, hits: [
      { beat: 0,    dur: "8n",  vel: 0.72 },
      { beat: 0.75, dur: "16n", vel: 0.6 },
      { beat: 1.5,  dur: "8n",  vel: 0.64 },
      { beat: 3,    dur: "8n",  vel: 0.7 },
    ]},
    { id: "tenue-coupee", weight: 0.24, hits: [
      { beat: 0,    dur: "2n",  vel: 0.66 },
      { beat: 2.5,  dur: "16n", vel: 0.6 },
      { beat: 3,    dur: "8n",  vel: 0.66 },
    ]},
    { id: "anticipe", weight: 0.18, hits: [
      { beat: 0,    dur: "8n",  vel: 0.7 },
      { beat: 2,    dur: "16n", vel: 0.6 },
      { beat: 3.75, dur: "16n", vel: 0.66, anticipate: true },
    ]},
    { id: "respire", weight: 0.08, hits: [
      { beat: 0,    dur: "2n",  vel: 0.62 },
    ]},
  ],

  // ── Ballade : arpèges en croches ─────────────────────────────────────
  // `voice` = indice de la note dans le voicing (grave → aigu), joué seul ;
  // sans `voice`, l'accord entier.
  arpeggio8: [
    { id: "montant", weight: 0.32, hits: [0, 1, 2, 3, 2, 3, 2, 1].map((v, k) => (
      { beat: k / 2, voice: v, dur: "4n", vel: k % 2 === 0 ? 0.66 : 0.54 }
    ))},
    { id: "vague", weight: 0.26, hits: [0, 2, 1, 2, 3, 2, 1, 2].map((v, k) => (
      { beat: k / 2, voice: v, dur: "4n", vel: k % 2 === 0 ? 0.64 : 0.52 }
    ))},
    { id: "noires", weight: 0.22, hits: [0, 1, 2, 3].map((v, k) => (
      { beat: k, voice: v, dur: "2n", vel: k === 0 ? 0.68 : 0.6 }
    ))},
    { id: "plaque-arpege", weight: 0.20, hits: [
      { beat: 0,   dur: "2n", vel: 0.66 },
      { beat: 2,   voice: 1, dur: "4n", vel: 0.6 },
      { beat: 2.5, voice: 2, dur: "4n", vel: 0.54 },
      { beat: 3,   voice: 3, dur: "4n", vel: 0.6 },
      { beat: 3.5, voice: 2, dur: "4n", vel: 0.52 },
    ]},
    { id: "respire", weight: 0.08, hits: [
      { beat: 0, dur: "1n", vel: 0.64 },
    ]},
  ],
};

// Noms de rythme des packs (compStyle.rhythm) → vocabulaire.
const ALIASES = {
  shuffleChank: "blues", jazzComp: "jazz", charleston: "jazz", swing: "jazz",
};

/** Vocabulaire réellement utilisé pour un nom de style ou de rythme. */
export function resolveCompStyle(style) {
  const cle = ALIASES[style] || style;
  return COMP_PATTERNS[cle] ? cle : "jazz";
}
export const COMP_STYLES = Object.keys(COMP_PATTERNS);

/** Tirage pondéré, en évitant si possible de répéter le motif précédent. */
function weightedPick(items, exclude, rng) {
  const pool = items.filter(i => i.id !== exclude);
  const list = pool.length ? pool : items;
  const total = list.reduce((s, i) => s + i.weight, 0);
  let r = rng() * total;
  for (const i of list) { r -= i.weight; if (r <= 0) return i; }
  return list[list.length - 1];
}

/**
 * Crée un accompagnateur avec mémoire.
 * La mémoire est essentielle : sans elle, le tirage aléatoire peut répéter
 * le même motif plusieurs mesures de suite, ce qui s'entend exactement
 * comme la boucle qu'on cherche à éviter.
 */
export function createComper(style = "jazz", rng = Math.random) {
  const vocab = COMP_PATTERNS[resolveCompStyle(style)];
  let lastId = null;
  let barsSinceBreath = 0;

  return {
    /**
     * Rythme d'accompagnement pour une mesure.
     * @param barIndex  index de mesure (les phrases font 4 mesures)
     * @param energy    1..5 — densité
     * @returns [{ beat, dur, velocity, anticipate }]
     */
    nextBar(barIndex, energy = 3) {
      barsSinceBreath++;

      // Toutes les 8 mesures environ, on laisse respirer : une mesure aérée.
      // Sans ces respirations, l'accompagnement sature l'espace et le
      // soliste n'a plus de place — c'est la première cause d'un playback
      // sur lequel on n'a pas envie de jouer. Mais l'excès inverse vide le
      // morceau : une respiration toutes les 2-3 mesures donne un
      // accompagnement absent, pas aéré.
      const forceBreath = barsSinceBreath >= 8;
      let pattern;
      if (forceBreath) {
        pattern = vocab.find(p => p.id === "respire") || vocab[vocab.length - 1];
      } else {
        // On exclut la respiration du tirage aléatoire : elle n'arrive que
        // lorsqu'on la décide, pas par hasard.
        // Vocabulaire sur deux mesures (bossa) : on ne tire que les motifs
        // de la bonne moitié du cycle, sinon la figure se casse.
        const phase = ((barIndex % 2) + 2) % 2;
        const dense = vocab.filter(p => p.id !== "respire" && (p.phase == null || p.phase === phase));
        pattern = weightedPick(dense, lastId, rng);
      }
      // Le compteur se remet à zéro dès qu'une respiration est jouée, quelle
      // que soit la façon dont elle a été choisie.
      if (pattern.id === "respire") barsSinceBreath = 0;
      lastId = pattern.id;

      // À basse énergie on allège encore : on retire les frappes faibles.
      const threshold = energy <= 2 ? 0.6 : 0;
      const hits = pattern.hits.filter(h => h.vel >= threshold);

      return hits.map(h => ({
        beat: h.beat,
        dur: h.dur,
        // Dynamique : facteur d'énergie + variation humaine légère.
        velocity: Math.max(0.15, Math.min(1,
          h.vel * (0.72 + energy * 0.07) + (rng() - 0.5) * 0.07
        )),
        anticipate: !!h.anticipate,
        // Arpège : indice de la note du voicing à jouer seule.
        ...(h.voice != null ? { voice: h.voice } : {}),
      }));
    },

    reset() { lastId = null; barsSinceBreath = 0; },
  };
}

/** Position Tone.js ("0:2:2") depuis un temps fractionnaire. */
export function beatToToneTime(beat) {
  const whole = Math.floor(beat);
  const sixteenths = Math.round((beat - whole) * 4);
  return `0:${whole}:${sixteenths}`;
}
