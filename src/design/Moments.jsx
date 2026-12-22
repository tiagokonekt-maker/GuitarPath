// Tocaí — design/Moments.jsx
// Montre les récompenses en attente (App.jsx) dès que la personne fait une
// pause : ni pendant une question, ni par-dessus une autre fenêtre.
import { useEffect, useRef, useState } from "react";
import { useEstOccupe } from "./calme.js";
import { useBadgeTints } from "./useBadgeTints.js";
import { stickerSrc } from "./stickers.js";
import { BadgeTrophee } from "./BadgeTrophee.jsx";
import { SerieFete } from "./Serie.jsx";
import { badgesAMontrer } from "../store/moments.js";
import { raisonBadge } from "../store/badges.js";

const PAUSE = 1400;      // l'écran de fin et son arpège passent d'abord
const GARDE = 500;       // un appui déjà parti ne ferme pas la fenêtre

/**
 *   file       moments à montrer (store/moments.js)
 *   occupe     activité plein écran qui ne se signale pas elle-même (jam…)
 *   onSuivant  le premier moment a été vu
 */
export function Moments({ file, state, occupe = false, onSuivant }) {
  const enActivite = useEstOccupe();
  const [ouvert, setOuvert] = useState(false);
  const [etape, setEtape] = useState(0);
  const depuis = useRef(0);
  const { tints, rarities } = useBadgeTints();
  const moment = file[0];

  useEffect(() => {
    if (ouvert || !moment || enActivite || occupe) return undefined;
    const t = setTimeout(() => { depuis.current = performance.now(); setOuvert(true); }, PAUSE);
    return () => clearTimeout(t);
  }, [ouvert, moment, enActivite, occupe]);

  if (!ouvert || !moment) return null;

  const lot = moment.type === "badges" ? badgesAMontrer(moment.ids) : null;
  const fermer = () => {
    if (performance.now() - depuis.current < GARDE) return;
    depuis.current = performance.now();
    if (lot && etape + 1 < lot.badges.length) { setEtape(etape + 1); return; }
    setEtape(0);
    if (file.length <= 1) setOuvert(false);
    onSuivant();
  };

  if (!lot) return <SerieFete moment={moment} state={state} onClose={fermer} />;
  const b = lot.badges[etape];
  return (
    <BadgeTrophee key={b.id} fete b={b} src={stickerSrc(b.id)}
      tint={tints[b.tint]} rarity={rarities[b.rarity]} raison={raisonBadge(b)}
      rang={lot.badges.length > 1 ? `${etape + 1} sur ${lot.badges.length}` : null}
      autres={lot.autres} onClose={fermer} />
  );
}
