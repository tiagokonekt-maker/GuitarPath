import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { serieActuelle, fusionnerSeries, messageSerie, prochainJalon } from "../src/store/serie.js";
import { ajouterMoment, badgesAMontrer, momentDeBadges, momentDeSerie } from "../src/store/moments.js";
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

// ── Prochain cap et phrase du jour ──────────────────────────────────────────

test("prochain cap : badge pas encore gagné, gel, puis dizaine", () => {
  const cap = (streak, streakFreezes, unlockedBadges) => prochainJalon({ streak, streakFreezes, unlockedBadges });
  assert.deepEqual(cap(1, 2, []), { dans: 2, pct: 33, texte: "Encore 2 jours pour le badge « 3 jours »" });
  assert.match(cap(5, 1, ["streak_3"]).texte, /^Encore 2 jours pour le badge « 7 jours »$/, "à égalité, le badge passe avant le gel");
  assert.match(cap(8, 1, ["streak_3", "streak_7"]).texte, /^Encore 6 jours pour gagner un gel$/);
  assert.match(cap(8, 2, ["streak_3", "streak_7"]).texte, /^Encore 22 jours pour le badge « 30 jours »$/);
  assert.match(cap(34, 2, ["streak_3", "streak_7", "streak_30"]).texte, /^Encore 6 jours pour atteindre 40 jours$/);
  assert.match(cap(2, 2, []).texte, /^Encore 1 jour pour/);
  for (let n = 0; n < 80; n++) for (const g of [0, 2]) {
    const { dans, pct } = cap(n, g, []);
    assert.ok(dans >= 1 && pct >= 0 && pct < 100, `${n} jours, ${g} gels`);
  }
});

test("la phrase de la série dit quoi faire aujourd'hui", () => {
  const auj = "2026-12-22";
  assert.match(messageSerie(s(0, ""), auj), /première flamme/);
  assert.match(messageSerie(s(0, "2026-12-01"), auj), /relancer/);
  assert.match(messageSerie(s(6, "2026-12-22"), auj), /C'est fait/);
  assert.match(messageSerie(s(6, "2026-12-21"), auj), /passer à 7 jours/);
  assert.match(messageSerie(s(6, "2026-12-20", 1), auj), /gel protège/);
});

// ── Récompenses à montrer ───────────────────────────────────────────────────

test("la série se fête une fois par jour, sur le premier MARK_STREAK", () => {
  const jouer = (e) => reducer(e, { type: "MARK_STREAK" });
  const avant = { ...defaultState(), ...s(6, daysAgoStr(1), 1) };
  const apres = jouer(avant);
  assert.deepEqual(momentDeSerie(avant, apres), { type: "serie", avant: 6, jours: 7, gelUtilise: false, gelGagne: true });
  assert.equal(momentDeSerie(apres, jouer(apres)), null, "deuxième activité du jour");

  const manque = { ...defaultState(), ...s(4, daysAgoStr(2), 1) };
  assert.equal(momentDeSerie(manque, jouer(manque)).gelUtilise, true);
  const perdue = { ...defaultState(), ...s(9, daysAgoStr(5), 1) };
  assert.deepEqual(momentDeSerie(perdue, jouer(perdue)), { type: "serie", avant: 0, jours: 1, gelUtilise: false, gelGagne: false });
  const plein = { ...defaultState(), ...s(13, daysAgoStr(1), 2) };
  assert.equal(momentDeSerie(plein, jouer(plein)).gelGagne, false, "réserve déjà pleine");
});

// Un écran d'activité qui oublie MARK_STREAK casse la série de qui n'a fait
// que ça dans la journée (c'était le cas de la vérification d'unité).
test("chaque écran d'activité compte pour la série du jour", () => {
  for (const f of ["CoursesScreen", "UnitCheckScreen", "QuizScreen", "ReviewSession", "ExercisesScreen", "ChallengeScreen", "PracticeScreen", "JamSession"]) {
    assert.match(readFileSync(new URL(`../src/screens/${f}.jsx`, import.meta.url), "utf8"), /dispatch\(\{\s*type:\s*"MARK_STREAK"/, f);
  }
  // La vérification compte réussie OU ratée : hors du « if » de la réussite.
  const src = readFileSync(new URL("../src/screens/UnitCheckScreen.jsx", import.meta.url), "utf8").replace(/\r\n/g, "\n");
  assert.match(src, /\n {6}dispatch\(\{ type: "MARK_STREAK" \}\);/);
});

test("file des récompenses : série d'abord, un seul lot de badges, rien pour le grade de départ", () => {
  assert.equal(momentDeBadges(["grade_bebe_rockeur"]), null);
  assert.equal(momentDeBadges(["inconnu"]), null);
  let file = ajouterMoment([], momentDeBadges(["first_quiz"]));
  file = ajouterMoment(file, { type: "serie", jours: 7 });
  file = ajouterMoment(file, momentDeBadges(["streak_7", "first_quiz"]));
  assert.deepEqual(file, [{ type: "serie", jours: 7 }, { type: "badges", ids: ["first_quiz", "streak_7"] }]);
  assert.equal(ajouterMoment(file, null), file);
});

test("jusqu'à trois badges, le plus rare en dernier ; au-delà, lui seul", () => {
  assert.deepEqual(badgesAMontrer(["streak_30", "streak_3", "streak_7"]).badges.map(b => b.id), ["streak_3", "streak_7", "streak_30"]);
  const { badges, autres } = badgesAMontrer(["streak_30", "streak_3", "streak_7", "first_quiz"]);
  assert.deepEqual([badges.map(b => b.id), autres], [["streak_30"], 3]);
});
