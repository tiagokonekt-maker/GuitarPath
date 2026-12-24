// Tocaí — design/Serie.jsx
// La série à la semaine : les sept pastilles, la carte de Progrès et le moment
// où la flamme gagne un jour.
import { useEffect, useState } from "react";
import { R, T } from "./tokens.js";
import { useC } from "./ThemeContext.jsx";
import { toneOf, useReducedMotion, vibrer } from "./hooks.js";
import { jouerSon } from "./sons.js";
import { Sticker } from "./Sticker.jsx";
import { Ti } from "./Ti.jsx";
import { Button, Card, Confetti, Modal } from "./ui.jsx";
import { todayStr, weekStr } from "../store/dates.js";
import { etatSemaine, indexJour, joursDeLaSemaine, messageSerie, serieSemaines } from "../store/serie.js";

const JOURS = ["L", "M", "M", "J", "V", "S", "D"];
const NOMS_JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
/** La flamme grandit avec les semaines tenues. */
const stickerSerie = (semaines) => semaines >= 8 ? "streak_30" : semaines >= 2 ? "streak_7" : "streak_3";

/** « 2 » en grand, « jours sur 3 cette semaine » dessous. */
const suiteSemaine = (faits, objectif) =>
  `jour${faits > 1 ? "s" : ""} ${faits > objectif ? "" : `sur ${objectif} `}cette semaine`;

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
 * Carte « série » de Progrès : la semaine en cours d'abord, puis ce qui dure.
 * La flamme n'est vive qu'une fois la journée jouée ou la semaine tenue.
 */
export function SerieCarte({ state }) {
  const C = useC();
  const { faits, objectif, tenue, joueAujourdhui } = etatSemaine(state);
  const semaines = serieSemaines(state);
  const total = state.joursPratique || 0;
  const vive = tenue || joueAujourdhui;
  const k = toneOf(C, "amber");
  const cumuls = [
    semaines > 0 && ["flame", `${pluriel(semaines, "semaine")} de série`],
    total > 0 && ["calendar-check", `${pluriel(total, "jour")} de guitare en tout`],
  ].filter(Boolean);
  return (
    <Card as="section" aria-labelledby="titre-serie" pad={16}
      style={{ display: "flex", flexDirection: "column", gap: 14, borderColor: k.b, background: `linear-gradient(${k.l}, ${C.surface} 150px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span aria-hidden="true" className={vive ? "gr-flame" : undefined} style={{ display: "flex" }}>
          <Sticker id={stickerSerie(semaines)} size={68} style={vive ? undefined : { filter: "grayscale(.55)", opacity: .85 }}
            repli={<Ti name="flame" size={52} color={vive ? k.c : C.text3} />} />
        </span>
        <h2 id="titre-serie" style={{ margin: 0, flex: 1, minWidth: 0, color: k.d, lineHeight: 1 }}>
          <span style={{ display: "block", fontSize: 44, fontWeight: 800, letterSpacing: "-2px", fontVariantNumeric: "tabular-nums" }}>{faits}</span>
          <span style={{ display: "block", marginTop: 4, fontSize: T.small, fontWeight: 700, color: C.text }}>{suiteSemaine(faits, objectif)}</span>
        </h2>
      </div>
      <SemaineJours state={state} flamme />
      <p style={{ margin: 0, fontSize: T.small, fontWeight: 500, lineHeight: 1.5, color: C.text }}>{messageSerie(state)}</p>
      {cumuls.length > 0 && (
        <ul style={{ listStyle: "none", margin: 0, padding: "12px 0 0", borderTop: `1px solid ${C.border}`, display: "flex", flexWrap: "wrap", gap: "6px 18px" }}>
          {cumuls.map(([icone, texte]) => (
            <li key={icone} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: T.small, fontWeight: 700, color: C.text }}>
              <Ti name={icone} size={16} color={k.d} />{texte}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

/** Première activité du jour : la semaine gagne un jour, sous les yeux. */
export function SerieFete({ moment, state, onClose }) {
  const C = useC();
  const reduit = useReducedMotion();
  const { faits, objectif, tenue, semaines, premiere, retour } = moment;
  const [compte, setCompte] = useState(reduit ? faits : faits - 1);
  useEffect(() => {
    const t = setTimeout(() => { setCompte(faits); jouerSon("serie"); vibrer([10, 50, 22]); }, reduit ? 0 : 650);
    return () => clearTimeout(t);
  }, [faits, reduit]);
  const k = toneOf(C, "amber");
  const change = compte === faits;
  const titre = tenue ? "Semaine tenue !" : premiere ? "Première flamme !" : retour ? "Te revoilà !" : "Un jour de plus !";
  const phrase = tenue
    ? (semaines > 1 ? `${semaines} semaines de série. Le reste de la semaine, c'est du bonus.` : "Objectif atteint. Le reste de la semaine, c'est du bonus.")
    : messageSerie(state);
  return (
    <Modal label={`${pluriel(faits, "jour")} sur ${objectif} cette semaine`} onClose={onClose} maxWidth={340}
      panelStyle={{ background: `linear-gradient(${k.l}, ${C.surface} 70%)`, overflowX: "hidden" }}>
      {change && tenue && <Confetti count={30} origin={{ x: 50, y: 34 }} />}
      <div className="gr-scene" style={{ "--ton": k.c, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 14 }}>
        <div aria-hidden="true" className="gr-rayons" style={{ top: -110 }} />
        <span aria-hidden="true" className="gr-tada" style={{ display: "flex" }}>
          <span className={change ? "gr-flame" : undefined} style={{ display: "flex", transition: "filter .4s ease", filter: change ? "none" : "grayscale(.7)" }}>
            <Sticker id={stickerSerie(semaines)} size={124} repli={<Ti name="flame" size={96} color={k.c} />} />
          </span>
        </span>
        <div style={{ color: k.d, lineHeight: 1, marginTop: -6 }}>
          <div key={compte} className={change && !reduit ? "gr-bump" : undefined}
            style={{ fontSize: 72, fontWeight: 800, letterSpacing: "-4px", fontVariantNumeric: "tabular-nums" }}>{compte}</div>
          <div style={{ fontSize: T.body, fontWeight: 700, color: C.text, marginTop: 4 }}>{suiteSemaine(faits, objectif)}</div>
        </div>
        <SemaineJours state={state} flamme allume />
        <div>
          <h2 style={{ margin: 0, fontSize: T.h2, fontWeight: 800, color: C.text, letterSpacing: "-.4px" }}>{titre}</h2>
          <p style={{ margin: "4px 0 0", fontSize: T.small, fontWeight: 500, lineHeight: 1.5, color: C.text }}>{phrase}</p>
        </div>
        <Button size="lg" full onClick={onClose}>Continuer</Button>
      </div>
    </Modal>
  );
}
