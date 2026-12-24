import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { savoirJouer } from "../src/store/savoirJouer.js";
import { noterExercice } from "../src/store/autoEvaluation.js";
import { defaultState } from "../src/store/state.js";

const EX = ["a", "b", "c", "d", "e"].map(id => ({ id, title: id })).concat({ id: "m", title: "m", type: "fretboard_exercise" });
const noter = (h, id, choix, jour) => noterExercice(h, id, choix, jour);

test("rien joué : tout est vide", () => {
  assert.deepEqual(savoirJouer(EX, defaultState()), { propres: [], enTravail: [], presque: 0, aRevoir: 0, sansAvis: 0, note: 0 });
  assert.equal(savoirJouer(null, null).note, 0);
});

test("classé d'après la dernière réponse, le plus récent d'abord", () => {
  let h = noter({}, "a", "good", "2026-12-10");
  h = noter(h, "b", "good", "2026-12-20");
  h = noter(h, "c", "again", "2026-12-21");
  h = noter(h, "d", "hard", "2026-12-15");
  const s = savoirJouer(EX, { ...defaultState(), exerciseHistory: h }, "2026-12-22");
  assert.deepEqual(s.propres.map(x => x.ex.id), ["b", "a"]);
  assert.deepEqual(s.enTravail.map(x => x.ex.id), ["d", "c"], "« presque » avant « à revoir »");
  assert.deepEqual([s.presque, s.aRevoir, s.note], [1, 1, 4]);
  assert.equal(s.propres[0].passage.du, false);
  assert.equal(s.propres[1].passage.du, true, "propre il y a 12 jours : à rejouer");
});

test("raté la dernière fois : n'est plus « propre », et y revient", () => {
  let h = noter({}, "a", "good", "2026-12-01");
  h = noter(h, "a", "again", "2026-12-05");
  const etat = (exerciseHistory) => savoirJouer(EX, { ...defaultState(), exerciseHistory }, "2026-12-07");
  assert.equal(etat(h).propres.length, 0);
  assert.equal(etat(noter(h, "a", "good", "2026-12-06")).propres.length, 1);
});

test("jamais présenté comme su : exercice sans avis, ou touché à l'écran seulement", () => {
  const s = savoirJouer(EX, {
    ...defaultState(),
    completedExercises: { a: { completedAt: "2026-11-01", lastAt: "2026-11-01", count: 1 } },
    exerciseHistory: { ...noter({}, "m", "good", "2026-12-01"), b: { lastSeen: "2026-11-01", interval: 4, successes: 1 } },
  }, "2026-12-07");
  assert.equal(s.propres.length, 0);
  assert.equal(s.sansAvis, 2);
});

test("Progrès : ce que je sais jouer, puis la maîtrise, et les XP après", () => {
  const src = readFileSync(new URL("../src/screens/ProgressScreen.jsx", import.meta.url), "utf8");
  const ordre = ["<SaisJouer", ">Maîtrise<", ">Compétences<", "<SerieCarte", "<NiveauXp", "Badges\n"].map(x => src.replace(/\r\n/g, "\n").indexOf(x));
  assert.ok(ordre.every(i => i > 0), String(ordre));
  assert.deepEqual([...ordre].sort((a, b) => a - b), ordre);
});
