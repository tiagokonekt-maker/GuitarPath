// Tocaí — src/screens/toolbox/Rythmique.jsx
// Entraîneur de rythmiques de grattage (Outils › Rythmique) : une grille de
// flèches ↓↑ par subdivision, le coup en cours surligné, et un modèle joué
// corde par corde (sonsGrattage.js). Deux sons : cordes étouffées (le rythme
// seul) ou accords. Les motifs sont dans src/music/grattage.js, la façon de les
// jouer et les accords proposés dans src/music/jeuGrattage.js.
import { useState, useRef, useEffect, useMemo } from "react";
import { R, T } from "../../design/tokens.js";
import { useC } from "../../design/ThemeContext.jsx";
import { Ti } from "../../design/Ti.jsx";
import { relief } from "../../design/hooks.js";
import { Button, Card, Chip, Eyebrow, Segmented } from "../../design/ui.jsx";
import { MOTIFS, motifParId, deplierMotif, bornerBpm, BPM_MIN, BPM_MAX, ACCELERATION } from "../../music/grattage.js";
import { SONS, NOMS_ACCORDS, ecrirePosition, accordsDuMotif, accordDuMotif } from "../../music/jeuGrattage.js";
import { MODES, creerLecteur } from "./sonsGrattage.js";

const STYLE_PAS = { flex: "1 1 44px", minWidth: 0, maxWidth: 54, padding: 0 };
const CLE = "groply:rythmique";

function lireReglages() {
  try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; }
}

/** Colonnes de la grille : une mesure par ligne tant qu'elle tient ; en soleá, trois temps, soit un accord. */
const colonnes = (motif, n) => (motif.style === "solea" ? 12 : n <= 8 ? n : n % 8 === 0 ? 8 : 6);

export function Rythmique() {
  const C = useC();
  const init = useMemo(() => lireReglages(), []);
  const [motifId, setMotifId]   = useState(motifParId(init.motif) ? init.motif : "passe-partout");
  const motif = motifParId(motifId);
  const [bpm, setBpm]           = useState(bornerBpm(init.bpm ?? motif.bpm));
  const [mode, setMode]         = useState(MODES.some(m => m.id === init.mode) ? init.mode : "ecouter");
  const [son, setSon]           = useState(SONS.some(s => s.id === init.son) ? init.son : "etouffe");
  const [accord, setAccord]     = useState(init.accord ?? null);
  const [clic, setClic]         = useState(init.clic ?? true);
  const [decompte, setDecompte] = useState(init.decompte ?? true);
  const [accel, setAccel]       = useState(false);
  const [joue, setJoue]         = useState(false);
  const [charge, setCharge]     = useState(false);
  const [erreur, setErreur]     = useState(null);
  const [courante, setCourante] = useState(-1);
  const [chiffre, setChiffre]   = useState(null);
  const [enCours, setEnCours]   = useState(null); // position jouée par le modèle

  const cases = useMemo(() => deplierMotif(motif), [motif]);
  const [lecteur] = useState(() => creerLecteur({ onCase: setCourante, onDecompte: setChiffre, onTempo: setBpm, onAccord: setEnCours }));

  // Chaque style a ses accords ; le choix fait pour les accords ouverts est
  // retrouvé en y revenant.
  const accords = accordsDuMotif(motif);
  const choixAccord = accordDuMotif(motif, accord);

  useEffect(() => {
    try { localStorage.setItem(CLE, JSON.stringify({ motif: motifId, bpm, mode, son, accord, clic, decompte })); } catch { /* noop */ }
  }, [motifId, bpm, mode, son, accord, clic, decompte]);

  useEffect(() => () => lecteur.dispose(), [lecteur]);

  // Le motif choisi reste visible dans la rangée qui défile.
  const rangeeRef = useRef(null);
  useEffect(() => {
    const rangee = rangeeRef.current;
    const el = rangee?.querySelector('[aria-checked="true"]');
    if (!el) return;
    const gauche = el.offsetLeft - rangee.offsetLeft;
    if (gauche < rangee.scrollLeft || gauche + el.offsetWidth > rangee.scrollLeft + rangee.clientWidth) {
      rangee.scrollTo({ left: gauche - 16, behavior: "smooth" });
    }
  }, [motifId]);

  const reglages = (extra = {}) => ({ motif, bpm, mode, son, accord, clic, decompte, acceleration: accel, ...extra });

  const demarrer = async (extra) => {
    setErreur(null);
    setCharge(true);
    try {
      // false : arrêté ou relancé sur un autre motif pendant le chargement.
      if (await lecteur.demarrer(reglages(extra)) === false) return;
      setJoue(true);
    } catch {
      setErreur("Les sons n'ont pas pu se charger. Vérifie ta connexion et réessaie.");
      setJoue(false);
    }
    setCharge(false);
  };
  const arreter = () => { lecteur.arreter(); setJoue(false); };

  // Changement de motif en cours de lecture : on repart sur le nouveau.
  const choisirMotif = (id) => {
    const m = motifParId(id);
    setMotifId(id);
    setBpm(m.bpm);
    if (joue || charge) {
      lecteur.arreter();
      demarrer({ motif: m, bpm: m.bpm, decompte: false });
    }
  };
  const changerTempo = (d) => { const v = bornerBpm(bpm + d); setBpm(v); lecteur.regler({ bpm: v }); };
  const changerMode = (v) => { setMode(v); lecteur.regler({ mode: v }); };
  const changerSon = (v) => { setSon(v); lecteur.regler({ son: v }); };
  const changerAccord = (id) => {
    setAccord(id);
    if (charge) demarrer({ accord: id }); // le chargement repart avec cet accord
    else lecteur.regler({ accord: id });
  };
  const basculerClic = () => { lecteur.regler({ clic: !clic }); setClic(!clic); };
  const basculerAccel = () => { lecteur.regler({ acceleration: !accel }); setAccel(!accel); };

  const familles = [...new Set(MOTIFS.map(m => m.famille))];
  const nbCol = colonnes(motif, cases.length);
  const clicForce = mode === "seul";
  const accordAffiche = choixAccord.grille.includes(enCours) ? enCours : choixAccord.grille[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* ── Choix du motif : une rangée qui défile, groupée par famille ── */}
      <div ref={rangeeRef} role="radiogroup" aria-label="Rythmique" style={{
        display: "flex", gap: 6, alignItems: "center", overflowX: "auto",
        margin: "0 -16px", padding: "2px 16px 6px", scrollbarWidth: "none",
      }}>
        {familles.map(f => [
          <span key={f} aria-hidden="true" style={{
            flexShrink: 0, fontSize: T.micro, fontWeight: 800, color: C.text3,
            textTransform: "uppercase", letterSpacing: ".04em", paddingLeft: 4,
          }}>{f}</span>,
          ...MOTIFS.filter(m => m.famille === f).map(m => (
            <Chip key={m.id} role="radio" aria-checked={m.id === motifId} aria-pressed={undefined}
              selected={m.id === motifId} onClick={() => choisirMotif(m.id)}
              style={{ minHeight: 40, flexShrink: 0, whiteSpace: "nowrap" }}>
              {m.nom}
            </Chip>
          )),
        ])}
      </div>

      {/* ── Lecteur : grille, tempo et lecture dans la même carte ──────── */}
      <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
            <div style={{ fontSize: T.h3, fontWeight: 800, color: C.text }}>{motif.nom}</div>
            <span style={{ fontSize: T.small, fontWeight: 700, color: C.text3, whiteSpace: "nowrap" }}>
              {motif.mesure}{motif.mesures > 1 ? ` · ${motif.mesures} mesures` : ""}
            </span>
          </div>
          <p style={{ margin: "2px 0 0", fontSize: T.small, color: C.text2 }}>{motif.resume}</p>
        </div>

        <div style={{ position: "relative" }}>
          <div role="img" aria-label={descriptionGrille(cases)}
            style={{ display: "grid", gridTemplateColumns: `repeat(${nbCol}, minmax(0, 1fr))`, gap: nbCol > 8 ? 2 : 4 }}>
            {cases.map(c => <CaseGrille key={c.index} c={c} active={courante === c.index} serree={nbCol > 8} balancier={motif.balancier} C={C} />)}
          </div>
          {chiffre != null && (
            <div aria-live="assertive" style={{
              position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
              background: `color-mix(in srgb, ${C.surface} 85%, transparent)`, borderRadius: R.md,
              fontSize: 56, fontWeight: 800, color: C.primaryInk, fontVariantNumeric: "tabular-nums",
            }}>{chiffre}</div>
          )}
        </div>
        <Legende C={C} cases={cases} balancier={motif.balancier} />
        {son === "accord" && mode !== "seul" && (
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 8, minHeight: 22, fontVariantNumeric: "tabular-nums" }}>
            <b style={{ fontSize: T.body, color: C.text }}>{NOMS_ACCORDS[accordAffiche]}</b>
            <span aria-label="Position, du Mi grave au Mi aigu" style={{ fontSize: T.small, fontWeight: 700, color: C.text3 }}>{ecrirePosition(accordAffiche)}</span>
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, paddingTop: 4, borderTop: `1px solid ${C.border}` }}>
          {[-5, -1].map(d => (
            <Button key={d} variant="secondary" onClick={() => changerTempo(d)} disabled={bpm <= BPM_MIN}
              aria-label={`Ralentir de ${-d}`} style={STYLE_PAS}>{d}</Button>
          ))}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, margin: "8px 4px 0" }}>
            <button type="button" onClick={joue ? arreter : () => demarrer()} disabled={charge}
              aria-label={joue ? "Arrêter" : "Démarrer"}
              className="gr-press gr-focus" style={{
                ...relief(C.primaryEdge, 5),
                width: 68, height: 68, flexShrink: 0, padding: 0,
                borderRadius: R.pill, border: "none",
                background: C.primaryBtn, color: C.onPrimaryBtn,
                display: "flex", alignItems: "center", justifyContent: "center", opacity: charge ? .7 : 1,
              }}>
              <Ti name={charge ? "loader" : joue ? "player-pause" : "player-play"} size={28} color="currentColor" />
            </button>
            <div aria-live="polite" style={{ fontSize: T.small, fontWeight: 800, color: C.text, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
              {bpm} <span style={{ fontSize: T.micro, fontWeight: 700, color: C.text3 }}>BPM{motif.mesure === "6/8" ? " (noire pointée)" : ""}</span>
            </div>
          </div>
          {[1, 5].map(d => (
            <Button key={d} variant="secondary" onClick={() => changerTempo(d)} disabled={bpm >= BPM_MAX}
              aria-label={`Accélérer de ${d}`} style={STYLE_PAS}>+{d}</Button>
          ))}
        </div>
        {erreur && <p role="alert" style={{ margin: 0, fontSize: T.small, color: C.coralInk, textAlign: "center" }}>{erreur}</p>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center" }}>
          <Chip selected={accel} aria-pressed={accel} onClick={basculerAccel} style={{ minHeight: 40 }}>
            Accélération +{ACCELERATION.pas} / {ACCELERATION.toutesLes} mesures
          </Chip>
          <Chip selected={decompte} aria-pressed={decompte} onClick={() => setDecompte(v => !v)} style={{ minHeight: 40 }}>Décompte</Chip>
          <Chip selected={clic || clicForce} aria-pressed={clic || clicForce} disabled={clicForce}
            onClick={basculerClic} style={{ minHeight: 40 }}>Clic</Chip>
        </div>
      </Card>

      {/* ── Son du modèle et façon de travailler ───────────────────────── */}
      <Card pad="12px 14px" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div>
          <Eyebrow style={{ marginBottom: 8 }}>Son</Eyebrow>
          <Segmented label="Son du modèle" size="sm" value={son} onChange={changerSon}
            options={SONS.map(s => ({ value: s.id, label: s.label }))} />
          <p style={{ margin: "6px 2px 0", fontSize: T.micro, color: C.text3 }}>{SONS.find(s => s.id === son)?.detail}</p>
          {son === "accord" && accords.length > 1 && (
            <div role="radiogroup" aria-label="Accord" style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
              {accords.map(a => (
                <Chip key={a.id} role="radio" aria-checked={choixAccord.id === a.id} aria-pressed={undefined}
                  selected={choixAccord.id === a.id} onClick={() => changerAccord(a.id)}
                  style={{ flex: a.grille.length > 1 ? "1 0 40%" : "1 0 52px", minWidth: 0, minHeight: 44, padding: "0 6px" }}>{a.nom}</Chip>
              ))}
            </div>
          )}
        </div>
        <div>
          <Eyebrow style={{ marginBottom: 8 }}>Mode</Eyebrow>
          <Segmented label="Mode" size="sm" value={mode} onChange={changerMode}
            options={MODES.map(m => ({ value: m.id, label: m.label }))} />
          <p style={{ margin: "6px 2px 0", fontSize: T.micro, color: C.text3 }}>{MODES.find(m => m.id === mode)?.detail}</p>
        </div>
      </Card>

      <Card pad="12px 14px" style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <Ti name="bulb" size={20} color={C.amber} />
        <p style={{ margin: 0, fontSize: T.small, color: C.text2 }}>{motif.conseil}</p>
      </Card>
    </div>
  );
}

/** Une case de la grille : accent, flèche, marque de jeu, comptage. */
function CaseGrille({ c, active, serree, balancier, C }) {
  // Un golpe seul (G) n'est pas un coup de médiator : un point, pas une flèche.
  const golpeSeul = c.golpe && !c.joue;
  const sonne = c.joue || golpeSeul;
  // Sans balancier, la main ne passe pas dans le vide : elle attend.
  const fleche = golpeSeul || c.pincee ? "●" : !c.joue && !balancier ? "·" : c.sens === "bas" ? "↓" : "↑";
  const debutTemps = c.sous === 0;
  let couleur = !sonne ? C.borderStrong : c.accent ? C.primaryInk : c.leger ? C.text3 : C.text;
  if (active && sonne) couleur = C.onPrimaryBtn;
  const marque = c.frappe ? "frappe" : c.golpe ? "golpe" : c.court ? "court" : "";
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 1,
      padding: "4px 0", borderRadius: R.sm,
      background: active ? (sonne ? C.primaryBtn : C.primaryL) : debutTemps ? C.surface2 : "transparent",
      boxShadow: active && !sonne ? `inset 0 0 0 2px ${C.primary}` : "none",
      transition: "background-color 50ms linear",
    }}>
      <span aria-hidden="true" style={{ height: 12, fontSize: 11, fontWeight: 900, color: active && sonne ? C.onPrimaryBtn : C.primaryInk, lineHeight: "12px" }}>
        {c.accent ? ">" : ""}
      </span>
      <span aria-hidden="true" style={{
        position: "relative", fontSize: golpeSeul || c.pincee ? (c.accent ? 18 : 13) : (c.joue && !c.leger ? 32 : 24) * (serree ? .75 : 1), lineHeight: "34px",
        fontWeight: c.accent ? 900 : 700, color: couleur, opacity: sonne ? 1 : 0.4,
      }}>
        {fleche}
        {c.frappe && (
          // la main qui tombe à plat sur les cordes
          <span style={{
            position: "absolute", left: "50%", bottom: 1, width: 18, height: 3, marginLeft: -9,
            borderRadius: 2, background: couleur,
          }} />
        )}
        {c.retour && (
          // le petit coup vers le haut, juste avant le temps
          <span style={{
            position: "absolute", right: "100%", top: 5, fontSize: 18, fontWeight: 800, lineHeight: "24px",
            color: active ? C.onPrimaryBtn : C.text3,
          }}>↑</span>
        )}
        {c.etouffe && (
          <span style={{
            position: "absolute", right: -9, top: 2, fontSize: 13, fontWeight: 900, lineHeight: 1,
            color: active ? C.onPrimaryBtn : C.text2,
          }}>×</span>
        )}
      </span>
      <span aria-hidden="true" style={{ height: 13, fontSize: 9, fontWeight: 800, color: active && sonne ? C.onPrimaryBtn : C.text2, lineHeight: "13px", letterSpacing: ".02em" }}>
        {marque}
      </span>
      <span aria-hidden="true" style={{
        fontSize: serree ? 11 : 12, fontWeight: debutTemps ? 800 : 600,
        color: active && sonne ? C.onPrimaryBtn : debutTemps ? C.text : C.text3,
      }}>{c.comptage}</span>
    </div>
  );
}

function Legende({ C, cases, balancier }) {
  const items = [
    balancier && cases.some(c => !c.joue && !c.golpe) && ["↓", "dans le vide", { opacity: .4 }],
    cases.some(c => c.accent) && [">", "accent"],
    cases.some(c => c.etouffe) && ["×", "étouffé, même avec un accord"],
    cases.some(c => c.court) && ["court", "coupé aussitôt"],
    cases.some(c => c.frappe) && ["frappe", "la main claque à plat sur les cordes"],
    cases.some(c => c.golpe) && ["golpe", "un doigt tape la table de la guitare"],
    cases.some(c => c.retour) && ["↑", "petit retour dans les basses, juste avant le temps", { color: C.text3 }],
    cases.some(c => c.pincee) && ["●", "notes pincées aux doigts"],
    cases.some(c => c.leger) && [cases.some(c => c.leger && c.sens === "haut") ? "↑" : "↓", "léger", { color: C.text3 }],
  ].filter(Boolean);
  if (!items.length) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", fontSize: T.micro, color: C.text3, marginTop: -4 }}>
      {items.map(([s, t, st]) => (
        <span key={t}><b style={{ color: C.text2, ...st }}>{s}</b> {t}</span>
      ))}
    </div>
  );
}

/** Lecture de la grille pour un lecteur d'écran. */
function descriptionGrille(cases) {
  return "Motif : " + cases.map(c => {
    if (!c.joue) return c.golpe ? `${c.comptage} golpe seul` : `${c.comptage} vide`;
    const mots = [c.comptage, c.frappe ? "frappe" : c.pincee ? "note pincée" : c.sens === "bas" ? "bas" : "haut"];
    if (c.golpe) mots.push("avec golpe");
    if (c.accent) mots.push("accent");
    if (c.etouffe) mots.push("étouffé");
    if (c.court) mots.push("court");
    if (c.retour) mots.push("précédé d'un petit retour vers le haut");
    if (c.leger) mots.push("léger");
    return mots.join(" ");
  }).join(", ");
}
