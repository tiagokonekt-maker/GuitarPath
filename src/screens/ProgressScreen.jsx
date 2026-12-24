// Tocaí — screens/ProgressScreen.jsx (onglet Progrès)
// L'ordre dit ce qui compte : ce que je sais jouer, ce que j'ai compris, où
// j'en suis par domaine, ma régularité. Les XP viennent après : ils mesurent
// l'activité, pas le niveau de jeu.
import { useMemo, useState } from "react";
import { MODULE, R, T } from "../design/tokens.js";
import { useC } from "../design/ThemeContext.jsx";
import { toneOf } from "../design/hooks.js";
import { Ti } from "../design/Ti.jsx";
import {
  AnimatedNumber, Button, Card, Eyebrow, IconTile, ListGroup, ListRow,
  ProgressBar, ScreenHero, SectionTitle, StatTile,
} from "../design/ui.jsx";
import { BADGES, buildBadgeTints, buildBadgeRarities, skillMastery, raisonBadge } from "../store/badges.js";
import { levelProgress } from "../store/leveling.js";
import { masteryStats, prochainesAAncrer, MASTERY_LABELS } from "../store/mastery.js";
import { gradeForLevel } from "../store/grades.js";
import { buildUnits, debutFacultatif } from "../store/pathEngine.js";
import { SerieCarte } from "../design/Serie.jsx";
import { serieVisible } from "../store/serie.js";
import { savoirJouer } from "../store/savoirJouer.js";
import { dansCombien } from "../store/autoEvaluation.js";
import { jouerSon } from "../design/sons.js";
import { stickerSrc } from "../design/stickers.js";
import { Embleme, Sticker } from "../design/Sticker.jsx";
import { BadgeTrophee } from "../design/BadgeTrophee.jsx";

// Pastille translucide posée sur la photo du bandeau (statique, donc plate).
const PASTILLE_HERO = {
  display: "inline-flex", alignItems: "center", gap: 6,
  background: "rgba(255,255,255,.2)", border: "2px solid rgba(255,255,255,.35)",
  color: "#fff",
};

const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;

function ProgressScreen({ state, content, onOpenSettings, onExercices }) {
  const C = useC();
  const BADGE_TINTS = buildBadgeTints(C);
  const BADGE_RARITIES = buildBadgeRarities(C);
  const grade = gradeForLevel(state.level);
  // Badge obtenu ouvert en grand (vue trophée), ou null.
  const [trophee, setTrophee] = useState(null);

  // Recalculés seulement quand la progression bouge : masteryStats parcourt
  // les 108 leçons et toutes leurs questions.
  const maitrise = useMemo(
    () => masteryStats(content, state),
    [content, state]
  );
  const aAncrer = useMemo(
    () => prochainesAAncrer(content, state, 3),
    [content, state]
  );

  const skills = useMemo(() => [
    { label:"Premiers pas", id:"debut" },
    { label:"Manche",   id:"neck" },
    { label:"Gammes",   id:"scales" },
    { label:"Harmonie", id:"harmony" },
    { label:"Rythme",   id:"rhythm" },
    { label:"Impro",    id:"impro" },
  ].map(s => ({ ...s, pct: skillMastery(state, content, s.id) }))
    // « Premiers pas » : affiché au débutant (module obligatoire) ou dès qu'il
    // y a progressé ; un joueur confirmé n'y voit pas un 0 % qui ne le
    // concerne pas.
    .filter(s => s.id !== "debut" || s.pct > 0 || !debutFacultatif(state, buildUnits(content.courses, state))),
  [state, content]);

  const badgesByCategory = useMemo(() => {
    const map = {};
    BADGES.forEach(b => {
      if (!map[b.cat]) map[b.cat] = [];
      map[b.cat].push(b);
    });
    return map;
  }, []);

  return (
    <div>
      <ScreenHero
        image="/sunrise.jpg" color="#b7a0c8" overlay="rgba(120,50,10,.48)" position="center 40%"
        title="Progression"
        right={<Button size="sm" variant="secondary" icon="settings" onClick={onOpenSettings}>Réglages</Button>}
      >
        {/* Grade et niveau, en une ligne : le détail des XP est plus bas. */}
        <div style={{ display:"flex", alignItems:"center", gap:7, marginTop:14, color:"#fff" }}>
          <Sticker id={`grade_${grade.id}`} size={30} deborde={2} repli={<Ti name={grade.icon} size={19} color="currentColor" />} />
          <span style={{ flex:1, minWidth:0, fontSize:T.lead, fontWeight:800, letterSpacing:"-.2px" }}>{grade.label}</span>
          <span style={{ ...PASTILLE_HERO, borderRadius:R.pill, padding:"3px 12px", fontSize:T.small, fontWeight:700 }}>Niveau {state.level}</span>
        </div>
      </ScreenHero>

      <div className="gr-stagger" style={{ padding:"16px 16px 28px", display:"flex", flexDirection:"column", gap:16 }}>
        <SaisJouer state={state} content={content} onExercices={onExercices} />

        {/* ── MAÎTRISE ─────────────────────────────────────────────────────
            Ce bloc rend visible le travail de mémorisation, qui tournait
            jusqu'ici en arrière-plan sans que rien ne le montre. Une leçon
            n'est plus « faite ou pas faite » : elle est vue, comprise, puis
            ancrée — ce dernier palier ne s'obtenant qu'en revenant dessus
            plusieurs fois sur plusieurs semaines. */}
        <section style={{ display:"flex", flexDirection:"column", gap:8 }}>
          <SectionTitle>Maîtrise</SectionTitle>
          <Card style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <div>
              <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
                <span style={{ fontSize:T.h1, fontWeight:800, color:C.text, letterSpacing:"-.5px", lineHeight:1, fontVariantNumeric:"tabular-nums" }}>
                  <AnimatedNumber value={maitrise.atteints} />
                </span>
                <span style={{ fontSize:T.small, color:C.text2, fontWeight:600 }}>
                  / {maitrise.objectifs} objectifs
                </span>
              </div>
              <div style={{ fontSize:12, color:C.text2, marginTop:4, lineHeight:1.5 }}>
                Chaque leçon vaut trois paliers : la voir, la comprendre, l'ancrer.
              </div>
            </div>

            <ProgressBar
              pct={maitrise.objectifs ? Math.round(maitrise.atteints / maitrise.objectifs * 100) : 0}
              color={C.primary} label="Maîtrise globale"
            />

            <div style={{ display:"grid", gridTemplateColumns:"repeat(3, minmax(0, 1fr))", gap:8 }}>
              <StatTile tone="neutral" value={maitrise.vues} label={MASTERY_LABELS[1]} />
              <StatTile tone="blue" value={maitrise.comprises} label={MASTERY_LABELS[2]} />
              <StatTile tone="green" value={maitrise.ancrees} label={MASTERY_LABELS[3]} />
            </div>
          </Card>

          {/* Objectif concret plutôt qu'une invitation vague à « réviser ».
              « Il te manque une question sur celle-ci » se traite ; « révise »
              ne se traite pas. */}
          {aAncrer.length > 0 && (
            <>
              <Eyebrow tone="neutral" style={{ color:C.text2, margin:"6px 4px 0" }}>Bientôt ancrées</Eyebrow>
              <ListGroup>
                {aAncrer.map(({ lesson, reste }) => (
                  <ListRow key={lesson.id} title={lesson.title} style={{ minHeight:48 }}
                    right={(
                      <span style={{ fontSize:12, color:C.text2, whiteSpace:"nowrap", fontWeight:600 }}>
                        {reste} question{reste > 1 ? "s" : ""}
                      </span>
                    )} />
                ))}
              </ListGroup>
            </>
          )}
        </section>

        {/* ── COMPÉTENCES PAR MODULE ───────────────────────────────────────── */}
        <section style={{ display:"flex", flexDirection:"column", gap:8 }}>
          <SectionTitle>Compétences</SectionTitle>
          <Card pad="6px 14px">
            <ul style={{ listStyle:"none", margin:0, padding:0 }}>
              {skills.map((sk, i) => {
                const mod = MODULE[sk.id] || {};
                const k = toneOf(C, mod.color);
                return (
                  <li key={sk.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderTop: i ? `1px solid ${C.surface2}` : "none" }}>
                    <Embleme id={`module_${sk.id}`} icon={mod.icon || "music"} tone={mod.color} size={34} />
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", gap:8, marginBottom:6 }}>
                        <span style={{ fontSize:14, fontWeight:700, color:C.text }}>{sk.label}</span>
                        <span style={{ fontSize:T.small, fontWeight:800, color: sk.pct > 0 ? k.ink : C.text3, fontVariantNumeric:"tabular-nums" }}>
                          <AnimatedNumber value={sk.pct} />%
                        </span>
                      </div>
                      <ProgressBar pct={sk.pct} color={k.c} h={8} label={`${sk.label} : ${sk.pct} %`} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>
        </section>

        {serieVisible(state) && <SerieCarte state={state} />}

        <NiveauXp state={state} grade={grade} />

        {/* ── BADGES ───────────────────────────────────────────────────────── */}
        <section style={{ display:"flex", flexDirection:"column", gap:8 }}>
          <SectionTitle right={<><b style={{ color:C.text }}><AnimatedNumber value={state.unlockedBadges.length} /></b> / {BADGES.length}</>}>
            Badges
          </SectionTitle>

          {Object.entries(badgesByCategory).map(([cat, badges]) => (
            <div key={cat}>
              <h3 style={{ display:"flex", justifyContent:"space-between", gap:8, margin:"6px 4px 8px", fontSize:T.micro, fontWeight:700, textTransform:"uppercase", letterSpacing:".07em", color:C.text3 }}>
                <span>{cat}</span>
                <span style={{ fontVariantNumeric:"tabular-nums" }}>{badges.filter(b => state.unlockedBadges.includes(b.id)).length}/{badges.length}</span>
              </h3>
              <div className="gr-stagger" style={{ display:"grid", gridTemplateColumns:"repeat(3, minmax(0, 1fr))", gap:8 }}>
                {badges.map((b, i) => (
                  <Badge key={b.id} C={C} b={b} rang={i}
                    ok={state.unlockedBadges.includes(b.id)}
                    tint={BADGE_TINTS[b.tint]} rarity={BADGE_RARITIES[b.rarity]}
                    onOuvrir={(src) => { jouerSon("clic"); setTrophee({ b, src }); }} />
                ))}
              </div>
            </div>
          ))}
        </section>
        {trophee && (
          <BadgeTrophee b={trophee.b} src={trophee.src}
            tint={BADGE_TINTS[trophee.b.tint]} rarity={BADGE_RARITIES[trophee.b.rarity]}
            raison={raisonBadge(trophee.b)}
            onClose={() => setTrophee(null)} />
        )}
      </div>
    </div>
  );
}

// Lignes montrées avant « Voir les n autres ».
const APERCU = 3;

/** Ce que tu sais jouer : exercices guitare en main, d'après tes propres réponses. */
function SaisJouer({ state, content, onExercices }) {
  const C = useC();
  const [tout, setTout] = useState(false);
  const s = useMemo(() => savoirJouer(content.exercises, state), [content.exercises, state]);
  const n = s.propres.length;
  const montres = tout ? s.propres : s.propres.slice(0, APERCU);
  const caches = n - montres.length;
  return (
    <section aria-labelledby="titre-sais-jouer" style={{ display:"flex", flexDirection:"column", gap:8 }}>
      <SectionTitle id="titre-sais-jouer">Ce que tu sais jouer</SectionTitle>

      {s.note === 0 ? (
        <Card style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <Sticker id="etape_guitare" size={48} deborde={3} repli={<IconTile icon="guitar-pick" tone="green" size={44} />} />
            <p style={{ margin:0, flex:1, fontSize:T.small, lineHeight:1.5, color:C.text }}>
              Après un exercice, dis si c'était propre{"\u00a0"}: il s'ajoutera ici.
              {s.sansAvis > 0 && ` Tu en as déjà fait ${s.sansAvis}, rejoue-les pour les classer.`}
            </p>
          </div>
          {onExercices && <Button full tone="green" onClick={onExercices}>Voir les exercices</Button>}
        </Card>
      ) : (
        <>
          <Card style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
              <span style={{ fontSize:44, fontWeight:800, color:C.greenD, letterSpacing:"-2px", lineHeight:1, fontVariantNumeric:"tabular-nums" }}>
                <AnimatedNumber value={n} />
              </span>
              <span style={{ fontSize:T.small, color:C.text, fontWeight:700, lineHeight:1.35 }}>
                {n > 1 ? "exercices que tu joues proprement" : "exercice que tu joues proprement"}
              </span>
            </div>
            <Repartition C={C} parts={[
              { n, label:"Propre", couleur:C.green },
              { n:s.presque, label:"Presque", couleur:C.amber },
              { n:s.aRevoir, label:"À revoir", couleur:C.surface2, bord:C.borderStrong },
            ]} />
            {s.sansAvis > 0 && (
              <div style={{ fontSize:12, color:C.text2, lineHeight:1.5 }}>
                {pluriel(s.sansAvis, "exercice")} fait{s.sansAvis > 1 ? "s" : ""} sans ton avis : rejoue-{s.sansAvis > 1 ? "les" : "le"} pour {s.sansAvis > 1 ? "les" : "le"} classer.
              </div>
            )}
          </Card>

          <ListGroup>
            {montres.map(({ ex, passage }) => (
              <LigneJouee key={ex.id} ex={ex} detail={passage?.du ? "À rejouer pour le garder" : `Propre · revient ${dansCombien(passage?.jours ?? 1)}`}
                couleur={passage?.du ? C.amberD : C.greenD} />
            ))}
            {s.enTravail.slice(0, 2).map(({ ex, choix, passage }) => (
              <LigneJouee key={ex.id} ex={ex} detail={`${choix === "hard" ? "Presque" : "À revoir"} · ${passage?.du ? "à reprendre" : `revient ${dansCombien(passage?.jours ?? 1)}`}`} />
            ))}
            {(caches > 0 || onExercices) && (
              <li style={{ borderTop:`1px solid ${C.surface2}` }}>
                <button type="button" onClick={caches > 0 ? () => setTout(true) : onExercices} className="gr-row gr-focus" style={{
                  width:"100%", minHeight:48, display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                  background:"none", border:"none", fontFamily:"inherit", fontSize:14, fontWeight:700, color:C.primaryInk,
                }}>
                  {caches > 0 ? `Voir ${caches > 1 ? `les ${caches} autres` : "l'autre"}` : "Tous les exercices"}
                  <Ti name={caches > 0 ? "chevron-down" : "arrow-right"} size={16} color={C.primaryInk} />
                </button>
              </li>
            )}
          </ListGroup>
        </>
      )}
    </section>
  );
}

function LigneJouee({ ex, detail, couleur }) {
  const mod = MODULE[ex.mod] || {};
  return (
    <ListRow title={ex.title} detail={detail} detailColor={couleur}
      lead={<Embleme id={`module_${ex.mod}`} icon={mod.icon || "guitar-pick"} tone={mod.color} size={34} />} />
  );
}

/** Barre en trois parts et sa légende chiffrée. */
function Repartition({ C, parts }) {
  return (
    <div>
      <div aria-hidden="true" style={{ display:"flex", gap:3, height:12 }}>
        {parts.filter(p => p.n > 0).map(p => (
          <span key={p.label} style={{ flex:p.n, minWidth:12, boxSizing:"border-box", background:p.couleur, border: p.bord ? `2px solid ${p.bord}` : "none", borderRadius:R.pill }} />
        ))}
      </div>
      <ul style={{ listStyle:"none", margin:"10px 0 0", padding:0, display:"flex", flexWrap:"wrap", gap:"4px 16px" }}>
        {parts.map(p => (
          <li key={p.label} style={{ display:"flex", alignItems:"center", gap:6, fontSize:T.small, color:C.text }}>
            <span aria-hidden="true" style={{ width:10, height:10, boxSizing:"border-box", borderRadius:"50%", background:p.couleur, border: p.bord ? `2px solid ${p.bord}` : "none" }} />
            {p.label} <b style={{ fontVariantNumeric:"tabular-nums" }}>{p.n}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Le jeu autour de l'app : grade, niveau, XP, et le volume de travail. */
function NiveauXp({ state, grade }) {
  const C = useC();
  const { xpToNext, pct } = levelProgress(state.xp);
  return (
    <section aria-labelledby="titre-xp" style={{ display:"flex", flexDirection:"column", gap:8 }}>
      <SectionTitle id="titre-xp" right={<><b style={{ color:C.text }}><AnimatedNumber value={state.xp} /></b> XP</>}>Niveau et XP</SectionTitle>
      <Card style={{ display:"flex", alignItems:"center", gap:12 }}>
        <Sticker id={`grade_${grade.id}`} size={48} deborde={3} repli={<IconTile icon={grade.icon} size={44} />} />
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:14, fontWeight:700, color:C.text, marginBottom:6 }}>Niveau {state.level}</div>
          <ProgressBar pct={pct} color={C.primary} label={`Progression vers le niveau ${state.level + 1} : ${xpToNext} XP restants`} />
          <div style={{ fontSize:12, color:C.text2, marginTop:6 }}>Encore {xpToNext} XP pour le niveau {state.level + 1}</div>
        </div>
      </Card>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2, minmax(0, 1fr))", gap:8 }}>
        <StatTile icon="circle-check" sticker="etape_guitare" tone="green" value={Object.keys(state.completedExercises).length} label="Exercices faits" />
        <StatTile icon="book-2" sticker="lessons_25" tone="primary" value={Object.keys(state.completedLessons).length} label="Leçons finies" />
      </div>
    </section>
  );
}

/**
 * Tuile de badge. Débloqué : tuile teintée, médaillon plein qui arrive en
 * ressort. Verrouillé : à plat, en pointillés, atténué.
 * Si le badge a son illustration (public/stickers/<id>.webp, listée dans
 * design/stickers.js), l'autocollant remplace le médaillon : en couleur et
 * posé sur sa tranche une fois débloqué, en gris tant qu'il est verrouillé.
 * Une image qui ne charge pas (hors ligne, pas encore en cache) retombe sur
 * le médaillon à icône.
 */
function Badge({ C, b, ok, tint, rarity, rang, onOuvrir }) {
  const [imageKo, setImageKo] = useState(false);
  const src = imageKo ? null : stickerSrc(b.id);
  // Obtenu et illustré : un bouton qui ouvre la vue trophée.
  const ouvrable = ok && src && onOuvrir;
  const Racine = ouvrable ? "button" : "div";
  const brille = ok && (b.rarity === "epique" || b.rarity === "legend");
  return (
    <Racine {...(ouvrable
        ? { type: "button", onClick: () => onOuvrir(src), className: `gr-press gr-focus${brille ? " gr-brille" : ""}`,
            "aria-label": `${b.label}, rareté ${rarity.label}, débloqué. Voir en grand` }
        : { role: "group", "aria-label": `${b.label}, rareté ${rarity.label}, ${ok ? "débloqué" : "verrouillé"}` })}
      style={{
        fontFamily:"inherit", cursor: ouvrable ? "pointer" : undefined,
        ...(ouvrable ? { "--edge": tint.border, "--depth": "3px" } : null),
        "--retard": `${rang * 0.7}s`,
        display:"flex", flexDirection:"column", alignItems:"center", gap:6,
        minWidth:0, padding:"12px 6px 10px", textAlign:"center", borderRadius:R.md,
        background: ok ? tint.bg : "transparent",
        border: ok ? `2px solid ${tint.border}` : `2px dashed ${C.border}`,
        opacity: ok ? 1 : 0.6,
      }}>
      {src ? (
        <img src={src} alt="" aria-hidden="true" width={56} height={56}
          loading="lazy" decoding="async" draggable={false}
          onError={() => setImageKo(true)}
          className={ok ? "gr-in-pop gr-delay" : undefined}
          style={{
            "--d": Math.min(rang, 8) + 3,
            width:56, height:56, flexShrink:0, objectFit:"contain",
            // Débloqué : tranche sous l'autocollant, comme les surfaces
            // pressables. Verrouillé : gris et plat.
            filter: ok ? `drop-shadow(0 3px 0 ${tint.border})` : "grayscale(1) contrast(.85)",
            opacity: ok ? 1 : 0.55,
          }} />
      ) : (
      <span aria-hidden="true" className={ok ? "gr-in-pop gr-delay" : undefined} style={{
        "--d": Math.min(rang, 8) + 3,
        width:42, height:42, flexShrink:0, borderRadius:R.pill,
        display:"flex", alignItems:"center", justifyContent:"center",
        background: ok ? tint.icon : C.surface2,
        color: ok ? C.onPrimaryBtn : C.text3,
      }}>
        <Ti name={b.icon} size={22} color="currentColor" />
      </span>
      )}
      <div style={{ fontSize:T.micro, fontWeight:700, lineHeight:1.25, color: ok ? tint.text : C.text2 }}>{b.label}</div>
      <span style={{
        marginTop:"auto", fontSize:T.micro, fontWeight:700, lineHeight:1.2,
        padding:"1px 6px", borderRadius:R.xs,
        letterSpacing:".04em", textTransform:"uppercase",
        background: ok ? rarity.bg : C.surface2, color: ok ? rarity.fg : C.text2,
      }}>{rarity.label}</span>
    </Racine>
  );
}

export { ProgressScreen };
