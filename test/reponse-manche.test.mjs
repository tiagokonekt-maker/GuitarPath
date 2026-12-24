// Tocaí — test/reponse-manche.test.mjs
// Répondre en touchant la case : jugement, fenêtre affichée, questions écrites
// (la case juste est recalculée depuis l'option juste, sans le code de l'app),
// et place de l'oreille et du manche dans la révision.
import { test } from "node:test";
import assert from "node:assert/strict";
import { RATE, defautManche, fenetreManche, jugerManche, midiCase, toneCase } from "../src/store/reponseManche.js";
import { QUIZ, COURSES } from "../src/content/index.js";
import { QUIZ as QUIZ_APP } from "../src/content/index-app.js";
import { resoudreQuestion, evaluerReponse } from "../src/lecon/cartes.js";
import { alternerFormats, buildReviewSession, formatQuestion, updateReviewHistory } from "../src/store/reviewEngine.js";
import { questionsGenereesPour } from "../src/store/generateurs.js";

const VIDE = { 6: 40, 5: 45, 4: 50, 3: 55, 2: 59, 1: 64 };

test("une case juste suffit, une fausse ou aucune ne passe pas", () => {
  const m = { cibles: [[5, 0], [5, 12]] };
  assert.equal(jugerManche(m, [[5, 12]]), true);
  assert.equal(jugerManche(m, [[5, 0]]), true);
  assert.equal(jugerManche(m, [[6, 5]]), false, "la même note sur une autre corde n'est pas demandée");
  assert.equal(jugerManche(m, []), false);
  assert.equal(jugerManche(m, [[5, 0], [5, 12]]), false);
});

test("une phrase se juge dans l'ordre, et à la hauteur", () => {
  const m = { suite: [[6, 8], [5, 5]] };
  assert.equal(jugerManche(m, [[6, 8], [5, 5]]), true);
  assert.equal(jugerManche(m, [[5, 5], [6, 8]]), false, "l'ordre compte");
  assert.equal(jugerManche(m, [[5, 3], [6, 10]]), true, "les mêmes hauteurs ailleurs sur le manche");
  assert.equal(jugerManche(m, [[6, 8]]), false, "phrase incomplète");
});

test("noms de hauteur : la corde 6 à vide est Mi 2, la case 12 de la corde 1 est Mi 5", () => {
  assert.equal(toneCase([6, 0]), "E2");
  assert.equal(toneCase([1, 12]), "E5");
  assert.equal(midiCase([2, 1]), 60);
});

test("la fenêtre montre tout ce qu'il faut, en 7 cases quand c'est possible", () => {
  assert.deepEqual(fenetreManche({ cibles: [[6, 7]] }), [0, 7]);
  assert.deepEqual(fenetreManche({ cibles: [[6, 10]], depart: [[4, 0]] }), [0, 12]);
  for (let a = 1; a <= 12; a++) for (let b = Math.max(8, a); b <= Math.min(12, a + 6); b++) {
    const [min, max] = fenetreManche({ cibles: [[4, b]], depart: [[6, a]] });
    assert.ok(min >= 1 && max <= 12 && max - min === 6 && a >= min && b <= max, `${a}-${b} → ${min}-${max}`);
  }
});

test("un manche mal écrit est signalé", () => {
  assert.equal(defautManche({ cibles: [[6, 3]] }), null);
  assert.match(defautManche({ cibles: [] }), /aucune case/);
  assert.match(defautManche({ cibles: [[7, 3]] }), /invalides/);
  assert.match(defautManche({ cibles: [[6, 15]] }), /invalides/);
  assert.match(defautManche({ cibles: [[6, 3]], choix: [[6, 5]] }), /pas proposée/);
  assert.match(defautManche({ cibles: [[6, 3]], depart: [[6, 3]] }), /déjà posée/);
  assert.match(defautManche({ cibles: [[6, 9]], fenetre: [0, 7] }), /fenêtre/);
});

const ecrites = QUIZ.filter(q => q.manche);

test("questions écrites : la case attendue est celle de l'option juste, et les autres options sont fausses", () => {
  assert.ok(ecrites.length >= 28, `${ecrites.length} questions`);
  for (const q of ecrites) {
    assert.equal(defautManche(q.manche), null, q.id);
    const lireCase = (o) => {
      const cas = +/case (\d+)/i.exec(o)[1], dite = /corde (\d)/i.exec(o);
      if (dite) return [+dite[1], cas];
      // « Case 7 » : la corde est dans l'énoncé, ou la seule des cases justes.
      const c = q.manche.cibles.find(p => p[1] === cas) || q.manche.cibles[0];
      assert.match(q.q, new RegExp(`corde ${c[0]}|même corde|cette corde`), `${q.id} : la corde ${c[0]} n'est pas dans l'énoncé`);
      return [c[0], cas];
    };
    const juste = lireCase(q.o[q.a]);
    assert.ok(q.manche.cibles.some(p => p.join() === juste.join()), `${q.id} : ${q.o[q.a]} ≠ ${JSON.stringify(q.manche.cibles)}`);
    // Toutes les cases acceptées donnent exactement la même hauteur.
    for (const [c, f] of q.manche.cibles) assert.equal(VIDE[c] + f, VIDE[juste[0]] + juste[1], q.id);
    q.o.forEach((o, i) => { if (i !== q.a) assert.ok(!q.manche.cibles.some(p => p.join() === lireCase(o).join()), `${q.id} : ${o} serait juste aussi`); });
    // La note de départ est bien celle que l'énoncé situe.
    for (const [c, f] of q.manche.depart || []) assert.match(q.q, new RegExp(`corde ${c}|corde (de )?|La pentatonique|Sol majeur|Do majeur|Sol pentatonique`), q.id);
  }
});

test("l'index chargé par l'app porte bien les réponses sur le manche", () => {
  assert.deepEqual(QUIZ_APP.filter(q => q.manche).map(q => q.id), ecrites.map(q => q.id));
});

test("dans une leçon : la question garde son manche, et une réponse fausse donne la bonne", () => {
  const cartes = COURSES.flatMap(c => c.lessons).flatMap(l => l.cartes || []).filter(c => c.quizId === "q-neck-44");
  assert.ok(cartes.length > 0);
  const q = resoudreQuestion(cartes[0], new Map(QUIZ.map(x => [x.id, x])));
  assert.deepEqual(q.manche.cibles, [[5, 3]]);
  assert.equal(evaluerReponse(q, q.a).correct, true);
  const ev = evaluerReponse(q, RATE);
  assert.equal(ev.correct, false);
  assert.match(ev.message, /Case 3/);
});

// ── Place dans la révision ────────────────────────────────────────────────
const lecons = (niveau) => Object.fromEntries(COURSES.flatMap(c => c.lessons).filter(l => (l.level ?? 0) <= niveau).map(l => [l.id, "2026-01-01"]));

test("alterner les formats garde toutes les questions, et l'ordre dans chaque format", () => {
  const l = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4, audio: {} }, { id: 5, manche: {} }, { id: 6, audio: {} }];
  const r = alternerFormats(l);
  assert.deepEqual(r.map(q => q.id).sort(), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(r.filter(q => formatQuestion(q) === "texte").map(q => q.id), [1, 2, 3]);
  assert.deepEqual(r.filter(q => formatQuestion(q) === "oreille").map(q => q.id), [4, 6]);
});

test("chaque révision fait écouter et toucher, jour après jour, sans commencer par une écoute", () => {
  let graine = 5; const hasard = () => ((graine = (graine * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  for (const niveau of [2, 4, 6, 9]) for (const taille of [7, 12]) {
    const faites = lecons(niveau); let h = {};
    for (let j = 1; j <= 15; j++) {
      const jour = `2026-03-${String(j).padStart(2, "0")}`;
      const vivier = [...QUIZ, ...questionsGenereesPour({ completedLessons: faites, reviewHistory: h }, hasard)];
      const { questions } = buildReviewSession(vivier, h, faites, { targetCount: taille, maxNew: Math.ceil(taille / 3), today: jour });
      const ou = `palier ${niveau}, ${taille} questions, jour ${j}`;
      assert.equal(questions.length, taille, ou);
      const f = questions.map(formatQuestion);
      assert.ok(f.includes("oreille") && f.includes("manche"), `${ou} : ${f}`);
      assert.notEqual(f[0], "oreille", `${ou} : ${f}`);
      assert.ok(f.filter(x => x === "manche").length <= 5, ou);
      for (const q of questions) h = updateReviewHistory(h, q.id, hasard() < 0.8, jour);
    }
  }
});

test("la dette de mémoire garde la plus grande part de la séance", () => {
  const items = Array.from({ length: 40 }, (_, i) => ({ id: `t${i}`, lessonId: "a" }));
  const plus = [{ id: "e1", lessonId: "a", audio: {} }, { id: "m1", lessonId: "a", manche: {} }];
  let h = {}; for (const q of items) h = updateReviewHistory(h, q.id, false, "2026-01-01");
  const { questions } = buildReviewSession([...items, ...plus], h, { a: "x" }, { targetCount: 12, maxNew: 4, today: "2026-02-01" });
  assert.equal(questions.length, 12);
  assert.equal(questions.filter(q => h[q.id]).length, 10, "une écoute, un manche, le reste est dû");
});
