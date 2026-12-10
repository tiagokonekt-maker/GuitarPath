// Tocaí — src/music/banqueGrattage.js
// Choix de l'échantillon à jouer pour chaque coup, d'après la banque décrite
// dans public/audio/grattage/banque.json. Données pures, testables.
//
// Deux formats de banque :
//  - « coups isolés » (sans champ version) : la banque actuelle, un coup
//    enregistré seul par échantillon (GuitarSet) ;
//  - « prises » (version 2) : de vraies rythmiques jouées en continu sur un
//    clic, puis découpées coup par coup avec leur contexte
//    (banc/grattages-brut/outils/construire.mjs). Chaque échantillon garde la
//    résonance du coup d'avant dans son amorce, l'accord qui sonne jusqu'au
//    coup suivant, et le décalage du guitariste sur le clic (son groove).
//
// ══ Format « coups isolés » ══════════════════════════════════════════════════
// {
//   "etouffe": { "bas": [prise…], "haut": [prise…] },
//   "percussion": { "frappe": [prise…], "golpe": [prise…] },
//   "accords": [
//     { "id": "la-m", "nom": "La m", "bas": [prise…], "haut": [prise…],
//       "basCourt": [prise…], "hautCourt": [prise…] },
//     { "id": "sol", "nom": "Sol", "source": "la", "demiTons": -2 }   // transposé
//   ]
// }
// prise = { "f": "fichier.m4a", "debut": 1.234, "duree": 1.8,
//           "nuance": "normal" | "fort" | "leger", "gain": 0.9, "tchk": true }
//   debut/duree (s) : une prise peut être un extrait d'une longue prise.
//   gain : correction de niveau calculée au découpage (1 par défaut).
//   tchk : attaque d'un coup franc, coupée net au chargement (banque provisoire).
//   demiTons : transposition propre à la prise (un Do joué en Do♯, rejoué un
//   demi-ton plus bas), qui s'ajoute à celle de l'accord.
//   cents : justesse mesurée de la prise (+8 = 8 cents trop haut), corrigée à
//   la lecture pour que tous les coups sonnent au même diapason.
//   naturel : durée (s) où le coup sonne de lui-même (facultatif : duree).
//
// ══ Format « prises » (version 2) ════════════════════════════════════════════
// {
//   "version": 2, "nom": "…", "note": "…",
//   "accords": [ { "id": "la-m", "nom": "La m" },
//                { "id": "sol", "nom": "Sol", "source": "la", "demiTons": -2 } ],
//   "segments": [ segment… ]
// }
// segment = {
//   "f": "la-m.wav", "debut": 1.234, "attaque": 0.02, "duree": 0.41,
//       debut : début dans le fichier (s) ; attaque : position du coup dans
//       l'échantillon, après l'amorce (s) ; duree : jusqu'au coup suivant de
//       la prise (la fin est déjà adoucie dans le fichier).
//   "gain": 0.8,       volume de la prise ramené à la cible (coup normal)
//   "accord": "la-m" | null,   null pour les étouffés et percussions seules
//   "sens": "bas" | "haut" | null,   "nuance": "normal" | "fort" | "leger",
//   "joue", "etouffe", "court", "frappe", "golpe": booléens, comme un coup
//       (golpe sans joue : le doigt seul sur la table),
//   "bpm": 80,         tempo de la prise
//   "groove": -6,      décalage du coup par rapport au clic (ms)
//   "avant": { "sens": "haut", "s": 0.37 } | null   coup précédent de la prise
//   "eteint": true     le son s'éteint de lui-même dans l'échantillon : il
//                      « tient » donc aussi longtemps qu'on veut
// }

import { niveauCoupDb } from "./grattage.js";

export const SONS = [
  { id: "etouffe", label: "Cordes étouffées", detail: "Le rythme seul : chaque coup fait « tchk »" },
  { id: "accord",  label: "Accord",           detail: "L'accord sonne ; les coups marqués × restent étouffés" },
];

/** Nuance d'enregistrement visée par un coup. */
export const nuanceDuCoup = (c) => (c.accent ? "fort" : c.leger ? "leger" : "normal");

/** Le coup qu'un segment a enregistré, dans le format des cases d'un motif. */
export const coupDuSegment = (s) => ({
  joue: !!s.joue, sens: s.sens, accent: s.nuance === "fort", leger: s.nuance === "leger",
  etouffe: !!s.etouffe, court: !!s.court, frappe: !!s.frappe, golpe: !!s.golpe,
});

/**
 * Correction de volume (dB) pour jouer `coup` avec un segment : seul l'écart
 * entre la nuance voulue et celle enregistrée est corrigé, le reste (les
 * petites différences naturelles d'un coup à l'autre) est gardé.
 */
export const correctionDb = (coup, segment) =>
  (niveauCoupDb(coup) ?? 0) - (niveauCoupDb(coupDuSegment(segment)) ?? 0);

/** Liste des accords proposés par une banque : { id, nom, transpose }. */
export const accordsDeBanque = (banque) =>
  (banque?.accords ?? []).map(a => ({ id: a.id, nom: a.nom, transpose: !!a.source }));

/** Banque au format « prises » (rythmiques découpées) ? */
export const estBanquePrises = (banque) => banque?.version === 2;

/**
 * Résout un accord : { id, prises, demiTons } en suivant `source` pour un
 * accord transposé (`id`, `prises` : l'accord enregistré). null si
 * l'accord n'existe pas.
 */
export function resoudreAccord(banque, id) {
  const a = banque?.accords?.find(x => x.id === id);
  if (!a) return null;
  if (!a.source) return { id: a.id, prises: a, demiTons: 0 };
  const s = banque.accords.find(x => x.id === a.source && !x.source);
  return s ? { id: s.id, prises: s, demiTons: a.demiTons ?? 0 } : null;
}

// ══ Coups isolés ══════════════════════════════════════════════════════════════

/**
 * Prise à jouer pour un coup. `son` : "etouffe" | "accord".
 * Renvoie { prise, demiTons, couper } : `couper` vrai quand le coup est court
 * mais qu'aucune prise courte n'existe (il faut alors l'arrêter soi-même).
 * `derniere` : Map de la dernière prise jouée par groupe, pour ne jamais
 * rejouer deux fois de suite la même. `tenue` : temps (s) jusqu'au coup
 * suivant, pour préférer une prise qui sonne naturellement jusque-là.
 */
export function choisirPrise(banque, coup, { son = "etouffe", accord, alea = Math.random, derniere = new Map(), tenue = 0 } = {}) {
  if (!coup.joue) return null;
  const sens = coup.sens === "haut" ? "haut" : "bas";
  let groupe, cle, demiTons = 0, couper = false;
  const acc = son === "accord" && !coup.etouffe && !coup.frappe ? resoudreAccord(banque, accord) : null;
  if (coup.frappe) {
    // La frappe est la même quel que soit le son : la main claque les cordes.
    groupe = banque?.percussion?.frappe;
    cle = "frappe";
  } else if (acc) {
    demiTons = acc.demiTons;
    const court = coup.court && acc.prises[`${sens}Court`]?.length ? `${sens}Court` : null;
    groupe = acc.prises[court ?? sens];
    cle = `${acc.prises.id}:${court ?? sens}`;
    couper = coup.court && !court;
  } else {
    groupe = banque?.etouffe?.[sens];
    cle = `etouffe:${sens}`;
  }
  if (!groupe?.length) return null;
  const nuance = nuanceDuCoup(coup);
  let candidates = groupe.filter(p => (p.nuance ?? "normal") === nuance);
  if (!candidates.length) candidates = groupe.filter(p => (p.nuance ?? "normal") === "normal");
  if (!candidates.length) candidates = groupe;
  // Laisser sonner : de préférence une prise qui sonne d'elle-même jusqu'au
  // coup suivant (`tenue`, en s), sans avoir besoin de son prolongement.
  if (tenue > 0) {
    const tient = (p) => (p.naturel ?? p.duree ?? Infinity) >= tenue;
    let longues = candidates.filter(tient);
    if (!longues.length) longues = groupe.filter(tient);
    if (longues.length) candidates = longues;
  }
  const precedente = derniere.get(cle);
  if (candidates.length > 1) candidates = candidates.filter(p => p !== precedente);
  const prise = candidates[Math.floor(alea() * candidates.length) % candidates.length];
  derniere.set(cle, prise);
  return { prise, demiTons: demiTons + (prise.demiTons ?? 0), couper };
}

/**
 * Prise de golpe (doigt sur la table) pour une case qui en porte un, ou null.
 * Même règle que les coups : nuance, puis jamais deux fois la même de suite.
 */
export function choisirGolpe(banque, coup, { alea = Math.random, derniere = new Map() } = {}) {
  const groupe = banque?.percussion?.golpe;
  if (!coup.golpe || !groupe?.length) return null;
  const nuance = nuanceDuCoup(coup);
  let candidates = groupe.filter(p => (p.nuance ?? "normal") === nuance);
  if (!candidates.length) candidates = groupe;
  const precedente = derniere.get("golpe");
  if (candidates.length > 1) candidates = candidates.filter(p => p !== precedente);
  const prise = candidates[Math.floor(alea() * candidates.length) % candidates.length];
  derniere.set("golpe", prise);
  return prise;
}

// ══ Prises découpées (version 2) ══════════════════════════════════════════════

const NUANCES_PROCHES = { normal: { fort: 1, leger: 1 }, fort: { normal: 1 }, leger: { normal: 1 } };
const noteNuance = (voulue, s) => {
  const n = s.nuance ?? "normal";
  return n === voulue ? 3 : NUANCES_PROCHES[voulue]?.[n] ?? 0;
};

/** Tire au hasard parmi les mieux notés (à moins d'un point du meilleur). */
function tirer(notes, alea) {
  const best = Math.max(...notes.map(n => n.note));
  const top = notes.filter(n => n.note >= best - 1);
  return top[Math.floor(alea() * top.length) % top.length].s;
}

/**
 * Segment à jouer pour un coup. `son` : "etouffe" | "accord".
 * Contexte : `avant` { sens, s } le coup joué juste avant (s : secondes avant
 * celui-ci) ou null au départ ; `tenue` (s) jusqu'au coup suivant, qu'on
 * voudrait entendre sonner ; `bpm`. `derniere` : Map du dernier segment par
 * groupe, pour ne jamais rejouer deux fois de suite le même.
 * Renvoie { segment, demiTons, couper } ou null : `couper` vrai quand le coup
 * est court mais qu'aucun segment court n'existe (le lecteur l'arrête alors).
 */
export function choisirSegment(banque, coup, {
  son = "etouffe", accord, avant = null, tenue = 0, bpm = 80, alea = Math.random, derniere = new Map(),
} = {}) {
  if (!coup.joue) return null;
  const segs = banque?.segments ?? [];
  const sens = coup.sens === "haut" ? "haut" : "bas";
  let groupe, cle, demiTons = 0, accordId = null;
  if (coup.frappe) {
    // La frappe est la même quel que soit le son : la main claque les cordes.
    groupe = segs.filter(s => s.joue && s.frappe);
    cle = "frappe";
    accordId = son === "accord" ? resoudreAccord(banque, accord)?.id : null;
  } else if (son === "accord" && !coup.etouffe) {
    const r = resoudreAccord(banque, accord);
    if (!r) return null;
    demiTons = r.demiTons;
    groupe = segs.filter(s => s.joue && !s.frappe && !s.etouffe && s.accord === r.id);
    cle = r.id;
  } else {
    groupe = segs.filter(s => s.joue && !s.frappe && s.etouffe);
    cle = "etouffe";
  }
  // Le bon sens d'abord ; l'autre seulement s'il n'y a rien.
  const memeSens = groupe.filter(s => (s.sens ?? "bas") === sens);
  if (memeSens.length) groupe = memeSens;
  if (!groupe.length) return null;
  const veutCourt = !!coup.court;
  const aCourt = groupe.some(s => s.court);
  const nuance = nuanceDuCoup(coup);
  const precedent = derniere.get(cle);
  const segment = tirer(groupe.map(s => {
    let note = noteNuance(nuance, s);
    if (veutCourt) note += aCourt && s.court ? 3 : 0;
    else if (s.court) note -= 3;
    // Même enchaînement que dans la prise : même coup avant, même écart.
    if (!avant || !s.avant) note += !avant === !s.avant ? 1 : 0;
    else {
      if (avant.sens === s.avant.sens) note += 1;
      if (Math.abs(Math.log(avant.s / s.avant.s)) < 0.3) note += 1;
    }
    // Laisser sonner : un segment qui tient jusqu'au coup suivant.
    const dispo = s.eteint ? Infinity : s.duree - s.attaque;
    if (tenue > 0 && !veutCourt) note += dispo >= tenue ? 2 : -3 * (tenue - dispo) / tenue;
    note += 1 - Math.min(1, Math.abs((s.bpm ?? bpm) - bpm) / 40);
    if (accordId && s.accord === accordId) note += 1;
    // Golpe : enregistré avec le coup si possible, sinon ajouté par le lecteur.
    if (s.golpe) note += coup.golpe ? 2 : -3;
    if (s === precedent) note -= 10;
    return { s, note };
  }), alea);
  derniere.set(cle, segment);
  return { segment, demiTons, couper: veutCourt && !segment.court };
}

/**
 * Golpe seul (le doigt sur la table) pour une case qui en porte un, quand le
 * segment du coup ne le contient pas déjà. Mêmes règles : nuance, jamais deux
 * fois le même de suite.
 */
export function choisirGolpeSegment(banque, coup, { alea = Math.random, derniere = new Map() } = {}) {
  if (!coup.golpe) return null;
  const groupe = (banque?.segments ?? []).filter(s => s.golpe && !s.joue);
  if (!groupe.length) return null;
  const nuance = nuanceDuCoup(coup);
  const precedent = derniere.get("golpe");
  const segment = tirer(groupe.map(s => ({ s, note: noteNuance(nuance, s) - (s === precedent ? 10 : 0) })), alea);
  derniere.set("golpe", segment);
  return segment;
}

/** Fichiers distincts à charger pour une banque (les deux formats). */
export const fichiersDeBanque = (banque) => {
  if (estBanquePrises(banque)) return [...new Set((banque.segments ?? []).map(s => s.f))];
  const tout = [
    ...Object.values(banque?.etouffe ?? {}).flat(),
    ...Object.values(banque?.percussion ?? {}).flat(),
    ...(banque?.accords ?? []).flatMap(a => ["bas", "haut", "basCourt", "hautCourt"].flatMap(k => a[k] ?? [])),
  ];
  return [...new Set(tout.map(p => p.f))];
};
