// Auto-évaluation des exercices : « propre », « presque », « à revoir ».
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CHOIX, choixSelonScore, dansCombien, dateLongue, exercicesAReprendre, noterExercice, prochainIntervalle, prochainPassage,
} from "../src/store/autoEvaluation.js";
import { reducer } from "../src/store/reducer.js";
import { defaultState } from "../src/store/state.js";
import { choisirExercice, exerciceDebloque, planSeance } from "../src/store/seance.js";
import { DEBUT_MODULE } from "../src/store/pathEngine.js";
import { COURSES, QUIZ, EXERCISES } from "../src/content/index-app.js";

const J = "2026-12-24";
const noter = (h, c, jour = J) => noterExercice(h, "ex", c, jour);

test("première fois : trois réponses, trois dates différentes", () => {
  assert.deepEqual(CHOIX.map(c => prochainIntervalle(undefined, c.id, J)), [4, 2, 1]);
  assert.equal(noter({}, "good").ex.due, "2026-12-28");
  assert.equal(noter({}, "again").ex.due, "2026-12-25", "« à revoir » : demain, pas le jour même");
});

test("quel que soit le passé, « propre » revient après « presque », qui revient après « à revoir »", () => {
  for (const interval of [0, 1, 2, 3, 4, 9, 20, 60, 180]) for (const ease of [1.3, 2.2, 2.7]) {
    for (const lastSeen of [J, "2026-12-20", "2026-01-01"]) {
      const prev = { interval, ease, lastSeen, streak: 1 };
      const [p, q, r] = CHOIX.map(c => prochainIntervalle(prev, c.id, J));
      assert.ok(p > q && q > r, JSON.stringify({ prev, p, q, r }));
      assert.ok(p <= 180);
    }
  }
});

test("réussi à chaque date : l'exercice s'espace de plus en plus", () => {
  let h = {}, jour = J, avant = 0;
  for (let i = 0; i < 4; i++) {
    h = noter(h, "good", jour);
    assert.ok(h.ex.interval > avant, `passage ${i + 1} : ${h.ex.interval} jours`);
    avant = h.ex.interval; jour = h.ex.due;
  }
});

test("le refaire dix fois le même jour ne repousse pas la date", () => {
  let h = noter({}, "good");
  for (let i = 0; i < 10; i++) h = noter(h, "good");
  assert.equal(h.ex.due, "2026-12-28");
  assert.equal(noter(noter({}, "good"), "again").ex.due, "2026-12-25", "mais dire « à revoir » l'avance");
});

test("dates : fin d'année, changement d'heure, ancien historique sans date", () => {
  assert.equal(noterExercice({}, "ex", "good", "2026-12-30").ex.due, "2027-01-03");
  assert.equal(noterExercice({}, "ex", "good", "2027-03-26").ex.due, "2027-03-30");
  assert.deepEqual(prochainPassage({ ex: { lastSeen: "2026-12-20", interval: 4 } }, "ex", J), { date: J, jours: 0, du: true });
  assert.equal(prochainPassage({}, "ex", J), null);
  assert.equal(prochainPassage(undefined, "ex", J), null);
});

test("textes : demain, jours, semaines, mois", () => {
  assert.deepEqual([-3, 0, 1, 2, 13, 14, 45, 60, 180].map(dansCombien), [
    "aujourd'hui", "aujourd'hui", "demain", "dans 2 jours", "dans 13 jours", "dans 2 semaines", "dans 6 semaines", "dans 2 mois", "dans 6 mois"]);
  assert.equal(dateLongue("2026-12-28"), "lundi 28 décembre");
});

test("exercice sur le manche : le résultat décide", () => {
  assert.deepEqual([[4, 4], [3, 4], [2, 4], [0, 4], [0, 0]].map(a => choixSelonScore(...a)), ["good", "hard", "again", "again", "again"]);
});

test("à reprendre : les moins sûrs d'abord, puis les plus anciens ; rien avant la date", () => {
  const h = {
    ancien: { due: "2026-12-01", quality: "good" }, recent: { due: "2026-12-20", quality: "good" },
    presque: { due: J, quality: "hard" }, revoir: { due: J, quality: "again" }, plusTard: { due: "2026-12-25", quality: "again" },
  };
  const liste = ["plusTard", "recent", "ancien", "presque", "revoir", "jamais"].map(id => ({ id }));
  assert.deepEqual(exercicesAReprendre(liste, h, J).map(e => e.id), ["revoir", "presque", "ancien", "recent"]);
});

// ── Séance du jour ───────────────────────────────────────────────────────
const content = { courses: COURSES, quiz: QUIZ, exercises: EXERCISES };
const toutes = Object.fromEntries(COURSES.flatMap(c => c.lessons).map(l => [l.id, "2026-12-01"]));
const base = (plus = {}) => ({ ...defaultState(), completedLessons: toutes, ...plus });
const [A, B] = EXERCISES.filter(e => exerciceDebloque(e, toutes) && e.mod !== DEBUT_MODULE);

test("séance : l'exercice arrivé à sa date passe avant les nouveaux", () => {
  const completedExercises = { [A.id]: { completedAt: "2026-12-20", lastAt: "2026-12-20", count: 1 } };
  const s = base({ completedExercises, exerciseHistory: noterExercice({}, A.id, "good", "2026-12-20") });
  assert.notEqual(choisirExercice(s, content, "global", "2026-12-23").id, A.id, "avant la date : un nouveau");
  assert.equal(choisirExercice(s, content, "global", J).id, A.id, "à la date : lui");
  const guitare = planSeance({ duree: 30, state: s, content, today: J }).etapes.find(e => e.id === "guitare");
  assert.equal(guitare.detail, `À reprendre · ${A.title}`);
});

test("séance : jamais deux reprises de suite tant qu'il reste du nouveau", () => {
  const s = base({
    completedExercises: {
      [A.id]: { lastAt: "2026-12-20", count: 1 }, [B.id]: { lastAt: "2026-12-23", count: 2 },
    },
    exerciseHistory: noterExercice({}, A.id, "good", "2026-12-20"),
  });
  const ex = choisirExercice(s, content, "global", J);
  assert.ok(!s.completedExercises[ex.id], "hier était une reprise : aujourd'hui, un nouveau");
  const tousFaits = Object.fromEntries(EXERCISES.map(e => [e.id, { lastAt: "2026-12-23", count: 2 }]));
  assert.equal(choisirExercice({ ...s, completedExercises: tousFaits }, content, "global", J).id, A.id, "plus rien de nouveau : la reprise");
});

test("séance : une fois l'exercice fait, l'étape garde son titre", () => {
  const avant = planSeance({ duree: 30, state: base(), content, today: J }).etapes.find(e => e.id === "guitare");
  const s = base({ completedExercises: { [avant.exercice.id]: { completedAt: J, lastAt: J, count: 1 } }, exerciseHistory: noterExercice({}, avant.exercice.id, "again", J) });
  const apres = planSeance({ duree: 30, state: s, content, today: J }).etapes.find(e => e.id === "guitare");
  assert.equal(apres.fait, true);
  assert.equal(apres.detail, avant.detail);
  assert.equal(apres.minutes, avant.minutes);
});

test("changer d'avis : la dernière réponse compte, l'exercice n'est compté qu'une fois", () => {
  let s = reducer(base(), { type: "COMPLETE_EXERCISE", id: A.id, title: A.title, xp: A.xp });
  const xp = s.xp;
  for (const c of ["good", "again"]) s = reducer(s, { type: "EXERCISE_MASTERY_ANSWER", history: noterExercice({ ...s.exerciseHistory, [A.id]: undefined }, A.id, c, J) });
  assert.equal(s.exerciseHistory[A.id].attempts, 1);
  assert.equal(s.exerciseHistory[A.id].due, "2026-12-25");
  assert.equal(s.xp, xp, "répondre ne change pas les XP");
});
