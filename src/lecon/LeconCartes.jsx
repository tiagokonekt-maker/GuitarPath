// Tocaí — src/lecon/LeconCartes.jsx
// Une leçon en cartes : une carte par écran, guitare en main.
//
// Affichée par LessonView (screens/CoursesScreen.jsx) quand la leçon porte un
// tableau `cartes` ; les autres leçons gardent leur rendu « article ».
// Types de carte : idee · question · a-toi · recap — format dans
// src/content/README.md (« Leçons en cartes »), logique pure dans ./cartes.js.
//
// Navigation : bouton « Continuer » (ou « Passer », « C'est fait »), bouton
// « Retour », balayage gauche/droite, flèches du clavier. Au changement de
// carte, le titre de la carte reçoit le focus (lecteurs d'écran, clavier).
//
// Mouvement : les cartes forment une pile. Celle qu'on quitte part sur le côté
// (elle suit le doigt pendant un balayage), la suivante monte du dessous. Chaque
// type de carte a sa couleur, reprise par le fond, la progression et l'étiquette.
// Tout passe par index.css (section « Leçon en cartes ») et l'API Web Animations :
// aucune bibliothèque. La carte en cours est mémorisée (localStorage `groply:lecon-carte:<id>`) :
// quitter la leçon puis y revenir reprend au même endroit.
import { useState, useEffect, useLayoutEffect, useMemo, useRef, useCallback } from "react";
import { R, T } from "../design/tokens.js";
import { useHauteurOnglets } from "../design/onglets.js";
import { toneOf, useReducedMotion, vibrer } from "../design/hooks.js";
import { jouerSon } from "../design/sons.js";
import { defilerJusqua, faireSortir } from "../design/mouvement.js";
import { useC } from "../design/ThemeContext.jsx";
import { Ti } from "../design/Ti.jsx";
import { ActionsBas, AnswerOption, Button, Card, EcranColore, Etapes, Feedback, IconButton, ResultScreen, Tag } from "../design/ui.jsx";
import { Gropi, GropiCoach } from "../design/Gropi.jsx";
import { useRenderers } from "../renderers.jsx";
import { stopAll, playSequence } from "../audioEngine.js";
import { useLecteurDiagramme } from "../fretboard/useLecteurDiagramme.js";
import { sequenceEcoute } from "../fretboard/diagrammesSon.js";
import { demarrerClic } from "./clic.js";
import {
  resoudreQuestion, paragraphes, bornerIndex, estDerniere, progressionCartes, directionBalayage,
  libelleContinuer, lireReprise, ecrireReprise, effacerReprise, evaluerReponse, actionRevision,
} from "./cartes.js";
import { todayStr } from "../store/state.js";
import { etatSemaine, serieVisible } from "../store/serie.js";
import { MorceauxLies } from "./MorceauxLies.jsx";
import { ReponseManche } from "../fretboard/ReponseManche.jsx";

const stockage = () => { try { return typeof window !== "undefined" ? window.localStorage : null; } catch { return null; } };

const ENTETE = {
  idee:     { libelle: "L'idée",          icone: "bulb",        teinte: "primary" },
  question: { libelle: "Vérifie",         icone: "help-circle", teinte: "purple" },
  "a-toi":  { libelle: "À toi de jouer",  icone: "guitar-pick", teinte: "green" },
  recap:    { libelle: "Récap",           icone: "sparkles",    teinte: "amber" },
};

const teinteDe = (carte) => ENTETE[carte?.type]?.teinte || "primary";

/** Faut-il ignorer ce geste (il a commencé dans une zone qui défile en largeur, comme une tab) ? */
function dansZoneDefilante(cible, racine) {
  for (let el = cible; el && el !== racine; el = el.parentElement) {
    if (el.scrollWidth > el.clientWidth + 2) {
      const ox = getComputedStyle(el).overflowX;
      if (ox === "auto" || ox === "scroll") return true;
    }
  }
  return false;
}

// `onJouerMorceau(id)` : ouvre un morceau lié (Outils › Morceaux). Sans lui,
// les cartes « Joue-le maintenant » ne s'affichent pas.
export function LeconCartes({ lesson, state, dispatch, onBack, quiz, carteInitiale, done, onFinish, onJouerMorceau }) {
  const C = useC();
  const { renderDiagramBlock: rendreDiagramme, FretboardLesson } = useRenderers();
  // Le manche interactif n'est pas un diagramme de diagrams.jsx : il a son
  // propre composant (Fretboard.jsx), comme dans les leçons article.
  const renderDiagramBlock = useCallback((bloc, cle) => (
    bloc?.type === "fretboard_interactive"
      ? (FretboardLesson ? <FretboardLesson key={cle} block={bloc} /> : null)
      : rendreDiagramme?.(bloc, cle)
  ), [rendreDiagramme, FretboardLesson]);
  const quizParId = useMemo(() => new Map((quiz || []).map(q => [q.id, q])), [quiz]);
  // Une question liée au quiz qu'on ne sait pas résoudre (quiz non fourni)
  // est retirée plutôt qu'affichée vide.
  const cartes = useMemo(
    () => (lesson.cartes || []).filter(c => c.type !== "question" || resoudreQuestion(c, quizParId)),
    [lesson.cartes, quizParId],
  );
  const n = cartes.length;

  const [index, setIndex] = useState(() => (
    carteInitiale != null ? bornerIndex(carteInitiale, n) : done ? 0 : lireReprise(stockage(), lesson.id, n)
  ));
  const [sens, setSens] = useState(0);
  const [reponses, setReponses] = useState({});   // index de carte → choix
  const [bilan, setBilan] = useState(false);
  const titreRef = useRef(null);
  const racineRef = useRef(null);
  const carteRef = useRef(null);
  const toucher = useRef(null);
  const reduit = useReducedMotion();
  const montage = useRef(true);

  const carte = cartes[index];
  const derniere = estDerniere(index, n);
  const prog = progressionCartes(index, n);

  // Changement de carte : mémoriser, couper le son, remonter, focus au titre.
  useEffect(() => {
    if (!done) ecrireReprise(stockage(), lesson.id, index);
    if (montage.current) { montage.current = false; return; }
    try { stopAll(); } catch { /* jamais bloquant */ }
    window.scrollTo({ top: 0 });
    titreRef.current?.focus({ preventScroll: true });
  }, [index, bilan, done, lesson.id]);

  const aller = useCallback((i) => {
    const cible = bornerIndex(i, n);
    if (cible === index) return;
    const avance = cible > index;
    jouerSon(avance ? "clic" : "retour");
    vibrer(6);
    if (avance && !reduit) faireSortir(carteRef.current, -window.scrollY);
    setSens(cible > index ? 1 : -1);
    setIndex(cible);
  }, [index, n, reduit]);

  // La carte est réutilisée d'un geste à l'autre : on efface la trace du doigt.
  useLayoutEffect(() => {
    const el = carteRef.current;
    if (el) { el.style.translate = ""; el.style.rotate = ""; }
  }, [index]);

  const continuer = () => {
    if (!derniere) return aller(index + 1);
    if (done && !bilan) return onBack();
    onFinish?.();
    effacerReprise(stockage(), lesson.id);
    setBilan(true);
  };

  // Flèches du clavier (jamais pour terminer la leçon : seulement naviguer).
  useEffect(() => {
    if (bilan) return undefined;
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "ArrowRight" && !derniere) { e.preventDefault(); aller(index + 1); }
      else if (e.key === "ArrowLeft" && index > 0) { e.preventDefault(); aller(index - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aller, index, derniere, bilan]);

  const debutToucher = (e) => {
    const p = e.touches?.[0];
    if (!p || e.touches.length > 1 || dansZoneDefilante(e.target, racineRef.current)) { toucher.current = null; return; }
    toucher.current = { x: p.clientX, y: p.clientY, axe: null };
  };
  // La carte suit le doigt ; elle résiste quand il n'y a rien de ce côté.
  const suivreToucher = (e) => {
    const d = toucher.current, p = e.touches?.[0], el = carteRef.current;
    if (!d || !p || !el || reduit) return;
    const dx = p.clientX - d.x, dy = p.clientY - d.y;
    if (!d.axe && Math.hypot(dx, dy) > 10) d.axe = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : "y";
    if (d.axe !== "x") return;
    const libre = dx < 0 ? !derniere : index > 0;
    const x = libre ? dx : dx * 0.18;
    el.style.translate = `${x}px 0px`;
    el.style.rotate = `${(x / 45).toFixed(2)}deg`;
  };
  const relacher = () => {
    const el = carteRef.current;
    if (!el?.style.translate) return;
    const de = { translate: el.style.translate, rotate: el.style.rotate };
    el.style.translate = ""; el.style.rotate = "";
    el.animate?.([de, { translate: "0px 0px", rotate: "0deg" }], { duration: 420, easing: "cubic-bezier(.34,1.56,.64,1)" });
  };
  const finToucher = (e) => {
    const d = toucher.current; toucher.current = null;
    const p = e.changedTouches?.[0];
    if (!d || !p) return relacher();
    const dir = directionBalayage(p.clientX - d.x, p.clientY - d.y);
    if (dir === "suivante" && !derniere) aller(index + 1);
    else if (dir === "precedente" && index > 0) aller(index - 1);
    else relacher();
  };

  const choisir = (i, question) => {
    if (reponses[index] !== undefined) return;
    const ev = evaluerReponse(question, i);
    // Bonnes réponses d'affilée jusqu'ici : le son monte d'un cran à chacune.
    let serie = 1;
    for (let k = index - 1; k >= 0; k--) {
      if (reponses[k] === undefined) continue;
      if (reponses[k] !== resoudreQuestion(cartes[k], quizParId)?.a) break;
      serie++;
    }
    setReponses(r => ({ ...r, [index]: i }));
    jouerSon(ev.correct ? "juste" : "faux", { serie });
    try { navigator.vibrate?.(ev.correct ? 12 : [10, 40, 10]); } catch { /* non supporté */ }
    const action = actionRevision(question, ev.correct, state?.reviewHistory, todayStr());
    if (action) dispatch?.(action);
  };

  const nbQuiz = (lesson.quiz || []).length;

  // Depuis la carte Récap (la dernière), partir jouer le morceau termine la
  // leçon : on ne perd pas sa complétion en sautant le bouton « Terminer ».
  const jouerMorceau = onJouerMorceau ? (id) => {
    if (!done) { onFinish?.(); effacerReprise(stockage(), lesson.id); }
    onJouerMorceau(id);
  } : null;

  // ── Bilan (après « Terminer la leçon ») ──────────────────────────────────
  if (bilan) {
    const questions = cartes.map((c, i) => [c, i]).filter(([c]) => c.type === "question");
    const bonnes = questions.filter(([c, i]) => reponses[i] !== undefined && reponses[i] === resoudreQuestion(c, quizParId)?.a).length;
    const semaine = etatSemaine(state);
    return (
      <div ref={racineRef}>
        <ResultScreen
          confetti pose="celebrate" anim="cheer" gropiSize={168}
          title={<h2 ref={titreRef} tabIndex={-1} style={{ margin: 0, font: "inherit", letterSpacing: "inherit" }}>Leçon complétée !</h2>}
          subtitle={nbQuiz > 0 ? `Ses ${nbQuiz} question${nbQuiz > 1 ? "s" : ""} de quiz reviendront dans ta révision, au bon moment.` : undefined}
          stats={[
            { value: 30, prefix: "+", label: "XP", tone: "primary" },
            ...(questions.length > 0
              ? [{ value: bonnes, label: `juste${bonnes > 1 ? "s" : ""} sur ${questions.length}`, tone: "green" }]
              : []),
            ...(serieVisible(state) && semaine.faits > 0
              ? [{ value: semaine.faits, label: `jour${semaine.faits > 1 ? "s" : ""} ${semaine.faits > semaine.objectif ? "cette semaine" : `sur ${semaine.objectif}`}`, tone: "amber" }]
              : []),
          ]}
          actions={<>
            <Button tone="green" size="lg" full onClick={onBack}>Retour au parcours</Button>
            <Button variant="ghost" tone="green" onClick={() => { setBilan(false); setSens(-1); setIndex(0); }}>Revoir les cartes</Button>
          </>}
        >
          <MorceauxLies lessonId={lesson.id} onJouer={jouerMorceau} />
        </ResultScreen>
      </div>
    );
  }

  if (!carte) return null;
  const entete = ENTETE[carte.type];
  const ton = toneOf(C, entete.teinte);
  const question = carte.type === "question" ? resoudreQuestion(carte, quizParId) : null;
  const repondue = reponses[index] !== undefined;
  // Question pas encore jouée : le bouton principal devient un discret « Passer ».
  const passer = carte.type === "question" && !repondue;
  const titreCarte = carte.type === "question" ? question.q
    : carte.type === "recap" ? "Ce que tu retiens"
    : carte.titre || (carte.type === "a-toi" ? "À toi de jouer" : "");

  return (
    <EcranColore ref={racineRef} tone={entete.teinte} style={{ padding: "14px 20px 0", display: "flex", flexDirection: "column", minHeight: "calc(100dvh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))" }}
      onTouchStart={debutToucher} onTouchMove={suivreToucher} onTouchEnd={finToucher}
      onTouchCancel={() => { toucher.current = null; relacher(); }}>
      {/* En-tête : retour au parcours, une étape par carte (à la couleur de
          son type), titre de la leçon. */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <IconButton icon="x" label="Retour au parcours" variant="ghost" onClick={onBack} size={44} iconSize={22} style={{ marginLeft: -10, color: C.text }} />
        <Etapes numero={prog.numero} nom="Carte"
          etapes={cartes.map((c, i) => ({ tone: teinteDe(c), etat: i < index ? "faite" : i === index ? "ici" : "reste" }))} />
        <span aria-hidden="true" style={{ fontSize: T.small, fontWeight: 800, color: C.text, fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>{prog.libelle}</span>
      </div>
      <div style={{ marginTop: 6, fontSize: T.small, fontWeight: 700, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lesson.title}</div>

      {/* La carte, posée sur la pile de celles qui restent. */}
      <div className="gr-pile" data-reste={Math.min(2, n - 1 - index)} style={{ marginTop: 12 }}>
      <Card as="section" key={index} ref={carteRef} aria-roledescription="carte" aria-label={`Carte ${prog.numero} sur ${prog.total}`}
        className={`gr-carte gr-stagger ${sens > 0 ? "gr-monte" : sens < 0 ? "gr-revient" : ""}`}
        pad="20px 18px 22px"
        style={{ minHeight: "54vh", display: "flex", flexDirection: "column", gap: 16, borderColor: ton.b, borderRadius: "var(--gr-r-carte)",
          background: `linear-gradient(${ton.l}, ${C.surface} 150px)` }}>
        <Tag solid tone={entete.teinte} icon={entete.icone} style={{ alignSelf: "flex-start", padding: "6px 13px", gap: 6, fontSize: 12, fontWeight: 800 }}>
          {entete.libelle}
        </Tag>
        <h2 ref={titreRef} tabIndex={-1}
          style={{ margin: 0, fontSize: carte.type === "question" ? T.h2 : T.h1, fontWeight: 800, lineHeight: 1.2, letterSpacing: "-.6px", textWrap: "balance", color: C.text }}>
          {titreCarte}
        </h2>

        {carte.type === "idee" && (
          <>
            {paragraphes(carte).map((p, i) => <p key={i} style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: C.text }}>{p}</p>)}
            {carte.bloc && renderDiagramBlock?.(carte.bloc, "bloc")}
          </>
        )}

        {carte.type === "question" && (
          <QuestionCarte question={question} choix={reponses[index]} onChoisir={(i) => choisir(i, question)} />
        )}

        {carte.type === "a-toi" && <AToiCarte carte={carte} renderDiagramBlock={renderDiagramBlock} />}

        {carte.type === "recap" && (
          <>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {carte.points.map((p, i) => (
                <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }}><Ti name="circle-check-filled" size={20} color={C.green} /></span>
                  <span style={{ fontSize: 16, lineHeight: 1.55, color: C.text }}>{p}</span>
                </li>
              ))}
            </ul>
            {lesson.gropiTip && <GropiCoach variant="tip" eyebrow="Le conseil de Tó">{lesson.gropiTip}</GropiCoach>}
            <MorceauxLies lessonId={lesson.id} onJouer={jouerMorceau} />
            {nbQuiz > 0 && (
              <p style={{ margin: 0, fontSize: T.small, color: C.text2, display: "flex", gap: 8, alignItems: "center" }}>
                <Ti name="notebook" size={16} color={C.primaryInk} />
                {nbQuiz} question{nbQuiz > 1 ? "s" : ""} de quiz rejoindront ta révision.
              </p>
            )}
          </>
        )}
      </Card>
      </div>

      {index === 0 && !done && (
        <p style={{ margin: "18px 0 0", fontSize: 12, color: C.text3, textAlign: "center" }}>
          Une idée par carte. Balaie l'écran ou utilise les boutons pour avancer.
        </p>
      )}

      {/* Carte courte : les boutons restent en bas de l'écran, à la même place. */}
      <div style={{ flex: 1 }} />

      {/* Navigation : toujours sous le pouce, même sur une carte longue. Le
          clic et le minuteur aussi : on les lance guitare en main. */}
      <ActionsBas haut={carte.type === "a-toi" && (carte.bpm || carte.minuteur) ? <Lanceurs key={index} carte={carte} /> : null}>
        {index > 0 && (
          <IconButton icon="chevron-left" label="Carte précédente" size={56} iconSize={24} onClick={() => aller(index - 1)} style={{ borderRadius: R.lg }} />
        )}
        <Button key={passer ? "passer" : "suite"} size="lg" onClick={continuer} className={repondue ? "gr-bump" : undefined}
          style={{ flex: 1, minHeight: 56, borderRadius: R.lg }}
          variant={passer ? "secondary" : "primary"}
          tone={!passer && derniere && done ? "green" : "primary"}
          iconRight={derniere ? undefined : "chevron-right"}>
          {libelleContinuer(carte, { repondue, derniere, terminee: done })}
        </Button>
      </ActionsBas>
    </EcranColore>
  );
}

// ── Carte question : retour immédiat, jamais bloquant ─────────────────────
function QuestionCarte({ question, choix, onChoisir }) {
  const C = useC();
  const repondue = choix !== undefined;
  const ev = repondue ? evaluerReponse(question, choix) : null;
  // L'explication arrive sous les réponses : on la remonte au-dessus des
  // boutons si elle dépasse (jamais en revenant sur une question déjà jouée).
  const retourRef = useRef(null);
  const reduit = useReducedMotion();
  const onglets = useHauteurOnglets();
  const dejaJouee = useRef(repondue);
  // Question d'oreille : on écoute d'abord, on choisit ensuite. Sans son, le
  // bouton « Passer » reste disponible.
  const lecteur = useLecteurDiagramme();
  const [ecoutee, setEcoutee] = useState(false);
  const attend = !!question.audio && !ecoutee && !repondue;
  const joue = lecteur.etat !== "repos";
  const ecouter = () => {
    lecteur.basculer("question", ({ onDone }) => playSequence(sequenceEcoute(question.audio), { onDone }));
    setEcoutee(true);
  };
  useEffect(() => {
    if (!repondue || dejaJouee.current) return undefined;
    dejaJouee.current = true;
    return defilerJusqua(retourRef.current, onglets + 104, { doux: !reduit });
  }, [repondue, reduit, onglets]);
  return (
    <>
      {question.audio && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <Button size="lg" full tone="purple" variant={ecoutee || repondue ? "secondary" : "primary"} onClick={ecouter}
            icon={joue ? "player-stop-filled" : "volume"}>
            {lecteur.etat === "chargement" ? "Chargement du son…" : joue ? "Arrêter" : ecoutee || repondue ? "Réécouter" : "Écouter"}
          </Button>
          {!repondue && (
            <span style={{ fontSize: T.small, color: C.text2, textAlign: "center" }}>
              {attend ? "Écoute d'abord, puis choisis. Pas de son ? Passe." : "Réécoute autant que tu veux."}
            </span>
          )}
        </div>
      )}
      {question.manche && <ReponseManche question={question} repondu={repondue} basLibre={92} onRepondre={onChoisir} />}
      {!question.manche && <div role="group" aria-label="Choix de réponse" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {question.o.map((o, i) => {
          const bonne = i === question.a, choisie = i === choix;
          const etat = !repondue ? "idle" : bonne ? "correct" : choisie ? "wrong" : "muted";
          return (
            <AnswerOption key={i} etat={etat} marker={String.fromCharCode(65 + i)} locked={repondue}
              disabled={attend} style={attend ? { opacity: .5 } : undefined}
              aria-pressed={choisie} onClick={() => onChoisir(i)}>
              {o}
            </AnswerOption>
          );
        })}
      </div>}
      {/* Zone d'annonce toujours présente : le retour y est lu dès qu'il arrive. */}
      <div ref={retourRef} role="status" aria-live="polite">
        {ev && (
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
            <Gropi pose={ev.pose} size={54} anim="cheer" />
            <Feedback correct={ev.correct} title={ev.titre} style={{ flex: 1, minWidth: 0 }}>{ev.message}</Feedback>
          </div>
        )}
      </div>
    </>
  );
}

// ── Carte « À toi de jouer » : consigne et diagramme ─────────────────────
function AToiCarte({ carte, renderDiagramBlock }) {
  const C = useC();
  return (
    <>
      <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: C.text }}>{carte.consigne}</p>
      {carte.bloc && renderDiagramBlock?.(carte.bloc, "bloc")}
    </>
  );
}

// ── Clic et minuteur : côte à côte, juste au-dessus de « C'est fait » ────
function Lanceurs({ carte }) {
  const seul = !carte.bpm || !carte.minuteur;
  return (
    <div style={{ display: "flex", gap: 10 }}>
      {carte.bpm && <Clic bpm={carte.bpm} seul={seul} />}
      {carte.minuteur && <Minuteur secondes={carte.minuteur} seul={seul} />}
    </div>
  );
}

const STYLE_LANCEUR = { flex: 1, minWidth: 0, minHeight: 52, padding: "0 10px", borderRadius: R.lg, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };

function Clic({ bpm, seul }) {
  const C = useC();
  const [actif, setActif] = useState(false);
  const [temps, setTemps] = useState(-1);
  const arret = useRef(null);
  const jeton = useRef(0);

  const couper = useCallback(() => {
    jeton.current++;
    const a = arret.current; arret.current = null;
    if (a) a();
    setActif(false); setTemps(-1);
  }, []);
  useEffect(() => () => { jeton.current++; arret.current?.(); arret.current = null; }, []);

  const basculer = async () => {
    if (actif) return couper();
    const moi = ++jeton.current;
    setActif(true);
    const stop = await demarrerClic(bpm, { onTemps: setTemps });
    // Arrêté (ou carte quittée) pendant le chargement de l'audio.
    if (moi !== jeton.current) { stop(); return; }
    arret.current = stop;
  };

  return (
    <Button onClick={basculer} aria-pressed={actif} aria-label={`Clic à ${bpm} BPM`}
      variant={actif ? "soft" : "secondary"} tone="green" icon={actif ? "player-stop-filled" : "metronome"} style={STYLE_LANCEUR}>
      {actif ? (
        <span aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {[0, 1, 2, 3].map(b => (
            <span key={b} style={{ width: b === 0 ? 14 : 11, height: b === 0 ? 14 : 11, borderRadius: "50%", background: temps === b ? (b === 0 ? C.primary : C.amber) : C.borderStrong, transition: "background-color var(--gr-dur-press) ease" }} />
          ))}
        </span>
      ) : seul ? `Lancer le clic · ${bpm} BPM` : `Clic · ${bpm} BPM`}
    </Button>
  );
}

const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function Minuteur({ secondes, seul }) {
  const [reste, setReste] = useState(secondes);
  const [etat, setEtat] = useState("pret");   // pret · en-cours · fini
  const fin = useRef(0);

  useEffect(() => {
    if (etat !== "en-cours") return undefined;
    const id = setInterval(() => {
      const r = Math.max(0, Math.ceil((fin.current - Date.now()) / 1000));
      setReste(r);
      if (r === 0) {
        setEtat("fini");
        try { navigator.vibrate?.([200, 80, 200]); } catch { /* non supporté */ }
      }
    }, 200);
    return () => clearInterval(id);
  }, [etat]);

  const lancer = () => { fin.current = Date.now() + secondes * 1000; setReste(secondes); setEtat("en-cours"); };
  const libelle = secondes === 60 ? "la minute" : secondes % 60 === 0 ? `les ${secondes / 60} minutes` : `les ${secondes} secondes`;

  const enCours = etat === "en-cours", fini = etat === "fini";
  return (
    <>
      <Button onClick={enCours ? () => { setEtat("pret"); setReste(secondes); } : lancer}
        aria-label={enCours ? `Arrêter le minuteur, reste ${mmss(reste)}` : fini ? "Temps écoulé, recommencer" : `Lancer ${libelle}`}
        variant={enCours || fini ? "soft" : "secondary"} tone="green" className={fini ? "gr-bump" : undefined}
        icon={enCours ? "player-stop-filled" : fini ? "refresh" : "clock"} style={STYLE_LANCEUR}>
        <span style={enCours ? { fontSize: T.h2, lineHeight: 1 } : undefined}>
          {enCours ? mmss(reste) : fini ? "Refaire" : seul ? `Lancer ${libelle}` : `Lancer ${mmss(secondes)}`}
        </span>
      </Button>
      {/* Fin annoncée au-dessus des boutons, sans pousser la carte. */}
      <div role="status" aria-live="polite" className="gr-fin-minuteur">
        {fini && <span className="gr-in-pop">Temps écoulé ! Note ton score, tu le battras demain.</span>}
      </div>
    </>
  );
}
