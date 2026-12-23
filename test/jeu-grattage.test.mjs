import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { MOTIFS, motifParId, deplierMotif, aleaGraine } from "../src/music/grattage.js";
import {
  POSITIONS, STYLES, SONS, CASES_MORTES, NOMS_ACCORDS, ecrirePosition, styleDe, accordsDuMotif, accordDuMotif,
  accordALaCase, notesNecessaires, creerMain, fichiersDeCordes,
} from "../src/music/jeuGrattage.js";

const DOSSIER = new URL("../public/audio/cordes/", import.meta.url);
const banque = JSON.parse(readFileSync(new URL("cordes.json", DOSSIER), "utf8"));
const VIDE = [40, 45, 50, 55, 59, 64]; // Mi grave → Mi aigu (MIDI)

/** Joue `tours` tours d'un motif : une liste de cases { k, T, c, gestes }. */
function jouer(id, { son = "accord", accord, tours = 4, bpm, graine = 5 } = {}) {
  const motif = motifParId(id), cases = deplierMotif(motif), main = creerMain(aleaGraine(graine));
  const dc = 60 / (bpm ?? motif.bpm) / motif.pas, { grille } = accordDuMotif(motif, accord);
  return Array.from({ length: cases.length * tours }, (_, k) => {
    const T = 1 + k * dc;
    return { k, T, dc, c: cases[k % cases.length], accord: accordALaCase(motif, grille, cases.length, k), gestes: main.gestes({ motif, cases, k, T, dc, son, grille }) };
  });
}
const notes = (x) => x.gestes.filter(g => g.type === "corde");
const force = (x) => Math.max(...notes(x).map(g => g.force));
const mediane = (l) => [...l].sort((a, b) => a - b)[l.length >> 1];

test("chaque motif a un style connu, des accords nommés et jouables", () => {
  for (const m of MOTIFS) {
    if (m.style) assert.ok(STYLES[m.style], `${m.id} : style ${m.style}`);
    const ids = accordsDuMotif(m).map(a => a.id);
    assert.ok(ids.length && new Set(ids).size === ids.length, m.id);
    for (const a of accordsDuMotif(m)) for (const p of a.grille) assert.ok(POSITIONS[p] && NOMS_ACCORDS[p], `${m.id} : ${p}`);
  }
  assert.equal(accordDuMotif(motifParId("folk"), "do").id, "do");
  assert.equal(accordDuMotif(motifParId("funk"), "do").id, "funk-suite", "accord d'un autre style : le premier du style");
  assert.equal(ecrirePosition("re-9"), "x x 4 5 5 5");
  assert.deepEqual(SONS.map(s => s.id), ["etouffe", "accord"]);
});

test("les positions donnent bien l'accord annoncé", () => {
  // Classes de hauteur attendues (0 = Do), basse comprise.
  const attendu = {
    "sol": [7, 11, 2], "re": [2, 6, 9], "la": [9, 1, 4], "mi": [4, 8, 11], "do": [0, 4, 7], "fa": [5, 9, 0],
    "la-m": [9, 0, 4], "mi-m": [4, 7, 11], "re-m": [2, 5, 9],
    "re-m6": [2, 5, 9, 11], "sol-m6": [7, 10, 2, 4], "la-7": [9, 1, 4, 7],
    "la-m-barre": [9, 0, 4], "sol-barre": [7, 11, 2], "re-9": [2, 6, 9, 0, 4], "sol-9": [7, 11, 2, 5, 9],
    "fa-flamenco": [5, 9, 0, 4], "do-flamenco": [0, 4, 7], "mi-flamenco": [4, 8, 11],
  };
  assert.deepEqual(Object.keys(attendu).sort(), Object.keys(POSITIONS).sort());
  for (const [id, frettes] of Object.entries(POSITIONS)) {
    const hauteurs = frettes.flatMap((f, c) => (f == null ? [] : [(VIDE[c] + f) % 12]));
    for (const h of hauteurs) assert.ok(attendu[id].includes(h), `${id} : note étrangère ${h}`);
    assert.ok(new Set(hauteurs).size >= 3, id);
  }
});

test("les sons livrés suffisent à jouer tous les motifs, et existent tous", () => {
  for (const m of MOTIFS) for (const a of accordsDuMotif(m)) {
    const l = STYLES[styleDe(m)].guitare === "nylon" ? "n" : "a";
    for (const cle of notesNecessaires(m, a.grille)) for (const v of [1, 2, 3]) {
      const nom = l + cle.replace(":", "") + v;
      assert.ok(banque.notes[nom], `${m.id}, ${a.id} : ${nom}`);
    }
  }
  const fichiers = fichiersDeCordes(banque);
  for (const f of fichiers) assert.ok(existsSync(new URL(f, DOSSIER)), f);
  assert.deepEqual(readdirSync(DOSSIER).filter(f => f.endsWith(".mp3") && !fichiers.includes(f)), []);
  for (const [g, e] of Object.entries(banque.etouffes)) for (let c = 0; c < 6; c++) for (const v of [1, 2, 3]) {
    assert.ok(e.prises.some(p => p[0] === c && p[2] === v), `étouffé ${g}, corde ${c}, prise ${v}`);
  }
});

test("chaque note jouée fait partie des notes chargées", () => {
  for (const m of MOTIFS) for (const a of accordsDuMotif(m)) for (const son of ["accord", "etouffe"]) {
    const pretes = new Set(notesNecessaires(m, a.grille)), mortes = CASES_MORTES[STYLES[styleDe(m)].guitare];
    for (const x of jouer(m.id, { accord: a.id, son, tours: 9 })) for (const g of notes(x)) {
      if (g.etouffe) assert.ok(mortes.includes(g.frette));
      else assert.ok(pretes.has(`${g.corde}:${g.frette}`), `${m.id}, ${a.id} : corde ${g.corde}, case ${g.frette}`);
    }
  }
});

test("gestes : triés, bornés, jamais plus d'un quart de temps d'avance", () => {
  for (const m of MOTIFS) for (const bpm of [40, 100, 160]) for (const x of jouer(m.id, { bpm, tours: 8 })) {
    const t = x.gestes.map(g => g.t);
    assert.deepEqual(t, [...t].sort((a, b) => a - b), m.id);
    // Le lecteur prépare une case un tic (un quart de temps au plus) avant, plus 0,1 s.
    assert.ok(!t.length || t[0] >= x.T - .15, `${m.id} à ${bpm} : ${x.T - t[0]}`);
    for (const g of x.gestes) {
      assert.ok(Number.isFinite(g.t));
      if (g.type === "etouffer") assert.ok(g.tau > 0);
      else assert.ok(g.force > 0 && g.force <= 1.1);
    }
  }
});

test("sens du coup : grave vers aigu en bas, aigu vers grave en haut", () => {
  for (const id of ["folk", "funk", "reggae"]) for (const x of jouer(id)) {
    if (!x.c.joue) continue;
    const cordes = notes(x).map(g => g.corde);
    assert.deepEqual(cordes, [...cordes].sort((a, b) => (x.c.sens === "bas" ? a - b : b - a)), `${id}, case ${x.k}`);
  }
});

test("cordes étouffées : aucune note ne sonne, quel que soit le motif", () => {
  for (const m of MOTIFS) for (const x of jouer(m.id, { son: "etouffe" })) assert.ok(notes(x).every(g => g.etouffe), m.id);
});

test("accents plus forts, coups marqués x étouffés, vides muets", () => {
  for (const m of MOTIFS) {
    const l = jouer(m.id, { tours: 12 }).filter(x => x.c.joue && !x.c.frappe && !x.c.etouffe && !x.c.pincee);
    const a = l.filter(x => x.c.accent).map(force), n = l.filter(x => !x.c.accent && x.c.sens === "bas" && !x.c.court).map(force);
    if (a.length && n.length) assert.ok(mediane(a) > mediane(n), m.id);
  }
  for (const x of jouer("funk")) if (x.c.etouffe) assert.ok(notes(x).every(g => g.etouffe));
  for (const x of jouer("passe-partout")) if (!x.c.joue) assert.equal(notes(x).length, 0);
});

test("skank : coupé net, sur les quatre cordes aiguës", () => {
  for (const x of jouer("reggae").filter(y => y.c.joue)) {
    assert.deepEqual(notes(x).map(g => g.corde), [5, 4, 3, 2]);
    const fin = Math.min(...x.gestes.filter(g => g.type === "etouffer").map(g => g.t));
    assert.ok(fin - x.T > .06 && fin - x.T < .14);
  }
});

test("funk : l'accord sonne jusqu'au « tchk » suivant", () => {
  const l = jouer("funk");
  for (const x of l.filter(y => !y.c.etouffe && l[y.k + 1]?.c.etouffe)) {
    const fin = Math.min(...x.gestes.filter(g => g.type === "etouffer").map(g => g.t));
    assert.ok((fin - x.T) / x.dc > .85 && (fin - x.T) / x.dc < 1.05, `case ${x.k}`);
  }
});

test("pompe : 2 et 4 plus brefs, retour dans les basses avant 1 et 3", () => {
  const l = jouer("pompe");
  const tenue = (x) => Math.min(...x.gestes.filter(g => g.type === "etouffer" && g.t > x.T).map(g => g.t)) - x.T;
  assert.ok(mediane(l.filter(x => x.c.court).map(tenue)) < .6 * mediane(l.filter(x => !x.c.court).map(tenue)));
  for (const x of l.slice(1)) {
    const avant = notes(x).filter(g => g.t < x.T - .05);
    assert.equal(avant.length > 0, x.c.retour, `case ${x.k}`);
    assert.ok(avant.every(g => g.corde <= 2));
  }
});

test("soleá : Fa, Do, Fa, puis fermeture pincée en Mi avec le Fa qui retombe", () => {
  const l = jouer("compas-solea", { tours: 2 });
  assert.deepEqual([0, 12, 24, 36, 47].map(k => l[k].accord), ["fa-flamenco", "do-flamenco", "fa-flamenco", "mi-flamenco", "mi-flamenco"]);
  const temps = (t) => mediane([0, 48].map(d => force(l[d + (t - 1) * 4])));
  assert.ok(temps(8) > temps(6) && temps(6) > temps(3) && temps(3) > temps(2) && temps(2) > temps(1));
  for (const x of l.filter(y => y.c.pincee)) assert.ok(notes(x).length <= 3);
  assert.deepEqual(l.slice(40, 43).flatMap(x => notes(x).map(g => [g.corde, g.frette])), [[2, 3], [2, 2]]);
});

test("aucun bruit de main : que des cordes, des étouffés et des percussions écrites", () => {
  for (const m of MOTIFS) for (const x of jouer(m.id)) for (const g of x.gestes) {
    assert.ok(["corde", "etouffer", "golpe", "frappe"].includes(g.type));
    if (g.type === "golpe") assert.ok(x.c.golpe);
    if (g.type === "frappe") assert.ok(x.c.frappe);
  }
});
