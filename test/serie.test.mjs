import { test } from "node:test";
import assert from "node:assert/strict";
import { serieActuelle, fusionnerSeries } from "../src/store/serie.js";
import { mergeStates, defaultState } from "../src/store/state.js";
import { reducer } from "../src/store/reducer.js";
import { daysAgoStr, todayStr } from "../src/store/dates.js";

const s = (streak, lastSessionDate, streakFreezes = 0) => ({ streak, lastSessionDate, streakFreezes });

test("la série affichée retombe à 0 après une absence", () => {
  assert.equal(serieActuelle(s(6, "2026-12-22"), "2026-12-22"), 6);
  assert.equal(serieActuelle(s(6, "2026-12-21"), "2026-12-22"), 6);
  assert.equal(serieActuelle(s(6, "2026-12-20"), "2026-12-22"), 0);
  assert.equal(serieActuelle(s(6, "2026-12-20", 1), "2026-12-22"), 6, "un gel la garde rattrapable");
  assert.equal(serieActuelle(s(6, "2026-12-01", 2), "2026-12-22"), 0);
  assert.equal(serieActuelle(s(0, ""), "2026-12-22"), 0);
});

test("l'affichage et le reducer suivent la même règle", () => {
  for (const [jours, gels] of [[0, 0], [1, 0], [2, 0], [2, 1], [3, 2], [20, 2]]) {
    const avant = { ...defaultState(), ...s(6, daysAgoStr(jours), gels) };
    const apres = reducer(avant, { type: "MARK_STREAK" });
    const continuee = apres.streak >= 6;
    assert.equal(serieActuelle(avant, todayStr()) > 0, continuee, `${jours} jour(s), ${gels} gel(s)`);
  }
});

test("un vieil appareil ne ressuscite plus une série cassée", () => {
  const vieux = { ...defaultState(), ...s(30, "2026-12-01", 2) };
  const repris = { ...defaultState(), ...s(1, "2026-12-22", 0) };
  for (const m of [mergeStates(vieux, repris), mergeStates(repris, vieux)]) {
    assert.equal(m.streak, 1);
    assert.equal(m.lastSessionDate, "2026-12-22");
    assert.equal(m.streakFreezes, 0, "un gel dépensé n'est pas rendu");
  }
});

test("une série jouée sur deux appareils reste une seule série", () => {
  assert.equal(fusionnerSeries(s(6, "2026-12-21"), s(1, "2026-12-22")).streak, 7);
  assert.equal(fusionnerSeries(s(3, "2026-12-22"), s(10, "2026-12-20")).streak, 12);
});

test("resynchroniser son propre état ne gonfle pas la série, gel compris", () => {
  assert.equal(fusionnerSeries(s(31, "2026-12-22"), s(30, "2026-12-21")).streak, 31);
  assert.equal(fusionnerSeries(s(31, "2026-12-22"), s(30, "2026-12-20", 1)).streak, 31);
  assert.equal(fusionnerSeries(s(5, "2026-12-22"), s(5, "2026-12-22")).streak, 5);
});
