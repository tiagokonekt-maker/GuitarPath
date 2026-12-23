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
import { sequenceEcoute, strumBlockToEvents, NOIRE_ECOUTE } from "../src/fretboard/diagrammesSon.js";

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
const TIERCE = { "": 4, m: 3, sus4: 5, sus2: 2 };
/** Notes d'un accord écrit en lettres : « Am », « Dsus4 », « E7 ». */
const nomAccord = (nom) => { const [, l, alt, t = "", sept] = /^([A-G])([#b]?)(m|sus4|sus2)?(7)?$/.exec(nom.trim()); const b = (LETTRE[l] + (alt === "#" ? 1 : alt === "b" ? 11 : 0)) % 12; return ensemble([b, (b + TIERCE[t]) % 12, (b + 7) % 12, ...(sept ? [(b + 10) % 12] : [])]); };
const fond = (notes) => Math.min(...notes.map(midi));
const MAJEURE = [0, 2, 4, 5, 7, 9, 11];
/** « 5, 6, 5 » : vrai s'il existe une tonique pour laquelle le 1 final est le plus grave et les écarts collent. */
const degres = (o, m) => { const d = o.split(", ").map(x => MAJEURE[x - 1]); return d.length === m.length && d.every((x, i) => x - d[0] === m[i] - m[0]); };
/** Accords de septième : écarts depuis la note la plus grave. */
const SEPTIEMES = { "Majeur 7": "0 4 7 11", "Mineur 7": "0 3 7 10", "7 de dominante": "0 4 7 10" };
const ecarts = (notes) => { const b = fond(notes); return ensemble(notes.map(n => (midi(n) - b) % 12)); };
const ROMAINS = { I: 0, ii: 2, iii: 4, IV: 5, V: 7, vi: 9 };
const pcs = (notes) => ensemble(notes.map(n => midi(n) % 12));
const INTERVALLES = { "Tierce majeure": 4, "Quarte juste": 5, "Quinte juste": 7, Octave: 12 };

/** Les choix vrais pour ce son : il doit y en avoir exactement un, le bon. */
function vrais(c) {
  const a = c.audio, m = (a.notes || []).map(midi), d = (/dernière/.test(c.q) ? m.at(-1) : m[1]) - m[0];
  const regles = [
    [o => o in INTERVALLES, o => a.type === "intervalle" && INTERVALLES[o] === d],
    [o => ["Majeur", "Mineur"].includes(o), o => {
      if (a.type === "accord") return couleur(a.notes) === o;
      assert.deepEqual(a.accords[0], a.accords.at(-1), "la suite part et revient au même accord");
      return couleur(a.accords.at(-1)) === o;
    }],
    [o => /^(Plus (haute|aiguë|basse|grave)|La même)$/.test(o), o => (/haute|aiguë/.test(o) ? d > 0 : /même/.test(o) ? d === 0 : d < 0)],
    [o => /^Un (petit pas|grand saut)$/.test(o), o => (/pas/.test(o) ? Math.abs(d) <= 2 : Math.abs(d) >= 5)],
    [o => /degrés/.test(c.q) && /^\d(, \d)+$/.test(o), o => degres(o, m)],
    [o => /^\d+(, \d+)+$/.test(o), o => o.split(", ").map(x => 40 + Number(x)).join() === m.join()],
    [o => a.type === "accord" && /^(C|Am)$/.test(o), o => nomAccord(o) === pcs(a.notes)],
    [o => /la plus grave/.test(c.q) && o in NOM, o => NOM[o] === Math.min(...m) % 12],
    // Du I vers le IV ou le V : écart entre les fondamentales des deux accords.
    [o => /^(Le|Vers le) (IV|V|vi)$/.test(o), o => ((fond(a.accords[1]) - fond(a.accords[0])) % 12 + 12) % 12 === ROMAINS[o.split(" ").at(-1)]],
    // « I, V, vi, IV » : fondamentale ET couleur de chaque accord.
    [o => /^[ivIV]+(, [ivIV]+)+$/.test(o), o => {
      const g = o.split(", "), t = fond(a.accords[0]);
      return g.length === a.accords.length && g.every((x, i) => ((fond(a.accords[i]) - t) % 12 + 12) % 12 === ROMAINS[x]
        && couleur(a.accords[i]) === (x === x.toUpperCase() ? "Majeur" : "Mineur"));
    }],
    [o => o in SEPTIEMES, o => ecarts(a.notes) === SEPTIEMES[o]],
    [o => /^\d$/.test(o) && /Combien de notes/.test(c.q), o => Number(o) === m.length],
    // « Elle est posée, sur La » : la dernière note, et le repos seulement sur la tonique de départ.
    [o => /^Elle est (posée|en suspens), sur \S+$/.test(o), o => pcFr(o.split(" ").at(-1)) === m.at(-1) % 12 && /posée/.test(o) === (m.at(-1) % 12 === m[0] % 12)],
    [o => /, sur le (I|V)$/.test(o), o => {
      const e = ((fond(a.accords.at(-1)) - fond(a.accords[0])) % 12 + 12) % 12;
      return e === (o.endsWith(" I") ? 0 : 7);
    }],
    [() => /Que fait cette boucle/.test(c.q), o => {
      const f = a.forces, monte = f.every((x, i) => !i || x > f[i - 1]), baisse = f.every((x, i) => !i || x < f[i - 1]);
      return /monte/.test(o) ? monte : /s'éteint/.test(o) ? baisse : new Set(f).size === 1;
    }],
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
      if (/^[A-G][#b]?(m|7|m7|sus2|sus4)?$/.test(s.titre)) { assert.equal(pcs(a.notes), nomAccord(s.titre), ou); verifies++; }
      if (/^\S+(, \S+){2,3}$/.test(s.sous || "")) { assert.equal(pcs(a.notes), ensemble(s.sous.split(", ").map(pcFr)), ou); verifies++; }
    }
    // Une grille à relever ne donne pas ses accords : la solution, plus loin
    // dans la même leçon, doit être exactement le même son.
    if (/mystère/.test(s.titre)) {
      const solution = sons.find(([i, x]) => i === id && x !== s && JSON.stringify(x.audio) === JSON.stringify(a));
      assert.ok(solution, `${ou} : pas de solution`); verifies++; continue;
    }
    if (a.type === "suite") { assert.deepEqual(a.accords.map(pcs), s.sous.split(/, | – /).map(nomAccord), ou); verifies++; }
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

// « Les notes : La Do Mi, puis Mi Do La. » sous une tab : comparées à la tab.
test("tabs des leçons : les notes annoncées sont celles qu'on lit", () => {
  let verifiees = 0;
  const A_VIDE = [64, 59, 55, 50, 45, 40];
  for (const l of lecons) for (const c of l.cartes) {
    if (c.bloc?.type !== "tab") continue;
    const dit = /Les notes : ([^.]+)\./.exec(c.bloc.text || "");
    if (!dit) continue;
    const lues = [];
    c.bloc.data.lines.forEach((ligne, k) => { for (const m of ligne.slice(2).matchAll(/\d+/g)) lues.push([m.index, (A_VIDE[k] + Number(m[0])) % 12]); });
    assert.equal(new Set(c.bloc.data.lines.map(x => x.length)).size, 1, `${l.id} : lignes de longueurs différentes`);
    const attendues = dit[1].replace(/puis|,/g, " ").trim().split(/\s+/).map(pcFr);
    const jouees = lues.sort((x, y) => x[0] - y[0]).map(x => x[1]).slice(0, attendues.length);
    assert.deepEqual(jouees, attendues, `${l.id} : ${c.bloc.caption}`);
    verifiees++;
  }
  assert.ok(verifiees >= 30, `${verifiees} tabs`);
});

test("nuances : les accents du schéma s'entendent, les autres coups s'effacent", () => {
  const data = { pattern: ["B", "H", "B", "H"], beats: 2, style: "folk", bpm: 80 };
  const v = (d) => strumBlockToEvents(d, { mesures: 1 }).evenements.map(e => e.velocite);
  assert.deepEqual(v({ ...data, accents: [2] }), [0.42, 0.42, 1, 0.42]);
  assert.deepEqual(v(data), [0.92, 0.6, 0.92, 0.6], "sans accents : rien ne change");
  const suite = { type: "suite", accords: [["C3", "E3"], ["D3", "F3"]] };
  assert.deepEqual(sequenceEcoute({ ...suite, forces: [0.2, 1] }).map(e => e.velocite), [0.2, 1]);
  assert.ok(!("velocite" in sequenceEcoute(suite)[0]));
  assert.ok(defautAudio({ ...suite, forces: [0.2] }));
});

test("les airs traditionnels des leçons sont ceux du catalogue de morceaux", () => {
  const air = (id) => MORCEAUX.find(m => m.id === id).melodie.split(/[\s|]+/).filter(Boolean).map(pcFr);
  const joue = (lecon, titre) => sons.find(([id, s]) => id === lecon && s.titre === titre)[1].audio.notes.map(n => midi(n) % 12);
  for (const [titre, id, lecon = "debut-c3-04"] of [["La phrase entière", "au-clair-de-la-lune"], ["Le début de l'air", "frere-jacques"], ["La phrase à relever", "ode-a-la-joie", "impro-relever-chant-01"]]) {
    const notes = joue(lecon, titre);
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

// Une tab lue colonne par colonne : hauteurs, de la plus aiguë à la plus grave.
const colonnes = (bloc) => {
  const parCase = new Map();
  bloc.data.lines.forEach((ligne, k) => { for (const m of ligne.slice(2).matchAll(/\d+/g)) parCase.set(m.index, [...(parCase.get(m.index) || []), [64, 59, 55, 50, 45, 40][k] + Number(m[0])]); });
  return [...parCase].sort((a, b) => a[0] - b[0]).map(([, h]) => h.sort((a, b) => b - a));
};
const tabs = (id) => lecons.find(l => l.id === id).cartes.filter(c => c.bloc?.type === "tab").map(c => c.bloc);

test("solo à relever : la solution en tab est exactement ce qui sonne, et chaque arrivée est dans l'accord", () => {
  const joues = sons.filter(([id]) => id === "impro-relever-solo-01").map(([, s]) => s.audio);
  const ecrits = tabs("impro-relever-solo-01");
  assert.equal(joues.length, 2);
  const arrivees = joues.flatMap((a, k) => {
    assert.deepEqual(colonnes(ecrits[k]).flat(), a.notes.map(midi), ecrits[k].caption);
    assert.equal(a.durees.reduce((x, y) => x + y, 0), 16, "quatre mesures à quatre temps");
    const grille = ecrits[k].caption.split(" : ")[1].split(/, | – /).map(nomAccord);
    const longues = a.notes.filter((_, i) => a.durees[i] === 2).map(midi);
    longues.forEach((n, i) => assert.ok(grille[i].split(" ").includes(String(n % 12)), `mesure ${k * 4 + i + 1}`));
    return longues;
  });
  assert.deepEqual(colonnes(ecrits[2]).flat(), arrivees, "la tab des arrivées");
});

test("Ode à la joie arrangée : la note du haut est toujours l'air, la basse porte l'accord", () => {
  const air = MORCEAUX.find(m => m.id === "ode-a-la-joie").melodie.split(/[\s|]+/).filter(Boolean).map(pcFr);
  const [melodie, basses, tout] = tabs("harm-guitare-seule-01").map(colonnes);
  assert.deepEqual(melodie.map(h => h[0] % 12), air.slice(0, melodie.length));
  for (const t of [basses, tout]) {
    const aigus = t.map(h => h[0]).filter(h => h >= 60);
    assert.deepEqual(aigus, melodie.map(h => h[0]));
    assert.deepEqual(t.map(h => h.at(-1)).filter(h => h < 50), [48, 43, 48, 48, 43]);
  }
});

// « Une cible par mesure » : chaque cible appartient à l'accord de sa mesure.
test("grilles à analyser : les cibles proposées sont des notes des accords", () => {
  for (const id of ["harm-analyser-grille-01", "impro-projet-final-01"]) {
    const grille = sons.filter(([i]) => i === id).flatMap(([, s]) => s.audio.accords.map(pcs));
    const cibles = colonnes(tabs(id).find(t => /Une cible par mesure/.test(t.caption))).flat();
    assert.equal(grille.length, 8); assert.equal(cibles.length, 8);
    cibles.forEach((n, i) => assert.ok(grille[i].split(" ").includes(String(n % 12)), `${id}, mesure ${i + 1}`));
  }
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
