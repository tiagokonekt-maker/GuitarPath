// Tocaí — design/onglets.js
// La barre d'onglets s'efface pendant une activité (leçon, révision, quiz,
// vérification) : l'écran a déjà sa croix pour sortir et ses boutons en bas.
// Tout ce qui se cale sur la barre lit sa hauteur ici, jamais NAV_HEIGHT.
import { useLayoutEffect, useSyncExternalStore } from "react";
import { NAV_HEIGHT } from "./nav.js";

let activites = 0;
const abonnes = new Set();
const prevenir = () => abonnes.forEach(f => f());
const abonner = (f) => { abonnes.add(f); return () => abonnes.delete(f); };

/** Tant que le composant est monté, la barre d'onglets est cachée. */
export function useSansOnglets() {
  // Avant l'affichage : sinon la barre clignote à l'ouverture.
  useLayoutEffect(() => {
    activites++; prevenir();
    return () => { activites--; prevenir(); };
  }, []);
}

/** Hauteur occupée par la barre d'onglets : 0 quand elle est cachée. */
export const useHauteurOnglets = () => useSyncExternalStore(abonner, () => (activites > 0 ? 0 : NAV_HEIGHT), () => NAV_HEIGHT);
