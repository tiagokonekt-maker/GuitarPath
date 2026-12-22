// Tocaí — design/calme.js
// Savoir si on peut interrompre la personne. Une récompense (badge, série de
// jours) attend la fin de l'activité : jamais au milieu d'une question.
import { useEffect, useSyncExternalStore } from "react";

let occupations = 0;
const abonnes = new Set();
const prevenir = () => abonnes.forEach(f => f());
const abonner = (f) => { abonnes.add(f); return () => abonnes.delete(f); };

/** Tant que le composant est monté (et `actif`), rien ne doit s'interposer. */
export function useOccupe(actif = true) {
  useEffect(() => {
    if (!actif) return undefined;
    occupations++; prevenir();
    return () => { occupations--; prevenir(); };
  }, [actif]);
}

/** Vrai pendant une activité, ou quand une fenêtre est ouverte. */
export const useEstOccupe = () => useSyncExternalStore(abonner, () => occupations > 0, () => false);
