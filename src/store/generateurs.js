// Tocaí — store/generateurs.js
// Questions GÉNÉRÉES : des variantes à l'infini, dans toutes les tonalités,
// pour qu'on ne puisse plus apprendre la réponse par cœur — il faut avoir
// compris. Logique pure (aucun React, aucun audio) : testée par node --test.
//
// ── Trois règles de conception ──────────────────────────────────────────
// 1. Rien avant la leçon. Chaque famille déclare la leçon qui l'enseigne
//    (`lecon`) ; elle n'apparaît qu'une fois cette leçon terminée. On ne
//    demande jamais ce qui n'a pas été vu.
// 2. La difficulté suit l'élève. Chaque famille a 3 niveaux (ex. corde 6 :
//    cases 0-7 en notes naturelles → 0-12 → avec les dièses). Le niveau se
//    déduit de l'historique de révision de la famille : il monte avec les
//    réussites, redescend d'un cran après une erreur. Aucune donnée
//    nouvelle à stocker : l'historique existe déjà (reviewEngine).
// 3. Une famille = un identifiant stable (`gen:<famille>`). La révision
//    espacée existante la programme donc comme n'importe quelle question :
//    elle revient au bon moment si tu oublies, s'espace si tu maîtrises.
//
// Les explications ne donnent pas que la réponse : elles montrent le
// raisonnement (compter les cases, empiler les intervalles), pour que
// l'erreur serve à apprendre la méthode.

// Lettres, demi-tons naturels et noms chromatiques : définis une seule fois
// dans music/notes.js (partagés avec le manche, la Jam, la boîte à outils).
import { LETTRES_FR, LETTRES_EN, NATUREL, NOTES_DIESES_FR, NOTES_DIESES_EN } from "../music/notes.js";
import { casesDeLaNote, defautManche, midiCase, toneCase } from "./reponseManche.js";
import { INTERVALLES as INTERVALLES_OREILLE, QUALITES as QUALITES_OREILLE, PROGRESSIONS, NIVEAUX_DICTEE, voicingAccord, tirerDictee, tirerProgression, romainDe, formatSuite, toniquesPour, libelleNomsSuite, nomTonique, correctionSuite } from "./oreille.js";

// ─────────────────────────────────────────────────────────────────────────
// THÉORIE : notes orthographiées (lettre + altération)
// ─────────────────────────────────────────────────────────────────────────

/** Une note = { l: index de lettre (0=Do…6=Si), acc: -2..2 }. */
export const N = (l, acc = 0) => ({ l, acc });
export const pc = (n) => (((NATUREL[n.l] + n.acc) % 12) + 12) % 12;
const suffixe = (acc) => (acc > 0 ? "#".repeat(acc) : "b".repeat(-acc));
export const nom = (n) => LETTRES_FR[n.l] + suffixe(n.acc);
const nomEn = (n) => LETTRES_EN[n.l] + suffixe(n.acc);

/** Note située à `numero` (1 = unisson, 3 = tierce…) et `demiTons` au-dessus. */
export function intervalle(n, numero, demiTons) {
  const l = (n.l + numero - 1) % 7;
  let acc = ((pc(n) + demiTons - NATUREL[l]) % 12 + 12) % 12;
  if (acc > 6) acc -= 12;
  return N(l, acc);
}
const simple = (n) => Math.abs(n.acc) <= 1;   // on évite les doubles altérations

// Fondamentales rangées par difficulté (cycle des quintes : les tonalités
// les plus courantes d'abord, comme dans la leçon sur le cycle).
const RACINES = {
  1: [N(0), N(4), N(3)],                                   // Do, Sol, Fa
  2: [N(0), N(4), N(3), N(1), N(5), N(6, -1), N(2)],       // + Ré, La, Sib, Mi
  3: [N(0), N(4), N(3), N(1), N(5), N(6, -1), N(2), N(2, -1), N(6), N(5, -1), N(3, 1), N(1, -1)], // + Mib, Si, Lab, Fa#, Réb
};

// Intervalles : [nom, numéro, demi-tons]
const INTERVALLES = {
  seconde_maj: ["seconde majeure", 2, 2], tierce_min: ["tierce mineure", 3, 3], tierce_maj: ["tierce majeure", 3, 4],
  quarte: ["quarte juste", 4, 5], quinte: ["quinte juste", 5, 7],
  sixte_min: ["sixte mineure", 6, 8], sixte_maj: ["sixte majeure", 6, 9],
  septieme_min: ["septième mineure", 7, 10], septieme_maj: ["septième majeure", 7, 11],
};

// Accords : [numéro, demi-tons] au-dessus de la fondamentale
const ACCORDS = {
  maj:  { fr: "majeur",  sym: "",     pile: [[3, 4], [5, 7]] },
  min:  { fr: "mineur",  sym: "m",    pile: [[3, 3], [5, 7]] },
  dim:  { fr: "diminué", sym: "dim",  pile: [[3, 3], [5, 6]] },
  aug:  { fr: "augmenté", sym: "aug", pile: [[3, 4], [5, 8]] },
  maj7: { fr: "majeur 7", sym: "maj7", pile: [[3, 4], [5, 7], [7, 11]] },
  m7:   { fr: "mineur 7", sym: "m7",   pile: [[3, 3], [5, 7], [7, 10]] },
  "7":  { fr: "7 (dominante)", sym: "7", pile: [[3, 4], [5, 7], [7, 10]] },
  m7b5: { fr: "demi-diminué", sym: "m7♭5", pile: [[3, 3], [5, 6], [7, 10]] },
  dim7: { fr: "diminué 7", sym: "dim7", pile: [[3, 3], [5, 6], [7, 9]] },
};
export const notesAccord = (r, type) => [r, ...ACCORDS[type].pile.map(([k, d]) => intervalle(r, k, d))];
// Les accords s'écrivent en lettres (Dm7), les notes en français (Ré).
const symbole = (r, type) => nomEn(r) + ACCORDS[type].sym;

const GAMME_MAJ = [[1, 0], [2, 2], [3, 4], [4, 5], [5, 7], [6, 9], [7, 11]];
export const gammeMajeure = (r) => GAMME_MAJ.map(([k, d]) => intervalle(r, k, d));
const PENTA_MIN = [[1, 0], [3, 3], [4, 5], [5, 7], [7, 10]];
export const pentaMineure = (r) => PENTA_MIN.map(([k, d]) => intervalle(r, k, d));

// Armures (cycle des quintes)
const ARMURES = { "Do": [0, ""], "Sol": [1, "#"], "Ré": [2, "#"], "La": [3, "#"], "Mi": [4, "#"], "Si": [5, "#"], "Fa#": [6, "#"],
  "Fa": [1, "b"], "Sib": [2, "b"], "Mib": [3, "b"], "Lab": [4, "b"], "Réb": [5, "b"] };

// Manche
const CORDE_MIDI = { 6: 40, 5: 45, 4: 50, 3: 55, 2: 59, 1: 64 };
const NOM_CORDE = { 6: "Mi grave", 5: "La", 4: "Ré", 3: "Sol", 2: "Si", 1: "Mi aigu" };
const NOMS_PC = NOTES_DIESES_FR;   // notes isolées, sans tonalité : dièses
export const noteManche = (corde, cas) => NOMS_PC[(CORDE_MIDI[corde] + cas) % 12];
const estNaturelle = (corde, cas) => !noteManche(corde, cas).includes("#");

// ─────────────────────────────────────────────────────────────────────────
// OUTILS DE TIRAGE
// ─────────────────────────────────────────────────────────────────────────
const choisir = (rng, arr) => arr[Math.floor(rng() * arr.length)];
function melanger(rng, arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const entre = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const RARES = new Set(["Mi#", "Si#", "Fab", "Dob"]);
/** Classe de hauteur d'un nom de note FR (null si ce n'est pas une note). */
function pcDeNom(n) {
  const m = /^(Do|Ré|Mi|Fa|Sol|La|Si)(#{0,2}|b{0,2})$/.exec(n); if (!m) return null;
  const acc = m[2].startsWith("#") ? m[2].length : -m[2].length;
  return ((NATUREL[LETTRES_FR.indexOf(m[1])] + acc) % 12 + 12) % 12;
}
/**
 * QCM : la bonne réponse + 3 leurres DISTINCTS, dans un ordre aléatoire.
 * Quand la réponse est une note, aucun leurre ne peut avoir le même son
 * (sinon il serait juste lui aussi), et les orthographes rares (Mi#, Si#,
 * Fab, Dob) ne servent jamais de piège.
 */
function qcm(rng, bonne, leurresCandidats) {
  const pcBonne = pcDeNom(bonne);
  const leurres = [...new Set(leurresCandidats.filter(x =>
    x !== bonne && !RARES.has(x) && (pcBonne == null || pcDeNom(x) !== pcBonne)))];
  if (leurres.length < 3) return null;   // pas assez de leurres fiables : on retire
  const o = melanger(rng, [bonne, ...melanger(rng, leurres).slice(0, 3)]);
  return { o, a: o.indexOf(bonne) };
}
const liste = (notes) => notes.map(nom).join(" - ");

// ─────────────────────────────────────────────────────────────────────────
// FAMILLES
// Chaque famille : { id, titre, module, lecon (prérequis), niveaux: [libellé
// par niveau], generer(niveau, rng) → { q, o, a, exp } | null }
// Une question qui se répond en touchant la case renvoie `manche` au lieu
// d'options (voir store/reponseManche.js).
// ─────────────────────────────────────────────────────────────────────────
/** Question sans options : la réponse est une case (ou une suite de cases) du manche. */
const surLeManche = (manche) => ({ o: [], a: 0, manche });

/**
 * Explication « méthode » : le chemin par les notes naturelles, depuis la
 * corde à vide (cases 0-7) ou depuis la case 12, l'octave (cases 8-12) —
 * c'est plus court, et c'est le repère enseigné dans les leçons.
 */
function cheminManche(corde, cas) {
  const note = noteManche(corde, cas);
  if (cas === 0) return `À vide, la corde ${corde} donne ${note}.`;
  if (cas === 12) return `La case 12 est l'octave de la corde à vide : ${note}, comme à vide.`;
  const depuis12 = cas >= 8, pas = [];
  if (depuis12) { for (let c = 12; c >= cas; c--) if (estNaturelle(corde, c) || c === cas) pas.push(`${noteManche(corde, c)} (${c})`); }
  else { for (let c = 0; c <= cas; c++) if (estNaturelle(corde, c) || c === cas) pas.push(`${noteManche(corde, c)} (${c})`); }
  const alt = note.includes("#") ? ` Case ${cas} tombe entre deux notes naturelles : c'est ${note}, un demi-ton ${depuis12 ? "sous" : "au-dessus de"} ${noteManche(corde, cas + (depuis12 ? 1 : -1))}.` : "";
  return `${depuis12 ? "Depuis l'octave (case 12)" : "Depuis la corde à vide"}, par les notes naturelles : ${pas.join(" → ")}.${alt}`;
}

function familleCorde(corde, lecon, suffixeId) {
  const plage = { 1: [0, 7, true], 2: [0, 12, true], 3: [0, 12, false] };  // [min, max, naturelles seules]
  return {
    id: `notes-corde-${suffixeId}`, module: "neck", lecon,
    titre: `Notes de la corde ${corde} (${NOM_CORDE[corde]})`,
    niveaux: ["cases 0 à 7, notes naturelles", "cases 0 à 12, notes naturelles", "cases 0 à 12, avec les dièses"],
    generer(niv, rng) {
      const [a, b, nat] = plage[niv];
      const cases = []; for (let c = a; c <= b; c++) if (!nat || estNaturelle(corde, c)) cases.push(c);
      const cas = choisir(rng, cases), bonne = noteManche(corde, cas);
      const chemin = cheminManche(corde, cas);
      // Trouver la case d'une note, sur le manche : c'est ce geste qui sert
      // quand on joue. Nommer la note d'une case reste demandé, moins souvent.
      if (rng() < 0.65) {
        const positions = casesDeLaNote((CORDE_MIDI[corde] + cas) % 12, [0, b], [corde]);
        return { q: `Sur la corde ${corde} (${NOM_CORDE[corde]}), touche ${bonne}.`,
          ...surLeManche({ cibles: positions, fenetre: [0, b] }), exp: chemin };
      }
      const voisins = [cas - 2, cas - 1, cas + 1, cas + 2, cas + 3].filter(c => c >= 0 && c <= 13).map(c => noteManche(corde, c))
        .filter(n => !nat || !n.includes("#"));
      const r = qcm(rng, bonne, [...voisins, ...NOMS_PC.filter(n => !nat || !n.includes("#"))]);
      return r && { q: `Corde ${corde} (${NOM_CORDE[corde]}), case ${cas} : quelle note ?`, ...r, exp: chemin };
    },
  };
}

function familleOctave(depart, arrivee, lecon, id) {
  // +2 cases, ou +3 quand on franchit l'écart plus petit entre les cordes 3 et 2.
  const ecart = CORDE_MIDI[depart] + 12 - CORDE_MIDI[arrivee], derniere = 12 - ecart;
  return {
    id, module: "neck", lecon, titre: `Octaves : corde ${depart} → corde ${arrivee}`,
    niveaux: ["cases 1 à 7, la note est montrée", `cases 1 à ${derniere}, la note est montrée`, `cases 1 à ${derniere}, à toi de trouver la note`],
    generer(niv, rng) {
      const max = niv === 1 ? 7 : derniere, cas = entre(rng, 1, max), note = noteManche(depart, cas);
      const cible = [arrivee, cas + ecart];
      const q = niv === 3 ? `Trouve ${note} sur la corde ${depart}, puis touche son octave sur la corde ${arrivee}.`
                          : `Voici ${note}, corde ${depart}. Touche son octave sur la corde ${arrivee}.`;
      return { q, ...surLeManche(niv === 3 ? { cibles: [cible], fenetre: [0, 12] } : { cibles: [cible], depart: [[depart, cas]] }),
        exp: `De la corde ${depart} à la corde ${arrivee} : ${ecart === 2 ? "deux" : "trois"} cases plus loin${ecart === 3 ? ", car les cordes 3 et 2 sont plus proches" : ""}. Case ${cas} → case ${cas + ecart} (${note}).` };
    },
  };
}

/**
 * Les intervalles vus DEPUIS une note posée sur le manche : c'est ainsi qu'on
 * vise la tierce ou la quinte d'un accord en improvisant. Toutes les cases
 * justes de la fenêtre sont acceptées, puis montrées à la correction.
 */
const familleIntervallesManche = {
  id: "intervalles-manche", module: "neck", lecon: "neck-03", titre: "Intervalles sur le manche",
  niveaux: ["quarte, quinte et tierce majeure", "avec la tierce mineure et la septième mineure", "avec les sixtes et la septième majeure, 12 fondamentales"],
  generer(niv, rng) {
    const cles = { 1: ["quarte", "quinte", "tierce_maj"], 2: ["quarte", "quinte", "tierce_maj", "tierce_min", "septieme_min"],
      3: ["quarte", "quinte", "tierce_maj", "tierce_min", "septieme_min", "sixte_min", "sixte_maj", "septieme_maj"] }[niv];
    const [nomI, num, dt] = INTERVALLES[choisir(rng, cles)];
    const r = choisir(rng, RACINES[niv]), c = intervalle(r, num, dt);
    if (!simple(c) || RARES.has(nom(c))) return null;
    const corde = choisir(rng, niv === 1 ? [6, 5] : [6, 5, 4]);
    const places = casesDeLaNote(pc(r), [2, 9], [corde]);
    if (!places.length) return null;
    const depart = choisir(rng, places);
    const debut = Math.max(1, Math.min(6, depart[1] - entre(rng, 1, 4)));
    const fenetre = [debut, debut + 6];
    const cibles = casesDeLaNote(pc(c), fenetre);
    // La plus proche au-dessus de la note de départ : c'est la forme à retenir.
    const auDessus = cibles.filter(p => midiCase(p) - midiCase(depart) === dt)
      .sort((x, y) => (Math.abs(x[0] - corde) - Math.abs(y[0] - corde)) || (Math.abs(x[1] - depart[1]) - Math.abs(y[1] - depart[1])));
    const forme = auDessus.find(p => p[0] !== corde) || auDessus[0];
    if (!forme) return null;
    const d = forme[1] - depart[1], sauts = corde - forme[0];
    const geste = `${sauts === 0 ? "même corde" : sauts === 1 ? "corde voisine" : `${sauts} cordes plus haut`}, ${d === 0 ? "même case" : `${Math.abs(d)} case${Math.abs(d) > 1 ? "s" : ""} ${d > 0 ? "plus loin" : "en arrière"}`}`;
    return { q: `Voici ${nom(r)}. Touche sa ${nomI}, n'importe où.`,
      ...surLeManche({ cibles, depart: [depart], fenetre, noms: { [pc(r)]: nom(r), [pc(c)]: nom(c) } }),
      exp: `La ${nomI} de ${nom(r)} est ${nom(c)} (${dt} demi-tons). La forme à retenir : ${geste} (corde ${forme[0]}, case ${forme[1]}).` };
  },
};

/**
 * Voisin à un ton ou un demi-ton, orthographié comme dans les leçons :
 * un ton change de lettre (Mi + 1 ton = Fa#) ; un demi-ton tombe sur la
 * note naturelle voisine si elle existe (Mi → Fa), sinon garde la lettre et
 * s'altère — dièse en montant (Do → Do#), bémol en descendant (Ré → Réb).
 */
function voisin(d, pas, sens) {
  const cible = ((pc(d) + sens * pas) % 12 + 12) % 12;
  if (pas === 2) return intervalle(d, sens > 0 ? 2 : 7, sens > 0 ? 2 : 10);
  const lVoisine = (d.l + (sens > 0 ? 1 : 6)) % 7;
  if (NATUREL[lVoisine] === cible) return N(lVoisine, 0);
  return N(d.l, d.acc + sens);
}
const familleTonsDemiTons = {
  id: "tons-demi-tons", module: "scales", lecon: "scales-c1-03", titre: "Tons et demi-tons",
  niveaux: ["au-dessus, depuis une note naturelle", "au-dessus ou en dessous", "depuis une note altérée"],
  generer(niv, rng) {
    const departs = niv === 3 ? RACINES[3].filter(n => n.acc !== 0) : [N(0), N(1), N(2), N(3), N(4), N(5), N(6)];
    const d = choisir(rng, departs), pas = rng() < 0.5 ? 2 : 1, sens = niv >= 2 && rng() < 0.4 ? -1 : 1;
    const r = voisin(d, pas, sens);
    if (!simple(r)) return null;
    const bonne = nom(r);
    const leurres = [voisin(d, 3 - pas, sens), voisin(d, pas, -sens), voisin(d, 3 - pas, -sens), voisin(voisin(d, 2, sens), 1, sens), N(d.l, d.acc)]
      .filter(simple).map(nom);
    const res = qcm(rng, bonne, leurres);
    const qui = `${pas === 2 ? "un ton" : "un demi-ton"} ${sens < 0 ? "en dessous de" : "au-dessus de"} ${nom(d)}`;
    return res && { q: `Quelle note est ${qui} ?`, ...res,
      exp: `${pas === 2 ? "Un ton = 2 demi-tons = 2 cases" : "Un demi-ton = 1 case"}. ${nom(d)} ${sens < 0 ? "−" : "+"} ${pas} demi-ton${pas > 1 ? "s" : ""} = ${bonne}. Rappel : Mi-Fa et Si-Do ne sont séparés que d'un demi-ton.` };
  },
};

function familleIntervalles(id, lecon, titre, cles) {
  return {
    id, module: "scales", lecon, titre,
    niveaux: ["depuis Do, Sol ou Fa", "depuis Do, Sol, Fa, Ré, La, Mi, Sib", "depuis des notes altérées"],
    generer(niv, rng) {
      const cle = choisir(rng, cles), [nomI, num, dt] = INTERVALLES[cle];
      if (niv === 1 && rng() < 0.35) {   // format « combien de demi-tons » au premier niveau
        const res = qcm(rng, String(dt), [dt - 1, dt + 1, dt + 2, dt - 2].filter(x => x > 0).map(String));
        return res && { q: `Combien de demi-tons contient une ${nomI} ?`, ...res, exp: `${nomI[0].toUpperCase() + nomI.slice(1)} = ${dt} demi-tons, soit ${dt} cases sur une même corde.` };
      }
      const r = choisir(rng, RACINES[niv]), c = intervalle(r, num, dt);
      if (!simple(c)) return null;
      const bonne = nom(c);
      const leurres = [intervalle(r, num, dt - 1), intervalle(r, num, dt + 1), intervalle(r, num - 1, dt - 1), intervalle(r, num + 1, dt + 1), intervalle(r, num + 1, dt + 2)].filter(simple).map(nom);
      const res = qcm(rng, bonne, leurres);
      return res && { q: `Quelle est la ${nomI} de ${nom(r)} ?`, ...res,
        exp: `${nomI[0].toUpperCase() + nomI.slice(1)} = ${dt} demi-tons, et la note porte le nom situé ${num - 1} lettre${num > 2 ? "s" : ""} plus loin : ${nom(r)} → ${bonne}.` };
    },
  };
}

const familleDegres = {
  id: "degres-majeur", module: "scales", lecon: "scales-c2-03", titre: "Degrés de la gamme majeure",
  niveaux: ["en Do, Sol, Fa", "7 tonalités", "12 tonalités, avec les noms des degrés"],
  generer(niv, rng) {
    const NOMS = ["tonique", "sus-tonique", "médiante", "sous-dominante", "dominante", "sus-dominante", "sensible"];
    const r = choisir(rng, RACINES[niv]), g = gammeMajeure(r);
    if (!g.every(simple)) return null;
    const k = 1 + Math.floor(rng() * 6), bonne = nom(g[k]);
    const res = qcm(rng, bonne, [...g.filter((_, i) => i !== k).map(nom), nom(intervalle(g[k], 1, 1)), nom(intervalle(g[k], 1, -1))].filter(x => !/(##|bb)/.test(x)));
    const libelle = niv === 3 && rng() < 0.5 ? `la ${NOMS[k]} (${k + 1}e degré)` : `le ${k + 1}e degré`;
    return res && { q: `Quel est ${libelle} de ${nom(r)} majeur ?`, ...res,
      exp: `${nom(r)} majeur : ${liste(g)}. Le ${k + 1}e degré est ${bonne}.` };
  },
};

const familleArmures = {
  id: "armures", module: "scales", lecon: "scales-c2-04", titre: "Armures (cycle des quintes)",
  niveaux: ["Do, Sol, Ré, Fa", "jusqu'à 4 altérations", "toutes les tonalités"],
  generer(niv, rng) {
    const pool = { 1: ["Do", "Sol", "Ré", "Fa"], 2: ["Do", "Sol", "Ré", "La", "Mi", "Fa", "Sib", "Mib", "Lab"], 3: Object.keys(ARMURES) }[niv];
    const t = choisir(rng, pool), [n, s] = ARMURES[t];
    const dire = (k, x) => k === 0 ? "Aucune altération" : `${k} ${x === "#" ? "dièse" : "bémol"}${k > 1 ? "s" : ""}`;
    const bonne = dire(n, s);
    const res = qcm(rng, bonne, [dire(n + 1, s || "#"), dire(Math.max(0, n - 1), s || "b"), dire(n || 1, s === "#" ? "b" : "#"), dire(n + 2, s || "#")]);
    const sens = s === "#" ? `${t} est à ${n} quinte${n > 1 ? "s" : ""} au-dessus de Do : un dièse de plus par quinte` : s === "b" ? `${t} est à ${n} quinte${n > 1 ? "s" : ""} en dessous de Do : un bémol de plus par quinte` : "Do majeur n'a aucune altération";
    return res && { q: `Combien d'altérations à l'armure de ${t} majeur ?`, ...res, exp: `${sens}. Donc : ${bonne.toLowerCase()}.` };
  },
};

const famillePenta = {
  id: "penta-mineure", module: "scales", lecon: "scales-c3-01", titre: "Pentatonique mineure",
  niveaux: ["en La, Mi, Ré", "7 tonalités", "12 tonalités"],
  generer(niv, rng) {
    const pool = { 1: [N(5), N(2), N(1)], 2: [N(5), N(2), N(1), N(4), N(0), N(6), N(3, 1)], 3: RACINES[3].concat([N(5), N(2)]) }[niv];
    const r = choisir(rng, pool), p = pentaMineure(r);
    if (!p.every(simple)) return null;
    const dedans = new Set(p.map(pc));
    const hors = [intervalle(r, 2, 2), intervalle(r, 3, 4), intervalle(r, 6, 8), intervalle(r, 7, 11), intervalle(r, 2, 1), intervalle(r, 6, 9)].filter(n => simple(n) && !dedans.has(pc(n)));
    const cible = choisir(rng, p.slice(1));
    const res = qcm(rng, nom(cible), hors.map(nom));
    return res && { q: `Laquelle de ces notes appartient à la pentatonique mineure de ${nom(r)} ?`, ...res,
      exp: `Penta mineure = 1 - ♭3 - 4 - 5 - ♭7. En ${nom(r)} : ${liste(p)}.` };
  },
};

const familleRelative = {
  id: "relative-mineure", module: "scales", lecon: "scales-c4-01", titre: "Relatives mineures",
  niveaux: ["Do, Sol, Fa", "7 tonalités", "12 tonalités"],
  generer(niv, rng) {
    const r = choisir(rng, RACINES[niv]), rel = intervalle(r, 6, 9);
    if (!simple(rel)) return null;
    const bonne = `${nom(rel)} mineur`;
    const res = qcm(rng, bonne, [intervalle(r, 3, 4), intervalle(r, 5, 7), intervalle(r, 6, 8), intervalle(r, 2, 2), intervalle(r, 4, 5)].filter(simple).map(n => `${nom(n)} mineur`));
    return res && { q: `Quelle est la relative mineure de ${nom(r)} majeur ?`, ...res,
      exp: `La relative mineure est sur le 6e degré (une tierce mineure sous la tonique) : ${nom(r)} → ${nom(rel)}. Mêmes notes, autre point d'appui.` };
  },
};

const FEMININ = { maj: "majeure", min: "mineure", dim: "diminuée", aug: "augmentée" };

const familleTriades = {
  id: "triades", module: "harmony", lecon: "harm-c2-02", titre: "Construire une triade",
  niveaux: ["triades majeures, tonalités courantes", "majeures et mineures", "les 4 types, 12 fondamentales"],
  generer(niv, rng) {
    const types = { 1: ["maj"], 2: ["maj", "min"], 3: ["maj", "min", "dim", "aug"] }[niv];
    const t = choisir(rng, types), r = choisir(rng, RACINES[Math.max(2, niv)]), notes = notesAccord(r, t);
    if (!notes.every(simple)) return null;
    const bonne = liste(notes);
    const autres = ["maj", "min", "dim", "aug"].filter(x => x !== t).map(x => notesAccord(r, x)).filter(ns => ns.every(simple)).map(liste);
    const res = qcm(rng, bonne, [...autres, liste([r, intervalle(r, 3, 4), intervalle(r, 5, 6)]), liste([r, intervalle(r, 4, 5), intervalle(r, 5, 7)])]);
    const recette = { maj: "tierce majeure (4 demi-tons) + quinte juste (7)", min: "tierce mineure (3) + quinte juste (7)", dim: "tierce mineure (3) + quinte diminuée (6)", aug: "tierce majeure (4) + quinte augmentée (8)" }[t];
    return res && { q: `Quelles sont les notes de l'accord ${symbole(r, t)} ?`, ...res,
      exp: `${symbole(r, t)}, triade ${FEMININ[t]} = fondamentale + ${recette} : ${bonne}.` };
  },
};

const RECETTE_7 = {
  maj7: "tierce majeure, quinte juste, septième majeure", m7: "tierce mineure, quinte juste, septième mineure",
  "7": "tierce majeure, quinte juste, septième mineure", m7b5: "tierce mineure, quinte diminuée, septième mineure",
  dim7: "tierce mineure, quinte diminuée, septième diminuée",
};
// Les cinq types tenaient dans harm-c3-02 avant sa coupe en deux : qui a déjà
// fait la leçon d'après (harm-c3-03) sans la seconde moitié les a donc vus.
const diminuesVus = (contexte) => {
  const faites = contexte?.completedLessons;
  return !faites || !!(faites["harm-c3-02b"] || (faites["harm-c3-02"] && faites["harm-c3-03"]));
};

const familleSeptiemes = {
  id: "accords-7", module: "harmony", lecon: "harm-c3-02", titre: "Accords de septième",
  niveaux: ["maj7, m7 et 7", "maj7, m7 et 7, plus de tonalités", "les 5 types"],
  generer(niv, rng, contexte) {
    const types = niv < 3 || !diminuesVus(contexte) ? ["maj7", "m7", "7"] : ["maj7", "m7", "7", "m7b5", "dim7"];
    const t = choisir(rng, types), r = choisir(rng, RACINES[Math.max(1, niv)]), notes = notesAccord(r, t);
    if (!notes.every(simple)) return null;
    const bonne = liste(notes);
    const autres = ["maj7", "m7", "7", "m7b5"].filter(x => x !== t).map(x => notesAccord(r, x)).filter(ns => ns.every(simple)).map(liste);
    const res = qcm(rng, bonne, [...autres, liste([r, intervalle(r, 3, 4), intervalle(r, 5, 7), intervalle(r, 6, 9)])]);
    return res && { q: `Quelles sont les notes de ${symbole(r, t)} ?`, ...res,
      exp: `${symbole(r, t)} = fondamentale + ${RECETTE_7[t]} : ${bonne}.` };
  },
};

const familleGuideTones = {
  id: "guide-tones", module: "harmony", lecon: "harm-c3-03", titre: "Guide tones (3e et 7e)",
  niveaux: ["accords 7", "accords 7, maj7 et m7", "12 fondamentales"],
  generer(niv, rng) {
    const t = niv === 1 ? "7" : choisir(rng, ["7", "maj7", "m7"]), r = choisir(rng, RACINES[niv]), ns = notesAccord(r, t);
    if (!ns.every(simple)) return null;
    const bonne = `${nom(ns[1])} et ${nom(ns[3])}`;
    const res = qcm(rng, bonne, [`${nom(ns[0])} et ${nom(ns[2])}`, `${nom(ns[0])} et ${nom(ns[1])}`, `${nom(ns[2])} et ${nom(ns[3])}`, `${nom(ns[1])} et ${nom(ns[2])}`]);
    return res && { q: `Quelles sont les guide tones de ${symbole(r, t)} ?`, ...res,
      exp: `Les guide tones sont la 3e et la 7e : ce sont elles qui disent si l'accord est majeur, mineur ou de dominante. ${symbole(r, t)} = ${liste(ns)} → ${bonne}.` };
  },
};

const familleHarmonisation = {
  id: "accords-de-la-gamme", module: "harmony", lecon: "harm-c5-01", titre: "Accords de la gamme majeure",
  niveaux: ["en Do, Sol, Fa", "7 tonalités", "12 tonalités"],
  generer(niv, rng) {
    const QUAL = ["maj", "min", "min", "maj", "maj", "min", "dim"];
    const r = choisir(rng, RACINES[niv]), g = gammeMajeure(r);
    if (!g.every(simple)) return null;
    const k = Math.floor(rng() * 7), degre = (i) => symbole(g[i % 7], QUAL[i % 7]), bonne = degre(k);
    const res = qcm(rng, bonne, [symbole(g[k], QUAL[k] === "maj" ? "min" : "maj"), degre(k + 1), degre(k + 6), symbole(g[k], "dim"), degre(k + 2)]);
    const ROMAINS = ["I", "ii", "iii", "IV", "V", "vi", "vii°"];
    return res && { q: `En ${nom(r)} majeur, quel accord se trouve sur le ${k + 1}e degré ?`, ...res,
      exp: `Harmonisation de la gamme majeure : I, ii, iii, IV, V, vi, vii°. Le ${k + 1}e degré (${ROMAINS[k]}) de ${nom(r)} majeur est ${bonne}.` };
  },
};

function familleMode(nomMode, lecon, num, dt, descr) {
  return {
    id: `mode-${nomMode}`, module: "scales", lecon, titre: `Note caractéristique : ${nomMode}`,
    niveaux: ["depuis des notes naturelles simples", "7 fondamentales", "12 fondamentales"],
    generer(niv, rng) {
      const r = choisir(rng, RACINES[niv]), c = intervalle(r, num, dt);
      if (!simple(c)) return null;
      const bonne = nom(c);
      const res = qcm(rng, bonne, [intervalle(r, num, dt + (dt % 2 ? 1 : -1)), intervalle(r, num, dt + 1), intervalle(r, num, dt - 1), intervalle(r, 3, 3), intervalle(r, 5, 7)].filter(simple).map(nom));
      return res && { q: `Quelle est la note caractéristique de ${nom(r)} ${nomMode} ?`, ...res,
        exp: `La note caractéristique du ${nomMode} est ${descr}. Depuis ${nom(r)} : ${bonne}.` };
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────
// OREILLE ET RYTHME — questions à écouter
// Chaque question porte `audio` : la description exacte de ce qui sera joué
// (audioEngine.jouerEcoute). Les tests comparent cette description à la
// bonne réponse : ce qu'on entend est forcément ce qui est corrigé.
// ─────────────────────────────────────────────────────────────────────────
const NOMS_TONE = NOTES_DIESES_EN;
export const midiVersTone = (m) => `${NOMS_TONE[m % 12]}${Math.floor(m / 12) - 1}`;
const nomMidi = (m) => NOMS_PC[m % 12];

const familleHauteur = {
  id: "oreille-hauteur", module: "scales", lecon: "scales-c1-03", titre: "Oreille : hauteur, ton, demi-ton", ecoute: true,
  niveaux: ["plus haute ou plus basse", "ton ou demi-ton, en montant", "ton ou demi-ton, en montant ou en descendant"],
  generer(niv, rng) {
    const base = entre(rng, 50, 62);
    if (niv === 1) {
      const ecart = entre(rng, 5, 12) * (rng() < 0.5 ? 1 : -1), deux = base + ecart;
      const o = ["Plus haute", "Plus basse"], a = ecart > 0 ? 0 : 1;
      return { q: "Écoute les deux notes. La deuxième est-elle plus haute ou plus basse que la première ?", o, a,
        audio: { type: "intervalle", notes: [midiVersTone(base), midiVersTone(deux)], mode: "ascending" },
        exp: `Tu as entendu ${nomMidi(base)} puis ${nomMidi(deux)} : la deuxième note est ${ecart > 0 ? "plus haute" : "plus basse"}, de ${Math.abs(ecart)} demi-tons.` };
    }
    const pas = rng() < 0.5 ? 1 : 2, sens = niv === 3 && rng() < 0.5 ? -1 : 1, deux = base + sens * pas;
    const o = niv === 2 ? ["Un demi-ton", "Un ton"] : ["Demi-ton en montant", "Ton en montant", "Demi-ton en descendant", "Ton en descendant"];
    const a = niv === 2 ? pas - 1 : (sens > 0 ? 0 : 2) + (pas - 1);
    return { q: niv === 2 ? "Écoute les deux notes. Sont-elles séparées d'un ton ou d'un demi-ton ?" : "Écoute les deux notes. Quel écart, et dans quel sens ?", o, a,
      audio: { type: "intervalle", notes: [midiVersTone(base), midiVersTone(deux)], mode: "ascending" },
      exp: `${nomMidi(base)} puis ${nomMidi(deux)} : ${pas === 1 ? "un demi-ton, les deux notes sont collées (1 case)" : "un ton, il y a une note entre les deux (2 cases)"}${niv === 3 ? `, en ${sens > 0 ? "montant" : "descendant"}` : ""}.` };
  },
};

const familleIntervallesOreille = {
  id: "oreille-intervalles", module: "scales", lecon: "scales-c1-05", titre: "Oreille : intervalles", ecoute: true,
  niveaux: ["tierce majeure, quinte ou octave", "seconde, tierce, quarte ou quinte", "tierce mineure ou majeure, quarte, quinte — parfois jouées ensemble"],
  generer(niv, rng) {
    const choix = {
      1: [["Tierce majeure", 4], ["Quinte juste", 7], ["Octave", 12]],
      2: [["Seconde majeure", 2], ["Tierce majeure", 4], ["Quarte juste", 5], ["Quinte juste", 7]],
      3: [["Tierce mineure", 3], ["Tierce majeure", 4], ["Quarte juste", 5], ["Quinte juste", 7]],
    }[niv];
    const [nomI, dt] = choisir(rng, choix), base = entre(rng, 45, 57), ensemble = niv === 3 && rng() < 0.4;
    const o = melanger(rng, choix.map(c => c[0]));
    return { q: ensemble ? "Écoute les deux notes jouées ensemble. Quel intervalle ?" : "Écoute les deux notes. Quel intervalle entends-tu ?", o, a: o.indexOf(nomI),
      audio: { type: "intervalle", notes: [midiVersTone(base), midiVersTone(base + dt)], mode: ensemble ? "harmonic" : "ascending" },
      exp: `C'était une ${nomI.toLowerCase()} : ${dt} demi-tons, de ${nomMidi(base)} à ${nomMidi(base + dt)}.` };
  },
};

const QUALITES = { maj: ["Majeur", [0, 4, 7]], min: ["Mineur", [0, 3, 7]], dim: ["Diminué", [0, 3, 6]], aug: ["Augmenté", [0, 4, 8]] };
const familleQualiteOreille = {
  id: "oreille-accords", module: "harmony", lecon: "harm-c2-01", titre: "Oreille : qualité d'accord", ecoute: true,
  niveaux: ["majeur ou mineur", "les 4 types de triades", "les 4 types, parfois arpégés"],
  generer(niv, rng) {
    const types = niv === 1 ? ["maj", "min"] : ["maj", "min", "dim", "aug"];
    const t = choisir(rng, types), racine = entre(rng, 48, 55), arpege = niv === 3 && rng() < 0.5;
    const notes = [...QUALITES[t][1], 12].map(i => racine + i);
    const o = types.map(x => QUALITES[x][0]);
    const couleur = { maj: "tierce majeure : le son le plus stable et lumineux", min: "tierce mineure : plus sombre", dim: "tierce mineure et quinte diminuée : tendu, instable", aug: "tierce majeure et quinte augmentée : suspendu, étrange" }[t];
    return { q: arpege ? "Écoute l'accord joué note à note. Quelle qualité ?" : "Écoute l'accord. Quelle qualité ?", o, a: o.indexOf(QUALITES[t][0]),
      audio: { type: "accord", notes: notes.map(midiVersTone), arpege },
      exp: `${QUALITES[t][0]} (${couleur}). Notes : ${notes.slice(0, 3).map(nomMidi).join(" - ")}.` };
  },
};

// Figures rythmiques par temps : [nom lisible, cases qui sonnent]
const FIGURES = {
  2: { noire: ["noire", [0]], croches: ["2 croches", [0, 1]], silence: ["silence", []], contretemps: ["silence + croche", [1]] },
  4: { noire: ["noire", [0]], croches: ["2 croches", [0, 2]], doubles: ["4 doubles", [0, 1, 2, 3]], croche2d: ["croche + 2 doubles", [0, 2, 3]], deuxdcroche: ["2 doubles + croche", [0, 1, 2]] },
};
const familleDictee = {
  id: "rythme-dictee", module: "rhythm", lecon: "rhy-c2-04", titre: "Rythme : dictée", ecoute: true,
  niveaux: ["noires et croches", "noires, croches et silences", "avec des doubles-croches"],
  generer(niv, rng) {
    const pas = niv === 3 ? 4 : 2;
    const permises = niv === 1 ? ["noire", "croches"] : niv === 2 ? ["noire", "croches", "silence", "contretemps"] : ["noire", "croches", "doubles", "croche2d", "deuxdcroche"];
    const tirer = () => { const m = Array.from({ length: 4 }, () => choisir(rng, permises)); if (niv === 2 || niv === 1) m[0] = choisir(rng, ["noire", "croches"]); return m; };
    const mesure = tirer();
    const cle = (m) => m.join(",");
    const variantes = new Map([[cle(mesure), mesure]]);
    for (let essai = 0; essai < 60 && variantes.size < 4; essai++) {   // leurres : 1 ou 2 temps changés
      const v = [...mesure]; const nb = rng() < 0.6 ? 1 : 2;
      for (let k = 0; k < nb; k++) { const i = niv <= 2 ? entre(rng, 1, 3) : entre(rng, 0, 3); v[i] = choisir(rng, permises.filter(f => f !== v[i])); }
      variantes.set(cle(v), v);
    }
    if (variantes.size < 4) return null;
    const mesures = melanger(rng, [...variantes.values()]);
    const attaques = (m) => m.flatMap((f, t) => FIGURES[pas][f][1].map(c => t * pas + c));
    const decrire = (m) => m.map(f => FIGURES[pas][f][0]).join(" · ");
    return { q: "Écoute la mesure (après le décompte). Quelle grille correspond ?", o: mesures.map(decrire), a: mesures.findIndex(m => cle(m) === cle(mesure)),
      grilles: mesures.map(m => ({ pas, attaques: attaques(m) })),
      audio: { type: "rythme", bpm: niv === 3 ? 66 : 76, pas, attaques: attaques(mesure) },
      exp: `Tu as entendu : ${decrire(mesure)}. Astuce : compte « 1 et 2 et 3 et 4 et » à voix haute pendant l'écoute.` };
  },
};

// ── Lire une mesure (lecture de notation, pas d'écoute) ──────────────────
// Valeurs qui composent une mesure de 4 temps, avec leur durée EN TEMPS et le
// nombre d'ATTAQUES qu'elles produisent (toujours 1 : une ronde tenue 4
// temps n'est frappée qu'une fois). `silence` : un soupir ou demi-soupir,
// qui occupe sa durée sans aucune attaque.
const VALEURS_MESURE = {
  1:  [{ duree: 1 }],                                    // noire
  2:  [{ duree: 2 }],                                     // blanche
  4:  [{ duree: 4 }],                                     // ronde
  v5: [{ duree: 0.5 }],                                   // croche
  s1: [{ duree: 1, silence: true }],                      // soupir
  s5: [{ duree: 0.5, silence: true }],                     // demi-soupir
};
/** Construit une mesure de 4 temps en tirant des valeurs au hasard parmi celles permises, jusqu'à la remplir exactement. */
function tirerMesure(rng, cles) {
  let reste = 4, jetons = [], essais = 0;
  while (reste > 1e-9 && essais++ < 40) {
    const possibles = cles.filter(k => VALEURS_MESURE[k][0].duree <= reste + 1e-9);
    if (!possibles.length) return null;
    const k = choisir(rng, possibles);
    jetons.push({ ...VALEURS_MESURE[k][0] });
    reste -= VALEURS_MESURE[k][0].duree;
  }
  return Math.abs(reste) < 1e-9 ? jetons : null;
}
/** Jetons → grille MiniGrille (pas=4 : la double-croche sert d'unité commune à toutes les valeurs, y compris la croche à 0,5 temps). */
function grilleDeMesure(jetons) {
  const attaques = []; let t = 0;
  for (const j of jetons) { if (!j.silence) attaques.push(Math.round(t * 4)); t += j.duree; }
  return { pas: 4, attaques };
}
const familleLectureMesure = {
  id: "rythme-lecture-mesure", module: "rhythm", lecon: "rhy-c2-01", titre: "Rythme : lire une mesure",
  niveaux: ["noires, blanches, rondes", "+ les croches", "+ les silences"],
  generer(niv, rng, contexte) {
    const aCroches = !!contexte?.completedLessons?.["rhy-c2-02"];
    const aSilences = !!contexte?.completedLessons?.["rhy-c2-04"];
    const effectif = niv >= 3 && aSilences ? 3 : niv >= 2 && aCroches ? 2 : 1;
    const cles = effectif === 1 ? [1, 2, 4] : effectif === 2 ? [1, 2, 4, "v5", "v5"] : [1, 2, 4, "v5", "v5", "s1", "s5"];
    const jetons = tirerMesure(rng, cles);
    if (!jetons || jetons.length < 2) return null;
    const bonne = jetons.filter(j => !j.silence).length;
    const o = melanger(rng, [...new Set([bonne, Math.max(1, bonne - 1), bonne + 1, bonne + 2])]).map(String);
    if (o.length < 4) return null;
    const nomsValeur = (j) => j.duree === 4 ? "une ronde" : j.duree === 2 ? "une blanche" : j.duree === 1 ? (j.silence ? "un soupir" : "une noire") : (j.silence ? "un demi-soupir" : "une croche");
    return { q: "Regarde la grille. Combien de notes sont réellement jouées (attaques) dans cette mesure ?", o, a: o.indexOf(String(bonne)),
      grilleQuestion: grilleDeMesure(jetons),
      exp: `De gauche à droite : ${jetons.map(nomsValeur).join(", ")}. ${bonne} note${bonne > 1 ? "s" : ""} jouée${bonne > 1 ? "s" : ""}${jetons.some(j => j.silence) ? " — les silences occupent du temps sans sonner" : ""}.` };
  },
};

// ── Le sens du geste (main droite, mouvement pendulaire) ─────────────────
// Règle de rhy-c4-01, rhy-c2-02 et rhy-c2-02b : la main ne s'arrête jamais. Elle descend
// sur chaque temps et chaque subdivision paire, remonte sur chaque
// subdivision impaire — un pur mouvement de pendule, qu'on joue la corde ou
// non à cet instant.
const NOMS_SUBDIVISION = ["1", "e", "et", "a"];
function nomPosition(pas) {
  const temps = Math.floor(pas / 4) + 1, reste = pas % 4;
  return reste === 0 ? String(temps) : (reste === 2 ? "et du " + temps : NOMS_SUBDIVISION[reste] + " du " + temps);
}
const familleGeste = {
  id: "rythme-sens-du-geste", module: "rhythm", lecon: "rhy-c4-01", titre: "Rythme : le sens du geste",
  niveaux: ["sur les temps et les « et »", "sur toutes les doubles-croches", "sur les positions les plus piégeuses"],
  generer(niv, rng, contexte) {
    // Les doubles étaient dans rhy-c2-02 avant sa coupe en deux : qui avait
    // déjà fait la leçon suivante (rhy-c4-01) les connaît.
    const faites = contexte?.completedLessons || {};
    const aDoubles = !!(faites["rhy-c2-02b"] || (faites["rhy-c2-02"] && faites["rhy-c4-01"]));
    const effectif = niv >= 2 && aDoubles ? niv : 1;
    const piege = effectif === 3 && rng() < 0.7;
    const pas = effectif === 1
      ? choisir(rng, [0, 2, 4, 6, 8, 10, 12, 14])
      : piege ? choisir(rng, [1, 3, 5, 7, 9, 11, 13, 15])
      : entre(rng, 0, 15);
    const descend = pas % 2 === 0;
    const o = ["Vers le bas", "Vers le haut"];
    return { q: "Sur la position « " + nomPosition(pas) + " » de la mesure, la main va…", o, a: descend ? 0 : 1,
      exp: "La main ne s'arrête jamais : bas sur chaque position paire, haut sur chaque impaire — même sans toucher la corde. « " + nomPosition(pas) + " » est " + (descend ? "paire : vers le bas." : "impaire : vers le haut.") };
  },
};

const familleBinaire = {
  id: "rythme-binaire-ternaire", module: "rhythm", lecon: "rhy-c2-03", titre: "Rythme : binaire ou ternaire", ecoute: true,
  niveaux: ["croches continues, tempo lent", "croches continues, tempo plus rapide", "avec des silences"],
  generer(niv, rng) {
    const swing = rng() < 0.5, bpm = niv === 1 ? 80 : entre(rng, 96, 116);
    let attaques = [0, 1, 2, 3, 4, 5, 6, 7];
    if (niv === 3) attaques = attaques.filter(i => i % 2 === 0 || rng() < 0.6);   // on garde les temps, on retire des croches
    const o = ["Binaire (croches égales)", "Ternaire (longue-courte, shuffle)"];
    return { q: "Écoute la mesure. Binaire ou ternaire ?", o, a: swing ? 1 : 0,
      audio: { type: "rythme", bpm, pas: 2, attaques, swing },
      exp: swing ? "Ternaire : chaque temps est divisé en trois, et on joue la 1re et la 3e partie. Ça balance : longue, courte." : "Binaire : chaque temps est coupé en deux moitiés égales. C'est régulier, droit." };
  },
};

const familleOreilleManche = {
  id: "oreille-manche", module: "neck", lecon: "neck-c2-01", titre: "Oreille : retrouver la note sur la corde 6", ecoute: true,
  niveaux: ["cases 3, 5, 7 ou 12", "notes naturelles, cases 1 à 12", "toutes les cases, voisines proches"],
  generer(niv, rng) {
    const pool = { 1: [3, 5, 7, 12], 2: [1, 3, 5, 7, 8, 10, 12], 3: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }[niv];
    const cas = choisir(rng, pool);
    const leurres = niv === 3 ? [cas - 2, cas - 1, cas + 1, cas + 2].filter(c => c >= 1 && c <= 12) : pool;
    const nb = niv === 1 ? 3 : 4;
    const autres = melanger(rng, leurres.filter(c => c !== cas)).slice(0, nb - 1);
    if (autres.length < nb - 1) return null;
    return { q: "Tu entends la corde 6 à vide, puis une note de la même corde. Touche-la.",
      ...surLeManche({ cibles: [[6, cas]], depart: [[6, 0]], choix: [cas, ...autres].sort((a, b) => a - b).map(c => [6, c]), fenetre: [0, Math.max(cas, ...autres) > 7 ? 12 : 7] }),
      audio: { type: "intervalle", notes: [midiVersTone(40), midiVersTone(40 + cas)], mode: "ascending" },
      exp: `La corde à vide sonne Mi. La note entendue est ${noteManche(6, cas)}, ${cas} demi-tons plus haut : case ${cas}.${cas === 12 ? " C'est l'octave : la même note, plus aiguë." : ""}` };
  },
};

/**
 * Rejouer une phrase entendue, note après note, dans la position 1 de la
 * pentatonique : relever à l'oreille, sans tablature. La tonique est déjà
 * posée ; seules les notes de la position sont proposées.
 */
const PENTA_POSITION_1 = [[6, 0], [6, 3], [5, 0], [5, 2], [4, 0], [4, 2], [3, 0], [3, 2], [2, 0], [2, 3], [1, 0], [1, 3]];
const famillePhrase = {
  id: "oreille-phrase", module: "scales", lecon: "scales-c3-02", titre: "Oreille : rejouer une phrase", ecoute: true,
  niveaux: ["2 notes à trouver, en La, sans saut", "3 notes à trouver, en La", "4 notes à trouver, dans d'autres tonalités"],
  generer(niv, rng) {
    // Tonalités dont la position 1 tient entre les cases 1 et 12.
    const r = niv === 3 ? choisir(rng, [N(3, 1), N(4), N(5), N(6), N(0)]) : N(5);
    const p = pentaMineure(r);
    if (!p.every(simple)) return null;
    const barre = casesDeLaNote(pc(r), [1, 9], [6])[0][1];
    const position = PENTA_POSITION_1.map(([c, f]) => [c, barre + f]);
    const debut = choisir(rng, niv === 1 ? [5, 10] : [0, 5, 10]);   // les trois toniques de la position
    const nb = niv + 1, saut = niv === 1 ? 1 : 2, rangs = [debut];
    while (rangs.length <= nb) {
      const ici = rangs.at(-1);
      const possibles = [];
      for (let k = Math.max(0, ici - saut); k <= Math.min(position.length - 1, ici + saut); k++) if (k !== ici) possibles.push(k);
      rangs.push(choisir(rng, possibles));
    }
    const phrase = rangs.map(k => position[k]);
    const noms = Object.fromEntries(p.map(n => [pc(n), nom(n)]));
    const dire = ([c, f]) => `${noms[midiCase([c, f]) % 12]} (corde ${c}, case ${f})`;
    return { q: `La phrase part de ${nom(r)}. Écoute, puis touche les ${nb} notes suivantes.`,
      ...surLeManche({ suite: phrase.slice(1), depart: [phrase[0]], choix: position, fenetre: [Math.max(1, barre - 2), Math.max(1, barre - 2) + 6], noms }),
      audio: { type: "melodie", notes: phrase.map(toneCase) },
      exp: `La phrase : ${phrase.map(dire).join(" → ")}.` };
  },
};

const DEGRES_ACCORDS = { I: [0, [0, 4, 7], "I (tonique)"], IV: [5, [0, 4, 7], "IV (sous-dominante)"], V: [7, [0, 4, 7], "V (dominante)"], vi: [9, [0, 3, 7], "vi (relatif mineur)"] };
const familleFonctions = {
  id: "oreille-fonctions", module: "harmony", lecon: "harm-c6-01", titre: "Oreille : quel accord arrive ?", ecoute: true,
  niveaux: ["IV ou V", "I, IV ou V", "dans une tonalité différente à chaque fois"],
  generer(niv, rng, contexte) {
    // Le vi n'est proposé qu'une fois la progression pop (I-V-vi-IV) étudiée :
    // le niveau ne garantit pas à lui seul que la leçon a été vue.
    const avecVi = niv === 3 && !!contexte?.completedLessons?.["harm-c6-02"];
    const choix = niv === 1 ? ["IV", "V"] : avecVi ? ["I", "IV", "V", "vi"] : ["I", "IV", "V"];
    const d = choisir(rng, choix), tonique = niv === 3 ? entre(rng, 45, 55) : choisir(rng, [48, 50, 52]);
    const accord = (deg) => { const [dec, pile] = DEGRES_ACCORDS[deg]; return [...pile, 12].map(i => tonique + dec + i); };
    const o = choix.map(k => DEGRES_ACCORDS[k][2]);
    // Nom USUEL de la tonalité (Lab majeur, pas Sol# majeur) : RACINES[3]
    // contient les 12 tonalités majeures orthographiées.
    const nomT = nom(RACINES[3].find(r => pc(r) === tonique % 12));
    const pourquoi = { I: "c'était encore la tonique : aucun mouvement", IV: "le IV s'éloigne de la tonique en douceur, sans tension", V: "le V crée une tension qui appelle le retour à la tonique", vi: "le vi est mineur : même famille que le I, en plus sombre" }[d];
    return { q: "Écoute : d'abord l'accord I (la tonique), puis un autre accord. Lequel ?", o, a: o.indexOf(DEGRES_ACCORDS[d][2]),
      audio: { type: "suite", accords: [accord("I").map(midiVersTone), accord(d).map(midiVersTone)] },
      exp: `C'était le ${DEGRES_ACCORDS[d][2]} : ${pourquoi}. Ici, en ${nomT} majeur.` };
  },
};

// ── Oreille, suite : les données viennent de store/oreille.js, partagées avec
// l'écran Ear Training (mêmes noms, mêmes hauteurs, mêmes tonalités).
const familleIntervallesComplets = {
  id: "oreille-intervalles-complets", module: "scales", lecon: "scales-c1-06", titre: "Oreille : les 12 intervalles", ecoute: true,
  niveaux: ["sixtes, septièmes et octave, en montant", "les 12 intervalles, en montant ou en descendant", "les 12 intervalles, parfois joués ensemble"],
  generer(niv, rng) {
    const pool = niv === 1 ? [8, 9, 10, 11, 12] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const dt = choisir(rng, pool);
    const mode = niv === 1 ? "ascending" : niv === 2 ? choisir(rng, ["ascending", "descending"]) : choisir(rng, ["ascending", "descending", "harmonic"]);
    // Leurres VOISINS de préférence (±1 ou ±2 demi-tons) : c'est entre
    // voisins que l'oreille hésite, pas entre une seconde et une octave.
    const voisins = melanger(rng, pool.filter(x => x !== dt && Math.abs(x - dt) <= 2));
    const loin = melanger(rng, pool.filter(x => x !== dt && Math.abs(x - dt) > 2));
    const o = melanger(rng, [dt, ...[...voisins, ...loin].slice(0, 3)].map(x => INTERVALLES_OREILLE[x].nom));
    const base = entre(rng, 45, 57);
    const comment = { ascending: "en montant", descending: "en descendant", harmonic: "jouées ensemble" }[mode];
    return { q: `Écoute les deux notes (${comment}). Quel intervalle ?`, o, a: o.indexOf(INTERVALLES_OREILLE[dt].nom),
      audio: { type: "intervalle", notes: [midiVersTone(base), midiVersTone(base + dt)], mode },
      exp: `C'était une ${INTERVALLES_OREILLE[dt].nom.toLowerCase()} : ${dt} demi-ton${dt > 1 ? "s" : ""}, de ${nomMidi(base)} à ${nomMidi(base + dt)}. Repère : ${INTERVALLES_OREILLE[dt].repere}` };
  },
};

const familleSeptiemesOreille = {
  id: "oreille-accords-7", module: "harmony", lecon: "harm-c3-02", titre: "Oreille : accords de septième", ecoute: true,
  niveaux: ["maj7, 7 ou m7", "maj7, 7, m7 ou demi-diminué", "les 5 types, parfois arpégés"],
  generer(niv, rng, contexte) {
    const types = niv === 1 || !diminuesVus(contexte) ? ["maj7", "dom7", "min7"] : niv === 2 ? ["maj7", "dom7", "min7", "min7b5"] : ["maj7", "dom7", "min7", "min7b5", "dim7"];
    const t = choisir(rng, types), racine = entre(rng, 48, 55), arpege = niv === 3 && rng() < 0.4;
    const o = melanger(rng, [t, ...melanger(rng, types.filter(x => x !== t)).slice(0, 3)]).map(x => QUALITES_OREILLE[x].nom);
    const notes = voicingAccord(racine, QUALITES_OREILLE[t].iv);
    return { q: arpege ? "Écoute l'accord joué note à note. Quel accord de septième ?" : "Écoute l'accord. Quel accord de septième ?", o, a: o.indexOf(QUALITES_OREILLE[t].nom),
      audio: { type: "accord", notes: notes.map(midiVersTone), arpege },
      exp: `${QUALITES_OREILLE[t].nom} : ${QUALITES_OREILLE[t].couleur}. Notes : ${notes.slice(0, 4).map(nomMidi).join(" - ")}.` };
  },
};

const familleDicteeMelodique = {
  id: "oreille-dictee-melodique", module: "scales", lecon: "scales-c2-03", titre: "Oreille : dictée mélodique", ecoute: true,
  niveaux: NIVEAUX_DICTEE.slice(0, 3).map(n => n.libelle),
  generer(niv, rng) {
    const d = tirerDictee(rng, niv), max = NIVEAUX_DICTEE[niv - 1].degreMax;
    const libelle = (degres) => degres.map(x => d.touches[x].nom).join(" – ");
    const variantes = new Map([[libelle(d.degres), d.degres]]);
    // Leurres : la même mélodie avec une ou deux notes changées (jamais la
    // première, qui est la tonique annoncée).
    for (let essai = 0; essai < 80 && variantes.size < 4; essai++) {
      const v = [...d.degres];
      for (let k = 0; k < (rng() < 0.7 ? 1 : 2); k++) {
        const i = entre(rng, 1, v.length - 1);
        const possibles = [];
        for (let x = 0; x <= max; x++) if (x !== v[i] && x !== v[i - 1] && x !== v[i + 1]) possibles.push(x);
        if (possibles.length) v[i] = choisir(rng, possibles);
      }
      variantes.set(libelle(v), v);
    }
    if (variantes.size < 4) return null;
    const o = melanger(rng, [...variantes.keys()]);
    return { q: `Tonalité : ${d.tonalite}. Écoute l'accord de référence, puis la mélodie : elle part de la tonique (${d.touches[0].nom}). Quelles notes ?`, o, a: o.indexOf(libelle(d.degres)),
      audio: { type: "melodie", reference: d.reference.map(midiVersTone), notes: d.midi.map(midiVersTone) },
      exp: `Tu as entendu ${libelle(d.degres)}, soit les degrés ${d.degres.map(x => x + 1).join(" - ")}. Astuce : chante la tonique dans ta tête et compte les marches de la gamme.` };
  },
};

const MAJEURES = ["I-IV-V-I", "I-V-vi-IV", "I-vi-IV-V", "I-IV-vi-V", "I-vi-ii-V"];
const MINEURES = ["i-iv-v-i", "i-VI-III-VII", "i-VI-VII-i"];
const HARMONIQUES = ["i-iv-V-i", "i-VII-VI-V"];
const familleProgressionsOreille = {
  id: "oreille-progressions", module: "harmony", lecon: "harm-c5-02", titre: "Oreille : suites d'accords", ecoute: true,
  niveaux: ["suites majeures", "suites majeures et mineures", "avec le mineur harmonique (V majeur)"],
  generer(niv, rng, contexte) {
    // Le mineur harmonique n'arrive qu'une fois sa leçon faite.
    const harmonique = niv === 3 && !!contexte?.completedLessons?.["scales-c6-01"];
    const pool = niv === 1 ? MAJEURES : harmonique ? [...MAJEURES, ...MINEURES, ...HARMONIQUES] : [...MAJEURES, ...MINEURES];
    const cle = choisir(rng, pool), mineur = PROGRESSIONS[cle].mineur;
    // Leurres de même couleur de préférence : distinguer majeur et mineur
    // est le plus facile, c'est l'ordre des degrés qui s'entraîne.
    const meme = melanger(rng, pool.filter(k => k !== cle && PROGRESSIONS[k].mineur === mineur));
    const autre = melanger(rng, pool.filter(k => k !== cle && PROGRESSIONS[k].mineur !== mineur));
    const cles = melanger(rng, [cle, ...[...meme, ...autre].slice(0, 3)]);
    // NOMS d'accords d'abord, chiffres romains à dose croissante avec le
    // niveau (20 % → 55 %, jamais tous) : la famille suit la leçon du
    // chiffrage (harm-c5-02), les chiffres sont donc déjà vus, mais les noms
    // restent le format principal (store/oreille.js, partChiffresRomains).
    const format = formatSuite(rng, { leconFaite: true, niveau: niv });
    const romains = format === "romains";
    // En noms, toutes les options partent de la même tonique, annoncée.
    const p = tirerProgression(rng, cle, romains ? undefined : choisir(rng, toniquesPour(cles)));
    const libelle = (k) => (romains ? romainDe(k) : libelleNomsSuite(k, p.toniquePc));
    const o = cles.map(libelle);
    return { q: `Tonique : ${nomTonique(p.toniquePc)}. Écoute la suite d'accords (le premier accord est la tonique). ${romains ? "Quels degrés ?" : "Quels accords ?"}`,
      o, a: o.indexOf(libelle(cle)),
      audio: { type: "suite", accords: p.accords.map(a => a.map(midiVersTone)) },
      // Toujours les noms ET les chiffres : c'est ainsi que le lien s'apprend.
      exp: `${correctionSuite(p, true)}${p.mineur ? " Majuscule = accord majeur, minuscule = accord mineur." : ""}` };
  },
};

export const FAMILLES = [
  familleCorde(6, "neck-c2-01", "6"),
  familleCorde(5, "neck-c2-02", "5"),
  familleCorde(4, "neck-c2-03", "4"),
  familleCorde(3, "neck-c2-04", "3"),
  familleCorde(2, "neck-c2-05", "2"),
  familleCorde(1, "neck-c2-05", "1"),
  familleTonsDemiTons,
  familleIntervalles("intervalles-simples", "scales-c1-05", "Intervalles : seconde, tierce, quarte, quinte", ["seconde_maj", "tierce_min", "tierce_maj", "quarte", "quinte"]),
  familleIntervalles("intervalles-complets", "scales-c1-06", "Intervalles : sixte et septième", ["sixte_min", "sixte_maj", "septieme_min", "septieme_maj"]),
  familleOctave(6, 4, "neck-c3-01", "octaves-6-4"),
  familleOctave(5, 3, "neck-c3-02", "octaves-5-3"),
  familleOctave(4, 2, "neck-c3-03", "octaves-4-2"),
  familleOctave(3, 1, "neck-c3-03", "octaves-3-1"),
  familleIntervallesManche,
  familleDegres,
  familleTriades,
  familleArmures,
  famillePenta,
  familleRelative,
  familleSeptiemes,
  familleGuideTones,
  familleHarmonisation,
  familleMode("dorien", "scales-c5-02", 6, 9, "la sixte majeure"),
  familleMode("phrygien", "scales-c5-03", 2, 1, "la seconde mineure (♭2)"),
  familleMode("lydien", "scales-c5-04", 4, 6, "la quarte augmentée (#4)"),
  familleMode("mixolydien", "scales-c5-05", 7, 10, "la septième mineure (♭7)"),
  familleHauteur,
  familleIntervallesOreille,
  familleQualiteOreille,
  familleDictee,
  familleBinaire,
  familleOreilleManche,
  famillePhrase,
  familleFonctions,
  familleIntervallesComplets,
  familleSeptiemesOreille,
  familleDicteeMelodique,
  familleProgressionsOreille,
  familleLectureMesure,
  familleGeste,
];
const PAR_ID = new Map(FAMILLES.map(f => [f.id, f]));
export const idQuestion = (familleId) => `gen:${familleId}`;
export const familleDe = (questionId) => PAR_ID.get(String(questionId).replace(/^gen:/, "")) || null;

// ─────────────────────────────────────────────────────────────────────────
// ADAPTATION
// ─────────────────────────────────────────────────────────────────────────
/**
 * Niveau d'une famille (1 à 3), déduit de son historique de révision :
 * 3 réussites → niveau 2, 8 réussites → niveau 3. Une erreur à la dernière
 * réponse fait redescendre d'un cran : on consolide avant de remonter.
 * Règle volontairement simple, pour pouvoir l'expliquer à l'élève.
 */
export function niveauFamille(historique) {
  const h = historique || {};
  const reussites = h.successes || 0;
  let n = reussites >= 8 ? 3 : reussites >= 3 ? 2 : 1;
  if ((h.attempts || 0) > 0 && (h.streak || 0) === 0) n = Math.max(1, n - 1);
  return n;
}
/**
 * Réussites qui manquent pour atteindre le niveau suivant (null au niveau max).
 * En consolidation (redescendu d'un cran après une erreur), UNE réussite
 * suffit à remonter : c'est l'erreur récente qui a fait redescendre. Avant,
 * seul le total comptait, et l'écran affichait « niveau max » à côté d'une
 * jauge à 2 sur 3.
 */
export function avantNiveauSuivant(historique) {
  const h = historique || {};
  const r = h.successes || 0;
  const base = r >= 8 ? 3 : r >= 3 ? 2 : 1;
  if (niveauFamille(h) < base) return 1;
  return base === 3 ? null : base === 2 ? 8 - r : 3 - r;
}

/** Familles débloquées : celles dont la leçon est terminée. */
export const famillesDisponibles = (completedLessons) => FAMILLES.filter(f => completedLessons?.[f.lecon]);

/**
 * Une question de la famille, au niveau de l'élève. Plusieurs tentatives :
 * un tirage peut être rejeté (double altération, pas assez de leurres
 * fiables) plutôt que de produire une question bancale.
 */
export function genererQuestion(famille, niveau, rng = Math.random, contexte = null) {
  for (let essai = 0; essai < 25; essai++) {
    const q = famille.generer(niveau, rng, contexte);
    if (q && (q.manche ? !defautManche(q.manche) : q.o.length >= 2 && new Set(q.o).size === q.o.length && q.a >= 0 && q.a < q.o.length)) {
      return {
        ...q,
        id: idQuestion(famille.id),
        courseId: famille.module,
        lessonId: famille.lecon,
        lvl: niveau,
        xp: 20 + 10 * niveau,
        genere: true,
        famille: famille.titre,
        niveauFamille: niveau,
        libelleNiveau: famille.niveaux[niveau - 1],
        ecoute: !!famille.ecoute,
      };
    }
  }
  return null;
}

/**
 * Une instance par famille débloquée, au niveau de l'élève : à mêler au
 * vivier de la révision. Le moteur de révision choisit ensuite, comme pour
 * les questions écrites, ce qui est dû ou nouveau.
 */
export function questionsGenereesPour(state, rng = Math.random) {
  const hist = state?.reviewHistory || {};
  return famillesDisponibles(state?.completedLessons)
    .map(f => genererQuestion(f, niveauFamille(hist[idQuestion(f.id)]), rng, { completedLessons: state?.completedLessons }))
    .filter(Boolean);
}

/**
 * Les compétences débloquées, sous forme d'éléments légers ({ id, lessonId })
 * — sans générer de question. Permet au moteur de révision de compter ce qui
 * est dû ou nouveau (getReviewStats), par exemple pour la recommandation.
 */
export const itemsGeneres = (completedLessons) =>
  famillesDisponibles(completedLessons).map(f => ({ id: idQuestion(f.id), lessonId: f.lecon }));

/** Domaine d'affichage d'une compétence. */
export const domaineDe = (f) => f.module === "rhythm" ? "Rythme" : f.ecoute ? "Oreille" : f.module === "neck" ? "Manche" : "Théorie";

/** Vue d'ensemble pour l'écran de progression : famille, niveau, ce qui reste. */
export function progressionFamilles(state) {
  const hist = state?.reviewHistory || {};
  return famillesDisponibles(state?.completedLessons).map(f => {
    const h = hist[idQuestion(f.id)];
    const niveau = niveauFamille(h);
    return { id: f.id, titre: f.titre, module: f.module, domaine: domaineDe(f), niveau, libelle: f.niveaux[niveau - 1], restant: avantNiveauSuivant(h), commencee: !!h, derniereFois: h?.lastSeen || null };
  });
}
