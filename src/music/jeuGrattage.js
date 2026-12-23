// Tocaí — src/music/jeuGrattage.js
// La main du guitariste, pour l'entraîneur de rythmiques (Outils › Rythmique) :
// transforme chaque case d'un motif (grattage.js) en gestes corde par corde.
// Données pures : aucun import audio, testable avec `node --test`. Le son est
// fait par screens/toolbox/cordesGrattage.js.
//
// Un geste, avec son instant `t` en secondes :
//   { type: "corde", corde, frette, force, db, etouffe, doigt }
//       corde 0 = Mi grave ; force 0 à 1 (choisit la prise et le volume) ;
//       etouffe : « tchk » ; doigt : joué au doigt, plus doux qu'au médiator
//   { type: "etouffer", corde, tau }   la main éteint la corde (tau en s)
//   { type: "golpe" | "frappe", force }
// Une corde sonne jusqu'à ce qu'on la rejoue ou qu'on l'étouffe : c'est ce qui
// fait la résonance d'un vrai accord.
//
// Chaque style a ses positions, sa façon d'étouffer et son placement. Les
// durées et les niveaux viennent de mesures sur de vrais guitaristes
// (GuitarSet) : balayage d'environ 20 ms, coups hauts sur les cordes aiguës, et
// en funk des accords tenus jusqu'au coup suivant, des étouffés 4 dB dessous.
import { aleaGraine } from "./grattage.js";

const X = null;
const TOUTES = [0, 1, 2, 3, 4, 5];

/** Positions : une case par corde, du Mi grave au Mi aigu ; null = corde bloquée. */
export const POSITIONS = {
  // Accords ouverts
  "sol":  [3, 2, 0, 0, 0, 3], "re":   [X, X, 0, 2, 3, 2], "la":  [X, 0, 2, 2, 2, 0],
  "mi":   [0, 2, 2, 1, 0, 0], "do":   [X, 3, 2, 0, 1, 0], "fa":  [1, 3, 3, 2, 1, 1],
  "la-m": [X, 0, 2, 2, 1, 0], "mi-m": [0, 2, 2, 0, 0, 0], "re-m": [X, X, 0, 2, 3, 1],
  // Pompe : quatre notes, sans corde à vide
  "re-m6": [X, 5, 3, 4, 3, X], "sol-m6": [3, X, 2, 3, 3, X], "la-7": [5, X, 5, 6, 5, X],
  // Skank : barrés, dont on ne joue que les cordes aiguës
  "la-m-barre": [5, 7, 7, 5, 5, 5], "sol-barre": [3, 5, 5, 4, 3, 3],
  // Funk : petites formes aiguës, sans grave ni corde à vide
  "re-9": [X, X, 4, 5, 5, 5], "sol-9": [X, X, 3, 4, 3, 5],
  // Soleá « por arriba »
  "fa-flamenco": [X, 0, 3, 2, 1, 0], "do-flamenco": [X, 3, 2, 0, 1, 0], "mi-flamenco": [0, 2, 2, 1, 0, 0],
};

/** Nom affiché de chaque position. */
export const NOMS_ACCORDS = {
  "sol": "Sol", "re": "Ré", "la": "La", "mi": "Mi", "do": "Do", "fa": "Fa", "la-m": "La m", "mi-m": "Mi m", "re-m": "Ré m",
  "re-m6": "Ré m6", "sol-m6": "Sol m6", "la-7": "La 7", "la-m-barre": "La m (barré)", "sol-barre": "Sol (barré)",
  "re-9": "Ré 9", "sol-9": "Sol 9", "fa-flamenco": "Fa", "do-flamenco": "Do", "mi-flamenco": "Mi",
};
/** Position écrite du Mi grave au Mi aigu : « x x 4 5 5 5 ». */
export const ecrirePosition = (id) => POSITIONS[id].map(f => f ?? "x").join(" ");

const OUVERTS = [
  { id: "suite-sol", nom: "Sol · Ré · Mi m · Do", grille: ["sol", "re", "mi-m", "do"] },
  { id: "suite-la-m", nom: "La m · Fa · Do · Sol", grille: ["la-m", "fa", "do", "sol"] },
  ...["sol", "re", "la", "mi", "do", "fa", "la-m", "mi-m", "re-m"].map(id => ({ id, nom: NOMS_ACCORDS[id], grille: [id] })),
];

/**
 * Styles de jeu. `guitare` : « acier » ou « nylon ». `accords` : les choix
 * proposés à l'écran ; leur `grille` donne un accord par mesure (en soleá, un
 * accord tous les trois temps).
 */
export const STYLES = {
  folk: { guitare: "acier", accords: OUVERTS },
  bossa: { guitare: "nylon", accords: OUVERTS },
  pompe: {
    guitare: "acier",
    accords: [
      { id: "pompe-suite", nom: "Ré m6 · Sol m6 · La 7", grille: ["re-m6", "re-m6", "sol-m6", "sol-m6", "la-7", "la-7", "re-m6", "re-m6"] },
      { id: "pompe-re", nom: "Ré m6", grille: ["re-m6"] },
    ],
  },
  skank: {
    guitare: "acier",
    accords: [
      { id: "skank-suite", nom: "La m · Sol", grille: ["la-m-barre", "la-m-barre", "sol-barre", "sol-barre"] },
      { id: "skank-la", nom: "La m", grille: ["la-m-barre"] },
    ],
  },
  funk: {
    guitare: "acier",
    accords: [
      { id: "funk-suite", nom: "Ré 9 · Sol 9", grille: ["re-9", "re-9", "re-9", "re-9", "sol-9", "sol-9", "re-9", "re-9"] },
      { id: "funk-re", nom: "Ré 9", grille: ["re-9"] },
    ],
  },
  solea: {
    guitare: "nylon",
    accords: [{ id: "solea", nom: "Fa · Do · Fa · Mi", grille: ["fa-flamenco", "do-flamenco", "fa-flamenco", "mi-flamenco"] }],
  },
};

export const SONS = [
  { id: "etouffe", label: "Cordes étouffées", detail: "Le rythme seul : chaque coup fait « tchk »" },
  { id: "accord",  label: "Accord",           detail: "L'accord sonne ; les coups marqués × restent étouffés" },
];

export const styleDe = (motif) => STYLES[motif.style] ? motif.style : "folk";
export const accordsDuMotif = (motif) => STYLES[styleDe(motif)].accords;
/** Le choix d'accords demandé s'il existe pour ce motif, sinon le premier. */
export const accordDuMotif = (motif, id) => accordsDuMotif(motif).find(a => a.id === id) ?? accordsDuMotif(motif)[0];

const parAccord = (motif, n) => (styleDe(motif) === "solea" ? 12 : n / (motif.mesures ?? 1));
/** Nom de l'accord joué à la case `k` (comptée depuis le début) d'un motif de `n` cases. */
export const accordALaCase = (motif, grille, n, k) => {
  const i = Math.floor(k / parAccord(motif, n));
  return grille[((i % grille.length) + grille.length) % grille.length];
};

// Fermeture de la soleá (temps 10, 11, 12) : notes pincées, par double-croche.
// Le Mi grave et l'accord, puis le Fa qui retombe sur Mi. [corde, frette, force]
const FERMETURE = {
  0: [[0, 0, .82], [3, 1, .56], [5, 0, .58]], 2: [[4, 0, .5]], 3: [[3, 1, .46]],
  4: [[2, 3, .66]], 6: [[2, 2, .54]], 7: [[3, 1, .46]],
  8: [[1, 2, .72], [4, 0, .54]], 10: [[5, 0, .42]],
};
// Élan de la main sur les douze temps : il monte vers 3, 6 et surtout 8.
const ELAN_SOLEA = { 1: .36, 2: .46, 3: .7, 4: .34, 5: .46, 6: .74, 7: .5, 8: .84, 9: .52 };

/** Cases où la main se pose à plat pour un « tchk » : aucune hauteur reconnaissable. */
export const CASES_MORTES = { acier: [5, 6, 7, 8, 9], nylon: [4, 5] };

/** Notes « corde:frette » nécessaires pour jouer un motif sur une grille d'accords. */
export function notesNecessaires(motif, grille) {
  const notes = new Set();
  for (const nom of grille) POSITIONS[nom].forEach((f, c) => { if (f != null) notes.add(`${c}:${f}`); });
  const style = styleDe(motif);
  // Le dernier coup avant un changement d'accord sonne à vide.
  if ((style === "folk" || style === "bossa") && grille.length > 1) for (const c of [2, 3, 4, 5]) notes.add(`${c}:0`);
  if (style === "solea") for (const l of Object.values(FERMETURE)) for (const [c, f] of l) notes.add(`${c}:${f}`);
  return [...notes];
}

/**
 * Une main qui joue : garde d'un coup à l'autre la petite dérive du placement
 * et de la force (un guitariste ne saute pas au hasard, il glisse doucement).
 * `alea` : fonction () => [0, 1[ (une graine en test).
 */
export function creerMain(alea = aleaGraine((Math.random() * 2 ** 32) >>> 0)) {
  const n01 = () => alea() + alea() + alea() - 1.5;
  let derive = 0, elan = 0;

  /**
   * Gestes de la case `k` (comptée depuis le début), dont le temps tombe en `T`.
   * `dc` : durée d'une case (s). Certains gestes précèdent `T` d'un dixième de
   * seconde (les doigts qui changent d'accord, le retour de la pompe).
   */
  function gestes({ motif, cases, k, T, dc, son = "accord", grille }) {
    const G = [], n = cases.length, c = cases[k % n], style = styleDe(motif);
    const guitare = STYLES[style].guitare, mortes = CASES_MORTES[guitare];
    const toutEtouffe = son === "etouffe", folk = style === "folk" || style === "bossa";
    const position = (i) => POSITIONS[accordALaCase(motif, grille, n, i)];
    const F = position(k), avant = k ? position(k - 1) : F, apres = position(k + 1);
    const phrase = [0, .02, .01, .045][Math.floor(k / (n / (motif.mesures ?? 1))) % 4]; // quatre mesures qui respirent
    derive = .35 * derive + n01() * .0028;
    elan = .5 * elan + n01() * .02;
    const dans = TOUTES.filter(i => F[i] != null);
    const croisees = (l) => l.filter(i => i >= dans[0] && i <= dans.at(-1)); // le médiator croise aussi les cordes bloquées

    const etouffer = (t, cordes, tau) => cordes.forEach(corde =>
      G.push({ t: t + (folk ? n01() * .006 : 0), type: "etouffer", corde, tau: tau * (1.5 - .13 * corde) }));

    /** Un passage du médiator ou d'un doigt : balaye les cordes ; le cœur du coup tombe en `t`. */
    function balayer(t, frettes, cordes, { force, duree, haut = false, pente = .4, etouffe = false, centre = .4, doigt = false, db = 0 }) {
      const muet = etouffe || toutEtouffe, ordre = haut ? [...cordes].reverse() : cordes, ecarts = [0];
      for (let i = 1; i < ordre.length; i++) ecarts.push(ecarts[i - 1] + Math.abs(ordre[i] - ordre[i - 1]) * (1.12 - .05 * i + n01() * .16));
      const echelle = duree / (ecarts.at(-1) || 1), avance = duree * centre;
      if (muet) etouffer(t - avance - .003, TOUTES, .010);
      ordre.forEach((corde, i) => {
        const bloquee = frettes[corde] == null, mort = muet || bloquee;
        G.push({
          t: t + ecarts[i] * echelle - avance, type: "corde", corde,
          frette: mort ? mortes[Math.floor(alea() * mortes.length)] : frettes[corde],
          force: Math.min(1, Math.max(.08, force + n01() * .04)),
          db: db - pente * i + n01() * .5 - (bloquee ? 7 : 0) - (muet ? 1 : 0),
          etouffe: mort, doigt,
        });
      });
    }

    // Changement d'accord : les doigts quittent les cordes juste avant le temps ;
    // celles que les deux accords partagent continuent de sonner.
    if (avant !== F && !toutEtouffe) {
      const quittees = TOUTES.filter(i => F[i] !== avant[i]);
      if (folk) etouffer(T - .038, quittees, .022);
      else if (style === "solea" && !c.pincee) etouffer(T - .022, quittees, .02);
    }

    if (style === "pompe") {
      const temps = dc * motif.pas;
      // Petit retour vers le haut, dans les basses, juste avant 1 et 3.
      if (c.retour && k) balayer(T - Math.min(.13, temps * .27) + n01() * .004, F, croisees([0, 1, 2]), { force: .3 + n01() * .04, duree: .011, haut: true, centre: .5 });
      if (c.court) { // 2 et 4 : claqués, la main gauche se relâche aussitôt
        const t = T + derive * .6 - .002;
        balayer(t, F, croisees(TOUTES), { force: .86 + elan, duree: .0105, pente: .1 });
        etouffer(t + .085 + n01() * .006, TOUTES, .017);
      } else { // 1 et 3 : posés, plutôt dans les basses
        const t = T + derive * .8;
        balayer(t, F, croisees([0, 1, 2, 3, 4]), { force: (c.temps === 0 ? .6 : .56) + elan, duree: .019, pente: 1.1 });
        etouffer(t + temps * .6 + n01() * .01, TOUTES, .045);
      }
      return trier(G);
    }

    if (style === "skank") {
      const releve = c.temps % 2 === 1;
      if (!c.joue) { // la main qui passe frôle parfois les cordes bloquées
        if (alea() < .8) balayer(T + derive, F, [1, 2, 3], { force: (releve ? .21 : .16) + n01() * .03, duree: .012, etouffe: true, pente: 0, db: -8 });
        return trier(G);
      }
      const t = T + .005 + derive * .7; // un rien au fond du temps
      balayer(t, F, [2, 3, 4, 5], { force: (releve ? .74 : .66) + elan + phrase, duree: .0095, haut: c.sens === "haut", pente: .5 });
      etouffer(t + (releve ? .088 : .1) + n01() * .007, TOUTES, .016);
      return trier(G);
    }

    if (style === "funk") {
      const haut = c.sens === "haut", t = T + (c.sous % 2 ? dc * .03 : 0) + derive * .7;
      if (c.etouffe) {
        balayer(t, F, haut ? [2, 3, 4, 5] : [1, 2, 3, 4, 5], { force: (haut ? .56 : c.sous === 0 ? .72 : .66) + elan + n01() * .03, duree: .009, haut, etouffe: true, pente: .3, db: 3 });
      } else {
        balayer(t, F, croisees(haut ? [3, 4, 5] : [1, 2, 3, 4, 5]), { force: (c.accent ? .78 : .71) + elan, duree: haut ? .008 : .01, haut, pente: .4 });
        if (cases[(k + 1) % n].etouffe) etouffer(t + dc * .93, TOUTES, .016); // l'accord sonne jusqu'au coup suivant
      }
      return trier(G);
    }

    if (style === "solea") {
      const temps = c.temps + 1, u = c.sous, t = T + derive * .8;
      if (k && c.index === 0) etouffer(T - .03, TOUTES, .03);
      if (c.pincee) {
        const pas = (temps - 10) * 4 + u;
        if (pas === 0) etouffer(t - .012, TOUTES, .015);
        const reponse = pas !== 10 || Math.floor(k / n) % 2; // la dernière note, un tour sur deux
        (reponse ? FERMETURE[pas] ?? [] : []).forEach(([corde, frette, force], i) => G.push({
          t: t + i * .0015, type: "corde", corde, frette: toutEtouffe ? mortes[0] : frette,
          force: force + elan, db: toutEtouffe ? -4 : 0, etouffe: toutEtouffe, doigt: corde > 1 && force < .6,
        }));
      } else if (c.joue && c.accent) { // 3, 6, 8 : l'index tombe, avec un golpe
        balayer(t, F, dans, { force: ELAN_SOLEA[temps] + elan, duree: .016, pente: .25 });
      } else if (c.joue && c.leger) { // … et remonte
        balayer(t, F, dans.slice(-4), { force: .46 + elan, duree: .013, haut: true, pente: .5, doigt: true });
      } else if (c.joue) { // roulement : annulaire, majeur, index, puis l'index qui remonte
        balayer(t + [0, -.003, 0, .004][u] + n01() * .003, F, u === 3 ? dans.slice(-3) : u === 0 ? dans : dans.slice(-4), {
          force: ELAN_SOLEA[temps] + u * .015 + [.05, -.02, .03, -.07][u] + elan, duree: u === 3 ? .010 : .013, haut: u === 3, pente: .35, doigt: true,
        });
      }
      if (c.golpe) G.push({ t: t + .001, type: "golpe", force: c.pincee ? .5 : .3 + ELAN_SOLEA[temps] * .35 });
      return trier(G);
    }

    // ── Accords ouverts ──
    const t = T + derive, haut = c.sens === "haut", premier = k % (n / (motif.mesures ?? 1)) === 0, releve = c.sous === 0 && c.temps % 2 === 1;
    if (c.golpe) G.push({ t: T + derive * .5, type: "golpe", force: .6 + elan });
    if (!c.joue) return trier(G);
    if (c.frappe) {
      etouffer(t, TOUTES, .012);
      G.push({ t, type: "frappe", force: .6 + elan });
      return trier(G);
    }
    const etouffe = toutEtouffe || c.etouffe, base = toutEtouffe ? TOUTES : dans;
    const force = (c.accent ? (etouffe ? .72 : .8) : c.leger ? .32 : .56) - (haut ? .08 : 0) + (releve && !c.accent && !etouffe ? .04 : 0) + elan + phrase;
    if (!etouffe && haut && apres !== F && !c.court) {
      // Dernier coup avant le changement : les doigts sont déjà en route, les
      // cordes qu'ils quittent sonnent à vide.
      const quittees = TOUTES.filter(i => F[i] !== apres[i] && F[i]);
      etouffer(t - .012, quittees, .014);
      balayer(t, TOUTES.map(i => (F[i] === apres[i] ? F[i] : 0)), [2, 3, 4, 5].filter(i => i >= dans[0]), { force: force - .1, duree: .02, haut: true, pente: 1 });
      etouffer(T + dc - .03, quittees, .02);
      return trier(G);
    }
    // Sur 1, tout l'accord, la basse d'abord ; ailleurs, plutôt le milieu et les aiguës.
    let cordes = base;
    if (haut) cordes = base.slice(-Math.round(3.4 + n01() * .6));
    else if (!premier && !c.accent && base.length > 4) cordes = releve ? base.slice(1) : base.slice(alea() < .5 ? 1 : 0, alea() < .3 ? -1 : undefined);
    balayer(t, F.map(f => f ?? 0), cordes, {
      force, haut, etouffe, pente: premier ? .7 : releve ? .05 : haut ? 1 : .4,
      duree: etouffe ? .014 : (premier ? .03 : haut ? .017 : .022) * (1.3 - .5 * force) * (cordes.length / 5),
    });
    if (c.court && !etouffe) etouffer(t + Math.min(.42 * dc, .17), TOUTES, .022);
    return trier(G);
  }

  return { gestes };
}

/** Fichiers sons de l'entraîneur, d'après public/audio/cordes/cordes.json. */
export const fichiersDeCordes = (banque) => [
  "repere.mp3", banque.percussions.f,
  ...Object.values(banque.etouffes).map(e => e.f),
  ...Object.keys(banque.notes).map(n => n + ".mp3"),
];

const trier = (G) => G.sort((a, b) => a.t - b.t);
