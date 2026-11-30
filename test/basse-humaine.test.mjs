// Groply — test/basse-humaine.test.mjs
// Jeu de la basse (src/jam/music/basseHumaine.js) et vocabulaire du shuffle
// (src/music/walkingBass.js). Le défaut corrigé : une ligne pile sur la
// grille, aux nuances figées, dont chaque note bavait sur les suivantes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "fs";
import { articulerBasse } from "../src/jam/music/basseHumaine.js";
import { generateBassBar } from "../src/music/walkingBass.js";
import { swingBeat, companionSwing } from "../src/jam/music/groove.js";

const BLUES = JSON.parse(readFileSync(new URL("../src/jam/packs/blues-shuffle.json", import.meta.url)));

function alea(graine = 0.1) {
  let x = graine;
  return () => { x = (x * 9301 + 0.49297) % 1; return x || 0.5; };
}

const SEC = 0.6;   // 100 BPM
const instant = (b) => 10 + b * SEC;
const MESURE = [
  { beat: 0, note: "A1", dur: "4n", velocity: 0.82 },
  { beat: 1, note: "C#2", dur: "4n", velocity: 0.74 },
  { beat: 1.5, note: "D2", dur: "16n", velocity: 0.34, ghost: true },
  { beat: 2, note: "E2", dur: "4n", velocity: 0.78 },
  { beat: 3, note: "C#2", dur: "4n", velocity: 0.8 },
];

test("une note à la fois : aucune ne déborde sur l'attaque suivante", () => {
  const rng = alea();
  for (let i = 0; i < 200; i++) {
    const jeu = articulerBasse(MESURE, { instant, secParTemps: SEC, rng });
    for (let k = 0; k < jeu.length - 1; k++) {
      // Tolérance : la gigue de placement (quelques ms).
      assert.ok(jeu[k].time + jeu[k].durSec < jeu[k + 1].time + 0.012, `note ${k} déborde`);
    }
    // Noires détachées : jamais une noire pleine.
    assert.ok(jeu[0].durSec < SEC * 0.96);
  }
});

test("placement : légèrement derrière le temps, jamais deux fois au même endroit", () => {
  const rng = alea(0.3);
  const ecarts = [];
  for (let i = 0; i < 300; i++) {
    const [premiere] = articulerBasse(MESURE, { instant, secParTemps: SEC, rng, feel: { offsetMs: 3, jitterMs: 5 } });
    ecarts.push((premiere.time - instant(0)) * 1000);
  }
  const moyenne = ecarts.reduce((s, e) => s + e, 0) / ecarts.length;
  assert.ok(moyenne > 1.5 && moyenne < 4.5, `décalage moyen ${moyenne}`);
  assert.ok(Math.max(...ecarts) - Math.min(...ecarts) > 4, "gigue absente");
  assert.ok(ecarts.every(e => Math.abs(e) < 12), "gigue démesurée");
});

test("nuances : varient d'une mesure à l'autre, suivent l'énergie, restent dans 0–1", () => {
  const rng = alea(0.7);
  const moy = (energy) => {
    let s = 0;
    for (let i = 0; i < 200; i++) s += articulerBasse(MESURE, { instant, secParTemps: SEC, rng, energy })[0].velocity;
    return s / 200;
  };
  assert.ok(moy(5) > moy(3) && moy(3) > moy(1));
  const vs = new Set(Array.from({ length: 20 }, () => articulerBasse(MESURE, { instant, secParTemps: SEC, rng })[0].velocity.toFixed(3)));
  assert.ok(vs.size > 10);
  for (const n of articulerBasse(MESURE, { instant, secParTemps: SEC, rng, energy: 5 })) {
    assert.ok(n.velocity > 0 && n.velocity <= 1);
  }
});

test("note tenue (ballade) : gardée presque entière", () => {
  const [ronde] = articulerBasse([{ beat: 0, note: "G1", dur: "1n", velocity: 0.74 }], { instant, secParTemps: SEC, rng: alea() });
  assert.ok(ronde.durSec > 4 * SEC * 0.9);
});

test("shuffle : la sixte apparaît, la note en triolet tombe sur la grille et annonce la suivante", () => {
  const sw = companionSwing(BLUES, 88);
  const rng = alea(0.2);
  let sixtes = 0, appogiatures = 0;
  for (let bar = 0; bar < 300; bar++) {
    const notes = generateBassBar({ approach: "shuffleWalk", ghostNotes: true, rootName: "A", quality: "dom7", nextRoot: "A", barIndex: bar, energy: 4, rng });
    for (const n of notes) {
      const p = swingBeat(n.beat, sw.ratio, sw.stepsPerBeat) * 3;
      assert.ok(Math.abs(p - Math.round(p)) < 1e-6, `beat ${n.beat} hors grille`);
      if (n.midi % 12 === 6) sixtes++;   // fa# : sixte de la
      // (La note fantôme du « 4 et », déjà présente, vise la mesure suivante.)
      if (n.ghost && n.beat % 1 === 0.5 && n.beat < 3) {
        appogiatures++;
        const suivante = notes.find(m => m.beat === n.beat + 0.5);
        assert.equal(suivante?.midi, n.midi);
      }
    }
  }
  assert.ok(sixtes > 20, `sixtes : ${sixtes}`);
  assert.ok(appogiatures > 40, `notes en triolet : ${appogiatures}`);
});
