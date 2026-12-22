// Tocaí — src/screens/ToolboxScreen.jsx
// Boîte à outils : métronome, rythmiques de grattage, accordeur, lecteur d'accords, manche,
// éditeur de tablature, lecteur de morceaux, et guides pratiques (les leçons
// « annexes » : cordes, ampli, écrire un morceau). Jam Session et Ear Training
// sont dans Pratique : on y joue, on n'y règle rien.
//
// Chaque outil vit dans son propre module (src/screens/toolbox/) et n'est
// chargé qu'à l'ouverture de son onglet : ouvrir « Outils » ne télécharge
// plus Tone.js, l'accordeur et l'éditeur de tab d'un seul bloc.
import { useState, lazy, Suspense } from "react";
import { R, T } from "../design/tokens.js";
import { useC } from "../design/ThemeContext.jsx";
import { Ti } from "../design/Ti.jsx";
import { Sticker } from "../design/Sticker.jsx";
import { relief } from "../design/hooks.js";
import { BackButton, ListGroup, ListRow, LoadingScreen, ScreenHero } from "../design/ui.jsx";
import { estModuleAnnexe } from "../store/pathEngine.js";

const Metronome   = lazy(() => import("./toolbox/Metronome.jsx").then(m => ({ default: m.Metronome })));
const Rythmique   = lazy(() => import("./toolbox/Rythmique.jsx").then(m => ({ default: m.Rythmique })));
const Tuner       = lazy(() => import("./toolbox/Tuner.jsx").then(m => ({ default: m.Tuner })));
const ChordPlayer = lazy(() => import("./toolbox/ChordPlayer.jsx").then(m => ({ default: m.ChordPlayer })));
const TabEditor   = lazy(() => import("./toolbox/TabEditor.jsx").then(m => ({ default: m.TabEditor })));
const Morceaux    = lazy(() => import("./toolbox/Morceaux.jsx").then(m => ({ default: m.Morceaux })));
const LessonView  = lazy(() => import("./CoursesScreen.jsx").then(m => ({ default: m.LessonView })));
const FretboardExplorer = lazy(() => import("./FretboardExplorer.jsx").then(m => ({ default: m.FretboardExplorer })));

// `sticker` : illustration de l'onglet (icône en repli). Accords et Manche
// reprennent l'emblème déjà vu ailleurs pour la même chose.
const ONGLETS_OUTILS = [
  { id:"metronome", label:"Métronome",    icon:"clock",       sticker:"outil_metronome" },
  { id:"rythmique", label:"Rythmique",    icon:"music",       sticker:"module_rhythm" },
  { id:"tuner",     label:"Accordeur",    icon:"microphone",  sticker:"outil_accordeur" },
  { id:"chords",    label:"Accords",      icon:"music",       sticker:"module_harmony" },
  { id:"neck",      label:"Manche",       icon:"guitar-pick", sticker:"module_neck" },
  { id:"tablature", label:"Tablature",    icon:"notebook",    sticker:"outil_tablature" },
  { id:"morceaux",  label:"Morceaux",     icon:"headphones",  sticker:"outil_morceaux" },
  { id:"guides",    label:"Guides",       icon:"books",       sticker:"module_annexes" },
];
const OUTILS_INTERNES = new Set(ONGLETS_OUTILS.map(t => t.id));
const idOnglet = (id) => `outil-onglet-${id}`;
const ID_PANNEAU = "outil-panneau";

const OUTIL_PAR_ID = {
  metronome: Metronome,
  rythmique: Rythmique,
  tuner:     Tuner,
  chords:    ChordPlayer,
  tablature: TabEditor,
  morceaux:  Morceaux,
};

const TITRE = "Boîte à outils";
const SOUS_TITRE = "Tout ce qu'il faut pour pratiquer";

/**
 * Tuile de la grille d'outils : icône au-dessus du libellé, en relief.
 * Sélectionnée, elle prend la teinte primaire (fond, bordure et tranche).
 * Les attributs (role, id, aria-*, tabIndex, onClick) passent au bouton.
 */
function OngletOutil({ icon, sticker, actif = false, children, ...rest }) {
  const C = useC();
  const bord = actif ? C.primary : C.border;
  return (
    <button
      type="button"
      className="gr-press gr-focus"
      style={{
        ...relief(bord, 3),
        minWidth: 0, minHeight: 64, padding: "8px 2px",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4,
        background: actif ? C.primaryL : C.surface,
        border: `2px solid ${bord}`, borderRadius: R.md,
        color: actif ? C.primaryD : C.text2,
        fontFamily: "inherit", fontSize: 12, fontWeight: 700, lineHeight: 1.2, textAlign: "center",
      }}
      {...rest}
    >
      <Sticker id={sticker} size={28} deborde={2} repli={<Ti name={icon} size={18} color={actif ? C.primary : C.text3} />} />
      {children}
    </button>
  );
}

const STICKER_GUIDE = { "annexes-cordes": "etape_guitare", "annexes-ampli": "etape_jouer", "annexes-morceau": "outil_tablature" };
/** Guides pratiques : les leçons facultatives, hors du parcours. */
function Guides({ lecons, faites, onOuvrir }) {
  const C = useC();
  return (
    <section aria-labelledby="titre-guides" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <h2 id="titre-guides" style={{ margin: 0, fontSize: T.h3, fontWeight: 800, color: C.text, letterSpacing: "-.3px" }}>Guides pratiques</h2>
      <ListGroup>
        {lecons.map(l => (
          <ListRow key={l.id} title={l.title} detail={`${l.duration} min${faites?.[l.id] ? " · lu" : ""}`}
            lead={<Sticker id={STICKER_GUIDE[l.id] || "module_annexes"} size={36} deborde={3} repli={<Ti name="books" size={22} color={C.primary} />} />}
            onClick={() => onOuvrir(l)} />
        ))}
      </ListGroup>
    </section>
  );
}

/**
 * @param outilInitial   onglet imposé par un lien profond (navigate("toolbox",
 *                       { outil })) : prime sur l'onglet mémorisé, et devient
 *                       le nouvel onglet mémorisé.
 * @param morceauInitial avec l'onglet « morceaux », le morceau à ouvrir.
 * @param dispatch       transmis aux outils qui comptent du temps de jeu.
 * @param state, content pour les guides (leçons facultatives).
 */
function ToolboxScreen({ onBack, dispatch, state, content, outilInitial = null, morceauInitial = null }) {
  const C = useC();
  // L'outil actif est mémorisé : revenir dans Outils ramène là où on était
  // (au milieu d'une tab, par exemple), pas systématiquement au métronome.
  const [tab, setTabBrut] = useState(() => {
    if (OUTILS_INTERNES.has(outilInitial)) {
      try { localStorage.setItem("groply:outil-actif", outilInitial); } catch { /* noop */ }
      return outilInitial;
    }
    try { const t = localStorage.getItem("groply:outil-actif"); if (OUTILS_INTERNES.has(t)) return t; } catch { /* noop */ }
    return "metronome";
  });
  // Le morceau demandé n'est ouvert qu'une fois : changer d'onglet puis
  // revenir à Morceaux ramène à la liste, pas au morceau du lien.
  const [morceauDemande, setMorceauDemande] = useState(outilInitial === "morceaux" ? morceauInitial : null);
  const setTab = (t) => { setTabBrut(t); setMorceauDemande(null); try { localStorage.setItem("groply:outil-actif", t); } catch { /* noop */ } };
  const [guide, setGuide] = useState(null);

  // Navigation clavier du tablist (motif ARIA « tabs ») : flèches gauche /
  // droite d'un onglet à l'autre (en boucle), Début / Fin pour les extrémités.
  // Un seul onglet est atteignable à la touche Tab (tabIndex itinérant) ;
  // l'activation suit le focus, comme un clic.
  const onKeyDownOnglets = (e) => {
    const i = ONGLETS_OUTILS.findIndex(t => t.id === tab);
    const n = ONGLETS_OUTILS.length;
    const cible =
      e.key === "ArrowRight" ? (i + 1) % n
      : e.key === "ArrowLeft" ? (i - 1 + n) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : null;
    if (cible == null) return;
    e.preventDefault();
    const id = ONGLETS_OUTILS[cible].id;
    setTab(id);
    document.getElementById(idOnglet(id))?.focus();
  };

  const Outil = OUTIL_PAR_ID[tab];

  if (guide) return (
    <Suspense fallback={<LoadingScreen texte="Chargement…" hauteur={240} />}>
      <LessonView lesson={guide} state={state} dispatch={dispatch} quiz={content.quiz} onBack={() => setGuide(null)} />
    </Suspense>
  );

  return (
    <div style={{ paddingBottom: 30 }}>
      {/* Avec un bouton retour (arrivée depuis la séance du jour, une fin de
          leçon…), le titre se range à sa droite : il passe alors en enfant
          du bandeau, avec la même typographie. */}
      <ScreenHero
        image="/sunrise.jpg" color="#b7a0c8" overlay="rgba(160,55,0,.5)" position="center 40%"
        title={onBack ? undefined : TITRE}
        subtitle={onBack ? undefined : SOUS_TITRE}
      >
        {onBack && (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BackButton onClick={onBack} label="Retour"
              tint={{ bg: C.surface, border: C.primaryBorder, icon: C.primaryD }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <h1 style={{ margin: 0, fontSize: T.h1, fontWeight: 800, color: "#fff", letterSpacing: "-.4px", lineHeight: 1.15 }}>{TITRE}</h1>
              <div style={{ fontSize: T.small, fontWeight: 500, color: "rgba(255,255,255,.88)", marginTop: 4, lineHeight: 1.45 }}>{SOUS_TITRE}</div>
            </div>
          </div>
        )}
      </ScreenHero>

      {/* Onglets — en grille : tous les outils se voient d'un coup d'œil
          (4 par ligne sur mobile, 3 sur un très petit écran). */}
      <div role="tablist" aria-label="Outils" onKeyDown={onKeyDownOnglets} className="gr-in"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(76px, 1fr))", gap: 8, padding: "14px 16px 6px" }}>
        {ONGLETS_OUTILS.map(t => {
          const actif = tab === t.id;
          return (
            <OngletOutil
              key={t.id}
              role="tab"
              id={idOnglet(t.id)}
              aria-selected={actif}
              aria-controls={ID_PANNEAU}
              tabIndex={actif ? 0 : -1}
              onClick={() => setTab(t.id)}
              icon={t.icon}
              sticker={t.sticker}
              actif={actif}>
              {t.label}
            </OngletOutil>
          );
        })}
      </div>

      {/* Contenu — seul l'outil actif est chargé (React.lazy). La `key`
          remonte le contenu à chaque changement d'outil : il rejoue son entrée. */}
      <div role="tabpanel" id={ID_PANNEAU} aria-labelledby={idOnglet(tab)} style={{ padding: "12px 16px 0" }}>
        <div key={tab} className="gr-in">
          <Suspense fallback={<LoadingScreen texte="Chargement…" hauteur={240} />}>
            {tab === "morceaux"
              ? <Morceaux dispatch={dispatch} morceauInitial={morceauDemande} />
              : tab === "guides"
              ? <Guides lecons={content.courses.filter(estModuleAnnexe).flatMap(c => c.lessons)} faites={state.completedLessons} onOuvrir={setGuide} />
              : Outil ? <Outil /> : <FretboardExplorer embedded />}
          </Suspense>
        </div>
      </div>

    </div>
  );
}

export { ToolboxScreen };
