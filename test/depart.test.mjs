// La carte de départ de l'accueil : quelle étape, quels mots (store/depart.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { etapeSuivante, texteDepart, revisionCourte } from "../src/store/depart.js";

const lecon = (id) => ({ id, title: `Leçon ${id}`, duration: 7 });
const unite = (id, plus = {}) => ({ id, title: `Unité ${id}`, unlocked: true, lessons: [lecon(`${id}1`), lecon(`${id}2`)], ...plus });

test("la première leçon non faite de l'unité courante", () => {
  const e = etapeSuivante([unite("a", { isCurrent: true }), unite("b", { unlocked: false })], { a1: "2026-01-01" });
  assert.equal(e.type, "lesson");
  assert.equal(e.lesson.id, "a2");
  assert.equal(e.unit.id, "a");
});

test("un coffre gagné passe avant une vérification, qui passe avant une leçon", () => {
  const verif = unite("b", { needsCheck: true }), courante = unite("c", { isCurrent: true });
  assert.equal(etapeSuivante([verif, courante, unite("a", { bonusClaimable: true })]).action, "ouvrir");
  const e = etapeSuivante([verif, courante]);
  assert.equal(e.action, "verifier");
  assert.equal(e.suite.id, "c1", "la leçon suivante reste accessible");
  assert.equal(etapeSuivante([verif]).suite, null);
});

test("parcours fini : pas d'étape, mais un bouton quand même", () => {
  assert.equal(etapeSuivante([unite("a")], {}), null);
  assert.equal(texteDepart(null).bouton, "Pratiquer");
});

test("les mots suivent l'état de la leçon", () => {
  const e = etapeSuivante([unite("a", { isCurrent: true })], {});
  assert.deepEqual(texteDepart(e, { debutant: true }), { surtitre: "Leçon · 7 min", titre: "Leçon a1", bouton: "Commencer" });
  assert.equal(texteDepart(e).bouton, "Continuer");
  assert.deepEqual(texteDepart(e, { carte: 3 }), { surtitre: "En cours · carte 4", titre: "Leçon a1", bouton: "Reprendre" });
});

test("révision courte : jamais plus de cinq minutes, rien quand tout est à jour", () => {
  assert.equal(revisionCourte({ toReview: 0, neverSeen: 0 }), null);
  assert.equal(revisionCourte({ toReview: 60, neverSeen: 60 }).minutes, 5);
  assert.equal(revisionCourte({ toReview: 0, neverSeen: 50 }).minutes, 2);
  assert.equal(revisionCourte({ toReview: 1 }).minutes, 1);
});
