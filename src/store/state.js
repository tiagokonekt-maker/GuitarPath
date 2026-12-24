// Tocaí — store/state.js
// État initial, persistance localStorage, migration des anciennes clés,
// merge multi-appareils et merge des packs de contenu.

import { levelFromXp, sanitizeXp } from "./leveling.js";
import { defaultDailyXp } from "./xp.js";
import { fusionnerVus, GROPI_VUS_MAX } from "./gropiHistorique.js";
import { fusionnerRythmes, fusionnerSeries, reprendreAncienneSerie, rythmeParDefaut, unirSemaines, validerSemaine } from "./serie.js";
// Les dates vivent maintenant dans dates.js (heure LOCALE, pas UTC).
// Réexportées ici pour ne casser aucun import existant.
import { todayStr, weekStr, dayStr, daysAgoStr, daysBetween, normalizeWeek, compareWeeks } from "./dates.js";
export { todayStr, weekStr, dayStr, daysAgoStr, daysBetween, normalizeWeek, compareWeeks };

// ── Clés de stockage ───────────────────────────────────────────────────────
export const STATE_KEY   = "groply_state";
export const CONTENT_KEY = "groply_content";

const LEGACY_STATE_KEYS   = ["guitarpath_v4_state", "guitarpath_v3_state"];
const LEGACY_CONTENT_KEYS = ["guitarpath_v3_content"];

/** Version du schéma d'état — sert aux migrations idempotentes. */
export const STATE_VERSION = 5;

export const defaultState = () => ({
  version: STATE_VERSION,
  xp: 0, level: 1, streak: 0, lastSessionDate: "",
  theme: "auto",
  completedExercises: {}, exerciseProgress: {}, exerciseHistory: {},
  quizResults: {}, wrongQuiz: [],
  completedLessons: {},
  reviewHistory: {},
  dailyChallengeIdx: 0, dailyChallengeDone: false, dailyChallengeDate: "",
  dailyChallengeCount: 0,
  unlockedBadges: [],
  claimedUnits: {},
  unitChecks: {},
  weeklyGoals: { sessions: 0, exercises: 0, quizzes: 0, week: "" },
  practiceLibre: { count: 0, totalMinutes: 0 },
  // Jam Session : séances comptées (3 min de jeu réel), temps de jeu total
  // (secondes, décompte exclu) et contraintes tenues 2 minutes.
  jam: { seances: 0, secondes: 0, contraintes: 0, jour: "", secondesJour: 0 },
  // Jours où l'élève a pratiqué cette semaine (marqués avec la série), et
  // date de la dernière révision terminée : la séance du jour s'en sert
  // pour savoir ce qui est fait, sans dépendre de l'historique (10 entrées).
  semaine: { cle: "", jours: [] },
  // Série à la semaine (store/serie.js) : semaines tenues, total de jours
  // joués (ne baisse jamais) et réglages de rythme.
  semainesTenues: [],
  joursPratique: 0,
  rythme: rythmeParDefaut(),
  derniereRevision: "",
  sessionHistory: [],
  gropiTipDate: "",
  // Conseils de Tourinho : historique des ids montrés (le plus récent en fin,
  // plafonné à GROPI_VUS_MAX) et conseil retenu pour la journée. Voir
  // store/gropiTips.js : pas de répétition avant d'avoir épuisé le pool,
  // même conseil toute la journée.
  gropiVus: [],
  gropiJour: { date: "", id: "" },

  // Compteur quotidien d'XP d'entretien (plafonne le farming — voir xp.js)
  dailyXp: defaultDailyXp(),

  // Horodatage du dernier RESET volontaire. Sert de départage au merge :
  // sans lui, un reset était systématiquement annulé par n'importe quel
  // autre appareil encore porteur de l'ancienne progression (audit §2.3).
  resetAt: "",
  // Numéro d'« époque » : +1 à chaque RESET. Au merge, l'époque la plus
  // récente gagne entièrement, quelle que soit l'activité de l'autre côté :
  // un appareil resté sur l'ancienne époque porte forcément la progression
  // d'avant le reset, mêlée à ce qu'il a fait depuis, sans moyen de les
  // séparer. Comparer des dates (l'ancienne méthode) laissait ressusciter
  // toute la progression effacée dès que cet appareil avait joué un jour
  // après le reset, et se trompait autour de minuit (UTC contre heure locale).
  resetEpoch: 0,

  // Dernier crédit d'XP réellement accordé — permet aux écrans d'afficher
  // le vrai montant plutôt qu'une valeur nominale.
  lastGain: { xp: 0, kind: "", at: "" },

  onboarding: {
    done: false,
    goal: null,
    preferredModule: null,
    timePerWeek: null,
    skillLevels: { neck: null, scales: null, harmony: null, rhythm: null, impro: null },
    overallTier: null,
    weakestModule: null,
    startXp: 0,
    startLevel: 1,
    skipped: false,
    // Réponse à « Tu as déjà joué de la guitare ? » — null si l'onboarding
    // a été fait avant l'arrivée de cette question.
    experience: null,
    // Palier de départ établi par le test (0 = Premiers pas) — null si
    // l'onboarding a été fait avant qu'il existe.
    palierDepart: null,
    completedAt: "",
  },
});

// ── Migrations ─────────────────────────────────────────────────────────────
// Chaque migration doit être IDEMPOTENTE : appliquée deux fois, elle donne
// le même résultat. C'est ce qui permet de les rejouer sans risque quand un
// état revient du cloud dans un format ancien.
function migrate(parsed) {
  const s = { ...defaultState(), ...parsed };

  // v4 → v5 : les clés de semaine n'étaient pas paddées ("2026-W9"), ce qui
  // les rendait incomparables comme chaînes. On normalise en lecture.
  if (s.weeklyGoals?.week) {
    s.weeklyGoals = { ...s.weeklyGoals, week: normalizeWeek(s.weeklyGoals.week) };
  }

  // Le niveau est TOUJOURS dérivé de l'XP (source de vérité unique), et
  // l'XP est assainie (NaN, négatif, Infinity venant d'un import bricolé).
  s.xp = sanitizeXp(s.xp);
  s.level = levelFromXp(s.xp);

  // Champs ajoutés après coup : on garantit leur forme.
  if (!s.dailyXp || typeof s.dailyXp !== "object") s.dailyXp = defaultDailyXp();
  if (!Array.isArray(s.wrongQuiz)) s.wrongQuiz = [];
  if (!Array.isArray(s.unlockedBadges)) s.unlockedBadges = [];
  if (!Array.isArray(s.sessionHistory)) s.sessionHistory = [];
  s.gropiVus = Array.isArray(s.gropiVus) ? s.gropiVus.filter(id => typeof id === "string").slice(-GROPI_VUS_MAX) : [];
  if (!s.gropiJour || typeof s.gropiJour !== "object" || typeof s.gropiJour.date !== "string") s.gropiJour = { date: "", id: "" };
  s.jam = { ...defaultState().jam, ...(s.jam && typeof s.jam === "object" ? s.jam : {}) };
  if (!s.semaine || typeof s.semaine !== "object" || !Array.isArray(s.semaine.jours)) s.semaine = defaultState().semaine;
  if (typeof s.derniereRevision !== "string") s.derniereRevision = "";
  // Gels de l'ancienne série en jours : plus utilisés.
  delete s.streakFreezes;
  s.rythme = { ...rythmeParDefaut(), ...(s.rythme && typeof s.rythme === "object" ? s.rythme : {}) };
  if (typeof s.resetAt !== "string") s.resetAt = "";
  // Avant l'époque, seul resetAt existait : un état qui en porte un a vécu
  // un reset, il démarre donc à l'époque 1.
  if (!Number.isInteger(parsed?.resetEpoch) || parsed.resetEpoch < 0) s.resetEpoch = s.resetAt ? 1 : 0;
  s.onboarding = { ...defaultState().onboarding, ...(s.onboarding || {}) };

  // Les comptes déjà actifs avant l'introduction de l'onboarding ne doivent
  // pas se le voir imposer rétroactivement.
  if (!parsed?.onboarding && Object.keys(parsed?.completedLessons || {}).length > 0) {
    s.onboarding = { ...s.onboarding, done: true, skipped: true };
  }

  // Progression d'avant la série à la semaine : on la reconstruit depuis les
  // jours connus, pour que personne ne reparte de zéro. (Après l'onboarding,
  // qui fixe l'objectif.)
  if (!Array.isArray(parsed?.semainesTenues) || !Number.isInteger(parsed?.joursPratique)) Object.assign(s, reprendreAncienneSerie(s));

  s.version = STATE_VERSION;
  return s;
}

// ── Chargement + migration ────────────────────────────────────────────────
export const loadState = () => {
  try {
    let raw = localStorage.getItem(STATE_KEY);

    if (!raw) {
      for (const key of LEGACY_STATE_KEYS) {
        const legacy = localStorage.getItem(key);
        if (legacy) { raw = legacy; break; }
      }
      if (raw) { try { localStorage.setItem(STATE_KEY, raw); } catch { /* quota */ } }
    }

    const parsed = raw ? JSON.parse(raw) : {};
    return migrate(parsed);
  } catch { return defaultState(); }
};

/**
 * Écrit l'état. Renvoie true/false plutôt que d'échouer en silence : le
 * quota localStorage (~5 Mo) peut être atteint si un gros pack de contenu a
 * été importé, et perdre la progression sans le dire est le pire scénario.
 */
export const saveState = (s) => {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(s));
    return true;
  } catch (e) {
    // Dernier recours : on tente de libérer le pack de contenu importé,
    // qui est reconstructible, plutôt que de perdre la progression, qui ne
    // l'est pas.
    try {
      localStorage.removeItem(CONTENT_KEY);
      localStorage.setItem(STATE_KEY, JSON.stringify(s));
      return true;
    } catch {
      console.error("Tocaí — impossible de sauvegarder la progression :", e);
      return false;
    }
  }
};

// ── Merge multi-appareils ─────────────────────────────────────────────────
// Fusionne l'état local et l'état cloud champ par champ. Règle générale :
// on garde le « plus avancé » des deux (max, union, plus récent).
const maxStr = (a = "", b = "") => (a > b ? a : b);
const maxNum = (a, b) => Math.max(Number(a) || 0, Number(b) || 0);

export const mergeStates = (local, cloud) => {
  if (!cloud) return local;
  if (!local) return migrate(cloud);

  const L = migrate(local), C = migrate(cloud);

  // ── Départage par RESET ────────────────────────────────────────────────
  // Sans ce garde-fou, Math.max(0, 4200) rendait 4200 dès que le second
  // appareil se resynchronisait, et la progression effacée ressuscitait.
  // L'époque la plus récente gagne en entier (voir resetEpoch, defaultState).
  if (L.resetEpoch > C.resetEpoch) return L;
  if (C.resetEpoch > L.resetEpoch) return { ...C, theme: L.theme || C.theme };

  const m = { ...L };
  m.resetAt = maxStr(L.resetAt, C.resetAt);

  // Progression globale
  m.xp = sanitizeXp(maxNum(L.xp, C.xp));
  m.level = levelFromXp(m.xp);
  Object.assign(m, fusionnerSeries(L, C));   // streak
  m.lastSessionDate = maxStr(L.lastSessionDate, C.lastSessionDate);

  // Leçons : union, on conserve la date la plus ancienne (première complétion)
  m.completedLessons = { ...C.completedLessons, ...L.completedLessons };
  for (const id of Object.keys(C.completedLessons || {})) {
    if (L.completedLessons?.[id] && C.completedLessons[id] < L.completedLessons[id])
      m.completedLessons[id] = C.completedLessons[id];
  }

  // Exercices : union, count max, première date de complétion
  m.completedExercises = { ...(C.completedExercises || {}) };
  for (const [id, le] of Object.entries(L.completedExercises || {})) {
    const ce = m.completedExercises[id];
    m.completedExercises[id] = ce
      ? { completedAt: ce.completedAt < le.completedAt ? ce.completedAt : le.completedAt,
          count: maxNum(ce.count, le.count) }
      : le;
  }
  m.exerciseProgress = { ...(C.exerciseProgress || {}), ...(L.exerciseProgress || {}) };

  // Quiz : attempts max, correct si réussi sur l'un des deux appareils
  m.quizResults = { ...(C.quizResults || {}) };
  for (const [id, lr] of Object.entries(L.quizResults || {})) {
    const cr = m.quizResults[id];
    m.quizResults[id] = cr
      ? { correct: !!(cr.correct || lr.correct),
          attempts: maxNum(cr.attempts, lr.attempts),
          lastAttempt: maxStr(cr.lastAttempt, lr.lastAttempt) }
      : lr;
  }
  // À revoir : `correct` reste acquis après une première réussite, il ne dit
  // donc pas si la DERNIÈRE réponse était juste (s'y fier retirait, à chaque
  // synchro, toute question réussie puis ratée). Quand un seul côté la garde,
  // c'est celui qui y a répondu en dernier qui décide ; à égalité, on la garde.
  const suivreAutre = (id, avec, sans) => {
    const a = avec.quizResults?.[id], b = sans.quizResults?.[id];
    const da = a?.lastAttempt || "", db = b?.lastAttempt || "";
    return da !== db ? db > da : (b?.attempts || 0) > (a?.attempts || 0);
  };
  m.wrongQuiz = [...new Set([...L.wrongQuiz, ...C.wrongQuiz])].filter(id => {
    const enL = L.wrongQuiz.includes(id), enC = C.wrongQuiz.includes(id);
    return enL && enC ? true : enL ? !suivreAutre(id, L, C) : !suivreAutre(id, C, L);
  });

  // Révision espacée : on garde l'entrée la plus RÉCENTE, puis la plus
  // travaillée. Garder d'abord la plus travaillée faisait perdre un échec
  // récent sur l'autre appareil (moins de tentatives, mais plus à jour) :
  // la question restait programmée loin alors qu'elle venait d'être ratée.
  const mergeHistories = (a = {}, b = {}) => {
    const out = { ...b };
    for (const [id, lh] of Object.entries(a)) {
      const ch = out[id];
      if (!ch) { out[id] = lh; continue; }
      const pickLocal =
        (lh.lastSeen || "") > (ch.lastSeen || "") ||
        ((lh.lastSeen || "") === (ch.lastSeen || "") && (lh.attempts || 0) >= (ch.attempts || 0));
      out[id] = pickLocal ? lh : ch;
    }
    return out;
  };
  m.reviewHistory   = mergeHistories(L.reviewHistory,   C.reviewHistory);
  m.exerciseHistory = mergeHistories(L.exerciseHistory, C.exerciseHistory);

  // Badges : union
  m.unlockedBadges = [...new Set([...(L.unlockedBadges || []), ...(C.unlockedBadges || [])])];

  // Coffres d'unités : union (réclamé quelque part = réclamé partout)
  m.claimedUnits = { ...(C.claimedUnits || {}), ...(L.claimedUnits || {}) };

  // Vérifications d'unité : une réussite reste une réussite partout
  const allCheckIds = new Set([...Object.keys(L.unitChecks || {}), ...Object.keys(C.unitChecks || {})]);
  m.unitChecks = {};
  for (const id of allCheckIds) {
    const a = L.unitChecks?.[id], b = C.unitChecks?.[id];
    m.unitChecks[id] = {
      passed: !!(a?.passed || b?.passed),
      score: Math.max(a?.score || 0, b?.score || 0),
      attempts: Math.max(a?.attempts || 0, b?.attempts || 0),
      lastAttemptAt: (a?.lastAttemptAt || "") >= (b?.lastAttemptAt || "")
        ? (a?.lastAttemptAt || b?.lastAttemptAt)
        : (b?.lastAttemptAt || a?.lastAttemptAt),
    };
  }

  // Défi du jour : l'appareil le plus récent fait foi, le compteur prend le max
  const localDailyNewer = (L.dailyChallengeDate || "") >= (C.dailyChallengeDate || "");
  const dailySrc = localDailyNewer ? L : C;
  m.dailyChallengeIdx   = dailySrc.dailyChallengeIdx ?? 0;
  m.dailyChallengeDone  = dailySrc.dailyChallengeDone ?? false;
  m.dailyChallengeDate  = dailySrc.dailyChallengeDate ?? "";
  m.dailyChallengeCount = maxNum(L.dailyChallengeCount, C.dailyChallengeCount);

  // Compteur d'XP d'entretien : on garde le plus élevé du jour courant,
  // sinon celui du jour le plus récent (sinon on offrirait un second
  // plafond quotidien en changeant d'appareil).
  const ld = L.dailyXp || {}, cd = C.dailyXp || {};
  m.dailyXp = ld.date === cd.date
    ? { date: ld.date || "", repeat: maxNum(ld.repeat, cd.repeat), practice: maxNum(ld.practice, cd.practice) }
    : ((ld.date || "") >= (cd.date || "") ? { ...defaultDailyXp(), ...ld } : { ...defaultDailyXp(), ...cd });

  // Objectifs hebdo : même semaine → max champ par champ, sinon la PLUS
  // RÉCENTE. La comparaison passe par compareWeeks(), qui normalise le
  // padding : "2026-W9" vs "2026-W12" était comparé comme une chaîne et
  // faisait gagner la semaine 9 (audit §2.2).
  const lw = { ...(L.weeklyGoals || {}) }, cw = { ...(C.weeklyGoals || {}) };
  lw.week = normalizeWeek(lw.week); cw.week = normalizeWeek(cw.week);
  m.weeklyGoals = lw.week === cw.week
    ? { week: lw.week || "",
        sessions:  maxNum(lw.sessions,  cw.sessions),
        exercises: maxNum(lw.exercises, cw.exercises),
        quizzes:   maxNum(lw.quizzes,   cw.quizzes) }
    : (compareWeeks(lw.week, cw.week) >= 0
        ? { ...defaultState().weeklyGoals, ...lw }
        : { ...defaultState().weeklyGoals, ...cw });

  // Pratique libre
  m.practiceLibre = {
    count:        maxNum(L.practiceLibre?.count,        C.practiceLibre?.count),
    totalMinutes: maxNum(L.practiceLibre?.totalMinutes, C.practiceLibre?.totalMinutes),
  };

  // Jam Session : même règle que la pratique libre (max champ par champ) —
  // un compteur qui ne fait que croître ne doit jamais reculer à la synchro.
  m.jam = {
    seances:     maxNum(L.jam?.seances,     C.jam?.seances),
    secondes:    maxNum(L.jam?.secondes,    C.jam?.secondes),
    contraintes: maxNum(L.jam?.contraintes, C.jam?.contraintes),
    // Temps de jeu DU JOUR : seul le jour le plus récent compte ; même jour
    // sur les deux appareils → le plus grand des deux (jamais de recul).
    ...(() => {
      const jl = L.jam?.jour || "", jc = C.jam?.jour || "";
      if (jl === jc) return { jour: jl, secondesJour: maxNum(L.jam?.secondesJour, C.jam?.secondesJour) };
      return jl > jc ? { jour: jl, secondesJour: L.jam?.secondesJour || 0 } : { jour: jc, secondesJour: C.jam?.secondesJour || 0 };
    })(),
  };
  // Jours de pratique : même semaine → union des jours ; sinon la plus récente.
  {
    const sl = L.semaine || {}, sc = C.semaine || {};
    if ((sl.cle || "") === (sc.cle || "")) m.semaine = { cle: sl.cle || "", jours: [...new Set([...(sl.jours || []), ...(sc.jours || [])])].sort() };
    else m.semaine = compareWeeks(sl.cle || "", sc.cle || "") > 0 ? { cle: sl.cle, jours: [...(sl.jours || [])] } : { cle: sc.cle, jours: [...(sc.jours || [])] };
  }
  m.derniereRevision = maxStr(L.derniereRevision, C.derniereRevision);

  // Historique : concat dédupliqué, tri par date décroissante, 10 max
  const seen = new Set();
  m.sessionHistory = [...(L.sessionHistory || []), ...(C.sessionHistory || [])]
    .filter(e => {
      const key = `${e.type}|${e.id || ""}|${e.date}|${e.xp}|${e.title || ""}`;
      if (seen.has(key)) return false;
      seen.add(key); return true;
    })
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 10);

  // Préférences : le local gagne (c'est l'appareil qu'on a en main)
  m.theme = L.theme || C.theme || "auto";
  m.gropiTipDate = maxStr(L.gropiTipDate, C.gropiTipDate);
  // Conseils de Tourinho : union de l'historique (l'ordre local fait foi), et
  // conseil du jour de l'appareil le plus récent — à date égale, le local.
  m.gropiVus = fusionnerVus(L.gropiVus, C.gropiVus);
  m.gropiJour = (C.gropiJour?.date || "") > (L.gropiJour?.date || "") ? { ...C.gropiJour } : { ...L.gropiJour };

  // Onboarding : fait quelque part = fait partout
  m.onboarding = {
    ...defaultState().onboarding,
    ...((L.onboarding?.done || C.onboarding?.done)
      ? (L.onboarding?.done ? L.onboarding : C.onboarding)
      : (L.onboarding || C.onboarding || {})),
  };
  // `experience` décide du caractère facultatif de « Premiers pas » : si le
  // côté retenu ne la connaît pas (onboarding fait avant cette question),
  // on reprend celle de l'autre appareil plutôt que de la perdre.
  if (!m.onboarding.experience) {
    m.onboarding.experience = L.onboarding?.experience || C.onboarding?.experience || null;
  }
  if (!Number.isInteger(m.onboarding.palierDepart)) {
    m.onboarding.palierDepart = L.onboarding?.palierDepart ?? C.onboarding?.palierDepart ?? null;
  }

  // Série à la semaine : union des semaines tenues. Deux jours sur le
  // téléphone et un sur l'ordinateur font une semaine tenue : on la valide
  // une fois les jours, l'objectif et l'onboarding réunis.
  m.rythme = fusionnerRythmes(L.rythme, C.rythme);
  m.joursPratique = maxNum(L.joursPratique, C.joursPratique);
  m.semainesTenues = unirSemaines(L.semainesTenues, C.semainesTenues);
  m.semainesTenues = validerSemaine(m);

  return m;
};

// ── Merge des packs de contenu ────────────────────────────────────────────
export const mergeById = (defaults, imported) => {
  const map = new Map(defaults.map(item => [item.id, item]));
  imported.forEach(item => map.set(item.id, item));
  return Array.from(map.values());
};

export const mergeCourses = (defaults, imported) => {
  const map = new Map(defaults.map(c => [c.id, c]));
  imported.forEach(c => {
    if (map.has(c.id)) {
      const existing = map.get(c.id);
      const lessonMap = new Map((existing.lessons || []).map(l => [l.id, l]));
      (c.lessons || []).forEach(l => lessonMap.set(l.id, l));
      map.set(c.id, { ...existing, ...c, lessons: Array.from(lessonMap.values()) });
    } else {
      map.set(c.id, c);
    }
  });
  return Array.from(map.values());
};

export const loadContent = (defaults, CONTENT_KEY_PARAM) => {
  const key = CONTENT_KEY_PARAM || CONTENT_KEY;
  try {
    let raw = localStorage.getItem(key);
    if (!raw && key === CONTENT_KEY) {
      for (const legacy of LEGACY_CONTENT_KEYS) {
        const old = localStorage.getItem(legacy);
        if (old) { raw = old; try { localStorage.setItem(CONTENT_KEY, old); } catch { /* stockage plein ou bloqué : on garde la copie en mémoire */ } break; }
      }
    }
    if (!raw) return defaults;
    const imported = JSON.parse(raw);
    return {
      courses:   mergeCourses(defaults.courses, imported.courses   || []),
      quiz:      mergeById(defaults.quiz,       imported.quiz      || []),
      exercises: mergeById(defaults.exercises,  imported.exercises || []),
    };
  } catch { return defaults; }
};
