// Tocaí — design/BadgeTrophee.jsx
// Un badge obtenu, montré comme un trophée : le sticker en grand qui tourne
// lentement sur lui-même, et qu'on fait tourner du doigt (glisser). Recto
// verso : le sticker des deux côtés (en miroir au dos), avec une tranche. Dessous, la raison
// du déblocage.
//
// L'angle est appliqué directement au style (requestAnimationFrame) : aucun
// rendu React pendant la rotation. Mouvement réduit : pas de rotation
// automatique, le glisser reste possible.
import { useEffect, useRef } from "react";
import { R, T } from "./tokens.js";
import { useC } from "./ThemeContext.jsx";
import { useReducedMotion, vibrer } from "./hooks.js";
import { jouerSon } from "./sons.js";
import { Ti } from "./Ti.jsx";
import { Button, Confetti, Modal } from "./ui.jsx";
import { playBadgeUnlocked } from "../audioEngine.js";

const TAILLE = 220;
const VITESSE = 38;          // °/s en rotation libre
const ELAN = 900;            // badge tout juste gagné : il arrive en tournoyant
const FROTTEMENT = 2.2;      // retour progressif à la vitesse libre après un lancer
const EPAISSEUR = 5;         // demi-épaisseur de l'autocollant, en px
const TRANCHE = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

/**
 *   fete    le badge vient d'être gagné : rayons, confettis, son
 *   rang    « 1 sur 3 » quand plusieurs badges se suivent
 *   autres  nombre de badges gagnés en même temps et pas montrés
 */
export function BadgeTrophee({ b, src, tint, rarity, raison, fete = false, rang = null, autres = 0, onClose }) {
  const C = useC();
  const reduit = useReducedMotion();
  const objet = useRef(null);
  const reflets = useRef([]);
  const etat = useRef({ ry: -25, rx: 0, v: reduit ? 0 : fete ? ELAN : VITESSE, glisse: null });

  useEffect(() => {
    if (!fete) return;
    let fanfare = false;
    try { fanfare = playBadgeUnlocked(); } catch { /* jamais bloquant */ }
    if (!fanfare) jouerSon("badge");
    vibrer([12, 40, 18]);
  }, [fete]);

  useEffect(() => {
    let raf = 0, avant = performance.now();
    const pas = (t) => {
      const dt = Math.min(0.05, (t - avant) / 1000);
      avant = t;
      const e = etat.current;
      if (!e.glisse) {
        const cible = reduit ? 0 : VITESSE;
        e.v += (cible - e.v) * Math.min(1, FROTTEMENT * dt);
        e.ry += e.v * dt;
        e.rx += (0 - e.rx) * Math.min(1, 3 * dt);
      }
      if (objet.current) objet.current.style.transform = `rotateX(${e.rx}deg) rotateY(${e.ry}deg)`;
      // Reflet qui balaie la face selon l'angle (comme une carte brillante).
      const a = ((e.ry % 360) + 360) % 360;
      for (const r of reflets.current) if (r) r.style.backgroundPosition = `${(a / 360) * 300 - 100}% 50%`;
      raf = requestAnimationFrame(pas);
    };
    raf = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(raf);
  }, [reduit]);

  const appui = (ev) => {
    ev.currentTarget.setPointerCapture(ev.pointerId);
    etat.current.glisse = { x: ev.clientX, y: ev.clientY, t: performance.now() };
    etat.current.v = 0;
  };
  const deplace = (ev) => {
    const e = etat.current, g = e.glisse;
    if (!g) return;
    const dx = ev.clientX - g.x, dy = ev.clientY - g.y;
    const dt = Math.max(1, performance.now() - g.t) / 1000;
    e.ry += dx * 0.6;
    e.rx = Math.max(-35, Math.min(35, e.rx - dy * 0.4));
    e.v = (dx * 0.6) / dt;                     // vitesse du lancer, en °/s
    e.glisse = { x: ev.clientX, y: ev.clientY, t: performance.now() };
  };
  const lache = () => {
    const e = etat.current;
    e.glisse = null;
    e.v = Math.max(-900, Math.min(900, e.v));
  };

  const masque = { WebkitMaskImage: `url("${src}")`, maskImage: `url("${src}")`,
    WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
    WebkitMaskPosition: "center", maskPosition: "center" };
  const brillant = b.rarity === "epique" || b.rarity === "legend";
  const degrade = brillant
    ? "linear-gradient(105deg, transparent 30%, #ff9a9e 40%, #fad0c4 44%, #a1c4fd 48%, #c2ffd8 52%, #fff6b7 56%, transparent 66%)"
    : "linear-gradient(105deg, transparent 38%, rgba(255,255,255,.95) 50%, transparent 62%)";
  const face = { position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

  return (
    <Modal label={`Badge ${b.label}`} onClose={onClose} maxWidth={340}
      panelStyle={{ background: `linear-gradient(180deg, ${tint.bg}, ${C.surface} 70%)`, overflow: "hidden" }}>
      {fete && <Confetti count={brillant ? 44 : 28} origin={{ x: 50, y: 36 }} />}
      <div className="gr-scene" style={{ "--ton": tint.icon, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 6 }}>
        {fete && <div aria-hidden="true" className="gr-rayons" style={{ top: (TAILLE + 40) / 2 - 210 }} />}
        {/* Scène : on glisse n'importe où dessus pour faire tourner. */}
        <div className={fete ? "gr-tada" : undefined}
          onPointerDown={appui} onPointerMove={deplace} onPointerUp={lache} onPointerCancel={lache}
          aria-hidden="true"
          style={{ width: "100%", height: TAILLE + 40, display: "flex", alignItems: "center", justifyContent: "center",
            perspective: 900, touchAction: "none", cursor: "grab", userSelect: "none",
            filter: `drop-shadow(0 14px 16px rgba(0,0,0,.28))` }}>
          <div ref={objet} style={{ position: "relative", width: TAILLE, height: TAILLE, transformStyle: "preserve-3d" }}>
            {/* Tranche : la silhouette répétée sur l'épaisseur. De profil, on
                voit le bord de l'autocollant ; sans elle, il devient un
                trait et la rotation ne se lit pas. */}
            {!src && (
              <div style={{ position: "absolute", inset: 24, borderRadius: R.pill, background: tint.icon, color: C.onPrimaryBtn, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Ti name={b.icon} size={84} />
              </div>
            )}
            {src && TRANCHE.map(z => (
              <div key={z} style={{ ...masque, position: "absolute", inset: 0, background: z === 0 ? "#CFC5B6" : "#E2D9CB",
                transform: `translateZ(${z}px)` }} />
            ))}
            {/* Recto, puis verso : le même sticker vu de dos, donc en miroir
                et un peu plus mat. C'est ce qui fait sentir le tour complet. */}
            {src && [0, 1].map(i => (
              <div key={i} style={{ ...face, transform: i ? `rotateY(180deg) translateZ(${EPAISSEUR}px)` : `translateZ(${EPAISSEUR}px)` }}>
                <div style={{ position: "absolute", inset: 0, transform: i ? "scaleX(-1)" : undefined }}>
                  <img src={src} alt="" draggable={false} width={TAILLE} height={TAILLE}
                    style={{ width: "100%", height: "100%", objectFit: "contain", display: "block",
                      filter: i ? "brightness(.9) saturate(.85)" : undefined }} />
                  <div ref={el => { reflets.current[i] = el; }} style={{ ...masque, position: "absolute", inset: 0, pointerEvents: "none",
                    mixBlendMode: "soft-light", opacity: brillant ? 0.9 : 0.55, backgroundSize: "300% 100%", backgroundImage: degrade }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ fontSize: T.micro, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: C.text2 }}>
          {fete ? `Nouveau badge${rang ? ` · ${rang}` : ""}` : b.cat}
        </div>
        <h2 style={{ margin: 0, fontSize: T.h2, fontWeight: 800, color: tint.text, lineHeight: 1.15 }}>{b.label}</h2>
        <span style={{ fontSize: T.micro, fontWeight: 700, padding: "2px 8px", borderRadius: R.xs,
          letterSpacing: ".04em", textTransform: "uppercase", background: rarity.bg, color: rarity.fg }}>
          {rarity.label}
        </span>
        {raison && <p style={{ margin: "6px 0 0", fontSize: T.small, color: fete ? C.text : C.text2, lineHeight: 1.45 }}>{raison}</p>}
        {autres > 0 && <p style={{ margin: 0, fontSize: T.small, fontWeight: 700, color: C.text }}>
          {autres > 1 ? `${autres} autres badges t'attendent` : "Un autre badge t'attend"} dans Progrès.
        </p>}
        <Button full size={fete ? "lg" : undefined} variant={fete ? undefined : "secondary"} onClick={onClose} style={{ marginTop: 10 }}>{fete ? "Continuer" : "Fermer"}</Button>
      </div>
    </Modal>
  );
}
