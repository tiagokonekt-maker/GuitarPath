// Tocaí — fretboard/ReponseManche.jsx
// Répondre à une question en touchant la case sur le manche. Remplace la
// liste de choix quand la question porte `manche` (voir store/reponseManche.js).
// Deux gestes : on touche, on peut corriger, puis on valide — viser une case
// au doigt n'est pas sûr du premier coup, et une faute de visée n'est pas une
// faute de manche.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useC } from "../design/ThemeContext.jsx";
import { T, R } from "../design/tokens.js";
import { useReducedMotion } from "../design/hooks.js";
import { defilerJusqua } from "../design/mouvement.js";
import { useHauteurOnglets } from "../design/onglets.js";
import { Button } from "../design/ui.jsx";
import { FretGrid } from "./FretGrid.jsx";
import { noteToFr } from "../fretboardUtils.js";
import { playNote } from "../audioEngine.js";
import { RATE, contient, fenetreManche, jugerManche, memeCase, midiCase, nbATrouver, toneCase } from "../store/reponseManche.js";

const LABEL = 22, VIDE = 30, MIN = 33, CONFORT = 42, LARGE = 50;

/** Largeur des cases : elles remplissent la place ; sinon le manche défile. */
function largeurCase(dispo, nb, avecVide) {
  const place = (dispo - LABEL - (avecVide ? VIDE : 0) - 2) / nb;
  return place >= MIN ? Math.min(LARGE, Math.floor(place)) : CONFORT;
}

function Pastille({ couleur, bord, texte, anim, children }) {
  return (
    <div className={anim} style={{
      width: 28, height: 28, borderRadius: "50%", boxSizing: "border-box",
      background: couleur, border: `2px solid ${bord}`, color: texte,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 10, fontWeight: 800, letterSpacing: "-.02em", userSelect: "none",
    }}>{children}</div>
  );
}

/**
 * @param question     question portant `manche`
 * @param repondu      la réponse est donnée : le manche montre la correction
 * @param attend       question à écouter pas encore écoutée : rien à toucher
 * @param basLibre     hauteur à garder sous « Valider » (barre d'actions de l'écran)
 * @param onRepondre   (index) => void — `question.a` si c'est juste, RATE sinon
 */
export function ReponseManche({ question, repondu = false, attend = false, basLibre = 16, onRepondre }) {
  const C = useC();
  const manche = question.manche;
  const [touchees, setTouchees] = useState([]);
  const zoneRef = useRef(null);
  const [dispo, setDispo] = useState(320);
  useLayoutEffect(() => {
    const el = zoneRef.current;
    if (!el) return undefined;
    const mesurer = () => setDispo(el.clientWidth - 12);
    mesurer();
    if (typeof ResizeObserver === "undefined") return undefined;
    const obs = new ResizeObserver(mesurer);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const [min, max] = fenetreManche(manche);
  const avecVide = min === 0;
  const frets = Array.from({ length: max - Math.max(1, min) + 1 }, (_, i) => Math.max(1, min) + i);
  const cellW = largeurCase(dispo, frets.length, avecVide);
  const defile = LABEL + (avecVide ? VIDE : 0) + cellW * frets.length > dispo + 1;

  const nb = nbATrouver(manche);
  const phrase = !!manche.suite;
  const pretes = touchees.length === nb;
  const actif = !repondu && !attend;
  const reponse = manche.suite || manche.cibles;
  // Sur un petit écran, « Valider » est sous la barre du bas : il remonte dès
  // que la réponse est prête.
  const validerRef = useRef(null);
  const reduit = useReducedMotion();
  const onglets = useHauteurOnglets();
  useEffect(() => {
    if (!pretes || repondu) return undefined;
    return defilerJusqua(validerRef.current, onglets + basLibre, { doux: !reduit });
  }, [pretes, repondu, reduit, onglets, basLibre]);
  const nomDe = (p) => manche.noms?.[midiCase(p) % 12] ?? noteToFr(toneCase(p).replace(/\d/, ""));

  const toucher = (corde, cas) => {
    const p = [corde, cas];
    if (!actif || (manche.choix && !contient(manche.choix, p))) return;
    // À l'oreille, la case touchée sonne : on compare avec ce qu'on a entendu.
    // Ailleurs elle reste muette, personne n'a demandé de son.
    if (question.audio) playNote(toneCase(p));
    if (phrase) setTouchees(t => (t.length < nb ? [...t, p] : t));
    else setTouchees(t => (t[0] && memeCase(t[0], p) ? [] : [p]));
  };

  const plein = (ton, contenu, anim) => (
    <Pastille couleur={C[ton]} bord={C[`${ton}D`]} texte={C.onPrimaryBtn} anim={anim}>{contenu}</Pastille>
  );
  const rendre = (corde, cas) => {
    const p = [corde, cas];
    const rangs = touchees.map((t, i) => (memeCase(t, p) ? i + 1 : 0)).filter(Boolean);
    const juste = contient(reponse, p);
    if (repondu) {
      // La phrase se lit par ses rangs : une note juste mais au mauvais moment
      // reste une erreur, montrée à côté du bon ordre dans l'explication.
      const bien = phrase ? rangs.length > 0 && rangs.every(r => midiCase(manche.suite[r - 1]) === midiCase(p)) : juste;
      if (rangs.length) return plein(bien ? "green" : "coral", nomDe(p), bien ? "gr-bump" : "gr-shake");
      if (contient(manche.depart, p)) return plein("amber", nomDe(p));
      if (juste) return <Pastille couleur={C.surface} bord={C.green} texte={C.greenD} anim="gr-in-pop">{nomDe(p)}</Pastille>;
      return null;
    }
    if (rangs.length) return plein("primary", phrase ? rangs.join("·") : "", "gr-in-pop");
    if (contient(manche.depart, p)) return plein("amber", nomDe(p));
    if (contient(manche.choix, p)) return <Pastille couleur={C.surface} bord={C.text3} texte={C.text} />;
    return null;
  };

  const consigne = phrase ? (pretes ? "C'est la phrase que tu as entendue ?" : `Touche la note ${touchees.length + 1} sur ${nb}.`)
    : pretes ? "Valide, ou touche une autre case."
    : defile ? "Fais glisser le manche, puis touche la case." : "Touche la case.";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div ref={zoneRef} style={{
        margin: "0 -10px", padding: "8px 6px 6px", overflowX: "auto", WebkitOverflowScrolling: "touch",
        background: C.surface2, border: `1px solid ${C.border}`, borderRadius: R.lg, opacity: attend ? .55 : 1,
      }}>
        <div style={{ width: "fit-content", margin: "0 auto" }}>
          <FretGrid
            frets={frets} showOpen={avecVide} sillet={frets[0] === 1}
            cellW={cellW} cellH={40} openW={VIDE} labelW={LABEL} variant="dense"
            renderCell={rendre} interactive={actif} onCellClick={toucher}
            isCellSelected={(s, f) => contient(touchees, [s, f])}
            // Le nom de la note donnerait la réponse : seule la case est lue.
            nomNote={() => ""}
            ariaLabel={actif ? `Manche, cases ${min} à ${max} : ${question.q}` : attend ? "Manche : écoute d'abord" : `Manche, correction affichée. ${phrase ? "La phrase" : "Bonne réponse"} : ${reponse.map(([s, f]) => `corde ${s}, ${f ? `case ${f}` : "à vide"}`).join(" ; ")}`}
          />
        </div>
      </div>
      {!repondu && (
        <>
          {!attend && <span role="status" style={{ fontSize: T.small, color: C.text2, textAlign: "center" }}>{consigne}</span>}
          <div ref={validerRef} style={{ display: "flex", gap: 8 }}>
            {phrase && touchees.length > 0 && (
              <Button variant="secondary" size="lg" aria-label="Effacer la dernière note" onClick={() => setTouchees(t => t.slice(0, -1))}>Effacer</Button>
            )}
            <Button size="lg" disabled={!pretes || !actif} style={{ flex: 1 }}
              onClick={() => onRepondre?.(jugerManche(manche, touchees) ? question.a : RATE)}>
              Valider
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
