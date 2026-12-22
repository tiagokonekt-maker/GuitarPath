// Tocaí — design/Serie.jsx
// La série de jours : la semaine en sept pastilles, la carte de Progrès et le
// moment où la flamme gagne un jour.
import { useEffect, useState } from "react";
import { R, T } from "./tokens.js";
import { useC } from "./ThemeContext.jsx";
import { toneOf, useReducedMotion, vibrer } from "./hooks.js";
import { jouerSon } from "./sons.js";
import { Sticker } from "./Sticker.jsx";
import { Ti } from "./Ti.jsx";
import { Button, Card, Confetti, Modal, ProgressBar, Tag } from "./ui.jsx";
import { todayStr, weekStr } from "../store/dates.js";
import { indexJour, joursDeLaSemaine } from "../store/seance.js";
import { messageSerie, prochainJalon } from "../store/serie.js";

const JOURS = ["L", "M", "M", "J", "V", "S", "D"];
const NOMS_JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const stickerSerie = (jours) => jours >= 30 ? "streak_30" : jours >= 7 ? "streak_7" : "streak_3";

/**
 * Les sept jours de la semaine en cours.
 *   flamme  un jour joué est une flamme (sinon une coche verte)
 *   allume  aujourd'hui s'allume après coup, avec un ressort
 */
export function SemaineJours({ state, flamme = false, allume = false, label }) {
  const C = useC();
  const faits = new Set(joursDeLaSemaine(state, weekStr()).map(indexJour));
  const auj = indexJour(todayStr());
  const plein = flamme ? C.amberL : C.green;
  return (
    <ul aria-label={label || "Jours de pratique cette semaine"} style={{ listStyle: "none", margin: 0, padding: 0, width: "100%", display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 6 }}>
      {JOURS.map((l, i) => {
        const fait = faits.has(i);
        return (
          <li key={i} aria-label={`${NOMS_JOURS[i]} : ${fait ? "pratiqué" : i === auj ? "aujourd'hui" : "pas de pratique"}`}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div className={!fait ? undefined : allume && i === auj ? "gr-allume" : "gr-in-pop gr-delay"} style={{
              "--d": i + 2,
              width: 34, height: 34, borderRadius: R.pill, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              background: fait ? plein : i === auj ? C.surface : C.surface2,
              border: fait && flamme ? `2px solid ${C.amberBorder}` : !fait && i === auj ? `2.5px solid ${C.primary}` : "none",
              boxShadow: fait ? `0 2px 0 ${flamme ? C.amberBorder : `color-mix(in srgb, ${C.green} 70%, #000)`}` : "none",
            }}>
              {fait && (flamme
                ? <Sticker id="streak_3" size={24} repli={<Ti name="flame" size={17} color={C.amberD} />} />
                : <Ti name="check" size={15} color={C.onPrimaryBtn} stroke={3} />)}
            </div>
            <div aria-hidden="true" style={{ fontSize: T.micro, fontWeight: i === auj ? 800 : 600, color: i === auj ? C.primaryD : C.text2 }}>{l}</div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Carte « série » de Progrès. `state.streak` est la série du JOUR (App la
 * passe déjà recalculée). La flamme n'est vive qu'une fois la journée jouée.
 */
export function SerieCarte({ state }) {
  const C = useC();
  const jours = state.streak || 0;
  const gels = state.streakFreezes || 0;
  const joue = jours > 0 && state.lastSessionDate === todayStr();
  const jalon = prochainJalon(state);
  const k = toneOf(C, "amber");
  return (
    <Card as="section" aria-labelledby="titre-serie" pad={16}
      style={{ display: "flex", flexDirection: "column", gap: 14, borderColor: k.b, background: `linear-gradient(${k.l}, ${C.surface} 150px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span aria-hidden="true" className={joue ? "gr-flame" : undefined} style={{ display: "flex" }}>
          <Sticker id={stickerSerie(jours)} size={68} style={joue ? undefined : { filter: `grayscale(${jours ? .55 : 1})`, opacity: jours ? .85 : .55 }}
            repli={<Ti name="flame" size={52} color={joue ? k.c : C.text3} />} />
        </span>
        <h2 id="titre-serie" style={{ margin: 0, flex: 1, minWidth: 0, color: k.d, lineHeight: 1 }}>
          <span style={{ display: "block", fontSize: 44, fontWeight: 800, letterSpacing: "-2px", fontVariantNumeric: "tabular-nums" }}>{jours}</span>
          <span style={{ display: "block", marginTop: 4, fontSize: T.small, fontWeight: 700, color: C.text }}>{jours > 1 ? "jours de série" : "jour de série"}</span>
        </h2>
        {gels > 0 && <Tag tone="blue" icon="snowflake">{pluriel(gels, "gel")}</Tag>}
      </div>
      <SemaineJours state={state} flamme />
      <p style={{ margin: 0, fontSize: T.small, fontWeight: 500, lineHeight: 1.5, color: C.text }}>{messageSerie(state)}</p>
      <div>
        <ProgressBar pct={jalon.pct} color={k.c} h={10} label={jalon.texte} />
        <div aria-hidden="true" style={{ marginTop: 6, fontSize: 12, fontWeight: 600, color: C.text2 }}>{jalon.texte}</div>
      </div>
    </Card>
  );
}

/** Première activité du jour : la flamme gagne un jour, sous les yeux. */
export function SerieFete({ moment, state, onClose }) {
  const C = useC();
  const reduit = useReducedMotion();
  const { avant, jours, gelUtilise, gelGagne } = moment;
  const [compte, setCompte] = useState(reduit ? jours : avant);
  useEffect(() => {
    const t = setTimeout(() => { setCompte(jours); jouerSon("serie"); vibrer([10, 50, 22]); }, reduit ? 0 : 650);
    return () => clearTimeout(t);
  }, [jours, reduit]);
  const k = toneOf(C, "amber");
  const change = compte === jours;
  const titre = jours === 1 ? (state.completedLessons && Object.keys(state.completedLessons).length > 1 ? "C'est reparti !" : "Première flamme !")
    : jours % 7 === 0 ? (jours === 7 ? "Une semaine entière !" : `${jours / 7} semaines entières !`)
    : "Un jour de plus !";
  return (
    <Modal label={`Série de ${pluriel(jours, "jour")}`} onClose={onClose} maxWidth={340}
      panelStyle={{ background: `linear-gradient(${k.l}, ${C.surface} 70%)`, overflowX: "hidden" }}>
      {change && jours % 7 === 0 && <Confetti count={30} origin={{ x: 50, y: 34 }} />}
      <div className="gr-scene" style={{ "--ton": k.c, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 14 }}>
        <div aria-hidden="true" className="gr-rayons" style={{ top: -110 }} />
        <span aria-hidden="true" className="gr-tada" style={{ display: "flex" }}>
          <span className={change ? "gr-flame" : undefined} style={{ display: "flex", transition: "filter .4s ease", filter: change ? "none" : "grayscale(.7)" }}>
            <Sticker id={stickerSerie(jours)} size={124} repli={<Ti name="flame" size={96} color={k.c} />} />
          </span>
        </span>
        <div style={{ color: k.d, lineHeight: 1, marginTop: -6 }}>
          <div key={compte} className={change && !reduit ? "gr-bump" : undefined}
            style={{ fontSize: 72, fontWeight: 800, letterSpacing: "-4px", fontVariantNumeric: "tabular-nums" }}>{compte}</div>
          <div style={{ fontSize: T.body, fontWeight: 700, color: C.text, marginTop: 4 }}>{jours > 1 ? "jours de série" : "jour de série"}</div>
        </div>
        <SemaineJours state={state} flamme allume />
        <div>
          <h2 style={{ margin: 0, fontSize: T.h2, fontWeight: 800, color: C.text, letterSpacing: "-.4px" }}>{titre}</h2>
          <p style={{ margin: "4px 0 0", fontSize: T.small, fontWeight: 500, lineHeight: 1.5, color: C.text }}>
            {gelUtilise ? "Un gel a couvert le jour manqué : ta série continue."
              : gelGagne ? "Tu gagnes un gel : il protégera ta série un jour où tu ne peux pas jouer."
              : prochainJalon(state).texte}
          </p>
        </div>
        <Button size="lg" full onClick={onClose}>Continuer</Button>
      </div>
    </Modal>
  );
}
