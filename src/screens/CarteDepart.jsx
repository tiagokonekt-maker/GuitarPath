// Tocaí — screens/CarteDepart.jsx
// Le seul départ de l'accueil : une petite carte qui reste en haut du parcours
// et lance (ou reprend) la prochaine étape en un geste. Elle remplace la
// fenêtre de bienvenue, dont le bouton « Commencer » ne commençait rien.
import { useMemo } from "react";
import { T } from "../design/tokens.js";
import { useC } from "../design/ThemeContext.jsx";
import { Sticker } from "../design/Sticker.jsx";
import { Ti } from "../design/Ti.jsx";
import { Button, Card, Eyebrow } from "../design/ui.jsx";
import { lireReprise } from "../lecon/cartes.js";
import { texteDepart, revisionCourte } from "../store/depart.js";
import { itemsGeneres } from "../store/generateurs.js";
import { getReviewStats } from "../store/reviewEngine.js";
import { etatSemaine, serieVisible, texteSemaine } from "../store/serie.js";

/** Place à laisser au-dessus de ce qu'on cadre sur le chemin. */
export const HAUTEUR_DEPART = 132;

const stockage = () => { try { return window.localStorage; } catch { return null; } };

export function CarteDepart({ etape, state, quiz, tone, onLancer, onLecon, onReviser }) {
  const C = useC();
  const carte = etape?.type === "lesson" ? lireReprise(stockage(), etape.id, Infinity) : 0;
  const mots = texteDepart(etape, { carte, debutant: !Object.keys(state.completedLessons || {}).length });
  const revision = useMemo(
    () => revisionCourte(getReviewStats([...(quiz || []), ...itemsGeneres(state.completedLessons)], state.reviewHistory, state.completedLessons)),
    [quiz, state.reviewHistory, state.completedLessons],
  );
  const semaine = etatSemaine(state);
  const montrerSemaine = serieVisible(state) && semaine.faits > 0;
  const lien = etape?.suite ? { texte: "leçon suivante", faire: () => onLecon(etape.suite) }
    : revision && { texte: `${revision.minutes} min de révision`, faire: () => onReviser(revision.cible) };

  return (
    <Card as="section" aria-label="Par où commencer" tone={tone} pad="12px 14px" className="gr-depart">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Eyebrow tone={tone}>{mots.surtitre}</Eyebrow>
          <div className="gr-deux-lignes" style={{ marginTop: 2, fontSize: T.body, fontWeight: 800, lineHeight: 1.25, letterSpacing: "-.2px", color: C.text }}>{mots.titre}</div>
        </div>
        <Button icon={etape?.action ? undefined : "player-play"} onClick={onLancer} style={{ minHeight: 48, padding: "0 16px", flexShrink: 0 }}>{mots.bouton}</Button>
      </div>
      {(lien || montrerSemaine) && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 44, margin: "0 0 -8px" }}>
          {lien ? (
            <button type="button" className="gr-lien gr-focus" onClick={lien.faire} style={{ color: C.text2 }}>
              ou <b style={{ color: C.primaryInk }}>{lien.texte}</b>
            </button>
          ) : <span />}
          {montrerSemaine && (
            <span role="img" aria-label={`${texteSemaine(semaine)} cette semaine`} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: T.small, fontWeight: 700, color: C.text }}>
              <Sticker id="streak_3" size={22} deborde={2} repli={<Ti name="flame" size={17} color={C.primary} />} />
              {texteSemaine(semaine)}
            </span>
          )}
        </div>
      )}
    </Card>
  );
}
