// Tocaí — screens/MotDeTo.jsx
// Le conseil ou l'anecdote du jour de Tourinho (onglet Pratique).
// pickTip est pur ; c'est GROPI_TIP_VU qui fige le choix pour la journée
// (state.gropiJour) et l'ajoute à l'historique.
import { useEffect, useMemo } from "react";
import { T } from "../design/tokens.js";
import { useC } from "../design/ThemeContext.jsx";
import { Gropi } from "../design/Gropi.jsx";
import { Button, Card, Eyebrow } from "../design/ui.jsx";
import { pickTip, contexteGropi } from "../store/gropiTips.js";
import { getReviewStats } from "../store/reviewEngine.js";
import { todayStr } from "../store/state.js";

export function MotDeTo({ state, dispatch, content, path }) {
  const C = useC();
  const jour = todayStr();
  const toReview = useMemo(
    () => getReviewStats(content.quiz || [], state.reviewHistory, state.completedLessons).toReview,
    [content.quiz, state.reviewHistory, state.completedLessons],
  );
  // Contexte = la prochaine leçon : Tourinho parle de ce qu'on travaille.
  const ctx = useMemo(() => contexteGropi(path, state, { toReview, jour }), [path, state, toReview, jour]);
  const tip = useMemo(() => pickTip(state, ctx), [state, ctx]);
  useEffect(() => {
    if (tip.id === "defaut") return;
    if (state.gropiJour?.date === jour && state.gropiJour?.id === tip.id) return;
    dispatch({ type: "GROPI_TIP_VU", id: tip.id, jour });
  }, [tip.id, jour, state.gropiJour, dispatch]);
  const autre = () => {
    const suivant = pickTip(state, { ...ctx, nouveau: true });
    if (suivant.id !== "defaut") dispatch({ type: "GROPI_TIP_VU", id: suivant.id, jour });
  };

  return (
    <Card as="section" aria-label="Le mot de Tourinho" pad={14} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      {/* `key` relance l'apparition quand on demande un autre conseil. */}
      <Gropi key={tip.id} pose={tip.pose} size={52} anim="pop" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <Eyebrow style={{ marginBottom: 3 }}>{tip.label}</Eyebrow>
        <p style={{ margin: 0, fontSize: T.small, lineHeight: 1.5, fontWeight: 500, color: C.text }}>{tip.text}</p>
        <Button variant="ghost" size="sm" icon="refresh" onClick={autre} style={{ padding: 0, marginTop: 2 }}>Un autre conseil</Button>
      </div>
    </Card>
  );
}
