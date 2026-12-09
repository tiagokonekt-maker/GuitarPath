// Tocaí — scripts/stickers-prompts.mjs
// Prompts Gemini (en anglais) des illustrations « Stickers Tourinho » : badges
// et nœuds du parcours. Même trait que la mascotte, découpe d'autocollant à
// bordure blanche. Un préambule commun + le motif propre à chaque image + la
// couleur d'accent de sa teinte (+ la rareté pour un badge).
//
// Source unique : l'atelier local (banc/stickers.html) et docs/stickers-gemini.md
// (régénéré par scripts/generer-stickers.mjs) s'en servent tous les deux.
//
// Fond : Gemini ne produit pas de vraie transparence (il dessine un damier),
// on lui demande donc un gris uni ; l'atelier le retire en partant des bords
// — la bordure blanche de l'autocollant sert de barrière nette.

import { BADGES } from "../src/store/badges.js";

export const STYLE = [
  "Die-cut sticker illustration used as an icon in a guitar-learning app.",
  "Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy.",
  "One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette.",
  "Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow.",
  "Absolutely no text, letters, numbers or logos.",
  "It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.",
].join(" ");

export const RARETE = {
  commun: "Rarity: common — the subject alone, no extra effects.",
  rare:   "Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.",
  epique: "Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.",
  legend: "Rarity: legendary — render the main subject in polished gold with a radiant sunburst behind it and a few sparkles, all inside the sticker border.",
};

export const ACCENT = {
  primary: "warm orange #E85D1A",
  green:   "fresh green #1A8C52",
  amber:   "honey amber #C97B1A",
  coral:   "raspberry #C4306A",
  pink:    "magenta #C430A5",
  blue:    "bright blue #1E62C7",
  purple:  "violet #6B4FCC",
  teal:    "deep teal #1A8276",
};

// Motif par badge (id de store/badges.js). Les paliers d'une même série
// montent en intensité plutôt qu'en chiffres, illisibles à 48 px.
export const MOTIFS = {
  // ── Premiers pas
  first_lesson:   "a small pennant flag on a wooden pole planted in a round grassy mound; the flag carries a simple white eighth-note symbol",
  first_exercise: "a single chunky guitar pick with a short motion swoosh, as if it just strummed its first chord",
  first_quiz:     "a round thought bubble holding one big friendly question-mark symbol",
  debut_done:     "a ribbon rosette award with a guitar pick at its center and two short ribbon tails",

  // ── Streak
  streak_3:  "a small cheerful flame",
  streak_7:  "a lively two-tongued flame wrapped around a guitar pick",
  streak_30: "the headstock and upper neck of a guitar engulfed in a big roaring flame",

  // ── Expérience
  xp_500:  "a plump five-pointed star with a tiny music note shine on it",
  xp_2000: "a bold lightning bolt striking diagonally across a guitar pick",
  xp_5000: "a trophy cup whose two handles are shaped like guitar headstocks",

  // ── Maîtrise (exercices)
  ex_10:  "a single guitar pick bearing a big white check mark",
  ex_25:  "three guitar picks fanned out like playing cards, the front one bearing a check mark",
  ex_all: "a round medal hanging from a short ribbon, the medal embossed with an electric guitar silhouette",

  // ── Skill (modules)
  skill_neck:    "a half-unrolled treasure map that shows a guitar fretboard, with a dotted path running along the frets to a bold X",
  skill_scales:  "a short staircase of five steps with music notes hopping up them",
  skill_harmony: "three round note heads stacked vertically like a snowman, each a different shade, forming a chord",
  skill_rhythm:  "a classic wooden pyramid metronome with its pendulum caught mid-swing",
  skill_impro:   "a magic wand whose tip is a guitar pick, trailing a swirl of tiny music notes",

  // ── Quiz
  quiz_perfect: "a sheet of paper with one big circled check mark and a small star sticker in its corner",
  quiz_50:      "a cheerful cartoon brain wearing big over-ear headphones",
  quiz_100:     "a royal crown whose points are shaped like guitar picks",

  // ── Leçons
  lessons_25: "a closed hardcover book with a music note on the cover and a ribbon bookmark sticking out",
  lessons_50: "a stack of three hardcover books with a guitar pick standing on top like a bookmark",

  // ── Pratique
  practice_10: "a tumbling die; its top face shows a guitar pick instead of pips",
  daily_30:    "a chunky tear-off desk calendar block with a lightning bolt on its front page (no numbers)",
  all_modules: "a snowy mountain peak with a guitar-pick-shaped flag planted on its summit",

  // ── Régularité
  full_week: "a small wall calendar card showing a single row of seven filled round dots, with a check mark above them",

  // ── Maîtrise (paliers d'ancrage)
  anchor_1:  "a small ship anchor with a music note on its crown",
  anchor_10: "a ship anchor wrapped with a coiled guitar string",
  anchor_30: "a heavy ship anchor firmly sunk into a round rock, with a guitar string coiled around its shank",

  // ── Compétences
  comp_first:   "a signal-strength meter of three ascending rounded bars, all three lit up",
  comp_10:      "a faceted gemstone with a music note glinting inside it",
  comp_manche:  "a round compass whose needle is a guitar pick, lying over a short section of guitar fretboard",
  comp_oreille: "a big cartoon bull ear (like the mascot's) with music notes and sound waves flowing into it",
  comp_accords: "a builder's hard hat with a guitar pick emblem on the front",

  // ── Jam Session
  jam_1:   "a small vintage guitar combo amplifier with one music note popping out of its speaker",
  jam_10:  "a guitar amplifier stack (head on a cabinet) blasting several music notes and sound waves",
  jam_5h:  "an hourglass whose falling sand is made of tiny music notes",
  jam_c10: "a round bullseye target with a guitar pick stuck dead center like a dart",
  jam_c50: "a wrestling-style championship belt whose center plate is a guitar pick",

  // ── Grades (la mascotte elle-même, en buste pour rester lisible)
  grade_bebe_rockeur:      "head-and-shoulders portrait of the bull mascot as a baby: tiny horns, a pacifier, hugging a tiny toy guitar",
  grade_gratteur_dimanche: "head-and-shoulders portrait of the bull mascot in a straw sun hat, relaxed smile, strumming an acoustic guitar",
  grade_campeur_feu_camp:  "head-and-shoulders portrait of the bull mascot with an acoustic guitar, lit by a small campfire in the foreground",
  grade_chevalier_riffs:   "head-and-shoulders portrait of the bull mascot wearing a knight's helmet with raised visor, holding an electric guitar upright like a sword",
  grade_seigneur_solo:     "head-and-shoulders portrait of the bull mascot wearing a small crown and a cape, eyes closed, bending a note on an electric guitar",
  grade_star_legendaire:   "head-and-shoulders portrait of the bull mascot wearing star-shaped sunglasses, playing a golden electric guitar",
};

/** Prompt complet, prêt à coller dans Gemini. */
export function promptBadge(b) {
  const motif = MOTIFS[b.id];
  if (!motif) return null;
  return [
    STYLE,
    `Subject: ${motif}.`,
    `Main accent color: ${ACCENT[b.tint] || ACCENT.primary}, balanced with the mascot's warm browns and creams.`,
    RARETE[b.rarity] || RARETE.commun,
  ].join("\n\n");
}

// ── Parcours ───────────────────────────────────────────────────────────────
// Un emblème par module, posé dans le disque en relief de chaque leçon : les
// paliers mélangent les modules, l'emblème dit lequel on travaille. Repris
// partout où un module ou un domaine apparaît (Pratique, Quiz, Progression,
// Exercices, Onboarding). Plus le
// coffre de fin d'unité dans ses quatre états (le verrouillé garde son
// cadenas). Ids `module_<courseId>` : voir CoursesScreen.jsx.
const USAGE_ETAPE = "Usage: shown small (about 36 pixels) at the start of a list row, so keep the silhouette compact and roughly square.";
const USAGE_PETIT = "Usage: shown small (about 32 to 40 pixels) in a list or a button, so keep the silhouette compact and roughly square.";
const USAGE_ONGLET = "Usage: shown tiny (about 28 pixels) above a tab label, so keep one bold, compact, roughly square silhouette with very few details.";

export const PARCOURS = [
  { id: "module_debut",   label: "Premiers pas", tint: "coral",
    motif: "a young two-leaf green sprout growing out of the round soundhole of a small acoustic guitar body" },
  { id: "module_neck",    label: "Manche",       tint: "amber",
    motif: "a short section of guitar neck seen from the front, with a bright map pin standing on one of its frets" },
  { id: "module_scales",  label: "Gammes & modes", tint: "green",
    motif: "five round music note heads rising in an arc like the steps of a rainbow" },
  { id: "module_harmony", label: "Harmonie",     tint: "purple",
    motif: "a small chord-diagram card (a grid of six strings and four frets) with three colored finger dots on it" },
  { id: "module_rhythm",  label: "Rythme & phrasing", tint: "blue",
    motif: "a snare drum with two crossed drumsticks resting on top" },
  { id: "module_impro",   label: "Improvisation", tint: "pink",
    motif: "a small electric guitar with a burst of colorful music notes and swirls flying out of it" },
  { id: "module_annexes", label: "Annexes",      tint: "primary",
    motif: "an open little toolbox holding a guitar string winder, a coiled spare string and a small screwdriver" },
  // Domaines de l'écran Pratique qui ne sont pas un module du parcours.
  { id: "module_ear",     label: "Oreille (domaine Pratique)", tint: "teal",
    motif: "a tuning fork ringing, with curved sound waves and a small music note radiating from its prongs" },
  { id: "domaine_theorie", label: "Théorie (domaine Pratique : gammes + harmonie)", tint: "green",
    motif: "an open music notebook showing a short staff with a rising scale of notes, a pencil resting across the page" },
  { id: "coffre_ferme",   label: "Coffre fermé (unité en cours)", tint: "amber",
    motif: "a closed wooden treasure chest with brass corners and a keyhole shaped like a guitar pick" },
  { id: "coffre_verif",   label: "Coffre, vérification à passer", tint: "primary",
    motif: "a closed wooden treasure chest (brass corners, guitar-pick keyhole) with a small clipboard checklist leaning against its front" },
  { id: "coffre_pret",    label: "Coffre prêt à ouvrir", tint: "amber",
    motif: "a closed wooden treasure chest (brass corners, guitar-pick keyhole) with warm golden light leaking out of its lid seam and a few sparkles" },
  { id: "coffre_ouvert",  label: "Coffre ouvert", tint: "green",
    motif: "a wooden treasure chest with brass corners, wide open, overflowing with gold coins and a couple of guitar picks" },
  // Teaser sous la première unité verrouillée (remplace mascotte-mystere,
  // illisible en petit : le rideau y prenait la moitié de l'image).
  { id: "gropi_mystere",  label: "Tourinho mystère (unité verrouillée)", tint: "primary", cat: "Parcours · Tourinho",
    detail: "teaser d'unité verrouillée",
    usage: "Usage: shown small (about 48 pixels) next to a short teaser text, so frame it tight: head, horns and one hand only, the question mark as big as the head.",
    motif: "head-and-shoulders of the bull mascot peeking out from behind a big chunky rounded question mark, one hand gripping its edge, one eyebrow raised and a mischievous, inviting smile" },
  // Étapes de la séance du jour (écran Pratique), ids `etape_<id de l'étape>`
  // (voir store/seance.js). Ni médiator ni ampli : les badges d'exercice et de
  // Jam les ont déjà.
  { id: "etape_revision", label: "Étape Révision", tint: "primary", cat: "Pratique · séance du jour",
    detail: "étape de la séance du jour", usage: USAGE_ETAPE,
    motif: "a small fanned stack of three flash cards, the front one showing a big friendly question mark symbol, with a chunky circular refresh arrow looping around the stack" },
  { id: "etape_guitare", label: "Étape Guitare en main", tint: "amber", cat: "Pratique · séance du jour",
    detail: "étape de la séance du jour", usage: USAGE_ETAPE,
    motif: "an acoustic guitar standing upright next to a small wooden pyramid metronome whose pendulum is caught mid-swing" },
  { id: "etape_jouer", label: "Étape Jouer (Jam Session)", tint: "pink", cat: "Pratique · séance du jour",
    detail: "étape de la séance du jour", usage: USAGE_ETAPE,
    motif: "a vintage stage microphone on a short stand, a soft spotlight cone behind it and a few colorful music notes bouncing around it, ready for a jam" },

  // Outils (onglets de la boîte à outils, lignes « En libre » de Pratique).
  // Accords, Manche, Jam et Ear Training reprennent module_harmony,
  // module_neck, etape_jouer et module_ear : voir docs/audit-icones.md.
  { id: "outil_metronome", label: "Outil Métronome", tint: "blue", cat: "Outils",
    detail: "onglet de la boîte à outils", usage: USAGE_ONGLET,
    motif: "a classic wooden pyramid metronome seen from the front, its pendulum caught mid-swing with two short motion arcs" },
  { id: "outil_accordeur", label: "Outil Accordeur", tint: "green", cat: "Outils",
    detail: "onglet de la boîte à outils", usage: USAGE_ONGLET,
    motif: "a small clip-on guitar tuner clamped on the headstock of a guitar, its round screen showing a needle pointing straight up in the green zone" },
  { id: "outil_tablature", label: "Outil Tablature", tint: "purple", cat: "Outils",
    detail: "onglet de la boîte à outils", usage: USAGE_ONGLET,
    motif: "a sheet of paper with six thin horizontal lines and a few small round dots placed on them like a guitar tab, a short pencil resting diagonally across it" },
  { id: "outil_morceaux", label: "Outil Morceaux", tint: "pink", cat: "Outils",
    detail: "onglet de la boîte à outils", usage: USAGE_ONGLET,
    motif: "a pair of chunky over-ear headphones resting on a vinyl record sleeve with a music note on it" },

  // Bandeau d'une unité-palier (mélange de modules) dans le parcours.
  { id: "unite_palier", label: "Unité-palier", tint: "primary", cat: "Parcours · unité",
    detail: "bandeau d'une unité-palier",
    motif: "a short staircase whose steps are guitar frets, climbing to a small pennant flag at the top" },

  // Modes de l'Ear Training.
  { id: "oreille_intervalles", label: "Oreille · Intervalles", tint: "teal", cat: "Ear Training · modes",
    detail: "mode d'Ear Training", usage: USAGE_PETIT,
    motif: "two round music note heads, one higher than the other, joined by a curved double-headed arrow" },
  { id: "oreille_qualite", label: "Oreille · Qualité d'accord", tint: "teal", cat: "Ear Training · modes",
    detail: "mode d'Ear Training", usage: USAGE_PETIT,
    motif: "two little stacks of three note heads side by side, the left stack with a tiny happy face and the right one with a tiny melancholic face" },
  { id: "oreille_tonalite", label: "Oreille · Accord en tonalité", tint: "teal", cat: "Ear Training · modes",
    detail: "mode d'Ear Training", usage: USAGE_PETIT,
    motif: "a stack of three round note heads resting on a big golden old-fashioned key" },
  { id: "oreille_suites", label: "Oreille · Suites d'accords", tint: "teal", cat: "Ear Training · modes",
    detail: "mode d'Ear Training", usage: USAGE_PETIT,
    motif: "three small rounded cards in a row, each with a stack of note heads, linked by two short curved arrows" },
  { id: "oreille_dictee", label: "Oreille · Dictée mélodique", tint: "teal", cat: "Ear Training · modes",
    detail: "mode d'Ear Training", usage: USAGE_PETIT,
    motif: "a pencil writing a short wavy line of music notes on a small staff, a curved sound wave coming in from the side" },

  // Identité : la tête de Tourinho comme logo (à côté du nom, favicon). L'icône
  // d'app, elle, a son propre prompt (ICONE_APP, plein cadre sans bordure).
  { id: "logo_gropi", label: "Logo · tête de Tourinho", tint: "primary", cat: "Identité",
    detail: "logo à côté du nom Tocaí, favicon",
    usage: "Usage: the app's logo, shown tiny (16 to 32 pixels) next to the name Tocaí and as a browser tab icon, so keep a bold, simple, roughly round silhouette with very few details.",
    motif: "just the head of the bull mascot facing forward, a friendly confident smile, cream horns, brown hair tuft and big round eyes, nothing else" },

  // Types de morceau (Outils › Morceaux, « Joue-le maintenant » en leçon).
  { id: "morceau_melodie", label: "Morceau · Mélodie", tint: "primary", cat: "Morceaux · types",
    detail: "type de morceau", usage: USAGE_PETIT,
    motif: "a flowing ribbon of four music notes rising and falling in a gentle wave" },
  { id: "morceau_riff", label: "Morceau · Riff", tint: "coral", cat: "Morceaux · types",
    detail: "type de morceau", usage: USAGE_PETIT,
    motif: "a rock hand gesture (index and pinky raised) with a small lightning bolt beside it" },
  { id: "morceau_accords", label: "Morceau · Accords", tint: "amber", cat: "Morceaux · types",
    detail: "type de morceau", usage: USAGE_PETIT,
    motif: "a hand strumming across the strings over the soundhole of an acoustic guitar, with curved motion lines" },
];

export function promptParcours(p) {
  return [
    STYLE,
    `Subject: ${p.motif}.`,
    `Main accent color: ${ACCENT[p.tint] || ACCENT.primary}, balanced with the mascot's warm browns and creams.`,
    p.usage || "Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.",
  ].join("\n\n");
}

// ── Mascotte ─────────────────────────────────────────────────────────────────
// Poses entières de Tourinho (public/mascotte-<pose>.webp, voir design/Gropi.jsx),
// pas des autocollants : pas de bordure blanche, Tourinho en pied comme les 8
// poses d'origine. Seules zen, choix et histoire sont à refaire : dessinées
// après coup, elles portaient une veste orange et des cornes dorées, un autre
// personnage à côté du costume mariachi noir.
export const STYLE_MASCOTTE = [
  "Full-body character illustration of the attached mascot, for a guitar-learning app.",
  "Keep it exactly the same character as the attached image: a friendly brown bull with a darker brown hair tuft, big round dark eyes, a pink muzzle, cream horns, pink inner ears, brown hooves for hands and feet and a tail with a dark tuft;",
  "same outfit: a short black mariachi jacket with gold embroidery, a white shirt, a red sash at the waist and black trousers.",
  "Same drawing style: bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes.",
  "Portrait 4:5 image, the whole character visible from horns to feet and centered, filling about 85% of the height, with nothing cropped.",
  "Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no ground shadow, no white outline around the character.",
  "Absolutely no text, letters, numbers, speech bubbles or logos.",
  "It must still read at 44 pixels high: a clear silhouette and an obvious expression.",
].join(" ");

export const MASCOTTE = [
  { id: "zen", role: "calme", label: "Tourinho zen",
    detail: "erreur, « recommencer sans stress », série à 0, pause",
    motif: "standing relaxed, eyes gently closed and a soft peaceful smile, taking a slow deep breath with one hoof resting on his chest; his acoustic guitar hangs calmly on his back by its strap; two tiny soft breath swirls float near his muzzle" },
  { id: "choix", role: "choix", label: "Tourinho choix",
    detail: "choisir un objectif, une gamme, un chemin (onboarding, Pratique)",
    motif: "standing next to a small wooden signpost with two blank arrows pointing left and right, one hoof on his chin and his head slightly tilted, eyes looking up at the arrows with a curious, eager half-smile; acoustic guitar slung on his back" },
  { id: "histoire", role: "anecdote", label: "Tourinho histoire",
    detail: "anecdote d'histoire de la musique",
    motif: "a storyteller holding a big open old book with a leather cover in one arm, the other hoof raised with the index up as if saying \"did you know…\", eyebrows raised and an amused, knowing smile; three small music notes float up out of the open book; acoustic guitar slung on his back" },
];

// Icône d'app (écran d'accueil du téléphone, partage de lien) : plein cadre,
// carré, sans transparence ni bordure : iOS et Android découpent eux-mêmes
// la forme (arrondi, cercle). Tout l'utile tient dans le cercle central.
export const ICONE_APP = [
  "App icon for a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes.",
  "Subject: the head of the bull mascot only, facing forward, a friendly confident smile, cream horns, brown hair tuft, big round dark eyes and a pink muzzle. No body, no guitar, no props.",
  "Square 1:1 image, full bleed: a flat solid warm orange background (#E85D1A) from edge to edge, no gradient, no texture, no rounded corners, no frame, no white sticker border, no drop shadow on the background.",
  "Center the head and keep it inside the central circle of the canvas (the head with its horns about 62% of the width), with even orange space all around: phones crop the icon to a circle or a rounded square.",
  "Absolutely no text, letters or logos. It must read clearly at 48 pixels: one bold silhouette, strong contrast between the brown head and the orange background.",
].join(" ");

export function promptMascotte(m) {
  return [STYLE_MASCOTTE, `Pose: ${m.motif}.`].join("\n\n");
}

// Badges regroupés par catégorie (BADGES en a une, « Maîtrise », en deux
// endroits), dans l'ordre de première apparition ; tri stable.
const ORDRE_CAT = [...new Set(BADGES.map(b => b.cat))];
const BADGES_GROUPES = [...BADGES].sort((a, b) => ORDRE_CAT.indexOf(a.cat) - ORDRE_CAT.indexOf(b.cat));

/** Tous les stickers, dans l'ordre d'affichage (doc, atelier). */
export const STICKERS_AVEC_PROMPT = [
  ...BADGES_GROUPES.map(b => ({ id: b.id, cat: `Badges · ${b.cat}`, label: b.label, tint: b.tint, detail: `rareté ${b.rarity}`, prompt: promptBadge(b) })),
  ...PARCOURS.map(p => ({
    id: p.id, label: p.label, tint: p.tint, prompt: promptParcours(p),
    cat: p.cat || (p.id.startsWith("coffre") ? "Parcours · coffre d'unité" : "Modules et domaines"),
    detail: p.detail || (p.id.startsWith("coffre") ? "coffre du parcours" : "emblème de module ou de domaine"),
  })),
];
