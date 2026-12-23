// L'ordre du parcours écrit à la main (src/content/parcours.js) et ce qui en
// dépend : point de départ, « Je connais déjà », et reprise de la progression
// acquise sous l'ancien découpage automatique (store/ancienParcours.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { PARCOURS, PALIER_DE_LECON, DEPARTS, bandeDePalier } from "../src/content/parcours.js";
import { COURSES, QUIZ, EXERCISES } from "../src/content/index.js";
import {
  buildUnits, buildPath, buildPathAutomatique, getNextLesson, estModuleAnnexe, unitBonusXp,
  bonnesReponsesRequises, DATE_PARCOURS, UNIT_CHECK_DIRECT_PCT, UNIT_CHECK_MIN_QUESTIONS,
} from "../src/store/pathEngine.js";
import { buildSample } from "../src/store/unitCheckSampler.js";
import { ANCIENS_COURS } from "../src/store/ancienParcours.js";
import { defaultState, mergeStates } from "../src/store/state.js";
import { reducer } from "../src/store/reducer.js";

const content = { courses: COURSES, quiz: QUIZ, exercises: EXERCISES };
const lecons = COURSES.filter(c => !estModuleAnnexe(c)).flatMap(c => c.lessons);
const ordre = PARCOURS.flatMap(p => p.unites.flatMap(u => u.lecons));
const AVANT = "2026-11-20";
const APRES = "2027-06-10";
assert.ok(AVANT < DATE_PARCOURS && APRES > DATE_PARCOURS);

const etat = (onboarding = {}, extra = {}) => ({
  ...defaultState(), ...extra,
  onboarding: { ...defaultState().onboarding, done: true, experience: "confirme", ...onboarding },
});
const courante = (s) => buildPath(content, s).find(u => u.isCurrent);

// ── Le plan ───────────────────────────────────────────────────────────────

test("chaque leçon du contenu est dans le parcours, une seule fois, à son palier", () => {
  assert.equal(new Set(ordre).size, ordre.length, "une leçon en double");
  assert.deepEqual([...ordre].sort(), lecons.map(l => l.id).sort());
  for (const l of lecons) assert.equal(l.level, PALIER_DE_LECON.get(l.id), `${l.id} : champ level`);
  assert.deepEqual(PARCOURS.map(p => p.palier), PARCOURS.map((_, i) => i));
});

test("unités : 2 à 8 leçons, identifiants uniques et distincts des anciens", () => {
  const ids = PARCOURS.flatMap(p => p.unites.map(u => u.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const p of PARCOURS) {
    assert.ok(p.titre && p.but, `palier ${p.palier}`);
    for (const u of p.unites) {
      assert.match(u.id, new RegExp(`^p${p.palier}-[a-z0-9-]+$`));
      assert.ok(u.titre, u.id);
      assert.ok(u.lecons.length >= 2 && u.lecons.length <= 8, `${u.id} : ${u.lecons.length}`);
    }
  }
});

// La progression des utilisateurs est rangée sous ces identifiants : cette
// liste ne peut que s'allonger. Un échec ici = un id renommé ou supprimé.
test("les identifiants d'unité mis en service ne changent jamais", () => {
  const enService = [
    "p0-premiers-sons", "p0-premiere-chanson", "p0-lire-une-tab", "p1-sous-tes-doigts",
    "p2-reperes", "p2-notes-libres", "p3-rythme-ecrit", "p3-distances", "p3-premiers-riffs",
    "p4-tout-le-manche", "p4-barres", "p5-gamme-majeure", "p5-tonalites", "p5-arrangements", "p5-accords-gamme",
    "p6-penta-position-1", "p6-faire-parler", "p6-blues", "p6-toutes-positions", "p6-groove",
    "p7-cinq-zones", "p7-triades", "p7-septiemes", "p7-suivre-accords", "p7-sans-tab", "p4-accompagner",
    "p8-modes-utiles", "p8-changements", "p8-construire-solo", "p8-grooves", "p8-morceau",
    "p9-couleurs-modales", "p9-accords-riches", "p9-surprendre", "p9-ta-facon",
  ];
  const ids = new Set(PARCOURS.flatMap(p => p.unites.map(u => u.id)));
  for (const id of enService) assert.ok(ids.has(id), id);
});

// [d'abord, ensuite] : la seconde leçon se sert de ce que la première explique.
const PREREQUIS = [
  ["debut-c1-04", "debut-c2-03"], ["debut-c1-06", "neck-c1-01"], ["scales-c1-05", "harm-c1-02"], ["rhy-c2-02", "rhy-c2-02b"], ["rhy-c2-02b", "rhy-c4-01"],
  ["debut-c2-03", "debut-c2-03b"], ["debut-c2-03b", "debut-c2-04"], ["debut-c2-06", "debut-c2-07"], ["debut-c3-03", "debut-c3-04"],
  ["neck-c2-01", "neck-air-01"], ["scales-c1-03", "neck-air-01"], ["scales-oreille-01", "scales-oreille-02"], ["scales-c1-05", "scales-oreille-02"],
  ["scales-oreille-02", "harm-oreille-01"], ["scales-oreille-02", "impro-oreille-01"], ["debut-c3-04", "impro-oreille-01"],
  ["scales-c2-02", "harm-c5-01"], ["harm-c2-02", "harm-c5-01"], ["harm-c5-01", "harm-c5-02"], ["harm-c5-02", "harm-c6-02"],
  ["harm-capo-01", "harm-c5-01"], ["scales-c2-03", "harm-c5-02"], ["harm-c6-01", "rhy-c5-01"], ["harm-c6-01", "impro-06"],
  ["scales-c3-02", "impro-06"], ["scales-c3-04", "impro-06"], ["rhy-tech-01", "impro-06"], ["rhy-c2-03", "rhy-c5-01"],
  ["harm-acc-05", "neck-04"], ["harm-c3-02", "harm-c5-03"], ["harm-c3-03", "harm-c8-01"], ["harm-c3-03", "harm-c3-04"],
  ["harm-c3-03", "harm-c6-03"], ["scales-c4-01", "scales-c4-02"], ["harm-c6-03", "impro-04"], ["impro-03", "impro-03b"],
  ["impro-04", "impro-04b"], ["impro-05", "impro-05b"], ["scales-c5-03", "harm-c6-04"], ["scales-c5-04", "harm-c6-04"],
  ["scales-c5-03", "scales-c6-01"], ["scales-c6-01", "scales-c6-03"], ["harm-c4-01", "impro-06b"],
  ["impro-05b", "impro-chanter-01"], ["harm-relever-grille-01", "impro-chanson-sans-tab-01"], ["impro-relever-chant-01", "impro-chanson-sans-tab-01"], ["harm-capo-01", "impro-chanson-sans-tab-01"],
  ["impro-relever-lick-01", "impro-relever-solo-01"], ["impro-02", "impro-relever-solo-01"], ["harm-triades-grille-01", "rhy-jouer-ensemble-01"], ["rhy-doigts-01", "harm-guitare-seule-01"],
  ["harm-c7-01", "harm-analyser-grille-01"], ["harm-c7-02", "harm-analyser-grille-01"], ["harm-c7-03", "harm-analyser-grille-01"], ["impro-relever-solo-01", "impro-trois-guitaristes-01"],
  ["harm-analyser-grille-01", "impro-projet-final-01"], ["impro-05b", "impro-projet-final-01"], ["impro-trois-guitaristes-01", "impro-projet-final-01"], ["impro-sans-app-01", "impro-projet-final-01"],
  ["neck-c2-05", "neck-defi-01"], ["impro-intro-02", "impro-accord-01"], ["neck-c2-05", "impro-accord-01"],
  ["harm-barre-01", "harm-acc-03"], ["harm-acc-04", "harm-barre-02"], ["harm-acc-02", "harm-barre-02"], ["harm-acc-05", "harm-barre-03"],
  ["rhy-c4-02", "rhy-nuances-01"], ["neck-air-01", "rhy-chant-01"], ["scales-c2-05", "scales-majeure-02"], ["scales-c2-03", "scales-majeure-02"],
  ["scales-majeure-02", "scales-tonalites-01"], ["scales-tonalites-01", "scales-air-01"], ["scales-air-01", "impro-majeure-01"], ["impro-accord-01", "impro-majeure-01"],
  ["harm-c6-01", "harm-oreille-02"], ["scales-oreille-02", "harm-oreille-02"],
  ["scales-c3-02", "impro-position-01"], ["impro-position-01", "impro-01"], ["impro-01", "scales-penta-tonalites-01"],
  ["rhy-tech-01", "impro-voix-01"], ["rhy-tech-02", "impro-voix-01"], ["rhy-tech-03", "impro-voix-01"], ["rhy-tech-04", "impro-voix-01"],
  ["impro-06", "impro-relever-lick-01"], ["rhy-c5-01", "impro-solo-blues-01"], ["scales-c3-04", "impro-solo-blues-01"], ["impro-01", "impro-solo-blues-01"],
  ["scales-c3-07", "impro-une-corde-01"], ["scales-c3-07", "impro-traverser-01"], ["rhy-tech-04", "impro-traverser-01"],
  ["neck-04", "neck-04b"], ["neck-04b", "neck-caged-02"], ["neck-04b", "scales-majeure-cinq-01"], ["scales-majeure-02", "scales-majeure-cinq-01"], ["scales-majeure-cinq-01", "impro-cinq-zones-01"],
  ["harm-c2-04", "neck-05"], ["neck-05", "neck-05b"], ["neck-05b", "neck-triades-01"], ["neck-triades-01", "harm-triades-grille-01"], ["harm-triades-grille-01", "impro-triades-01"],
  ["harm-c3-02", "harm-c3-02b"], ["harm-c3-02b", "harm-c3-03"], ["neck-04", "harmony-03"], ["harmony-03", "harmony-03b"], ["harmony-03", "impro-02"],
  ["impro-02", "impro-penta-accords-01"], ["rhy-c5-01", "impro-penta-accords-01"], ["harm-oreille-02", "harm-tonalite-01"], ["scales-c4-01", "harm-tonalite-01"],
  ["harm-tonalite-01", "harm-relever-grille-01"], ["harm-c5-01", "harm-relever-grille-01"], ["harm-tonalite-01", "impro-relever-chant-01"], ["scales-air-01", "impro-relever-chant-01"],
];
test("une leçon vient après ses prérequis", () => {
  const rang = new Map(ordre.map((id, i) => [id, i]));
  for (const [a, b] of PREREQUIS) assert.ok(rang.get(a) < rang.get(b), `${a} doit précéder ${b}`);
});

test("aucune leçon ne cite une question d'une leçon placée plus loin", () => {
  const rang = new Map(ordre.map((id, i) => [id, i]));
  const quiz = new Map(QUIZ.map(q => [q.id, q]));
  for (const l of lecons) for (const qid of l.quiz) {
    const chez = rang.get(quiz.get(qid)?.lessonId);
    if (chez !== undefined) assert.ok(chez <= rang.get(l.id), `${l.id} cite ${qid} (${quiz.get(qid).lessonId})`);
  }
  for (const l of lecons) assert.ok(l.quiz.length >= 3, `${l.id} : ${l.quiz.length} question(s)`);
});

test("une leçon hors parcours (pack importé) n'est jamais perdue", () => {
  const pack = { id: "pack", title: "Pack", lessons: [1, 2, 3].map(n => ({ id: `pack-${n}`, level: 2, title: `L${n}`, quiz: [] })) };
  const units = buildUnits([...COURSES, pack]);
  const vues = units.flatMap(u => u.lessons.map(l => l.id));
  for (const l of pack.lessons) assert.ok(vues.includes(l.id));
  assert.equal(new Set(units.map(u => u.id)).size, units.length);
  assert.equal(units.at(-1).id, "annexes");
});

// ── Point de départ ───────────────────────────────────────────────────────

test("on commence au palier établi par le test, les paliers d'avant restent ouverts", () => {
  for (const palierDepart of DEPARTS) {
    const path = buildPath(content, etat({ palierDepart }));
    const cur = path.find(u => u.isCurrent);
    assert.equal(cur.level, palierDepart);
    assert.equal(cur.ouvrePalier?.titre, `Palier ${palierDepart}`, "au début du palier");
    for (const u of path.slice(0, cur.index)) assert.ok(u.unlocked && !u.complete && u.check === null, u.id);
    assert.equal(path[cur.index + 1].unlocked, false);
    assert.equal(getNextLesson(content, etat({ palierDepart })).unit.id, cur.id);
  }
  assert.equal(courante(etat({ experience: "debutant", palierDepart: 0 })).id, "p0-premiers-sons");
});

test("le point de départ ne bouge pas quand on commence à jouer, ni quand on pioche en arrière", () => {
  for (const date of [AVANT, APRES]) {
    const s = etat({ palierDepart: 7, overallTier: "B2" }, { completedLessons: { "neck-04": date, "scales-c1-01": date } });
    assert.equal(courante(s).id, "p7-cinq-zones");
    assert.equal(getNextLesson(content, s).lesson.id, "neck-04b");
  }
});

test("compte créé avant le palier de départ : ce que son placement lui ouvrait, pas plus", () => {
  assert.equal(courante(etat({ overallTier: "A1" })).level, 1);
  assert.equal(courante(etat({ overallTier: "A2" })).level, 2);
  assert.equal(courante(etat({ overallTier: "B1" })).level, 3);
  assert.equal(courante(etat({ overallTier: "B2" })).level, 3);
});

test("palierDepart : enregistré, et conservé par la synchro entre appareils", () => {
  const s = reducer(defaultState(), { type: "COMPLETE_ONBOARDING", experience: "confirme", overallTier: "B2", palierDepart: 5 });
  assert.equal(s.onboarding.palierDepart, 5);
  assert.equal(reducer(defaultState(), { type: "COMPLETE_ONBOARDING", experience: "confirme" }).onboarding.palierDepart, null);
  const sans = { ...s, onboarding: { ...s.onboarding, palierDepart: undefined } };
  assert.equal(mergeStates(sans, s).onboarding.palierDepart, 5);
  assert.equal(mergeStates(s, sans).onboarding.palierDepart, 5);
});

test("bandes du test : deux paliers chacune, rien au-delà du palier 6", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7, 9].map(bandeDePalier), [null, 1, 1, 2, 2, 3, 3, null, null]);
});

// ── « Je connais déjà » ───────────────────────────────────────────────────

test("proposé sur l'unité courante seulement, tant que ses leçons ne sont pas toutes faites", () => {
  const s = etat({ palierDepart: 3 });
  const directs = (x) => buildPath(content, x).filter(u => u.testDirect).map(u => u.id);
  assert.deepEqual(directs(s), ["p3-rythme-ecrit"]);
  const faites = Object.fromEntries(courante(s).lessons.map(l => [l.id, APRES]));
  assert.deepEqual(directs({ ...s, completedLessons: faites }), []);
});

test("réussi : la suite s'ouvre, les leçons restent à faire, le coffre attend", () => {
  let s = etat({ palierDepart: 3 });
  s = reducer(s, { type: "SUBMIT_UNIT_CHECK", unitId: "p3-rythme-ecrit", pct: 90, passPct: UNIT_CHECK_DIRECT_PCT, wrongIds: [] });
  let u = buildPath(content, s).find(x => x.id === "p3-rythme-ecrit");
  assert.ok(u.acquise && u.unlocked && !u.complete && !u.bonusClaimable && !u.needsCheck && !u.isCurrent);
  assert.equal(courante(s).id, "p3-distances");
  assert.equal(getNextLesson(content, s).unit.id, "p3-distances");
  // Les leçons faites ensuite ouvrent le coffre, sans nouvelle vérification.
  s = { ...s, completedLessons: Object.fromEntries(u.lessons.map(l => [l.id, APRES])) };
  u = buildPath(content, s).find(x => x.id === u.id);
  assert.ok(u.complete && u.bonusClaimable);
  assert.equal(u.bonusXp, unitBonusXp(u.total));
});

test("le contrôle direct ne pose que des questions de l'unité et n'oublie aucune leçon", () => {
  for (const u of buildUnits(COURSES).filter(x => !x.annexe)) for (let i = 0; i < 5; i++) {
    const ech = buildSample(u, content, {}, [], { direct: true });
    assert.ok(ech.length >= UNIT_CHECK_MIN_QUESTIONS && ech.length <= u.checkSize, `${u.id} : ${ech.length}`);
    assert.equal(new Set(ech.map(q => q.id)).size, ech.length);
    const cites = new Set(u.lessons.flatMap(l => l.quiz));
    for (const q of ech) assert.ok(cites.has(q.id), `${u.id} : ${q.id}`);
    for (const l of u.lessons) assert.ok(ech.some(q => q.lessonId === l.id || l.quiz.includes(q.id)), `${u.id} : rien sur ${l.id}`);
  }
  assert.deepEqual([6, 8, 10, 12].map(n => bonnesReponsesRequises(n, UNIT_CHECK_DIRECT_PCT)), [5, 7, 8, 10]);
});

// ── Reprise de l'ancien parcours ──────────────────────────────────────────

const anciensContenu = { courses: ANCIENS_COURS };

/** Suit l'ANCIEN parcours pas à pas ; renvoie l'état après chaque action. */
function etapesAnciennes(onboarding) {
  let s = etat(onboarding);
  const etapes = [s];
  for (let garde = 0; garde < 400; garde++) {
    const path = buildPathAutomatique(anciensContenu, s);
    const coffre = path.find(u => u.bonusClaimable);
    const u = coffre || path.find(x => x.isCurrent);
    if (!u) break;
    const l = u.lessons.find(x => !s.completedLessons[x.id]);
    if (coffre) s = { ...s, claimedUnits: { ...s.claimedUnits, [u.id]: AVANT } };
    else if (l) s = { ...s, completedLessons: { ...s.completedLessons, [l.id]: AVANT } };
    else s = { ...s, unitChecks: { ...s.unitChecks, [u.id]: { passed: true, score: 90, attempts: 1, lastAttemptAt: AVANT } } };
    etapes.push(s);
  }
  return etapes;
}
const PROFILS = [
  ["débutant", { experience: "debutant", overallTier: "A1" }],
  ["A1", { experience: "quelques", overallTier: "A1" }],
  ["A2", { experience: "quelques", overallTier: "A2" }],
  ["B1", { overallTier: "B1" }],
  ["B2", { overallTier: "B2" }],
];

for (const [nom, onboarding] of PROFILS) {
  test(`mise à jour d'un ${nom}, à chaque étape de l'ancien parcours : rien n'est perdu ni bloqué`, () => {
    const etapes = etapesAnciennes(onboarding);
    assert.ok(etapes.length > 150, `${etapes.length} étapes`);
    etapes.forEach((s, i) => {
      const avant = buildPathAutomatique(anciensContenu, s);
      const path = buildPath(content, s);
      const uniteDe = new Map(path.flatMap(u => u.lessons.map(l => [l.id, u])));
      // Tout ce qui était ouvert l'est encore (dès la première leçon faite :
      // un compte qui n'a rien commencé prend simplement le nouvel ordre).
      if (i > 0) for (const u of avant.filter(x => x.unlocked)) for (const l of u.lessons) {
        assert.ok(uniteDe.get(l.id).unlocked, `étape ${i} : ${l.id} refermée`);
      }
      // Une unité dont tout était validé (ou le coffre ouvert) le reste.
      const validees = new Set(avant.filter(u => u.check?.passed).flatMap(u => u.lessons.map(l => l.id)));
      const coffres  = new Set(avant.filter(u => u.bonusClaimed).flatMap(u => u.lessons.map(l => l.id)));
      for (const u of path.filter(x => !x.annexe)) {
        if (u.lessons.every(l => validees.has(l.id))) assert.ok(u.acquise && !u.needsCheck, `étape ${i} : ${u.id} à repasser`);
        if (u.lessons.every(l => coffres.has(l.id))) assert.ok(u.bonusClaimed && !u.bonusClaimable, `étape ${i} : ${u.id} re-crédité`);
      }
      // Il y a toujours une suite, et une seule unité courante.
      if (path.filter(u => !u.annexe && !u.optional && !u.headstart).some(u => u.lessons.some(l => !s.completedLessons[l.id]))) {
        assert.equal(path.filter(u => u.isCurrent).length, 1, `étape ${i} : pas de suite`);
        assert.ok(getNextLesson(content, s), `étape ${i} : aucune prochaine leçon`);
      }
    });
    // Et on peut aller au bout depuis n'importe quelle étape.
    for (let i = 0; i < etapes.length; i += 23) {
      let s = etapes[i];
      for (let garde = 0; garde < 400; garde++) {
        const u = courante(s);
        if (!u) break;
        const l = u.lessons.find(x => !s.completedLessons[x.id]);
        s = l ? { ...s, completedLessons: { ...s.completedLessons, [l.id]: APRES } }
          : { ...s, unitChecks: { ...s.unitChecks, [u.id]: { passed: true, attempts: 1, lastAttemptAt: APRES } } };
      }
      const reste = buildPath(content, s).filter(u => !u.annexe && !u.optional && !u.headstart && !u.acquise);
      assert.deepEqual(reste.map(u => u.id), [], `depuis l'étape ${i}`);
    }
  });
}

test("parcours terminé sous l'ancien découpage : tout reste acquis, seules les leçons écrites depuis restent à faire", () => {
  const fini = etapesAnciennes({ experience: "debutant", overallTier: "A1" }).at(-1);
  const dAlors = new Set(ANCIENS_COURS.flatMap(c => c.lessons.map(l => l.id)));
  const path = buildPath(content, fini).filter(u => !u.annexe);
  // Une unité faite seulement de leçons écrites depuis est ouverte, à faire.
  const inedite = (u) => u.lessons.every(l => !dAlors.has(l.id));
  assert.deepEqual(path.filter(inedite).map(u => u.id), ["p8-morceau"]);
  for (const u of path) {
    if (inedite(u)) assert.ok(u.unlocked && !u.acquise && !u.bonusClaimable && !u.needsCheck, u.id);
    else assert.ok(u.unlocked && u.acquise && u.bonusClaimed && !u.bonusClaimable && !u.needsCheck, u.id);
    for (const l of u.lessons) assert.equal(!!fini.completedLessons[l.id], dAlors.has(l.id), l.id);
  }
  // On les propose une par une, puis le parcours est fini : rien à repasser.
  let s = fini;
  for (let suite = getNextLesson(content, s); suite; suite = getNextLesson(content, s)) {
    if (suite.needsCheck) {
      assert.ok(inedite(suite.unit), `à repasser : ${suite.unit.id}`);
      s = { ...s, unitChecks: { ...s.unitChecks, [suite.unit.id]: { passed: true, attempts: 1, lastAttemptAt: APRES } } };
      continue;
    }
    assert.ok(suite.lesson && !dAlors.has(suite.lesson.id), `proposé : ${suite.lesson?.id}`);
    s = { ...s, completedLessons: { ...s.completedLessons, [suite.lesson.id]: APRES } };
  }
  assert.ok(buildPath(content, s).filter(u => !u.annexe).every(u => u.complete && (u.bonusClaimed || inedite(u))));
});

test("une nouveauté placée derrière un joueur ne le renvoie pas en arrière et ne le bloque pas", () => {
  const s = etat({ palierDepart: 1 }, { unitChecks: { "p4-barres": { passed: true, attempts: 1, lastAttemptAt: APRES } } });
  const path = buildPath(content, s);
  const cur = path.find(u => u.isCurrent);
  assert.equal(cur.id, "p5-gamme-majeure");
  assert.ok(path.slice(0, cur.index).every(u => u.unlocked));
});
