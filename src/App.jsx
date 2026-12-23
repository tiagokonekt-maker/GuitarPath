// ═══════════════════════════════════════════════════════════════════════════
// Tocaí — App.jsx
// Point d'entrée : auth, routing, chargement du contenu, synchronisation.
//
// ── Ce qui change ─────────────────────────────────────────────────────────
// §3.1 VRAI CODE SPLITTING. Avant : `Promise.all([15 imports])` + le contenu,
//      donc rien ne s'affichait avant que TOUTE l'application soit
//      téléchargée. Ce n'était pas du lazy loading, c'était un chargement
//      monolithique avec une étape en plus. Maintenant : React.lazy par
//      écran, Suspense, et le contenu chargé en parallèle du premier rendu.
// §4.3 PLUS D'INJECTION PAR MUTATION DE MODULE. Les cinq `setXxxRenderer()`
//      qui muraient l'état d'un module sont remplacés par un contexte.
// §3.2 PLUS DE <style> INJECTÉ À CHAQUE RENDU. Tout est dans index.css.
// §2.4 FLUSH DE SAUVEGARDE sur `visibilitychange` : jusqu'à 3 s de
//      progression étaient perdues à chaque fermeture d'app.
// §2.5 GARDE D'ONBOARDING : on attend la progression cloud avant de décider
//      de montrer le test de placement, sinon un nouvel appareil le
//      réimposait et écrasait les réponses du premier.
// §2.10 PLUS D'EFFET DE BORD dans un updater React : la persistance
//      localStorage passe par un effet.
// §2.11 NAVIGATION DANS L'HISTORIQUE : le bouton retour Android revient à
//      l'écran précédent au lieu de fermer la PWA.
// §7.7 ANALYTIQUE BRANCHÉE : analytics.js existait, complet, et n'était
//      importé nulle part.
// ═══════════════════════════════════════════════════════════════════════════
import { useState, useEffect, useCallback, useRef, useMemo, lazy, Suspense } from "react";

import "./index.css";

import { useAuth } from "./supabase/useAuth.js";
import { useProgress } from "./supabase/useProgress.js";
import { AuthScreen } from "./supabase/AuthScreen.jsx";
import { FONTS, T } from "./design/tokens.js";
import { Toast, Button, LoadingScreen } from "./design/ui.jsx";
import { Moments } from "./design/Moments.jsx";
import { NavBar } from "./design/NavBar.jsx";
import { TABS } from "./design/nav.js";
import { useHauteurOnglets } from "./design/onglets.js";
import { Gropi } from "./design/Gropi.jsx";
import { ThemeProvider, useC } from "./design/ThemeContext.jsx";
import { loadState, saveState, loadContent, mergeStates, defaultState, STATE_KEY } from "./store/state.js";
import { preparerStockagePour, purgerDonneesPersonnelles, garderNonSynchronise, delaiNouvelEssai } from "./store/compte.js";
import { reducer } from "./store/reducer.js";
import { serieActuelle } from "./store/serie.js";
import { computeNewBadges } from "./store/badges.js";
import { ajouterMoment, momentDeBadges, momentDeSerie } from "./store/moments.js";
import { buildReviewSession } from "./store/reviewEngine.js";
import { questionsGenereesPour } from "./store/generateurs.js";
import { vivierDuDomaine } from "./store/seance.js";
import { dailyTargetFromTime } from "./store/placementEngine.js";
import { analytics, EVENTS } from "./analytics.js";

// ── Modules visuels partagés ──────────────────────────────────────────────
// Fretboard et diagrams sont utilisés par presque tous les écrans : les
// charger en statique est le bon choix, mais ils passent par un contexte au
// lieu d'être injectés dans les modules des écrans.
import { RenderersProvider } from "./renderers.jsx";
import { renderDiagramBlock } from "./diagrams.jsx";
import { FretboardLesson, FretboardQuizQuestion, FretboardExercise } from "./Fretboard.jsx";

const RENDERERS = { renderDiagramBlock, FretboardLesson, FretboardQuizQuestion, FretboardExercise };

// ── Écrans : un chunk par écran, chargé au moment où on y va ──────────────
// CoursesScreen.jsx n'est plus importé séparément ici : « Parcours » et
// « Accueil » sont désormais le même écran (voir HomeScreen.jsx, qui
// l'importe lui-même en variante « home »). Le regrouper évite d'avoir
// deux onglets qui montrent, au fond, la même chose habillée différemment.
const HomeScreen        = lazy(() => import("./screens/HomeScreen.jsx").then(m => ({ default: m.HomeScreen })));
const TrainingScreen    = lazy(() => import("./screens/TrainingScreen.jsx").then(m => ({ default: m.TrainingScreen })));
const ProgressScreen    = lazy(() => import("./screens/ProgressScreen.jsx").then(m => ({ default: m.ProgressScreen })));
const SettingsScreen    = lazy(() => import("./screens/SettingsScreen.jsx").then(m => ({ default: m.SettingsScreen })));
const PracticeScreen    = lazy(() => import("./screens/PracticeScreen.jsx").then(m => ({ default: m.PracticeScreen })));
const ChallengeScreen   = lazy(() => import("./screens/ChallengeScreen.jsx").then(m => ({ default: m.ChallengeScreen })));
const FretboardExplorer = lazy(() => import("./screens/FretboardExplorer.jsx").then(m => ({ default: m.FretboardExplorer })));
const JamSession        = lazy(() => import("./screens/JamSession.jsx").then(m => ({ default: m.JamSession })));
const ReviewSession     = lazy(() => import("./screens/ReviewSession.jsx").then(m => ({ default: m.ReviewSession })));
const EarTraining       = lazy(() => import("./screens/EarTraining.jsx").then(m => ({ default: m.EarTraining })));
const ToolboxScreen     = lazy(() => import("./screens/ToolboxScreen.jsx").then(m => ({ default: m.ToolboxScreen })));
const OnboardingScreen  = lazy(() => import("./onboarding/OnboardingScreen.jsx").then(m => ({ default: m.OnboardingScreen })));

/** Précharge un écran sans l'afficher — appelé au survol/appui de l'onglet. */
const PRELOAD = {
  home:     () => import("./screens/HomeScreen.jsx"),
  training: () => import("./screens/TrainingScreen.jsx"),
  progress: () => import("./screens/ProgressScreen.jsx"),
  toolbox:  () => import("./screens/ToolboxScreen.jsx"),
};

// ── Contenu pédagogique ───────────────────────────────────────────────────
// Chargé en parallèle du premier rendu, pas avant lui. Index GÉNÉRÉ
// (scripts/generer-index-app.mjs) : métadonnées des leçons, quiz et
// exercices, SANS le corps des leçons (cartes), chargé à l'ouverture de
// chaque leçon (src/lecon/corpsLecon.js). src/content/index.js reste la
// source complète, utilisée par Node (tests, vérificateurs).
const chargerContenu = () => import("./content/index-app.js");

// Une fois l'app affichée et au repos, on récupère en tâche de fond le corps
// de toutes les leçons : le service worker les met en cache, ce qui garde
// chaque leçon ouvrable hors-ligne. Sauf si l'économiseur de données est actif.
let corpsPrecharges = false;
function prechargerCorpsAuRepos() {
  if (corpsPrecharges || typeof window === "undefined" || navigator.connection?.saveData) return;
  corpsPrecharges = true;
  const lancer = () => import("./lecon/corpsLecon.js").then(m => m.prechargerCorpsLecons()).catch(() => {});
  const auRepos = window.requestIdleCallback || ((f) => setTimeout(f, 1));
  setTimeout(() => auRepos(lancer, { timeout: 10000 }), 5000);
}

// ── Navigation ────────────────────────────────────────────────────────────
// Les onglets (TABS) et la hauteur de la barre vivent dans design/nav.js ;
// la barre elle-même dans design/NavBar.jsx.
const ECRANS_VALIDES = new Set([
  ...TABS.map(t => t.id),
  "challenge", "practice", "explorer", "jam", "review", "ear",
  "courses", "exercises", "quiz",   // anciennes routes, redirigées
]);
// On y joue, sans fin nette : une récompense attend qu'on en sorte.
const ECRANS_ABSORBANTS = new Set(["jam", "ear", "practice"]);

// ═══════════════════════════════════════════════════════════════════════════
export default function App() {
  // Thème lu directement dans localStorage avant le state React, pour éviter
  // le flash de couleur au premier rendu.
  const [theme, setTheme] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STATE_KEY) || "{}").theme || "auto"; }
    catch { return "auto"; }
  });
  return (
    <ThemeProvider theme={theme}>
      <RenderersProvider value={RENDERERS}>
        <AppInner onThemeChange={setTheme} />
      </RenderersProvider>
    </ThemeProvider>
  );
}

function AppInner({ onThemeChange }) {
  const {
    user, loading: authLoading, recovery, linkError, linkInfo,
    signIn, signUp, signOut, resetPassword, updatePassword, resendConfirmation,
  } = useAuth();
  const { loadProgress, saveProgress, flush, syncOfflineData, deleteAccount } = useProgress(user?.id);
  const userId = user?.id ?? null;

  const C = useC();
  const [state, setState] = useState(loadState);
  const [content, setContent] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [screen, setScreen] = useState("home");
  const [reviewQuestions, setReviewQuestions] = useState([]);
  const [toast, setToast] = useState(null);
  // Récompenses à montrer à la prochaine pause (série du jour, badges).
  const [moments, setMoments] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);
  // Échec du chargement cloud : on réessaie, et en attendant AUCUNE écriture
  // cloud n'est faite (progressLoaded reste faux).
  const [chargementEchoue, setChargementEchoue] = useState(false);
  const [essaiChargement, setEssaiChargement] = useState(0);

  const stateRef = useRef(state);
  stateRef.current = state;

  // ── Contenu pédagogique ────────────────────────────────────────────────
  const rechargerContenu = useCallback(() => {
    chargerContenu()
      .then(m => {
        setContent(loadContent({ courses: m.COURSES, quiz: m.QUIZ, exercises: m.EXERCISES }));
        prechargerCorpsAuRepos();
      })
      .catch(err => { console.error("Tocaí — chargement du contenu :", err); setLoadError(err); });
  }, []);
  useEffect(() => { rechargerContenu(); }, [rechargerContenu]);

  // ── Dispatch ───────────────────────────────────────────────────────────
  // Aucun effet de bord ici : uniquement le calcul du nouvel état. La
  // persistance est faite plus bas, dans un effet — avant, `saveState` était
  // appelé DANS l'updater (que React peut invoquer deux fois) et une seconde
  // fois dans le reducer lui-même.
  const dispatch = useCallback((action) => {
    // La série se fête sur le geste de la personne, jamais sur une progression
    // relue depuis le cloud : d'où ce calcul ici et non dans un effet.
    if (action.type === "MARK_STREAK") {
      const serie = momentDeSerie(stateRef.current, reducer(stateRef.current, action));
      if (serie) setMoments(file => ajouterMoment(file, serie));
    }
    setState(prev => reducer(prev, action));
    if (action.type === "SET_THEME") onThemeChange(action.theme);
    analytics.trackAction(action);
  }, [onThemeChange]);

  // ── Persistance locale ─────────────────────────────────────────────────
  useEffect(() => {
    const ok = saveState(state);
    if (!ok) setToast("Espace de stockage plein : ta progression n'a pas pu être enregistrée localement.");
  }, [state]);

  // ── Analytique ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!user) { analytics.stop(); return; }
    analytics.start(user.id);
    analytics.track(EVENTS.APP_OPEN);
    return () => analytics.stop();
  }, [user]);

  useEffect(() => {
    if (user && progressLoaded) analytics.track(EVENTS.SCREEN_VIEW, { screen });
  }, [screen, user, progressLoaded]);

  // ── Badges ─────────────────────────────────────────────────────────────
  // Les dépendances sont des compteurs SCALAIRES et non les objets eux-mêmes :
  // avant, l'effet se redéclenchait à chaque action et re-parcourait les 142
  // quiz et 36 exercices pour chaque badge de maîtrise.
  const signatureBadges = useMemo(() => [
    state.xp, state.streak, state.level,
    Object.keys(state.completedLessons).length,
    Object.keys(state.completedExercises).length,
    Object.keys(state.quizResults).length,
    state.dailyChallengeCount,
    state.practiceLibre?.count || 0,
    state.weeklyGoals?.sessions || 0,
  ].join("|"), [state]);

  useEffect(() => {
    if (!content) return;
    const nouveaux = computeNewBadges(state, content);
    if (nouveaux.length === 0) return;
    dispatch({ type: "UNLOCK_BADGES", badgeIds: nouveaux });
    setMoments(file => ajouterMoment(file, momentDeBadges(nouveaux)));
    for (const id of nouveaux) analytics.track("badge_unlocked", { badge: id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signatureBadges, content]);

  // ── Isolation entre comptes ────────────────────────────────────────────
  // L'état local (groply_state, file analytics…) appartient au dernier
  // compte connecté. À la déconnexion, ou si un AUTRE compte se connecte sur
  // l'appareil, il est purgé et l'état en mémoire repart de zéro : sinon il
  // était fusionné puis poussé dans le compte de la personne suivante.
  // Les états de chargement sont réinitialisés pendant le rendu (et non dans
  // un effet) pour qu'aucun rendu ne réutilise ceux du compte précédent.
  const [userPrecedent, setUserPrecedent] = useState(userId);
  if (userId !== userPrecedent) {
    setUserPrecedent(userId);
    setProgressLoaded(false);
    setChargementEchoue(false);
    setEssaiChargement(0);
  }
  // Vrai une fois la progression cloud lue pour le compte en cours : jusque-là,
  // l'état local peut contenir du travail que le cloud n'a pas.
  const cloudLuRef = useRef(false);
  const dernierUserRef = useRef(userId);
  useEffect(() => {
    const avant = dernierUserRef.current;
    dernierUserRef.current = userId;
    const cloudLu = cloudLuRef.current;
    cloudLuRef.current = false;
    if (userId) {
      if (!preparerStockagePour(userId, localStorage)) return;
    } else {
      // Au démarrage (personne n'était connecté), rien à purger : on ne
      // réagit qu'à la transition « connecté → déconnecté ».
      if (!avant) return;
      if (!cloudLu) garderNonSynchronise(localStorage, avant, stateRef.current);
      purgerDonneesPersonnelles(localStorage);
    }
    analytics.reset();
    const neuf = defaultState();
    setState(neuf);
    setMoments([]);
    onThemeChange(neuf.theme);
    setScreen("home");
  }, [userId, onThemeChange]);

  // ── Fusion d'une progression venue du cloud ────────────────────────────
  // Utilisée au chargement, lors d'un conflit d'écriture (un autre appareil
  // a écrit entre-temps), à la relecture au retour sur l'app, et pour le
  // repli hors-ligne. Renvoie l'état fusionné, à écrire tel quel.
  const fusionnerCloud = useCallback((cloud) => {
    const sain = { ...cloud };
    if (sain.xp == null) delete sain.xp;
    if (sain.level == null) delete sain.level;
    if (sain.streak == null) delete sain.streak;
    const fusion = mergeStates(stateRef.current, sain);
    stateRef.current = fusion;
    setState(prev => mergeStates(prev, sain));
    return fusion;
  }, []);

  // ── Chargement de la progression cloud ─────────────────────────────────
  // Trois issues bien distinctes (voir store/compte.js) :
  //   progression trouvée → fusion ; pas de ligne → l'état local fait foi ;
  //   ERREUR → on ne sait rien du cloud : on n'y écrit pas et on réessaie.
  // Avant, l'erreur était traitée comme une absence de ligne, et la
  // sauvegarde suivante écrasait la progression cloud.
  useEffect(() => {
    if (!userId || progressLoaded) return;
    let annule = false;
    let minuteur = null;
    // Sans réseau, la requête met jusqu'à 25 s à échouer. On passe plus tôt en
    // mode local ; si elle aboutit ensuite, la fusion se fait normalement.
    const attente = setTimeout(() => setChargementEchoue(true), navigator.onLine === false ? 0 : 6000);
    loadProgress()
      .then(cloud => {
        if (annule) return;
        if (cloud) fusionnerCloud(cloud);
        cloudLuRef.current = true;
        setChargementEchoue(false);
        setProgressLoaded(true);
      })
      .catch(() => {
        if (annule) return;
        setChargementEchoue(true);
        minuteur = setTimeout(() => setEssaiChargement(n => n + 1), delaiNouvelEssai(essaiChargement));
      });
    return () => { annule = true; clearTimeout(minuteur); clearTimeout(attente); };
  }, [userId, progressLoaded, loadProgress, essaiChargement, fusionnerCloud]);

  // Retour du réseau pendant un échec : nouvel essai immédiat.
  useEffect(() => {
    if (!chargementEchoue) return;
    const reessayer = () => setEssaiChargement(n => n + 1);
    window.addEventListener("online", reessayer);
    return () => window.removeEventListener("online", reessayer);
  }, [chargementEchoue]);

  // Hors-ligne avec un compte déjà initialisé sur cet appareil : on laisse
  // travailler sur l'état local (sans aucune écriture cloud) plutôt que
  // d'enfermer l'utilisateur sur l'écran de chargement. Sans onboarding
  // local, on attend le cloud : c'est peut-être un nouvel appareil.
  const progressionUtilisable = progressLoaded || (chargementEchoue && !!state.onboarding?.done);

  // ── Sauvegarde cloud débouncée ─────────────────────────────────────────
  const saveTimer = useRef(null);
  useEffect(() => {
    if (!user || !progressLoaded) return;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => saveProgress(stateRef.current, fusionnerCloud), 3000);
    return () => clearTimeout(saveTimer.current);
  }, [state, user, progressLoaded, saveProgress, fusionnerCloud]);

  // ── Relecture au retour sur l'app ──────────────────────────────────────
  // Une app restée ouverte en arrière-plan (onglet, PWA sur le téléphone)
  // ne voyait jamais ce qui avait été fait sur un autre appareil entre-temps.
  // On relit au retour au premier plan (au plus une fois par minute) et on
  // fusionne : l'écran affiche la progression à jour.
  useEffect(() => {
    if (!user || !progressLoaded) return;
    let derniere = Date.now();
    const auRetour = () => {
      if (document.visibilityState !== "visible" || Date.now() - derniere < 60_000) return;
      derniere = Date.now();
      loadProgress()
        .then(cloud => { if (cloud) fusionnerCloud(cloud); })
        .catch(() => { /* hors-ligne : la prochaine sauvegarde fusionnera */ });
    };
    document.addEventListener("visibilitychange", auRetour);
    return () => document.removeEventListener("visibilitychange", auRetour);
  }, [user, progressLoaded, loadProgress, fusionnerCloud]);

  // ── Sauvegarde de dernière chance ──────────────────────────────────────
  // Le geste normal sur mobile : je termine mon quiz, je ferme l'app. Sans
  // ce flush, la dernière session était perdue côté cloud.
  useEffect(() => {
    if (!user || !progressLoaded) return;
    const vider = () => {
      if (document.visibilityState !== "hidden") return;
      clearTimeout(saveTimer.current);
      flush(stateRef.current);
    };
    document.addEventListener("visibilitychange", vider);
    window.addEventListener("pagehide", vider);
    return () => {
      document.removeEventListener("visibilitychange", vider);
      window.removeEventListener("pagehide", vider);
    };
  }, [user, progressLoaded, flush]);

  // ── Retour en ligne ────────────────────────────────────────────────────
  useEffect(() => {
    // Seulement une fois la progression cloud chargée : le repli hors-ligne
    // est écrit tel quel, sans fusion.
    if (!user || !progressLoaded) return;
    const enLigne = () => syncOfflineData(fusionnerCloud);
    // Aussi au démarrage : un repli laissé par une fermeture hors-ligne
    // n'attendait jusqu'ici que l'événement « online », qui ne vient pas
    // si l'app redémarre déjà connectée.
    enLigne();
    window.addEventListener("online", enLigne);
    return () => window.removeEventListener("online", enLigne);
  }, [user, progressLoaded, syncOfflineData, fusionnerCloud]);

  // ── Rotation du défi du jour ───────────────────────────────────────────
  // Après le chargement cloud : sinon la rotation était calculée sur l'état
  // local puis réécrite par le merge.
  useEffect(() => {
    if (progressLoaded) dispatch({ type: "ROTATE_DAILY" });
  }, [progressLoaded, dispatch]);

  // ── Service worker : mise à jour AUTOMATIQUE, sans clic ─────────────────
  //
  // Avant, une nouvelle version restait en attente jusqu'à ce que
  // l'utilisateur clique sur un bandeau "Mettre à jour". En pratique, ce
  // bandeau pouvait passer inaperçu — et quelqu'un qui ne clique jamais
  // dessus ne recevait jamais la mise à jour, aussi longtemps qu'il garde
  // l'onglet ou l'app ouverts. Pire encore : un bug dans le service worker
  // installé pouvait le faire servir indéfiniment une ancienne page HTML
  // depuis son cache, quel que soit le nombre de fois où on rafraîchit —
  // un rechargement classique ne contourne PAS un service worker déjà actif.
  //
  // Maintenant, sw.js appelle lui-même `skipWaiting()` dès son installation
  // (plus besoin d'attendre un message de cette page), et prend le contrôle
  // de tous les onglets ouverts via `clients.claim()`. Le seul rôle qui
  // reste ici est de RECHARGER la page une fois que ce changement de
  // contrôle a eu lieu — et de le faire au bon moment.
  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;

    // Première visite : aucun SW ne contrôle encore la page. Le
    // `clients.claim()` du SW fraîchement installé déclenche alors un
    // `controllerchange` qui n'est PAS une mise à jour — recharger à ce
    // moment couperait la première session pour rien.
    let avaitControleur = !!navigator.serviceWorker.controller;

    let dejaRecharge = false;
    let surVisibilite = null;
    let filet = null;
    const nettoyerAttente = () => {
      if (surVisibilite) document.removeEventListener("visibilitychange", surVisibilite);
      clearTimeout(filet);
      surVisibilite = null;
      filet = null;
    };
    const recharger = () => {
      if (dejaRecharge) return;
      dejaRecharge = true;
      nettoyerAttente();
      window.location.reload();
    };

    const surChangementControleur = () => {
      if (!avaitControleur) { avaitControleur = true; return; }

      // On ne recharge pas sous les doigts de quelqu'un en pleine leçon.
      // Si l'onglet est déjà en arrière-plan, aucune raison d'attendre.
      if (document.visibilityState === "hidden") { recharger(); return; }

      // Une attente est déjà en place (deux mises à jour rapprochées) :
      // inutile d'empiler un second listener et un second minuteur.
      if (surVisibilite) return;

      // Sinon, on attend le prochain passage en arrière-plan — changement
      // d'onglet, mise en veille de l'écran, retour à l'accueil du
      // téléphone. C'est un moment sans coût pour recharger.
      surVisibilite = () => {
        if (document.visibilityState === "hidden") recharger();
      };
      document.addEventListener("visibilitychange", surVisibilite);

      // Filet de sécurité : si l'onglet reste actif sans interruption
      // (session de travail longue et continue), on recharge quand même
      // après 10 minutes plutôt que de laisser tourner indéfiniment une
      // version obsolète. La progression est sauvegardée en continu
      // (localStorage à chaque action), donc le coût réel est minime.
      filet = setTimeout(recharger, 10 * 60 * 1000);
    };

    navigator.serviceWorker.addEventListener("controllerchange", surChangementControleur);

    const enregistrer = async () => {
      try {
        const reg = await navigator.serviceWorker.register("/sw.js");
        // Vérifie explicitement au chargement : un onglet resté ouvert très
        // longtemps peut ne jamais revérifier de lui-même sinon.
        reg.update().catch(() => {});
      } catch { /* la PWA reste utilisable sans SW */ }
    };
    // L'effet peut s'exécuter après l'événement `load` (chunks lazy, contenu
    // déjà en cache) : dans ce cas, l'écouter ne servirait à rien.
    if (document.readyState === "complete") enregistrer();
    else window.addEventListener("load", enregistrer);

    return () => {
      window.removeEventListener("load", enregistrer);
      navigator.serviceWorker.removeEventListener("controllerchange", surChangementControleur);
      nettoyerAttente();
    };
  }, []);

  // ── Navigation ─────────────────────────────────────────────────────────
  const cibleSession = dailyTargetFromTime(state.onboarding?.timePerWeek);

  // Options de navigation (toutes facultatives) :
  //   retour  : écran où revenir à la fin (la séance du jour revient à Pratique) ;
  //   cible   : nombre de questions de révision (selon la durée de séance) ;
  //   domaine : réviser un seul domaine ("Premiers pas", "Manche", "Théorie", "Oreille", "Rythme", "Impro") ;
  //   outil   : avec "toolbox", l'onglet à ouvrir ("metronome", "tuner", "chords", "neck", "tablature", "morceaux", "guides") ;
  //   morceau : avec outil "morceaux", l'identifiant du morceau à ouvrir directement
  //             (src/morceaux/catalogue.js) — son bouton retour ramène à la liste.
  //   Ex. : navigate("toolbox", { outil: "morceaux", morceau: "premiers-accords" }).
  const [retourEcran, setRetourEcran] = useState(null);
  // Lien profond vers un outil : `n` change à chaque demande, ce qui remonte
  // l'écran Outils (clé) même s'il était déjà affiché.
  const [cibleOutil, setCibleOutil] = useState(null);
  // Compteur : chaque incrément demande au Parcours de se recadrer.
  const [recentrage, setRecentrage] = useState(0);
  const navigate = useCallback((s, { remplacer = false, retour = null, cible = null, domaine = null, outil = null, morceau = null } = {}) => {
    if (!ECRANS_VALIDES.has(s)) return;
    setCibleOutil(prev => (s === "toolbox" && outil ? { outil, morceau, n: (prev?.n || 0) + 1 } : prev && { n: prev.n }));
    if (s === "review" && content) {
      // Questions écrites + une question GÉNÉRÉE par compétence débloquée (au
      // niveau de l'élève, jamais avant sa leçon) : le moteur de révision
      // choisit ensuite ce qui est dû ou nouveau, comme pour les autres.
      const state = stateRef.current;
      let vivier = [...content.quiz, ...questionsGenereesPour(state)];
      if (domaine) vivier = vivierDuDomaine(vivier, domaine);
      const taille = cible || cibleSession;
      const session = buildReviewSession(
        vivier, state.reviewHistory || {}, state.completedLessons,
        { targetCount: taille, maxNew: Math.ceil(taille / 3) },
      );
      setReviewQuestions(session.questions);
    }
    // Retaper sur l'onglet déjà affiché ne doit pas empiler une entrée
    // d'historique de plus (sinon il faut appuyer plusieurs fois sur retour).
    const memeEcran = s === ecranRef.current && !showSettingsRef.current;
    // Retaper sur Parcours alors qu'on y est : le chemin se recadre sur la
    // progression actuelle (venir d'un autre onglet le fait déjà, l'écran se
    // remonte).
    if (memeEcran && (s === "home" || s === "courses")) setRecentrage(n => n + 1);
    setRetourEcran(retour);
    setShowSettings(false);
    setScreen(s);
    // Une entrée d'historique par écran : le bouton retour Android revient à
    // l'écran précédent au lieu de quitter la PWA.
    try {
      const url = s === "home" ? "#" : `#${s}`;
      if (remplacer || memeEcran) history.replaceState({ screen: s }, "", url);
      else history.pushState({ screen: s }, "", url);
    } catch { /* contexte sans history (tests, iframe) */ }
  }, [content, cibleSession]);

  // L'écouteur lit showSettings par une ref : quand l'effet dépendait de
  // showSettings, il rejouait l'ancrage initial (replaceState) à chaque
  // ouverture des Réglages et écrasait l'entrée #reglages.
  const hauteurOnglets = useHauteurOnglets();   // 0 pendant une activité
  const ecranRef = useRef(screen);
  const showSettingsRef = useRef(showSettings);
  useEffect(() => {
    ecranRef.current = screen;
    showSettingsRef.current = showSettings;
  }, [screen, showSettings]);

  useEffect(() => {
    const auRetour = (e) => {
      const s = e.state?.screen;
      if (showSettingsRef.current) { setShowSettings(false); return; }
      setScreen(ECRANS_VALIDES.has(s) ? s : "home");
    };
    window.addEventListener("popstate", auRetour);
    return () => window.removeEventListener("popstate", auRetour);
  }, []);

  // Ancrage initial, une seule fois, pour que le premier retour ne sorte
  // pas de l'app.
  useEffect(() => {
    try {
      const depart = (location.hash || "").slice(1);
      history.replaceState({ screen: ECRANS_VALIDES.has(depart) ? depart : "home" }, "");
      if (ECRANS_VALIDES.has(depart)) setScreen(depart);
    } catch { /* contexte sans history */ }
  }, []);

  // Chaque écran s'ouvre en haut de page, pas à la position de défilement
  // de l'écran précédent.
  useEffect(() => {
    try { window.scrollTo(0, 0); } catch { /* environnement sans fenêtre */ }
  }, [screen, showSettings]);

  // Raccourcis du manifeste (?shortcut=session|jam). L'ancienne version
  // écrivait `window.__GROPLY_SHORTCUT` dans index.html, valeur que personne
  // ne lisait : les deux raccourcis ne faisaient rien.
  const raccourciTraite = useRef(false);
  useEffect(() => {
    if (raccourciTraite.current || !content || !progressionUtilisable) return;
    raccourciTraite.current = true;
    const sc = new URLSearchParams(location.search).get("shortcut");
    if (sc === "session") navigate("review", { remplacer: true });
    if (sc === "jam")     navigate("jam",    { remplacer: true });
  }, [content, progressionUtilisable, navigate]);

  // Déconnexion volontaire : on pousse d'abord la dernière progression (la
  // sauvegarde débouncée n'a peut-être pas eu lieu), puisque l'état local
  // sera purgé juste après.
  const deconnecter = useCallback(async () => {
    clearTimeout(saveTimer.current);
    if (progressLoaded) {
      await Promise.race([
        saveProgress(stateRef.current, fusionnerCloud),
        new Promise(r => setTimeout(r, 4000)),
      ]);
    }
    await signOut();
  }, [progressLoaded, saveProgress, signOut, fusionnerCloud]);

  const ouvrirReglages = useCallback(() => {
    setShowSettings(true);
    try { history.pushState({ screen, settings: true }, "", "#reglages"); } catch { /* noop */ }
  }, [screen]);

  // ── Écrans de service ──────────────────────────────────────────────────
  if (loadError) return <EcranErreur C={C} message={loadError?.message || String(loadError)} />;

  if (authLoading) return <LoadingScreen texte="Tocaí" />;

  if (!user || recovery) return (
    <AuthScreen
      onSignIn={signIn} onSignUp={signUp}
      onResetPassword={resetPassword} onUpdatePassword={updatePassword}
      onResendConfirmation={resendConfirmation}
      recovery={recovery}
      initialError={linkError}
      initialInfo={linkInfo}
    />
  );

  // On attend le contenu ET la progression cloud avant de décider quoi que ce
  // soit : c'est ce qui empêche de réimposer l'onboarding sur un nouvel
  // appareil (audit §2.5).
  if (!content || !progressionUtilisable) return (
    <LoadingScreen pose={chargementEchoue ? "think" : "zen"} texte={chargementEchoue
      ? "Connexion au serveur impossible, nouvel essai…"
      : "Chargement…"} />
  );

  if (!state.onboarding?.done) {
    return (
      <Suspense fallback={<LoadingScreen texte="Préparation du test…" />}>
        <OnboardingScreen
          content={content}
          onEvent={(nom, props) => analytics.track(nom, props)}
          onComplete={(reponses) => dispatch({ type: "COMPLETE_ONBOARDING", ...reponses })}
        />
      </Suspense>
    );
  }

  // ── Rendu principal ────────────────────────────────────────────────────
  // Les écrans reçoivent la série du JOUR : la valeur enregistrée ne change
  // qu'à la séance suivante et restait affichée après des semaines d'absence.
  const serie = serieActuelle(state);
  const etatAffiche = serie === state.streak ? state : { ...state, streak: serie };
  const props = { state: etatAffiche, dispatch, content, navigate };
  const rendreEcran = () => {
    if (showSettings) return (
      <SettingsScreen {...props}
        onClose={() => { setShowSettings(false); try { history.back(); } catch { /* contexte sans history */ } }}
        user={user} onSignOut={deconnecter} onDeleteAccount={deleteAccount} />
    );
    switch (screen) {
      case "home":
      // "courses" reste une route valide : d'autres écrans peuvent encore
      // y naviguer (retour depuis une révision, un exercice...). Elle mène
      // exactement au même endroit que l'Accueil — ce n'est plus qu'un
      // synonyme, pas un écran différent.
      // falls through
      case "courses":   return <HomeScreen {...props} recentrage={recentrage} />;
      // Anciennes routes conservées : « Exercices » et « Quiz » ont fusionné
      // en « Pratique », mais l'app mémorise le dernier écran visité.
      case "training":
      case "quiz":      return <TrainingScreen {...props} />;
      // « exercises » ouvre directement la liste des exercices de Pratique.
      case "exercises": return <TrainingScreen key="exercices" {...props} vueInitiale="exercices" />;
      case "progress":  return <ProgressScreen state={etatAffiche} content={content} onOpenSettings={ouvrirReglages} />;
      case "ear":       return <EarTraining onBack={() => navigate(retourEcran || "training")} dispatch={dispatch} state={state} />;
      case "explorer":  return <FretboardExplorer onBack={() => navigate("home")} />;
      case "jam":       return <JamSession onBack={() => navigate(retourEcran || "training")} dispatch={dispatch} state={state} />;
      // Toolbox est un onglet à part entière désormais : on n'a plus besoin
      // de la flèche retour qu'elle affichait quand elle n'était accessible
      // que par un bouton flottant. Le bouton est protégé par
      // `{onBack && (...)}` dans ToolboxScreen.jsx — ne pas lui passer ce
      // prop suffit à le faire disparaître, sans toucher au fichier.
      // Avec `retour` (séance du jour, fin de leçon…), une flèche retour
      // ramène à l'écran d'origine.
      case "toolbox":   return <ToolboxScreen key={cibleOutil?.n || 0} {...props}
                          outilInitial={cibleOutil?.outil} morceauInitial={cibleOutil?.morceau}
                          onBack={retourEcran ? () => navigate(retourEcran) : undefined} />;
      case "review":    return <ReviewSession questions={reviewQuestions} state={state} dispatch={dispatch} onDone={() => navigate(retourEcran || "home")} />;
      case "practice":  return <PracticeScreen state={state} dispatch={dispatch} />;
      case "challenge": return <ChallengeScreen state={state} dispatch={dispatch} navigate={navigate} />;
      default:          return <HomeScreen {...props} />;
    }
  };

  return (
    <>
      {toast && <Toast key={toast} msg={toast} onClose={() => setToast(null)} />}
      <Moments file={moments} state={state} occupe={ECRANS_ABSORBANTS.has(screen)}
        onSuivant={() => setMoments(file => file.slice(1))} />

      <main
        className="gr-vscroll"
        style={{
          maxWidth: 440, margin: "0 auto",
          background: C.bg, minHeight: "100dvh",
          position: "relative",
          paddingBottom: `calc(${hauteurOnglets}px + env(safe-area-inset-bottom, 0px) + ${hauteurOnglets ? 24 : 0}px)`,
          paddingTop: "env(safe-area-inset-top, 0px)",
        }}
      >
        <Suspense fallback={<LoadingScreen hauteur="60dvh" />}>
          {/* La clé rejoue le fondu d'entrée à chaque changement d'écran. */}
          <div key={showSettings ? "reglages" : screen} className="gr-in-fade">
            {rendreEcran()}
          </div>
        </Suspense>
      </main>

      {!showSettings && hauteurOnglets > 0 && <NavBar screen={screen} navigate={navigate} preload={PRELOAD} />}

      {/* Le bouton flottant a disparu : la Boîte à outils a désormais son
          propre onglet (voir TABS). Ça règle au passage un problème
          identifié dans l'audit — ce bouton recouvrait le bas du contenu
          sur plusieurs écrans, sans que rien ne réserve la place qu'il
          prenait. */}
    </>
  );
}

// ── Écrans de service ──────────────────────────────────────────────────────
function EcranErreur({ C, message }) {
  return (
    <div style={{
      minHeight: "100dvh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 14,
      background: C.bg, color: C.text, padding: 24, textAlign: "center",
      fontFamily: FONTS.title,
    }}>
      <Gropi pose="think" size={90} anim="pop" />
      <div style={{ fontSize: T.h3, fontWeight: 800, letterSpacing: "-.2px" }}>Oups, une fausse note.</div>
      <div style={{ fontSize: 13, color: C.text2, maxWidth: 300, lineHeight: 1.5 }}>
        Le contenu n'a pas pu se charger. Vérifie ta connexion et recharge l'app.
        Ta progression est en sécurité.
      </div>
      <Button size="lg" icon="refresh" onClick={() => window.location.reload()} style={{ marginTop: 6 }}>Recharger Tocaí</Button>
      <details style={{ marginTop: 8, fontSize: 11, color: C.text3, maxWidth: 320 }}>
        <summary style={{ cursor: "pointer", padding: 8 }}>Détails techniques</summary>
        <pre style={{
          whiteSpace: "pre-wrap", wordBreak: "break-word", textAlign: "left",
          background: C.surface2, padding: 8, borderRadius: 8, marginTop: 6,
        }}>{message}</pre>
      </details>
    </div>
  );
}
