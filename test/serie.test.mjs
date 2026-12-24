import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  etatSemaine, fusionnerSeries, joursConnus, messageSerie, objectifSemaine, rangSemaine, serieSemaines, texteSemaine, unirSemaines,
} from "../src/store/serie.js";
import { ajouterMoment, badgesAMontrer, momentDeBadges, momentDeSerie } from "../src/store/moments.js";
import { mergeStates, defaultState, loadState } from "../src/store/state.js";
import { reducer } from "../src/store/reducer.js";
import { BADGES } from "../src/store/badges.js";
import { daysAgoStr, todayStr, weekStr } from "../src/store/dates.js";

// Jeudi 24 décembre 2026, semaine 52 (du lundi 21 au dimanche 27).
const JEUDI = "2026-12-24";
const S = (plus = {}) => ({ ...defaultState(), ...plus });
const semaine = (jours, plus = {}) => S({ semaine: { cle: "2026-W52", jours }, lastSessionDate: jours.at(-1) || "", ...plus });
const tenues = (...semainesTenues) => ({ semainesTenues });
const jouer = (e) => reducer(e, { type: "MARK_STREAK" });

test("rang d'une semaine : deux semaines qui se suivent se suivent, même au changement d'année", () => {
  assert.equal(rangSemaine("2027-W01") - rangSemaine("2026-W53"), 1, "2026 a 53 semaines");
  assert.equal(rangSemaine("2026-W01") - rangSemaine("2025-W52"), 1);
  assert.equal(rangSemaine("2026-W52") - rangSemaine("2026-W02"), 50);
  assert.equal(rangSemaine("n'importe quoi"), null);
  const d = new Date(2024, 0, 1, 12);
  for (let i = 0, avant = rangSemaine(weekStr(d)); i < 160; i++) {
    d.setDate(d.getDate() + 7);
    const r = rangSemaine(weekStr(d));
    assert.equal(r - avant, 1, weekStr(d));
    avant = r;
  }
});

test("série : une semaine creuse ne casse rien, deux de suite remettent à zéro", () => {
  assert.equal(serieSemaines(S(), JEUDI), 0);
  assert.equal(serieSemaines(S(tenues("2026-W50", "2026-W51", "2026-W52")), JEUDI), 3);
  assert.equal(serieSemaines(S(tenues("2026-W50", "2026-W51")), JEUDI), 2, "la semaine en cours n'est pas finie : elle ne casse rien");
  assert.equal(serieSemaines(S(tenues("2026-W48", "2026-W49", "2026-W51")), JEUDI), 3, "semaine 50 creuse");
  assert.equal(serieSemaines(S(tenues("2026-W49", "2026-W50")), JEUDI), 2, "semaine 51 creuse");
  assert.equal(serieSemaines(S(tenues("2026-W48", "2026-W49")), JEUDI), 0, "semaines 50 et 51 creuses");
  assert.equal(serieSemaines(S(tenues("2026-W46", "2026-W47", "2026-W50", "2026-W51")), JEUDI), 2);
  assert.equal(serieSemaines(S(tenues("2027-W01")), JEUDI), 0, "horloge déréglée : le futur ne compte pas");
});

test("objectif : celui de l'inscription, sauf réglage", () => {
  const avec = (timePerWeek, jours = null) => objectifSemaine(S({ onboarding: { timePerWeek }, rythme: { jours } }));
  assert.deepEqual([avec("short"), avec("medium"), avec("long"), avec(null)], [2, 3, 5, 3]);
  assert.equal(avec("long", 2), 2);
  assert.equal(avec("long", 99), 5, "réglage invalide ignoré");
});

test("où en est la semaine", () => {
  const e = etatSemaine(semaine(["2026-12-21", "2026-12-22"]), JEUDI);
  assert.deepEqual([e.faits, e.objectif, e.tenue, e.manque, e.possible, e.joueAujourdhui], [2, 3, false, 1, true, false]);
  assert.equal(texteSemaine(e), "2 jours sur 3");
  assert.equal(texteSemaine({ faits: 1, objectif: 2 }), "1 jour sur 2");
  assert.equal(texteSemaine({ faits: 4, objectif: 3 }), "4 jours");
  assert.equal(etatSemaine(semaine([], { rythme: { jours: 5 } }), JEUDI).possible, false, "4 jours restants pour 5 visés");
  assert.equal(etatSemaine(semaine(["2026-12-27"]), "2026-12-27").possible, false, "dimanche déjà joué");
  assert.equal(etatSemaine(S({ semaine: { cle: "2026-W51", jours: ["2026-12-15"] } }), JEUDI).faits, 0, "la semaine passée ne compte plus");
});

test("la phrase dit où on en est, sans reproche", () => {
  assert.match(messageSerie(S(), JEUDI), /première flamme/);
  assert.equal(messageSerie(semaine(["2026-12-21"]), JEUDI), "Encore 2 jours d'ici dimanche pour tenir ta semaine.");
  assert.equal(messageSerie(semaine(["2026-12-21", JEUDI]), JEUDI), "C'est fait pour aujourd'hui. Encore 1 jour d'ici dimanche.");
  assert.match(messageSerie(semaine(["2026-12-21", "2026-12-22", JEUDI]), JEUDI), /Semaine tenue/);
  assert.match(messageSerie(S({ lastSessionDate: "2026-11-01" }), JEUDI), /Te revoilà/);
  const dimanche = (t) => messageSerie(semaine(["2026-12-21"], t), "2026-12-27");
  assert.match(dimanche(tenues("2026-W51")), /ne casse pas ta série/);
  assert.doesNotMatch(dimanche(tenues("2026-W50")), /ne casse pas/, "deuxième semaine creuse : ne pas promettre le contraire");
});

test("la semaine est validée le jour où l'objectif est atteint, et une seule fois", () => {
  const cle = weekStr(), auj = todayStr();
  const base = S({ rythme: { jours: 2 }, semaine: { cle, jours: ["2000-01-01"] }, joursPratique: 7, lastSessionDate: "2000-01-01" });
  const apres = jouer(base);
  assert.deepEqual(apres.semainesTenues, [cle]);
  assert.equal(apres.joursPratique, 8);
  assert.ok(apres.semaine.jours.includes(auj));
  const encore = jouer(apres);
  assert.equal(encore.joursPratique, 8, "deux activités le même jour comptent un jour");
  assert.deepEqual(encore.semainesTenues, [cle]);
  assert.deepEqual(jouer(S()).semainesTenues, [], "un jour sur trois : pas encore");
});

test("changer d'objectif : l'abaisser peut tenir la semaine, le relever ne reprend rien", () => {
  const cle = weekStr();
  const e = S({ semaine: { cle, jours: ["a", "b"] } });
  const bas = reducer(e, { type: "SET_RYTHME", jours: 2 });
  assert.deepEqual(bas.semainesTenues, [cle]);
  const haut = reducer(bas, { type: "SET_RYTHME", jours: 5 });
  assert.deepEqual([haut.semainesTenues, objectifSemaine(haut)], [[cle], 5]);
  assert.equal(objectifSemaine(reducer(e, { type: "SET_RYTHME", jours: 9 })), 3);
  const cachee = reducer(haut, { type: "SET_RYTHME", visible: false });
  assert.deepEqual([cachee.rythme.visible, cachee.rythme.jours], [false, 5]);
});

test("deux appareils : jours réunis, semaine tenue à deux, réglage le plus récent", () => {
  const cle = weekStr();
  const tel = S({ semaine: { cle, jours: ["a", "b"] }, ...tenues("2020-W10"), joursPratique: 12, rythme: { jours: null, visible: true, maj: "" } });
  const ordi = S({ semaine: { cle, jours: ["c"] }, ...tenues("2020-W11"), joursPratique: 9, rythme: { jours: 3, visible: false, maj: "2026-12-01T10:00:00.000Z" } });
  for (const m of [mergeStates(tel, ordi), mergeStates(ordi, tel)]) {
    assert.deepEqual(m.semainesTenues, ["2020-W10", "2020-W11", cle]);
    assert.equal(m.joursPratique, 12);
    assert.deepEqual([m.rythme.jours, m.rythme.visible], [3, false]);
  }
  assert.deepEqual(unirSemaines(["2026-W9"], ["2026-W09", null, "x"]), ["2026-W09"]);
});

test("ancienne progression : semaines et jours reconstruits, une seule fois", () => {
  const ancien = {
    xp: 900, streak: 9, lastSessionDate: "2026-12-20", streakFreezes: 2,   // du 12 au 20 décembre
    completedLessons: { a: "2026-11-02", b: "2026-11-02" },
    completedExercises: { e: { completedAt: "2026-11-03", lastAt: "2026-11-04", count: 2 } },
    quizResults: { q: { correct: true, attempts: 1, lastAttempt: "2026-11-05" } },
    onboarding: { done: true, timePerWeek: "medium" },
  };
  const m = mergeStates(null, ancien);
  assert.equal(m.joursPratique, 13);
  assert.deepEqual(m.semainesTenues, ["2026-W45", "2026-W51"], "2 jours en semaine 50 : pas tenue");
  assert.equal(m.streakFreezes, undefined);
  const rejoue = mergeStates(null, { ...m, joursPratique: 40 });
  assert.equal(rejoue.joursPratique, 40, "jamais recalculé ensuite");
  assert.deepEqual(joursConnus({}), []);
  assert.deepEqual(joursConnus({ completedLessons: { a: true, b: null }, lastSessionDate: "?" }), []);
  assert.equal(typeof loadState, "function");
});

test("un ancien appareil ne fait pas reculer la nouvelle série", () => {
  const neuf = S({ ...tenues("2026-W50", "2026-W51"), joursPratique: 20 });
  const vieux = { xp: 10, streak: 1, lastSessionDate: "2026-12-01" };
  const m = mergeStates(neuf, vieux);
  assert.deepEqual([m.semainesTenues, m.joursPratique], [["2026-W50", "2026-W51"], 20]);
});

test("badges de jours : au total, un jour manqué n'enlève rien", () => {
  const cond = (id, e) => BADGES.find(b => b.id === id).cond(e, {});
  assert.equal(cond("streak_7", S({ joursPratique: 7, streak: 1 })), true);
  assert.equal(cond("streak_7", S({ joursPratique: 6, streak: 9 })), false);
  assert.equal(cond("full_week", semaine(["1", "2", "3", "4", "5", "6", "7"])), true);
  assert.equal(cond("full_week", semaine(["1", "2", "3", "4", "5", "6"])), false);
});

// ── Jours d'affilée : gardés pour la colonne `streak` du cloud ──────────────

test("jours d'affilée : deux appareils, une seule série, sans gonfler", () => {
  const s = (streak, lastSessionDate) => ({ streak, lastSessionDate });
  assert.equal(fusionnerSeries(s(30, "2026-12-01"), s(1, "2026-12-22")).streak, 1);
  assert.equal(fusionnerSeries(s(6, "2026-12-21"), s(1, "2026-12-22")).streak, 7);
  assert.equal(fusionnerSeries(s(3, "2026-12-22"), s(10, "2026-12-20")).streak, 12);
  assert.equal(fusionnerSeries(s(31, "2026-12-22"), s(30, "2026-12-21")).streak, 31);
  assert.equal(fusionnerSeries(s(5, "2026-12-22"), s(5, "2026-12-22")).streak, 5);
});

// ── Récompenses à montrer ───────────────────────────────────────────────────

test("la série se fête une fois par jour, et plus après l'objectif", () => {
  const cle = weekStr();
  const avant = S({ semaine: { cle, jours: ["a"] }, ...tenues(), lastSessionDate: daysAgoStr(1) });
  const apres = jouer(avant);
  assert.deepEqual(momentDeSerie(avant, apres), { type: "serie", faits: 2, objectif: 3, tenue: false, semaines: 0, premiere: false, retour: false });
  assert.equal(momentDeSerie(apres, jouer(apres)), null, "deuxième activité du jour");

  const presque = S({ semaine: { cle, jours: ["a", "b"] }, lastSessionDate: daysAgoStr(1) });
  const tenue = momentDeSerie(presque, jouer(presque));
  assert.deepEqual([tenue.faits, tenue.tenue, tenue.semaines], [3, true, 1]);

  const deja = S({ semaine: { cle, jours: ["a", "b", "c"] }, ...tenues(cle), lastSessionDate: daysAgoStr(1) });
  assert.equal(momentDeSerie(deja, jouer(deja)), null, "quatrième jour : du bonus, sans fenêtre");
  const relevee = { ...deja, rythme: { jours: 5, visible: true, maj: "" } };
  assert.equal(momentDeSerie(relevee, jouer(relevee)), null, "objectif relevé après coup : pas fêtée deux fois");

  assert.equal(momentDeSerie(S(), jouer(S())).premiere, true);
  const absent = S({ lastSessionDate: daysAgoStr(30) });
  assert.equal(momentDeSerie(absent, jouer(absent)).retour, true);
  const cachee = { ...avant, rythme: { jours: null, visible: false, maj: "" } };
  assert.equal(momentDeSerie(cachee, jouer(cachee)), null, "série masquée");
});

// Tout passer sur un exercice du manche donnait l'XP entière de l'exercice.
test("exercice sur le manche : l'XP vient des étapes réussies, jamais du catalogue", () => {
  const src = readFileSync(new URL("../src/screens/ExercisesScreen.jsx", import.meta.url), "utf8");
  assert.doesNotMatch(src, /totalXp\s*\|\|/);
  assert.match(src, /if \(reussies\) dispatch\(\{ type:"COMPLETE_EXERCISE"/);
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
