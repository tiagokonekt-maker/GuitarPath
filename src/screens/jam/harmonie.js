// GuitarPath -- screens/jam/harmonie.js
// Données et fonctions PURES de la Jam : tonalités, accords, voicings,
// motifs de basse et de batterie. Sorties de JamSession.jsx telles quelles
// (aucune logique modifiée) : elles étaient recréées à chaque rendu du
// lecteur alors qu'elles ne dépendent d'aucun état.
import { normalizeNote } from "../../fretboardUtils.js";
import { NOTES_DIESES_EN, NOTES_DIESES_FR } from "../../music/notes.js";
import { epelerDansTonalite, epelerAccord, simplifier, nomFr, nomEn, nomRacineGamme } from "../../music/orthographe.js";
import { generateWalkingBar, generateBassBar, toToneNote as toToneNoteFromMidi, toToneTime } from "../../music/walkingBass.js";

// Toniques proposées : naturelles d'abord, altérées ensuite. `en` est la
// valeur interne (dièses) ; `fr` le nom sans contexte. Pour l'AFFICHAGE,
// passer par nomTonique() : la tonique s'écrit selon la gamme jouée
// (Sib et non La#, Do# m mais Réb majeur).
export const ROOTS_FR = ["A", "B", "C", "D", "E", "F", "G", "C#", "D#", "F#", "G#", "A#"]
  .map(en => ({ en, fr: NOTES_DIESES_FR[NOTES_DIESES_EN.indexOf(en)] }));

export const CHROMATIC = NOTES_DIESES_EN;

/** Nom affiché de la tonique, orthographié pour la gamme du contexte. */
export const nomTonique = (root, scaleKey) => nomRacineGamme(root, scaleKey);
const SHARP_TO_FLAT = { "C#":"Db","D#":"Eb","F#":"Gb","G#":"Ab","A#":"Bb" };

export function transposeNote(root, semitones) {
  const idx = CHROMATIC.indexOf(root);
  return CHROMATIC[(idx + semitones) % 12];
}

const CHORD_INTERVALS = {
  maj7:  [0, 4, 7, 11],
  min7:  [0, 3, 7, 10],
  dom7:  [0, 4, 7, 10],
  maj:   [0, 4, 7],
  min:   [0, 3, 7],
  // Jazz mineur (ii–V–i) et bossa (7(9)).
  min7b5:[0, 3, 6, 10],
  dom9:  [0, 4, 7, 10, 14],
};
const QUALITE_LABEL = { maj7: "maj7", min7: "m7", dom7: "7", maj: "", min: "m", min7b5: "m7b5", dom9: "9" };

/** Notes (noms anglais) d'un accord de la grille, transposé dans la tonalité. */
export function notesAccord(root, chord) {
  const r = transposeNote(root, chord.degree);
  return (CHORD_INTERVALS[chord.quality] || CHORD_INTERVALS.dom7).map(i => transposeNote(r, i));
}
/**
 * Fondamentale de l'accord, orthographiée DANS la tonalité : en Fa, le IV
 * est Bb (pas A#) ; en Mib, le ii est Fm. Sans gamme connue, on prend
 * la majeure de la tonique.
 */
const racineDansTonalite = (root, chord, scaleKey) =>
  epelerDansTonalite(CHROMATIC.indexOf(transposeNote(root, chord.degree)), root, scaleKey || "major");

/** Nom de l'accord, en lettres : Bb7, Fm7 (les notes, elles, restent en français). */
export const nomAccord = (root, chord, scaleKey) => {
  const r = racineDansTonalite(root, chord, scaleKey);
  const nom = r ? nomEn(simplifier(r)) : transposeNote(root, chord.degree);
  return nom + (QUALITE_LABEL[chord.quality] ?? "");
};

/**
 * Notes de l'accord pour l'affichage : `note` reste la valeur interne
 * (dièses, comparable à la gamme et au manche), `nom` est orthographié
 * depuis la fondamentale de l'accord (Bb7 = Sib-Ré-Fa-Lab).
 */
export function nomsNotesAccord(root, chord, scaleKey) {
  const internes = notesAccord(root, chord);
  const r = racineDansTonalite(root, chord, scaleKey);
  const epelees = r ? epelerAccord(r, CHORD_INTERVALS[chord.quality] || CHORD_INTERVALS.dom7) : [];
  return internes.map((note, i) => ({ note, nom: epelees[i] ? nomFr(simplifier(epelees[i])) : note }));
}

// ── Voicings d'accords réalistes (positions de guitare) ──────────────────
// Intervalles depuis la root, construits pour sonner comme une vraie main
const VOICINGS = {
  // Voicing jazz : root basse, 3e, 5e, 7e en ordre montant
  min7:  { intervals: [0, 10, 15, 19], desc: "x-R-b7-3-5" },
  maj7:  { intervals: [0, 11, 16, 19], desc: "x-R-7-3-5"  },
  dom7:  { intervals: [0, 10, 16, 19], desc: "x-R-b7-3-5" },
  // Pour le blues : accords ouverts plus puissants
  dom7b: { intervals: [0, 7, 10, 16],  desc: "R-5-b7-3"   },
  // Triades. Sans elles, le bVII majeur du mixolydien retombait sur le
  // voicing m7 par défaut : en La, le Sol affiché « Sol » sonnait Sol m7
  // (Sol-Si♭-Ré-Fa) — deux notes étrangères au mode (Si♭ et Fa), sur
  // l'accord même qui doit le faire entendre.
  maj:   { intervals: [0, 4, 7, 16],   desc: "R-3-5-3"    },
  min:   { intervals: [0, 3, 7, 15],   desc: "R-b3-5-b3"  },
  min7b5:{ intervals: [0, 10, 15, 18], desc: "x-R-b7-b3-b5" },
  // 7(9) sans fondamentale : b7-9-3, la couleur bossa / jazz par excellence.
  dom9:  { intervals: [0, 10, 14, 16], desc: "x-R-b7-9-3" },
};

/**
 * Autres dispositions, choisies par le pack (compStyle.voicing) :
 *   rootless (défaut) → ci-dessus, sans fondamentale
 *   power   → R-5-R : power chord du rock
 *   triad   → accord plein, fondamentale comprise
 *   shell   → 3e + 7e seules (Freddie Green, comping minimal)
 *   spread  → R-5-(7)-3 écarté, pour les arpèges de ballade
 *   clavier → 3-5-7-9 serré, sans fondamentale (la basse la tient) : la
 *             main gauche d'un claviériste de blues ou de soul (Rhodes) ;
 *             3-5-8 sur une triade
 * Renvoie les intervalles depuis la fondamentale.
 */
function degresDisposition(quality, disposition) {
  const ch = CHORD_INTERVALS[quality] || CHORD_INTERVALS.dom7;
  const tierce = ch[1], quinteAcc = ch[2], sept = ch[3];
  switch (disposition) {
    case "clavier": return sept == null ? [tierce, quinteAcc, 12]
      : quality === "min7b5" ? [tierce, quinteAcc, sept, 12]
      : [tierce, quinteAcc, sept, 14];
    case "power":  return [0, quinteAcc, 12];
    case "triad":  return ch.slice(0, 4);
    case "shell":  return [tierce, sept ?? quinteAcc];
    case "spread": return [0, quinteAcc, sept ?? 12, 12 + tierce];
    default:       return null;
  }
}

/**
 * @param opts.voicing  disposition (voir degresDisposition), défaut rootless
 * @param opts.floor    plancher MIDI de l'accompagnement (compStyle.register[0])
 */
export function getVoicedChord(rootNote, quality, style = "jazz", opts = {}) {
  const iBlues = style === "blues" || style === "blues12";
  const voicing = iBlues && quality === "dom7"
    ? VOICINGS.dom7b
    : VOICINGS[quality] || VOICINGS.dom7;

  const rootIdx = CHROMATIC.indexOf(rootNote);
  if (rootIdx < 0) return [];

  const autre = degresDisposition(quality, opts.voicing);
  if (autre) return placer(rootIdx, autre, opts.floor ?? 52);

  // ── Voicing SANS FONDAMENTALE ────────────────────────────────────
  // En groupe, un pianiste ne joue pas la fondamentale : c'est le
  // bassiste qui la tient. Jouer les deux produit exactement ce qu'on
  // veut éviter — deux instruments qui se disputent le même registre
  // grave, et l'accompagnement qui masque la ligne de basse.
  //
  // On retire donc le degré 0 et on ne garde que ce qui donne la
  // couleur : tierce, septième, quinte, extensions.
  const rootless = voicing.intervals.filter(i => i % 12 !== 0);
  const degrees = rootless.length ? rootless : voicing.intervals;
  return placer(rootIdx, degrees, opts.floor ?? 52);
}

/** Place des intervalles au-dessus du plancher, en noms Tone.js triés. */
function placer(rootIdx, degrees, COMP_MIN_MIDI) {
  // Position du voicing : la note la plus grave doit rester AU-DESSUS de
  // la plage de la basse (qui monte jusqu'à MIDI 48). Plancher par défaut :
  // Mi3 (52).
  const lowestDegree = Math.min(...degrees);
  let base = 36 + rootIdx;
  // On remonte par octaves jusqu'à dégager la basse, sans jamais partir
  // dans l'aigu où joue le guitariste.
  while (base + lowestDegree < COMP_MIN_MIDI) base += 12;
  while (base + lowestDegree >= COMP_MIN_MIDI + 12) base -= 12;

  return degrees.map(interval => {
    const midi = base + interval;
    const name = CHROMATIC[((midi % 12) + 12) % 12];
    const oct  = Math.floor(midi / 12) - 1;
    return `${SHARP_TO_FLAT[name] || name}${oct}`;
  });
}

/**
 * @param bassStyle  `bassStyle` du pack du style ({ approach, ghostNotes,
 *                   octaveJumps }) : choisit le générateur (walking, croches
 *                   rock, bossa, rondes de ballade…). Absent = walking bass,
 *                   blues ou jazz selon le style (comportement historique).
 */
export function getBassPattern(rootNote, quality, style, nextRoot, barIdx, energy = 3, bassStyle = null) {
  // Délègue au générateur de walking bass. L'ancienne version répétait le
  // même arpège (R-5-6-b7) à chaque mesure, indéfiniment : c'était la
  // cause principale du rendu mécanique, bien avant la qualité des
  // échantillons. Le nouveau générateur produit des notes d'approche vers
  // l'accord suivant, un contour alterné et des variations de mesure en
  // mesure.
  const bluesy = style === "blues" || style === "blues12";
  const commun = {
    rootName: normalizeNote(rootNote),
    quality: quality || "dom7",
    nextRoot: normalizeNote(nextRoot || rootNote),
    barIndex: barIdx || 0,
    energy,
  };
  const notes = bassStyle?.approach
    ? generateBassBar({ ...bassStyle, ...commun })
    : generateWalkingBar({ ...commun, style: bluesy ? "blues" : "jazz" });
  return notes.map(n => ({
    note: toToneNoteFromMidi(n.midi),
    time: toToneTime(n.beat),
    // Position en temps, droite : le lecteur y applique le swing du style
    // (swingBeat) — `time`, arrondi à la double-croche, ne le pourrait pas.
    beat: n.beat,
    dur: n.dur,
    velocity: n.velocity,
  }));
}

// ── Patterns de batterie selon le style ────────────────────────────────
export function getDrumPattern(style) {
  if (style === "blues" || style === "blues12") {
    return {
      kick:  ["0:0:0", "0:2:0"],
      snare: ["0:1:0", "0:3:0"],
      hihat: ["0:0:0","0:0:2","0:1:0","0:1:2","0:2:0","0:2:2","0:3:0","0:3:2"],
      shuffle: true,
    };
  }
  if (style === "jazz") {
    return {
      kick:  ["0:0:0", "0:2:2"],
      snare: ["0:1:0", "0:3:0"],
      hihat: ["0:0:0","0:0:3","0:1:2","0:2:0","0:2:3","0:3:2"],
      shuffle: false,
    };
  }
  if (style === "funk") {
    return {
      kick:  ["0:0:0","0:0:3","0:2:0","0:2:2"],
      snare: ["0:1:0","0:3:0","0:3:2"],
      hihat: ["0:0:0","0:0:1","0:0:2","0:0:3","0:1:0","0:1:1","0:1:2","0:1:3","0:2:0","0:2:1","0:2:2","0:2:3","0:3:0","0:3:1","0:3:2","0:3:3"],
      shuffle: false,
    };
  }
  // Rock
  return {
    kick:  ["0:0:0","0:0:2","0:2:0"],
    snare: ["0:1:0","0:3:0"],
    hihat: ["0:0:0","0:0:2","0:1:0","0:1:2","0:2:0","0:2:2","0:3:0","0:3:2"],
    shuffle: false,
  };
}

const STYLE_PAR_CONTEXTE = {
  blues_minor:  "blues",
  blues_12:     "blues12",
  jazz_251:     "jazz",
  modal_dorian: "funk",
  modal_mixo:   "rock",
  rock:         "rock",
  jazz_swing:   "jazz",
  bossa:        "bossa",
  ballade:      "ballade",
};
export const getStyle = (contextId) => STYLE_PAR_CONTEXTE[contextId] || "rock";
