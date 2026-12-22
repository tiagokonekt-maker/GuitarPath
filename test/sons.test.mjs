// Sons d'interface : réglage mémorisé, silence garanti, partition des sons.
import { test } from "node:test";
import assert from "node:assert/strict";

const boite = new Map();
globalThis.localStorage = {
  getItem: (k) => (boite.has(k) ? boite.get(k) : null),
  setItem: (k, v) => boite.set(k, String(v)),
};
const { SONS, definirSonsActifs, jouerSon, sonsActifs } = await import("../src/design/sons.js");

/** Contexte audio factice : note les fréquences et la fin de chaque son. */
function contexte() {
  const notes = [];
  const param = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} });
  return {
    notes, currentTime: 0, state: "running", destination: {}, suspend() {}, resume() {},
    createGain: () => ({ gain: param(), connect() {} }),
    createOscillator: () => {
      const o = { frequency: param(), connect() {}, start() {}, stop(t) { notes.push({ f: o.frequency.value, fin: t }); } };
      return o;
    },
  };
}

test("les sons sont actifs par défaut, et le réglage est mémorisé", () => {
  assert.equal(sonsActifs(), true);
  definirSonsActifs(false);
  assert.equal(sonsActifs(), false);
  definirSonsActifs(true);
  assert.equal(sonsActifs(), true);
});

test("réglage coupé : aucun contexte audio n'est créé", () => {
  let crees = 0;
  globalThis.window = { AudioContext: function () { crees++; return contexte(); } };
  definirSonsActifs(false);
  assert.equal(jouerSon("juste"), false);
  assert.equal(crees, 0);
  definirSonsActifs(true);
  assert.equal(jouerSon("inconnu"), false);
  delete globalThis.window;
});

test("chaque son reste bref : clic sous 0,1 s, réponse sous 0,6 s, fin sous 1,6 s", () => {
  const max = { clic: 0.1, retour: 0.1, juste: 0.6, faux: 0.6, fin: 1.6, coffre: 1.6, serie: 1.6, badge: 1.6 };
  assert.deepEqual(Object.keys(SONS).sort(), Object.keys(max).sort());
  for (const [nom, limite] of Object.entries(max)) {
    const c = contexte();
    SONS[nom](c, {}, 0);
    assert.ok(c.notes.length > 0, nom);
    assert.ok(Math.max(...c.notes.map(n => n.fin)) <= limite, nom);
  }
});

test("la bonne réponse monte avec la série, puis plafonne", () => {
  const hauteur = (serie) => { const c = contexte(); SONS.juste(c, {}, 0, { serie }); return c.notes[0].f; };
  assert.ok(hauteur(2) > hauteur(1));
  assert.ok(hauteur(4) > hauteur(3));
  assert.equal(hauteur(12), hauteur(4));
});
