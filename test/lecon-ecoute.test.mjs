// Tocaí — test/lecon-ecoute.test.mjs
// Les écoutes des leçons : questions à écouter et blocs « ecoute ». Ce qui
// SONNE est comparé à ce qui est ÉCRIT par un calcul indépendant : une
// question d'oreille dont la bonne réponse est fausse ne se voit pas à la
// relecture.
import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES } from "../src/content/index.js";
import { MORCEAUX } from "../src/morceaux/catalogue.js";
import { defautAudio, resoudreQuestion, validerCartes, reponsesDonneesAvant } from "../src/lecon/cartes.js";
import { sequenceEcoute, NOIRE_ECOUTE } from "../src/fretboard/diagrammesSon.js";

const lecons = COURSES.flatMap(c => c.lessons).filter(l => Array.isArray(l.cartes));
const questions = lecons.flatMap(l => l.cartes.filter(c => c.type === "question" && c.audio).map(c => [l.id, c]));
const sons = lecons.flatMap(l => l.cartes.filter(c => c.bloc?.type === "ecoute").flatMap(c => c.bloc.data.sons.map(s => [l.id, s])));

// Oracle écrit ici, sans les fonctions de l'app.
const LETTRE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NOM = { Do: 0, Ré: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11 };
const midi = (n) => { const [, l, a, o] = /^([A-G])([b#]?)(\d)$/.exec(n); return 12 * (Number(o) + 1) + LETTRE[l] + (a === "#" ? 1 : a === "b" ? -1 : 0); };
const pcFr = (n) => { const [, l, a] = /^(Do|Ré|Mi|Fa|Sol|La|Si)([#♭]?)$/.exec(n.trim()); return (NOM[l] + (a === "#" ? 1 : a === "♭" ? 11 : 0)) % 12; };
const ensemble = (l) => [...new Set(l)].sort((a, b) => a - b).join(" ");
const couleur = (notes) => {
  const m = notes.map(midi), base = Math.min(...m), ecarts = new Set(m.map(x => (x - base) % 12));
  assert.ok(ecarts.has(7) && ecarts.size === 3 && ecarts.has(3) !== ecarts.has(4), `ni majeur ni mineur : ${notes}`);
  return ecarts.has(4) ? "Majeur" : "Mineur";
};
const nomAccord = (nom) => { const [, r, m] = /^(\S+)( mineur)?$/.exec(nom.trim()); const b = pcFr(r); return ensemble([b, (b + (m ? 3 : 4)) % 12, (b + 7) % 12]); };
const pcs = (notes) => ensemble(notes.map(n => midi(n) % 12));
const INTERVALLES = { "Tierce majeure": 4, "Quarte juste": 5, "Quinte juste": 7, Octave: 12 };

/** Les choix vrais pour ce son : il doit y en avoir exactement un, le bon. */
function vrais(c) {
  const a = c.audio, m = (a.notes || []).map(midi), d = m[1] - m[0];
  const regles = [
    [o => o in INTERVALLES, o => a.type === "intervalle" && INTERVALLES[o] === d],
    [o => ["Majeur", "Mineur"].includes(o), o => {
      if (a.type === "accord") return couleur(a.notes) === o;
      assert.deepEqual(a.accords[0], a.accords.at(-1), "la suite part et revient au même accord");
      return couleur(a.accords.at(-1)) === o;
    }],
    [o => /^(Plus (haute|aiguë|basse|grave)|La même)$/.test(o), o => (/haute|aiguë/.test(o) ? d > 0 : /même/.test(o) ? d === 0 : d < 0)],
    [o => /^Un (petit pas|grand saut)$/.test(o), o => (/pas/.test(o) ? Math.abs(d) <= 2 : Math.abs(d) >= 5)],
    [o => /^\d+(, \d+)+$/.test(o), o => o.split(", ").map(x => 40 + Number(x)).join() === m.join()],
    [o => a.type === "accord" && /^(Do|La mineur)$/.test(o), o => nomAccord(o) === pcs(a.notes)],
    [o => /la plus grave/.test(c.q) && o in NOM, o => NOM[o] === Math.min(...m) % 12],
    [() => /Quel chemin/.test(c.q), o => {
      const haut = Math.max(...m), i = m.indexOf(haut), monteDescend = i > 0 && i < m.length - 1 && m.at(-1) === m[0]
        && m.slice(1, i + 1).every((x, k) => x > m[k]) && m.slice(i + 1).every((x, k) => x < m[i + k]);
      return o.startsWith("Il monte, puis") ? monteDescend : false;
    }],
  ];
  return c.o.filter(o => { const r = regles.find(([pour]) => pour(o)); assert.ok(r, `pas de contrôle pour « ${o} »`); return r[1](o); });
}

test("chaque question à écouter a une seule bonne réponse, et c'est celle qui est notée", () => {
  assert.ok(questions.length >= 12, `${questions.length} questions`);
  for (const [id, c] of questions) {
    assert.equal(defautAudio(c.audio), null, id);
    assert.deepEqual(vrais(c), [c.o[c.a]], `${id} : ${c.q}`);
  }
});

test("blocs « ecoute » : ce qui est écrit à côté du bouton est ce qui sonne", () => {
  let verifies = 0;
  for (const [id, s] of sons) {
    const a = s.audio, ou = `${id} : ${s.titre} (${s.sous || ""})`;
    assert.equal(defautAudio(a), null, ou);
    if (a.type === "accord") {
      if (/^(Do|Ré|Mi|Fa|Sol|La|Si)( majeur| mineur)?$/.test(s.titre)) { assert.equal(pcs(a.notes), nomAccord(s.titre.replace(" majeur", "")), ou); verifies++; }
      if (/^\S+, \S+, \S+$/.test(s.sous || "")) { assert.equal(pcs(a.notes), ensemble(s.sous.split(", ").map(pcFr)), ou); verifies++; }
    }
    if (a.type === "suite") { assert.deepEqual(a.accords.map(pcs), s.sous.split(", ").map(nomAccord), ou); verifies++; }
    if (a.type === "intervalle") {
      const [x, y] = a.notes.map(midi);
      if (s.titre in INTERVALLES) { assert.equal(y - x, INTERVALLES[s.titre], ou); verifies++; }
      if (/^\S+, \S+$/.test(s.sous || "")) { assert.deepEqual([x % 12, y % 12], s.sous.split(", ").map(pcFr), ou); verifies++; }
    }
    // « Corde 5, case 3 » ou « Corde 5 à vide » : la première note est là.
    const p = /corde (\d)(?:, case (\d+)| à vide)/i.exec(`${s.titre} ${s.sous || ""}`);
    if (p) { assert.equal(midi((a.notes || a.accords[0])[0]), [0, 64, 59, 55, 50, 45, 40][p[1]] + Number(p[2] || 0), ou); verifies++; }
  }
  assert.ok(verifies >= 25, `${verifies} libellés vérifiés`);
});

test("les airs traditionnels des leçons sont ceux du catalogue de morceaux", () => {
  const air = (id) => MORCEAUX.find(m => m.id === id).melodie.split(/[\s|]+/).filter(Boolean).map(pcFr);
  const joue = (lecon, titre) => sons.find(([id, s]) => id === lecon && s.titre === titre)[1].audio.notes.map(n => midi(n) % 12);
  for (const [titre, id] of [["La phrase entière", "au-clair-de-la-lune"], ["Le début de l'air", "frere-jacques"]]) {
    const notes = joue("debut-c3-04", titre);
    assert.deepEqual(notes, air(id).slice(0, notes.length), id);
  }
  // Transposer = la même forme, note à note, depuis trois départs.
  const formes = ["Depuis Do", "Depuis Ré", "Depuis La"].map(t => {
    const m = sons.find(([id, s]) => id === "neck-air-01" && s.titre === t)[1].audio.notes.map(midi);
    return m.map(x => x - m[0]).join();
  });
  assert.equal(new Set(formes).size, 1);
  assert.equal(formes[0], "0,2,4,0,4,5,7");
});

test("sequenceEcoute : chaque forme donne une séquence jouable, dans l'ordre", () => {
  const mel = sequenceEcoute({ type: "melodie", notes: ["C4", "D4", "E4"], durees: [1, 0.5, 2] });
  assert.deepEqual(mel.map(e => +(e.t / NOIRE_ECOUTE).toFixed(3)), [0, 1, 1.5]);
  assert.ok(mel.every(e => e.duree > 0));
  assert.equal(sequenceEcoute({ type: "intervalle", notes: ["A3", "D4"] }).length, 2);
  assert.equal(sequenceEcoute({ type: "intervalle", notes: ["A3", "D4"], mode: "harmonic" }).length, 1);
  assert.equal(sequenceEcoute({ type: "suite", accords: [["C3", "E3"], ["D3", "F3"]] })[1].t, 1.6);
  assert.deepEqual(sequenceEcoute(null), []);
  for (const [id, { audio }] of [...questions, ...sons]) {
    const ev = sequenceEcoute(audio), fin = Math.max(...ev.map(e => e.t + e.duree));
    assert.ok(ev.length && fin <= 14, `${id} : ${fin.toFixed(1)} s`);
  }
});

test("format : une écoute mal écrite est refusée, et ne passe jamais par le quiz", () => {
  assert.ok(defautAudio({ type: "accord", notes: ["La3"] }));
  assert.ok(defautAudio({ type: "melodie", notes: ["C4", "D4"], durees: [1] }));
  assert.ok(defautAudio({ type: "bruit" }));
  const q = { type: "question", q: "?", o: ["Majeur", "Mineur"], a: 0, exp: "…", audio: { type: "accord", notes: ["C3", "E3", "G3"] } };
  assert.deepEqual(resoudreQuestion(q).audio, q.audio);
  const lie = { type: "question", quizId: "x", audio: q.audio };
  assert.ok(validerCartes({ id: "t", cartes: [lie] }, new Map([["x", { o: ["a", "b"], a: 0 }]])).erreurs.some(e => /sans quizId/.test(e)));
  // Le mot « majeur » sur la carte d'avant ne donne pas la réponse d'une écoute.
  assert.equal(reponsesDonneesAvant({ cartes: [{ type: "idee", titre: "Majeur", texte: "Majeur ou mineur" }, q] }).length, 0);
  assert.equal(reponsesDonneesAvant({ cartes: [{ type: "idee", titre: "Majeur", texte: "Majeur ou mineur" }, { ...q, audio: undefined }] }).length, 1);
});
