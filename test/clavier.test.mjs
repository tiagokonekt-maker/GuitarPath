// Groply — test/clavier.test.mjs
// Accompagnement par style : Rhodes (blues, rock, funk) ou piano (jazz,
// bossa, ballade), avec un vocabulaire et une disposition de claviériste.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createComper, COMP_STYLES } from "../src/music/compRhythm.js";
import { instrumentAccompagnement, accompagnementRhodes } from "../src/jam/styles.js";
import { getVoicedChord } from "../src/screens/jam/harmonie.js";
import MANIFESTE from "../src/screens/jam/sonsHD.json" with { type: "json" };

const DUREES = { "1n": 4, "2n.": 3, "2n": 2, "4n.": 1.5, "4n": 1, "8n.": 0.75, "8n": 0.5, "16n": 0.25 };
const midi = (n) => {
  const m = n.match(/^([A-G][b#]?)(-?\d)$/);
  const noms = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };
  return noms[m[1]] + 12 * (Number(m[2]) + 1);
};

test("instrument par style : Rhodes pour blues, rock, funk ; piano pour jazz, bossa, ballade", () => {
  for (const s of ["blues", "blues12", "rock", "funk"]) assert.equal(instrumentAccompagnement(s), "rhodes", s);
  for (const s of ["jazz", "bossa", "ballade"]) assert.equal(instrumentAccompagnement(s), "piano", s);
  assert.equal(accompagnementRhodes("jazz"), null);
  const o = accompagnementRhodes("blues");
  assert.ok(COMP_STYLES.includes(o.rhythm));
  assert.equal(o.voicing, "clavier");
});

test("Rhodes : échantillons sur toute la tessiture de l'accompagnement, à moins de 3 demi-tons", () => {
  const notes = MANIFESTE.rhodes.notes.map(midi);
  assert.deepEqual(MANIFESTE.rhodes.couches, ["p", "mf", "f"]);
  // Accords posés à partir du plancher 50 (D3), sur deux octaves.
  for (let m = 50; m < 50 + 26; m++) {
    const ecart = Math.min(...notes.map(x => Math.abs(x - m)));
    assert.ok(ecart <= 3, `note ${m} à ${ecart} demi-tons de l'échantillon le plus proche`);
  }
});

test("rythmes de clavier : dans la mesure, des accords tenus, une respiration de temps en temps", () => {
  for (const style of ["clavierBlues", "clavierRock", "clavierFunk"]) {
    let x = 0.3;
    const comper = createComper(style, () => { x = (x * 9301 + 0.49297) % 1; return x; });
    let tenues = 0, total = 0;
    for (let bar = 0; bar < 64; bar++) {
      const hits = comper.nextBar(bar, 3);
      for (const h of hits) {
        assert.ok(h.beat >= 0 && h.beat < 4, `${style} beat ${h.beat}`);
        assert.ok(DUREES[h.dur], `${style} durée ${h.dur}`);
        assert.ok(h.beat + DUREES[h.dur] <= 4 + 0.5, `${style} déborde`);
        if (DUREES[h.dur] >= 2) tenues++;
        total++;
      }
    }
    assert.ok(total > 64, style);
    if (style !== "clavierFunk") assert.ok(tenues > 10, `${style} : ${tenues} accords tenus`);
  }
});

test("disposition de clavier : 3-5-7-9 sans fondamentale, au-dessus de la basse", () => {
  const a7 = getVoicedChord("A", "dom7", "blues", { voicing: "clavier", floor: 50 }).map(midi);
  // La7 : Do#, Mi, Sol, Si.
  assert.deepEqual(a7.map(m => m % 12).sort((p, q) => p - q), [1, 4, 7, 11]);
  assert.ok(a7.every(m => m >= 50 && m < 50 + 24));
  assert.ok(!a7.some(m => m % 12 === 9), "pas de fondamentale");
  const sol = getVoicedChord("G", "maj", "rock", { voicing: "clavier", floor: 50 }).map(m => midi(m) % 12);
  assert.deepEqual(sol.sort((p, q) => p - q), [2, 7, 11]);   // Si, Ré, Sol
});
