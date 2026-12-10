// Tocaí — src/music/grattage.js
// Catalogue des rythmiques de grattage de l'entraîneur (Outils › Rythmique),
// en données pures : aucun import audio, testable avec `node --test`.
//
// ── Écriture d'un motif ────────────────────────────────────────────────────
// `coups` : une case par subdivision, séparées par des espaces. Une case est
// une lettre de sens suivie de modificateurs facultatifs :
//
//   B   coup vers le bas            H   coup vers le haut
//   -   coup dans le vide : la main passe sans toucher les cordes
//   P   frappe : la main s'abat à plat sur les cordes (en descendant), qui
//       claquent sans sonner : la « caisse claire » de la pop percussive
//   G   golpe seul : un doigt tape la table de la guitare, sans gratter
//
//   >   accent (plus fort)          ~   léger (fantôme, à peine joué)
//   x   étouffé : « tchk », la main gauche posée sans appuyer
//   .   court : l'accord est coupé juste après (skank, pompe)
//   g   avec golpe : le doigt tape la table en même temps que le coup
//       (compás flamenco)
//
// Exemple, le passe-partout pop : "B> - B H - H B H" (↓ · ↓↑ · ↑↓↑).
//
// `pas` : subdivisions par temps (1 noires, 2 croches, 3 croches en 6/8,
// 4 doubles-croches). Le temps est l'unité du tempo : la noire en 4/4 et 3/4,
// la noire pointée en 6/8, la noire du compás.
//
// `balancier` : vrai quand la main fait l'aller-retour régulier (bas sur les
// cases paires, haut sur les impaires). Un « - » prend alors le sens du
// balancier, et les tests vérifient que chaque coup le respecte. Faux pour
// les motifs tout en coups bas (rock, pompe) ou à sens libre (compás).

export const BPM_MIN = 40;
export const BPM_MAX = 160;

/** Borne un tempo dans la plage de l'entraîneur, arrondi à l'entier. */
export const bornerBpm = (bpm) => Math.min(BPM_MAX, Math.max(BPM_MIN, Math.round(Number(bpm) || BPM_MIN)));

export const MOTIFS = [
  {
    id: "noires", nom: "Noires", famille: "Bases", niveau: 1,
    mesure: "4/4", temps: 4, pas: 1, balancier: false, bpm: 70,
    coups: "B> B B B",
    resume: "Un coup vers le bas par temps.",
    conseil: "Tape du pied avec chaque coup : la main et le pied tombent ensemble.",
  },
  {
    id: "folk", nom: "Folk", famille: "Bases", niveau: 1,
    mesure: "4/4", temps: 4, pas: 2, balancier: true, bpm: 80,
    coups: "B> H B H B> H B H",
    resume: "Bas-haut en continu, quatre fois par mesure.",
    conseil: "Les coups bas un peu plus appuyés que les coups hauts : l'accent naturel suffit.",
  },
  {
    id: "passe-partout", nom: "Passe-partout pop", famille: "Pop et rock", niveau: 1,
    mesure: "4/4", temps: 4, pas: 2, balancier: true, bpm: 85,
    coups: "B> - B H - H B H",
    resume: "↓ ↓↑ ↑↓↑ : la rythmique de milliers de chansons.",
    conseil: "La main ne s'arrête jamais : sur les cases grisées, elle passe dans le vide.",
  },
  {
    id: "pop-percussif", nom: "Pop percussive", famille: "Pop et rock", niveau: 2,
    mesure: "4/4", temps: 4, pas: 2, balancier: true, bpm: 90,
    coups: "B> - P H - H P H",
    resume: "Le passe-partout avec une frappe sur 2 et 4, comme une caisse claire.",
    conseil: "Sur la frappe, la main tombe à plat sur les cordes près de la rosace et y reste un instant : un claquement sec, sans note.",
  },
  {
    id: "rock", nom: "Rock en croches", famille: "Pop et rock", niveau: 2,
    mesure: "4/4", temps: 4, pas: 2, balancier: false, bpm: 110,
    coups: "B B B> B B B B> B",
    resume: "Huit coups vers le bas, accent sur 2 et 4 comme la caisse claire.",
    conseil: "Petits gestes du poignet, paume posée près du chevalet si tu veux un son plus sourd.",
  },
  {
    id: "ballade-68", nom: "Ballade 6/8", famille: "Mesures à trois", niveau: 2,
    mesure: "6/8", temps: 2, pas: 3, balancier: false, bpm: 50,
    coups: "B> B H B> B H",
    resume: "Bas, bas-haut, deux fois : deux pulsations, trois croches chacune.",
    conseil: "Le pied tape deux fois par mesure, sur les accents, pas six fois.",
  },
  {
    id: "valse", nom: "Valse 3/4", famille: "Mesures à trois", niveau: 2,
    mesure: "3/4", temps: 3, pas: 2, balancier: true, bpm: 90,
    coups: "B> - B H B H",
    resume: "« UN-deux-trois » : un appui, puis deux temps plus légers.",
    conseil: "Le premier temps porte la valse : laisse-le sonner, allège les deux autres.",
  },
  {
    id: "reggae", nom: "Skank reggae", famille: "Grooves", niveau: 2,
    mesure: "4/4", temps: 4, pas: 2, balancier: true, bpm: 75,
    coups: "- H>. - H>. - H>. - H>.",
    resume: "Seulement les « et », coupés aussitôt : les temps restent muets.",
    conseil: "Relâche la pression de la main gauche juste après chaque coup : c'est elle qui coupe le son.",
  },
  {
    id: "funk", nom: "Funk en doubles-croches", famille: "Grooves", niveau: 3,
    mesure: "4/4", temps: 4, pas: 4, balancier: true, bpm: 80,
    coups: "B> Hx Bx Hx  Bx H> Bx H  B> Hx Bx Hx  Bx Hx B> Hx",
    resume: "La main ne s'arrête jamais ; l'accord ne sonne que sur quelques coups.",
    conseil: "Les « tchk » se jouent légers mais ne se sautent jamais : ce sont eux qui font le groove.",
  },
  {
    id: "bossa", nom: "Bossa-nova", famille: "Grooves", niveau: 3,
    mesure: "4/4", temps: 8, pas: 2, balancier: true, bpm: 70, mesures: 2,
    coups: "B> - - H> - - B> -  - - B> - - H> - -",
    resume: "Le motif de la clave bossa, sur deux mesures : 3 + 3 + 4 + 3 + 3 croches.",
    conseil: "Joue près de la rosace, sans médiator si tu peux, et garde des coups courts et ronds.",
  },
  {
    id: "pompe", nom: "Pompe manouche", famille: "Grooves", niveau: 3,
    mesure: "4/4", temps: 4, pas: 1, balancier: false, bpm: 100,
    coups: "B B>. B B>.",
    resume: "Quatre coups bas ; les temps 2 et 4 courts et appuyés.",
    conseil: "Relâche la main gauche juste après 2 et 4 : la pompe vient de ce son coupé.",
  },
  {
    id: "compas-solea", nom: "Compás de soleá", famille: "Flamenco", niveau: 3,
    mesure: "12 temps", temps: 12, pas: 1, balancier: false, bpm: 110,
    coups: "B~ H~ B>g H~ B~ B>g H~ B>g H~ B>g H~ B>g",
    resume: "Le cycle flamenco de douze temps, accents sur 3, 6, 8, 10 et 12, marqués d'un golpe.",
    conseil: "Compte à voix haute en appuyant les accents ; les flamencos comptent souvent à partir du 12.",
  },
];

const LETTRES = { B: "bas", H: "haut", P: "bas", "-": null, G: null };

/**
 * Lit une case (« B> », « Hx », « - ») et renvoie sa description.
 * `index` est sa place dans la mesure, pour le sens d'un coup dans le vide.
 */
export function lireCase(jeton, index = 0, balancier = true) {
  const lettre = jeton[0];
  if (!(lettre in LETTRES)) throw new Error(`Case de motif inconnue : « ${jeton} »`);
  const mods = jeton.slice(1);
  for (const m of mods) if (!">~x.g".includes(m)) throw new Error(`Modificateur inconnu « ${m} » dans « ${jeton} »`);
  const sensBalancier = !balancier ? "bas" : (index % 2 === 0 ? "bas" : "haut");
  // Un golpe seul ne gratte pas : pour la main, c'est un coup dans le vide.
  const joue = lettre !== "-" && lettre !== "G";
  return {
    joue,
    sens: joue ? LETTRES[lettre] : sensBalancier,
    accent: mods.includes(">"),
    leger: mods.includes("~"),
    etouffe: mods.includes("x"),
    court: mods.includes("."),
    frappe: lettre === "P",
    golpe: lettre === "G" || mods.includes("g"),
  };
}

/** Étiquette de comptage d'une subdivision : « 1 », « et », « e », « a »… */
export function etiquetteComptage(motif, index) {
  const temps = Math.floor(index / motif.pas) + 1;
  const sous = index % motif.pas;
  if (motif.mesure === "6/8") return String(index + 1);
  if (sous === 0) return String(motif.mesures > 1 ? ((temps - 1) % (motif.temps / motif.mesures)) + 1 : temps);
  if (motif.pas === 2) return "et";
  if (motif.pas === 4) return ["", "e", "et", "a"][sous];
  return String(sous + 1);
}

/**
 * Déplie un motif en cases : { index, temps, sous, comptage, joue, sens,
 * accent, leger, etouffe, court }. `temps` part de 0 ; `sous` est la place
 * dans le temps.
 */
export function deplierMotif(motif) {
  const jetons = motif.coups.trim().split(/\s+/);
  return jetons.map((j, index) => ({
    index,
    temps: Math.floor(index / motif.pas),
    sous: index % motif.pas,
    comptage: etiquetteComptage(motif, index),
    ...lireCase(j, index, motif.balancier),
  }));
}

export const motifParId = (id) => MOTIFS.find(m => m.id === id) ?? null;

/** Durée d'une case en secondes, au tempo donné (temps par minute). */
export const dureeCase = (motif, bpm) => 60 / bornerBpm(bpm) / motif.pas;

/** Durée d'un tour de motif en secondes. */
export const dureeTour = (motif, bpm) => dureeCase(motif, bpm) * motif.temps * motif.pas;

// ── Nuance ─────────────────────────────────────────────────────────────────
// Gain relatif d'un coup, en dB, avant humanisation. Les prises étant toutes
// ramenées au même volume, le coup haut (moins de cordes, attaque par les
// aigus) est remis un peu en retrait, comme sous la main.
export function nuanceDb(c) {
  if (!c.joue) return null;
  // Écarts mesurés : un vrai guitariste accentue de 2 ou 3 dB, et un coup
  // léger reste audible. Au-delà, le volume semble sauter d'un coup à l'autre.
  let db = 0;
  if (c.accent) db += 2;
  if (c.leger) db -= 4;
  if (c.etouffe) db -= c.accent ? 0 : 2;
  if (c.sens === "haut" && !c.frappe) db -= 1.5;
  return db;
}

/** Nuance (dB) du golpe d'une case, ou null s'il n'y en a pas. */
export function nuanceGolpe(c) {
  if (!c.golpe) return null;
  return (c.accent ? 2 : 0) - (c.leger ? 4 : 0);
}

// Percussions, par rapport à un coup d'accord de même nuance (dB) : elles
// doivent claquer nettement au-dessus de la guitare, comme en vrai.
export const NIVEAU_GOLPE_DB = 2;
export const NIVEAU_FRAPPE_DB = 3;

/**
 * Niveau visé (dB, 0 = coup normal vers le bas) d'un coup ou d'un golpe seul :
 * nuance plus percussion. Sert aussi à lire le niveau auquel un coup a été
 * enregistré, pour ne corriger que l'écart entre les deux.
 */
export function niveauCoupDb(c) {
  if (c.joue) return nuanceDb(c) + (c.frappe ? NIVEAU_FRAPPE_DB : 0);
  if (c.golpe) return nuanceGolpe(c) + NIVEAU_GOLPE_DB;
  return null;
}

// ── Humanisation ───────────────────────────────────────────────────────────
// Un guitariste ne tombe jamais pile sur la grille : quelques millisecondes
// d'écart, une nuance qui bouge d'un ou deux dB, jamais deux coups identiques.
// `alea` : fonction () => [0, 1[ (Math.random en vrai, une graine en test).

/** Variation humaine d'un coup : { decalage (s), gainDb, variante, desaccord (cents) }. */
export function humaniser(c, alea = Math.random, { ecartMs = 8, ecartDb = 1.5, variantes = 1 } = {}) {
  const centre = () => alea() + alea() - 1; // triangulaire, centrée sur 0
  return {
    decalage: (centre() * ecartMs) / 1000,
    gainDb: centre() * ecartDb,
    variante: Math.floor(alea() * variantes),
    desaccord: centre() * 6,
  };
}

/** Générateur pseudo-aléatoire à graine (mulberry32), pour des tests stables. */
export function aleaGraine(graine = 1) {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── Accélération progressive ───────────────────────────────────────────────
// Comme l'« Accélération » de la Jam : +pas BPM toutes les `toutesLes`
// mesures, sans dépasser la cible.

export const ACCELERATION = { pas: 5, toutesLes: 4 };

/** Tempo à appliquer après `mesuresJouees` mesures, depuis `depart`. */
export function tempoAccelere(depart, mesuresJouees, cible = BPM_MAX, { pas = ACCELERATION.pas, toutesLes = ACCELERATION.toutesLes } = {}) {
  const paliers = Math.floor(Math.max(0, mesuresJouees) / toutesLes);
  return Math.min(bornerBpm(cible), bornerBpm(depart + paliers * pas));
}

/** Mesures par tour de motif (la bossa en compte deux). */
export const mesuresParTour = (motif) => motif.mesures ?? 1;
