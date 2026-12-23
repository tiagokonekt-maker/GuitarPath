import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MOTIFS, BPM_MIN, BPM_MAX, bornerBpm, lireCase, deplierMotif, motifParId, etiquetteComptage,
  dureeCase, dureeTour, aleaGraine, tempoAccelere, mesuresParTour,
} from "../src/music/grattage.js";

test("le catalogue contient les motifs demandés, avec des identifiants uniques", () => {
  const ids = MOTIFS.map(m => m.id);
  for (const id of ["noires", "folk", "passe-partout", "pop-percussif", "rock", "ballade-68", "valse", "reggae", "funk", "bossa", "pompe", "compas-solea"]) {
    assert.ok(ids.includes(id), `motif manquant : ${id}`);
  }
  assert.equal(new Set(ids).size, ids.length);
});

test("chaque motif a autant de cases que de subdivisions, et des champs complets", () => {
  for (const m of MOTIFS) {
    const cases = deplierMotif(m);
    assert.equal(cases.length, m.temps * m.pas, `${m.id} : ${cases.length} cases pour ${m.temps}×${m.pas}`);
    assert.ok(m.nom && m.resume && m.conseil && m.famille, `${m.id} : texte manquant`);
    assert.ok(m.bpm >= BPM_MIN && m.bpm <= BPM_MAX, `${m.id} : tempo hors plage`);
    assert.ok(cases.some(c => c.joue), `${m.id} : aucun coup joué`);
    assert.ok(cases[0].comptage === "1", `${m.id} : le comptage commence à 1`);
  }
});

test("balancier : chaque coup joué respecte l'aller-retour de la main", () => {
  for (const m of MOTIFS.filter(m => m.balancier)) {
    for (const c of deplierMotif(m)) {
      assert.equal(c.sens, c.index % 2 === 0 ? "bas" : "haut", `${m.id}, case ${c.index}`);
    }
  }
});

test("lecture des cases : sens et modificateurs", () => {
  assert.deepEqual(lireCase("B>", 0), { joue: true, sens: "bas", accent: true, leger: false, etouffe: false, court: false, frappe: false, golpe: false, pincee: false, retour: false });
  assert.deepEqual(lireCase("Hx", 1), { joue: true, sens: "haut", accent: false, leger: false, etouffe: true, court: false, frappe: false, golpe: false, pincee: false, retour: false });
  assert.equal(lireCase("-", 3).sens, "haut");
  assert.equal(lireCase("-", 3).joue, false);
  assert.equal(lireCase("-", 3, false).sens, "bas");
  assert.equal(lireCase("H>.", 1).court, true);
  assert.equal(lireCase("B~", 0).leger, true);
  assert.throws(() => lireCase("Z", 0));
  // frappe : un coup vers le bas, à plat sur les cordes
  assert.equal(lireCase("P>", 2).frappe, true);
  assert.equal(lireCase("P>", 2).sens, "bas");
  // golpe seul : la main ne gratte pas ; golpe avec un coup
  assert.equal(lireCase("G", 3).joue, false);
  assert.equal(lireCase("G", 3).golpe, true);
  assert.equal(lireCase("B>g", 0).golpe, true);
  assert.equal(lireCase("B>g", 0).joue, true);
  assert.throws(() => lireCase("B?", 0));
  // notes pincées ; retour avant le temps
  assert.equal(lireCase("N>", 0).pincee, true);
  assert.equal(lireCase("N", 0).joue, true);
  assert.equal(lireCase("Br", 0).retour, true);
});

test("passe-partout pop : ↓ ↓↑ ↑↓↑", () => {
  const cases = deplierMotif(motifParId("passe-partout"));
  const fleches = cases.map(c => (c.joue ? (c.sens === "bas" ? "↓" : "↑") : "·")).join("");
  assert.equal(fleches, "↓·↓↑·↑↓↑");
});

test("compás de soleá : accents sur 3, 6, 8, 10 et 12", () => {
  const cases = deplierMotif(motifParId("compas-solea"));
  assert.ok(cases.filter(c => c.accent).every(c => c.sous === 0));
  assert.deepEqual(cases.filter(c => c.accent).map(c => c.temps + 1), [3, 6, 8, 10, 12]);
  assert.deepEqual(cases.filter(c => c.golpe).map(c => c.temps + 1), [3, 6, 8, 10]);
  // roulement a-m-i-i sur 1-2, 4-5, 7 et 9 ; deux croches sur 3, 6 et 8 ; notes pincées de 10 à 12
  const temps = (t) => cases.slice((t - 1) * 4, t * 4);
  for (const t of [1, 2, 4, 5, 7, 9]) assert.deepEqual(temps(t).map(c => c.joue && c.sens), ["bas", "bas", "bas", "haut"]);
  for (const t of [3, 6, 8]) assert.deepEqual(temps(t).map(c => c.joue), [true, false, true, false]);
  assert.ok([10, 11, 12].flatMap(temps).filter(c => c.joue).every(c => c.pincee));
});

test("skank reggae : les temps sont muets, les « et » joués et coupés", () => {
  const cases = deplierMotif(motifParId("reggae"));
  assert.ok(cases.filter(c => c.sous === 0).every(c => !c.joue));
  assert.ok(cases.filter(c => c.sous === 1).every(c => c.joue && c.court && c.sens === "haut"));
});

test("funk : doubles-croches, étouffés majoritaires", () => {
  const cases = deplierMotif(motifParId("funk"));
  assert.equal(cases.length, 16);
  assert.ok(cases.every(c => c.joue));
  assert.ok(cases.filter(c => c.etouffe).length > cases.length / 2);
});

test("comptage : « 1 et 2 et », « 1 e et a », 6/8 et bossa sur deux mesures", () => {
  assert.deepEqual(deplierMotif(motifParId("folk")).map(c => c.comptage), ["1", "et", "2", "et", "3", "et", "4", "et"]);
  assert.deepEqual(deplierMotif(motifParId("funk")).slice(0, 5).map(c => c.comptage), ["1", "e", "et", "a", "2"]);
  assert.deepEqual(deplierMotif(motifParId("ballade-68")).map(c => c.comptage), ["1", "2", "3", "4", "5", "6"]);
  const bossa = deplierMotif(motifParId("bossa")).filter(c => c.sous === 0).map(c => c.comptage);
  assert.deepEqual(bossa, ["1", "2", "3", "4", "1", "2", "3", "4"]);
  assert.equal(etiquetteComptage(motifParId("noires"), 2), "3");
  assert.equal(mesuresParTour(motifParId("bossa")), 2);
});

test("tempo : bornes de 40 à 160 et durées des cases", () => {
  assert.equal(bornerBpm(10), 40);
  assert.equal(bornerBpm(500), 160);
  assert.equal(bornerBpm("90"), 90);
  const folk = motifParId("folk");
  assert.equal(dureeCase(folk, 60), 0.5);
  assert.equal(dureeTour(folk, 60), 4);
  assert.equal(dureeTour(motifParId("ballade-68"), 60), 2);
});

test("accélération : +5 toutes les 4 mesures, sans dépasser la cible", () => {
  assert.equal(tempoAccelere(80, 0, 120), 80);
  assert.equal(tempoAccelere(80, 3, 120), 80);
  assert.equal(tempoAccelere(80, 4, 120), 85);
  assert.equal(tempoAccelere(80, 17, 120), 100);
  assert.equal(tempoAccelere(80, 400, 120), 120);
  assert.equal(tempoAccelere(150, 400), 160);
});
