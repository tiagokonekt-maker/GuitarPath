// Tocaí — screens/UnitCheckScreen.jsx
// Vérification de fin d'unité : un mini-quiz pioché dans les questions déjà
// associées aux leçons de l'unité (aucun contenu nouveau à créer, aucune
// note dupliquée). Tentatives illimitées. Sous le seuil, on propose de
// revoir les leçons concernées plutôt que de juste "recommencer".
//
// Différence volontaire avec QuizScreen : pas d'XP par question ici (ce
// n'est pas une session de quiz normale, c'est un contrôle d'accès) — les
// questions ratées rejoignent quand même wrongQuiz pour la révision espacée.
//
// « Je connais déjà » : le même écran sert à valider l'unité SANS avoir fait
// ses leçons (`direct`). Seuil plus haut, questions réparties sur toutes les
// leçons, et un échec ne laisse aucune trace : il oriente vers les leçons.
import { useState, useRef } from "react";
import { useC } from "../design/ThemeContext.jsx";
import { Gropi } from "../design/Gropi.jsx";
import { Embleme } from "../design/Sticker.jsx";
import { POSE_ROLE } from "../design/gropiPoses.js";
import {
  ActionsBas, AnswerOption, Button, CarteQuestion, EcranColore, Eyebrow, Feedback, ListGroup, ListRow,
  ResultScreen, SessionBar,
} from "../design/ui.jsx";
import { etapesReponses, useReponses, vibrer } from "../design/hooks.js";
import { useCarteVolante } from "../design/mouvement.js";
import { jouerSon } from "../design/sons.js";
import { teinteModule } from "../design/tokens.js";
import { UNIT_CHECK_PASS_PCT, UNIT_CHECK_DIRECT_PCT, bonnesReponsesRequises } from "../store/pathEngine.js";
// Logique de composition de l'échantillon : voir store/unitCheckSampler.js.
// Extraite dans un module pur pour deux raisons — elle n'a rien de
// spécifique à React, et ça la rend testable par `node --test`, qui ne sait
// pas analyser un fichier .jsx.
import { buildSample, melangerOptions } from "../store/unitCheckSampler.js";
import { ReponseManche } from "../fretboard/ReponseManche.jsx";

const REPERES = ["A", "B", "C", "D"];

export function UnitCheckScreen({ unit, content, dispatch, onDone, state }) {
  const C = useC();
  const completedLessons = state?.completedLessons ?? {};
  const direct = !unit.lessonsComplete;
  const seuil = direct ? UNIT_CHECK_DIRECT_PCT : UNIT_CHECK_PASS_PCT;
  // Les questions de la tentative précédente, pour la rotation. Une ref et
  // non un état : les modifier ne doit pas provoquer de rendu.
  const derniereTentative = useRef([]);
  const [questions, setQuestions] = useState(() =>
    buildSample(unit, content, completedLessons, [], { direct }).map(melangerOptions));
  const [idx, setIdx] = useState(0);
  const [sel, setSel] = useState(null);
  const [score, setScore] = useState(0);
  const [wrongIds, setWrongIds] = useState([]);
  const [finished, setFinished] = useState(false);
  const [serie, repondre] = useReponses();
  const { carteRef, sortir } = useCarteVolante(idx);

  // Cas défensif : unité sans aucun quiz associé — on valide directement
  // plutôt que de bloquer quelqu'un sur un écran vide.
  if (questions.length === 0) {
    dispatch({ type: "SUBMIT_UNIT_CHECK", unitId: unit.id, pct: 100, passPct: seuil, wrongIds: [] });
    onDone();
    return null;
  }

  const q = questions[idx];
  const answered = sel !== null;

  const choose = (i) => {
    if (answered) return;
    setSel(i);
    repondre(i === q.a);
    if (i === q.a) setScore(s => s + 1);
    else setWrongIds(w => [...w, q.id]);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      const pct = Math.round((score / questions.length) * 100);
      const valide = pct >= seuil;
      // En direct, on n'enregistre que la réussite : ces questions n'ont pas
      // été étudiées, les verser aux révisions n'aurait pas de sens.
      if (!direct || valide) {
        dispatch({ type: "SUBMIT_UNIT_CHECK", unitId: unit.id, pct, passPct: seuil, wrongIds: direct ? [] : wrongIds });
      }
      // Réussie ou non, une vérification menée au bout est une vraie pratique :
      // elle compte pour la série du jour, comme un quiz ou une révision.
      dispatch({ type: "MARK_STREAK" });
      // Unité validée : le retour haptique accompagne les confettis.
      if (valide) vibrer([12, 40, 18]);
      jouerSon(valide ? "fin" : "clic");
      setFinished(true);
    } else {
      jouerSon("clic"); sortir();
      setSel(null);
      setIdx(i => i + 1);
    }
  };

  const retry = () => {
    // Nouvel échantillon à chaque tentative, en écartant les questions qu'on
    // vient de poser. C'est tout l'intérêt : réessayer doit vérifier la
    // compréhension, pas la mémoire des corrections.
    derniereTentative.current = questions.map(q => q.id);
    setQuestions(buildSample(unit, content, completedLessons, derniereTentative.current, { direct }).map(melangerOptions));
    setIdx(0); setSel(null); setScore(0); setWrongIds([]); setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const passed = pct >= seuil;
    const requises = bonnesReponsesRequises(questions.length, seuil);
    const lessonsToReview = [...new Set(
      wrongIds.map(id => questions.find(qq => qq.id === id)?.lessonId).filter(Boolean)
    )].map(lid => unit.lessons.find(l => l.id === lid)).filter(Boolean);

    return (
      <div>
        <ResultScreen
          confetti={passed}
          pose={passed ? POSE_ROLE.reussite : POSE_ROLE.erreur} anim={passed ? "cheer" : "pop"} gropiSize={110}
          title={<h1 style={{ margin: 0, font: "inherit", letterSpacing: "inherit" }}>{passed ? "Unité validée !" : "Pas encore tout à fait"}</h1>}
          subtitle={passed
            ? direct
              ? "Tu connaissais déjà : la suite est ouverte. Les leçons restent là si tu veux y piocher, et le coffre s'ouvrira quand tu les auras toutes faites."
              : "Le coffre de cette unité est maintenant à toi."
            : direct
              ? `Il faut ${requises} bonnes réponses sur ${questions.length} pour passer cette unité sans faire ses leçons. Commence par celles ci-dessous, ça ira vite.`
              : `Il faut ${requises} bonnes réponses sur ${questions.length} pour valider l'unité. Tu peux réessayer, aucune limite de tentatives.`}
          stats={[{
            value: score, tone: passed ? "green" : "coral",
            label: `bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""} sur ${questions.length}`,
          }]}
          pct={pct} pctTone={passed ? "green" : "coral"}
          actions={passed ? (
            direct
              ? <Button size="lg" full iconRight="arrow-right" onClick={onDone}>Continuer le parcours</Button>
              : <Button size="lg" full icon="trophy" onClick={onDone}>Réclamer le coffre</Button>
          ) : (
            <>
              <Button size="lg" full onClick={onDone}>{direct ? "Faire les leçons" : "Revoir les leçons"}</Button>
              <Button size="lg" full variant="secondary" icon="refresh" onClick={retry}>Réessayer maintenant</Button>
            </>
          )}
        >
          {!passed && lessonsToReview.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Eyebrow tone="neutral" style={{ color: C.text2 }}>{direct ? "Les leçons à faire" : "À revoir en priorité"}</Eyebrow>
              <ListGroup>
                {lessonsToReview.map(l => (
                  <ListRow key={l.id} title={l.title} lead={<Embleme id={`module_${l.courseId}`} icon="book-2" tone="neutral" size={36} />} />
                ))}
              </ListGroup>
            </div>
          )}
        </ResultScreen>
      </div>
    );
  }

  const juste = sel === q.a;
  const ton = teinteModule(q.courseId);
  const resultatDe = (i) => i > idx || (i === idx && !answered) ? undefined : !wrongIds.includes(questions[i].id);
  return (
    <EcranColore tone={ton} className="gr-in-push" style={{ padding: "14px 20px 0", display: "flex", flexDirection: "column", gap: 12 }}>
      <SessionBar onClose={onDone} current={idx + 1} total={questions.length}
        etapes={etapesReponses(questions.length, idx, resultatDe, ton)} />

      <CarteQuestion cle={idx} carteRef={carteRef} tone={ton} reste={questions.length - 1 - idx} question={q.q}
        eyebrow={`${direct ? "Je connais déjà" : "Vérification"} · ${unit.title}`}>
        {q.manche && <ReponseManche key={idx} question={q} repondu={answered} onRepondre={choose} />}
        {!q.manche && <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {q.o.map((opt, i) => (
            <AnswerOption key={i} marker={REPERES[i]} locked={answered} onClick={() => choose(i)}
              etat={!answered ? "idle" : i === q.a ? "correct" : i === sel ? "wrong" : "muted"}>
              {opt}
            </AnswerOption>
          ))}
        </div>}
        {/* Réaction éclair de Tourinho, sans bloquer « Continuer ». */}
        {answered && (
          <Feedback correct={juste} remonter title={!juste ? "Pas tout à fait" : serie >= 3 ? `${serie} d'affilée !` : "Correct"}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>{q.exp}</div>
              <Gropi pose={juste ? POSE_ROLE.bonne : POSE_ROLE.erreur} size={48} anim="cheer" />
            </div>
          </Feedback>
        )}
      </CarteQuestion>

      {answered && (
        <ActionsBas>
          <Button size="lg" full className="gr-in-pop" tone={juste ? "green" : "primary"} iconRight="arrow-right" onClick={next} style={{ minHeight: 56 }}>
            {idx + 1 >= questions.length ? "Voir le résultat" : "Continuer"}
          </Button>
        </ActionsBas>
      )}
    </EcranColore>
  );
}
