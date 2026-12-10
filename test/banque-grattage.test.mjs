import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  choisirPrise, choisirGolpe, choisirSegment, choisirGolpeSegment, correctionDb, estBanquePrises,
  resoudreAccord, accordsDeBanque, fichiersDeBanque, nuanceDuCoup, SONS,
} from "../src/music/banqueGrattage.js";
import { lireCase, aleaGraine } from "../src/music/grattage.js";

const banque = JSON.parse(readFileSync(new URL("../public/audio/grattage/banque.json", import.meta.url), "utf8"));

test("la banque livrée référence des fichiers qui existent", () => {
  const fichiers = fichiersDeBanque(banque);
  assert.ok(fichiers.length > 0);
  for (const f of fichiers) {
    assert.ok(existsSync(new URL(`../public/audio/grattage/${f}`, import.meta.url)), `fichier manquant : ${f}`);
  }
});

test("chaque accord est jouable, directement ou par transposition", () => {
  assert.ok(accordsDeBanque(banque).length >= 3);
  for (const a of banque.accords) {
    const r = resoudreAccord(banque, a.id);
    assert.ok(r, `accord introuvable : ${a.id}`);
    assert.ok(r.prises.bas?.length && r.prises.haut?.length, `${a.id} : coups bas et hauts`);
    for (const prise of ["bas", "haut", "basCourt", "hautCourt"].flatMap(k => r.prises[k] ?? [])) {
      assert.ok(Math.abs(r.demiTons + (prise.demiTons ?? 0)) <= 2, `${a.id} : transposition trop forte`);
    }
  }
  assert.equal(resoudreAccord(banque, "inconnu"), null);
});

test("cordes étouffées : chaque coup prend une prise étouffée du bon sens", () => {
  const bas = choisirPrise(banque, lireCase("B", 0), { son: "etouffe" });
  const haut = choisirPrise(banque, lireCase("H", 1), { son: "etouffe" });
  assert.ok(banque.etouffe.bas.includes(bas.prise));
  assert.ok(banque.etouffe.haut.includes(haut.prise));
});

test("accord : le coup sonne avec l'accord ; un coup marqué x reste étouffé", () => {
  const franc = choisirPrise(banque, lireCase("B", 0), { son: "accord", accord: "la" });
  assert.ok(resoudreAccord(banque, "la").prises.bas.includes(franc.prise));
  const tchk = choisirPrise(banque, lireCase("Bx", 0), { son: "accord", accord: "la" });
  assert.ok(banque.etouffe.bas.includes(tchk.prise));
});

test("transposition : celle de l'accord s'ajoute à celle de la prise", () => {
  const b = {
    etouffe: banque.etouffe,
    accords: [
      { id: "la", nom: "La", bas: [{ f: "a", demiTons: 1 }], haut: [{ f: "b" }] },
      { id: "sol", nom: "Sol", source: "la", demiTons: -2 },
    ],
  };
  assert.equal(choisirPrise(b, lireCase("B", 0), { son: "accord", accord: "la" }).demiTons, 1);
  assert.equal(choisirPrise(b, lireCase("B", 0), { son: "accord", accord: "sol" }).demiTons, -1);
  assert.equal(choisirPrise(b, lireCase("H", 1), { son: "accord", accord: "sol" }).demiTons, -2);
});

test("nuance : l'accent choisit une prise forte quand il y en a une", () => {
  assert.equal(nuanceDuCoup(lireCase("B>", 0)), "fort");
  assert.equal(nuanceDuCoup(lireCase("B~", 0)), "leger");
  for (let i = 0; i < 20; i++) {
    const c = choisirPrise(banque, lireCase("B>", 0), { son: "accord", accord: "la", alea: aleaGraine(i) });
    assert.equal(c.prise.nuance, "fort");
  }
});

test("jamais deux fois de suite la même prise quand il y a le choix", () => {
  const derniere = new Map();
  const alea = aleaGraine(3);
  let avant = null;
  for (let i = 0; i < 50; i++) {
    const { prise } = choisirPrise(banque, lireCase("B", 0), { son: "etouffe", alea, derniere });
    assert.notEqual(prise, avant);
    avant = prise;
  }
});

test("coup court : prise courte si elle existe, sinon coupé par le lecteur", () => {
  const avecCourt = {
    etouffe: banque.etouffe,
    accords: [{ id: "x", nom: "X", bas: [{ f: "a" }], haut: [{ f: "b" }], hautCourt: [{ f: "c" }] }],
  };
  const sans = choisirPrise(avecCourt, lireCase("B>.", 0), { son: "accord", accord: "x" });
  assert.equal(sans.couper, true);
  const r = choisirPrise(avecCourt, lireCase("H.", 1), { son: "accord", accord: "x" });
  assert.equal(r.prise.f, "c");
  assert.equal(r.couper, false);
});

test("coup dans le vide : rien à jouer ; les deux sons sont décrits", () => {
  assert.equal(choisirPrise(banque, lireCase("-", 0), { son: "accord", accord: "la" }), null);
  assert.deepEqual(SONS.map(s => s.id), ["etouffe", "accord"]);
});

test("laisser sonner : une prise qui tient jusqu'au coup suivant est préférée", () => {
  const b = {
    etouffe: banque.etouffe,
    accords: [{ id: "x", nom: "X", haut: [{ f: "h" }], bas: [
      { f: "a", duree: 2.6, naturel: 0.4 },
      { f: "b", duree: 2.6, naturel: 1.2 },
      { f: "c", duree: 2.6, naturel: 0.5, nuance: "fort" },
    ] }],
  };
  for (let i = 0; i < 10; i++) {
    const r = choisirPrise(b, lireCase("B", 0), { son: "accord", accord: "x", tenue: 1, alea: aleaGraine(i) });
    assert.equal(r.prise.f, "b");
  }
  // Rien d'assez long : on garde le choix habituel (nuance, pas de répétition).
  const r = choisirPrise(b, lireCase("B>", 0), { son: "accord", accord: "x", tenue: 2 });
  assert.equal(r.prise.f, "c");
});

test("la banque livrée corrige la justesse et indique la durée naturelle", () => {
  const prises = banque.accords.flatMap(a => [...(a.bas ?? []), ...(a.haut ?? [])]);
  for (const p of prises) {
    assert.ok(Math.abs(p.cents ?? 0) < 50, "écart de justesse plausible");
    if (p.naturel != null) assert.ok(p.naturel > 0 && p.naturel <= p.duree);
  }
});

test("percussions : la frappe prend une prise de frappe, quel que soit le son", () => {
  for (const son of ["etouffe", "accord"]) {
    const r = choisirPrise(banque, lireCase("P", 2), { son, accord: "la" });
    assert.ok(banque.percussion.frappe.includes(r.prise));
    assert.equal(r.demiTons, 0);
  }
  const fort = choisirPrise(banque, lireCase("P>", 2), { son: "accord", accord: "la" });
  assert.equal(fort.prise.nuance, "fort");
});

test("percussions : un golpe seulement sur les cases qui en portent", () => {
  assert.equal(choisirGolpe(banque, lireCase("B>", 0)), null);
  const derniere = new Map();
  const a = choisirGolpe(banque, lireCase("B>g", 0), { derniere });
  const b = choisirGolpe(banque, lireCase("B>g", 0), { derniere });
  assert.ok(banque.percussion.golpe.includes(a));
  assert.notEqual(a, b);
  assert.equal(choisirGolpe(banque, lireCase("G", 1)) != null, true);
});

// ══ Banque « prises » (version 2) ══════════════════════════════════════════════

// Petite banque de test : un segment = un coup découpé dans une prise.
const seg = (o) => ({ f: "x.wav", debut: 0, attaque: 0.02, duree: 0.4, gain: 1, accord: "la", sens: "bas",
  nuance: "normal", joue: true, etouffe: false, court: false, frappe: false, golpe: false, bpm: 80, groove: 0, avant: null, ...o });

// Banque « prises » complète, pour les tests qui ont besoin de tout.
const B2 = { version: 2, accords: [{ id: "la-m", nom: "La m" }, { id: "la", nom: "La" }], segments: [
  seg({ accord: "la-m" }), seg({ accord: "la-m", sens: "haut" }), seg({ accord: "la" }), seg({ accord: "la", sens: "haut" }),
  seg({ accord: null, etouffe: true }), seg({ accord: null, etouffe: true, debut: 1 }),
  seg({ accord: null, etouffe: true, sens: "haut" }), seg({ accord: null, frappe: true }),
  seg({ accord: null, joue: false, golpe: true, sens: null }), seg({ accord: null, joue: false, golpe: true, sens: null, debut: 1 }),
] };

test("prises : format reconnu, fichiers listés", () => {
  assert.equal(estBanquePrises(B2), true);
  assert.equal(estBanquePrises(banque), false);
  assert.deepEqual(fichiersDeBanque(B2), ["x.wav"]);
});

test("prises : cordes étouffées : chaque coup prend un étouffé du bon sens", () => {
  for (const [jeton, sens] of [["B", "bas"], ["H", "haut"]]) {
    const { segment } = choisirSegment(B2, lireCase(jeton, sens === "bas" ? 0 : 1), { son: "etouffe" });
    assert.ok(segment.etouffe && segment.sens === sens);
  }
});

test("prises : accord : le coup sonne avec l'accord ; un coup marqué x reste étouffé", () => {
  const franc = choisirSegment(B2, lireCase("B", 0), { son: "accord", accord: "la-m" });
  assert.equal(franc.segment.accord, resoudreAccord(banque, "la-m").id);
  assert.ok(!franc.segment.etouffe);
  const tchk = choisirSegment(B2, lireCase("Bx", 0), { son: "accord", accord: "la-m" });
  assert.ok(tchk.segment.etouffe);
});

test("prises : transposition : un accord absent joue sa source, décalée", () => {
  const b = { accords: [{ id: "la", nom: "La" }, { id: "sol", nom: "Sol", source: "la", demiTons: -2 }],
    segments: [seg({}), seg({ sens: "haut" })] };
  assert.equal(choisirSegment(b, lireCase("B", 0), { son: "accord", accord: "la" }).demiTons, 0);
  const r = choisirSegment(b, lireCase("H", 1), { son: "accord", accord: "sol" });
  assert.equal(r.demiTons, -2);
  assert.equal(r.segment.sens, "haut");
});

test("prises : nuance : l'accent prend un coup enregistré fort ; seul l'écart est corrigé", () => {
  assert.equal(nuanceDuCoup(lireCase("B>", 0)), "fort");
  assert.equal(nuanceDuCoup(lireCase("B~", 0)), "leger");
  const fort = seg({ nuance: "fort" });
  const b = { accords: [{ id: "la", nom: "La" }], segments: [seg({}), fort, seg({ nuance: "leger" })] };
  for (let i = 0; i < 20; i++) {
    assert.equal(choisirSegment(b, lireCase("B>", 0), { son: "accord", accord: "la", alea: aleaGraine(i) }).segment, fort);
  }
  assert.equal(correctionDb(lireCase("B>", 0), fort), 0);
  assert.equal(correctionDb(lireCase("B>", 0), seg({})), 2);
  assert.equal(correctionDb(lireCase("P", 2), seg({ frappe: true })), 0);
  assert.equal(correctionDb({ ...lireCase("B>g", 0), joue: false }, seg({ joue: false, golpe: true, sens: null })), 2);
});

test("prises : jamais deux fois de suite le même segment quand il y a le choix", () => {
  const derniere = new Map();
  const alea = aleaGraine(3);
  let avant = null;
  for (let i = 0; i < 50; i++) {
    const { segment } = choisirSegment(B2, lireCase("B", 0), { son: "etouffe", alea, derniere });
    assert.notEqual(segment, avant);
    avant = segment;
  }
});

test("prises : coup court : segment court s'il existe, sinon coupé par le lecteur", () => {
  const court = seg({ sens: "haut", court: true });
  const b = { accords: [{ id: "la", nom: "La" }], segments: [seg({}), seg({ sens: "haut" }), court] };
  assert.equal(choisirSegment(b, lireCase("B>.", 0), { son: "accord", accord: "la" }).couper, true);
  const r = choisirSegment(b, lireCase("H.", 1), { son: "accord", accord: "la" });
  assert.equal(r.segment, court);
  assert.equal(r.couper, false);
  // et un coup normal évite les segments courts
  for (let i = 0; i < 10; i++) {
    assert.notEqual(choisirSegment(b, lireCase("H", 1), { son: "accord", accord: "la", alea: aleaGraine(i) }).segment, court);
  }
});

test("prises : coup dans le vide : rien à jouer ; les deux sons sont décrits", () => {
  assert.equal(choisirSegment(B2, lireCase("-", 0), { son: "accord", accord: "la" }), null);
  assert.deepEqual(SONS.map(s => s.id), ["etouffe", "accord"]);
});

test("prises : laisser sonner : un segment qui tient jusqu'au coup suivant est préféré", () => {
  const long = seg({ duree: 1.3 }), eteint = seg({ duree: 0.5, eteint: true });
  const b = { accords: [{ id: "la", nom: "La" }], segments: [seg({}), long, eteint] };
  for (let i = 0; i < 20; i++) {
    const r = choisirSegment(b, lireCase("B", 0), { son: "accord", accord: "la", tenue: 1.2, alea: aleaGraine(i) });
    assert.ok(r.segment === long || r.segment === eteint);
  }
});

test("prises : enchaînement : le segment dont le coup d'avant ressemble est préféré", () => {
  const apresHaut = seg({ avant: { sens: "haut", s: 0.37 } });
  const apresBas = seg({ avant: { sens: "bas", s: 0.75 } });
  const b = { accords: [{ id: "la", nom: "La" }], segments: [apresHaut, apresBas, seg({})] };
  for (let i = 0; i < 20; i++) {
    const o = { son: "accord", accord: "la", alea: aleaGraine(i) };
    assert.equal(choisirSegment(b, lireCase("B", 0), { ...o, avant: { sens: "haut", s: 0.4 } }).segment, apresHaut);
    assert.equal(choisirSegment(b, lireCase("B", 0), { ...o, avant: { sens: "bas", s: 0.7 } }).segment, apresBas);
  }
});

test("prises : percussions : la frappe prend une frappe, quel que soit le son", () => {
  for (const son of ["etouffe", "accord"]) {
    const r = choisirSegment(B2, lireCase("P", 2), { son, accord: "la" });
    assert.ok(r.segment.frappe);
    assert.equal(r.demiTons, 0);
  }
});

test("prises : percussions : un golpe seulement sur les cases qui en portent", () => {
  assert.equal(choisirGolpeSegment(B2, lireCase("B>", 0)), null);
  const derniere = new Map();
  const a = choisirGolpeSegment(B2, lireCase("B>g", 0), { derniere });
  const b = choisirGolpeSegment(B2, lireCase("B>g", 0), { derniere });
  assert.ok(a.golpe && !a.joue);
  assert.notEqual(a, b);
  assert.ok(choisirGolpeSegment(B2, lireCase("G", 1)));
  // un coup avec golpe prend de préférence un segment qui le contient déjà
  const avec = seg({ golpe: true });
  const bq = { accords: [{ id: "la", nom: "La" }], segments: [seg({}), avec] };
  assert.equal(choisirSegment(bq, lireCase("B>g", 0), { son: "accord", accord: "la" }).segment, avec);
  assert.notEqual(choisirSegment(bq, lireCase("B>", 0), { son: "accord", accord: "la" }).segment, avec);
});
