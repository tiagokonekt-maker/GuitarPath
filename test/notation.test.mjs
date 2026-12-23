// Tocaí — test/notation.test.mjs
// Accords en lettres, notes en français (src/content/README.md).
import { test } from "node:test";
import assert from "node:assert/strict";
import { accordEnFrancais, controlerNotation } from "../scripts/notation.mjs";
import { COURSES, QUIZ, EXERCISES } from "../src/content/index.js";
import { GROPI_CATALOGUE } from "../src/store/gropiCatalogue.js";
import { MORCEAUX } from "../src/morceaux/catalogue.js";
import { STYLES, NOMS_ACCORDS } from "../src/music/jeuGrattage.js";
import { getChordShapes } from "../src/music/chordShapes.js";

test("un accord écrit en français est reconnu", () => {
  for (const t of ["Lam", "Joue Fa#m7", "Sol7 puis C", "Ré sus4", "l'accord de Do", "l'accord La mineur", "la forme de Mi", "triade de Fa majeur", "l'arpège de Mi mineur"])
    assert.ok(accordEnFrancais(t), t);
});

test("notes, cordes et tonalités restent en français", () => {
  for (const t of ["La", "la corde de La", "en La mineur", "gamme de Do majeur", "Mi dorien", "B7 = Si, Ré#, Fa#, La", "Em (Mi mineur)", "l'accord Am", "Domine le tempo", "les accords de Do majeur : C, Dm, Em", "Sib"])
    assert.equal(accordEnFrancais(t), null, t);
});

test("aucun accord en français dans ce que lit l'élève", () => {
  const formes = ["maj", "min", "dom7", "min7", "maj7"].flatMap(q => getChordShapes("A", q, 12).map(s => s.label));
  const fautes = controlerNotation({ lecons: COURSES, quiz: QUIZ, exercices: EXERCISES, conseils: GROPI_CATALOGUE, morceaux: MORCEAUX, STYLES, NOMS_ACCORDS, formes });
  assert.deepEqual(fautes.map(f => `${f.chemin} : ${f.extrait}`), []);
});
