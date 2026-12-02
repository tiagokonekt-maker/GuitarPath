// Chaque badge dit pourquoi il a été obtenu (vue trophée de Progrès).
import test from "node:test";
import assert from "node:assert/strict";
import { BADGES, raisonBadge } from "../src/store/badges.js";

test("chaque badge a une raison de déblocage, en une phrase", () => {
  for (const b of BADGES) {
    const r = raisonBadge(b);
    assert.ok(r, `${b.id} n'a pas de raison`);
    assert.match(r, /\.$/, `${b.id} : la raison doit finir par un point`);
    assert.doesNotMatch(r, /\?/, `${b.id} : raison incomplète (${r})`);
  }
});

test("la raison d'un grade donne son niveau", () => {
  const grade = BADGES.find(b => b.id === "grade_gratteur_dimanche");
  assert.equal(raisonBadge(grade), "Tu as atteint le niveau 5.");
});
