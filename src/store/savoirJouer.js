// Tocaí — store/savoirJouer.js
// « Ce que tu sais jouer » : les exercices guitare en main, classés d'après la
// DERNIÈRE réponse de l'élève (propre, presque, à revoir). Logique pure.
//
// Ce n'est ni un total de choses faites ni un score : un exercice raté la
// dernière fois quitte la liste « propre », et y revient quand il repasse bien.
//
// Laissés de côté :
//   • les exercices sur le manche de l'écran (toucher les bonnes cases) : on y
//     retrouve des positions, on n'y joue pas ;
//   • ceux faits avant qu'on demande son avis à l'élève : ils sont comptés à
//     part (`sansAvis`), pas présentés comme sus.
import { QUALITY } from "./reviewEngine.js";
import { prochainPassage } from "./autoEvaluation.js";
import { todayStr } from "./dates.js";

/**
 * @returns {{ propres:Array, enTravail:Array, presque:number, aRevoir:number, sansAvis:number, note:number }}
 *   propres    { ex, passage } : les plus récemment joués d'abord
 *   enTravail  { ex, passage, choix } : « presque » d'abord, les plus proches du but
 *   note       nombre d'exercices qui ont une réponse
 */
export function savoirJouer(exercices, state, today = todayStr()) {
  const propres = [], presque = [], aRevoir = [];
  let sansAvis = 0;
  for (const ex of exercices || []) {
    if (ex.type === "fretboard_exercise") continue;
    const h = state?.exerciseHistory?.[ex.id];
    const ligne = { ex, choix: h?.quality, vu: h?.lastSeen || "", passage: prochainPassage(state?.exerciseHistory, ex.id, today) };
    if (h?.quality === QUALITY.GOOD) propres.push(ligne);
    else if (h?.quality === QUALITY.HARD) presque.push(ligne);
    else if (h?.quality === QUALITY.AGAIN) aRevoir.push(ligne);
    else if (h || state?.completedExercises?.[ex.id]) sansAvis++;
  }
  const recents = (a, b) => b.vu.localeCompare(a.vu);
  return {
    propres: propres.sort(recents),
    enTravail: [...presque.sort(recents), ...aRevoir.sort(recents)],
    presque: presque.length, aRevoir: aRevoir.length, sansAvis,
    note: propres.length + presque.length + aRevoir.length,
  };
}
