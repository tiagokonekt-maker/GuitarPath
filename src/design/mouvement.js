// Tocaí — design/mouvement.js
// La carte qui s'envole : même geste dans les leçons, les quiz et la révision.
// API Web Animations du navigateur, aucune bibliothèque.
import { useCallback, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "./hooks.js";

/**
 * La carte quittée part sur le côté : une copie inerte, posée par-dessus la
 * pile puis retirée. React a déjà affiché la suivante, rien n'attend la fin
 * de l'animation, et on peut enchaîner les cartes aussi vite qu'on veut.
 * Renvoie la copie (ou undefined).
 */
export function faireSortir(el, decalageY = 0) {
  if (!el?.animate || !el.parentElement) return undefined;
  const copie = el.cloneNode(true);
  copie.removeAttribute("id");
  copie.querySelectorAll("[id]").forEach(e => e.removeAttribute("id"));
  copie.setAttribute("aria-hidden", "true");
  copie.inert = true;
  copie.classList.add("gr-sortie");
  copie.style.top = `${decalageY}px`;
  const depart = { translate: el.style.translate || "0px 0px", rotate: el.style.rotate || "0deg", opacity: 1 };
  el.parentElement.append(copie);
  const fin = () => copie.remove();
  copie.animate([depart, { translate: "-112% 0px", rotate: "-7deg", opacity: 0.6 }],
    { duration: 300, easing: "cubic-bezier(.4,0,.7,.4)", fill: "forwards" }).finished.then(fin, fin);
  setTimeout(fin, 700);   // onglet masqué : l'animation peut ne jamais finir
  return copie;
}

/** Ramène le haut de `el` à l'écran s'il est passé au-dessus. */
export function remonterEnHaut(el) {
  const haut = el?.getBoundingClientRect().top;
  if (haut < 0) window.scrollBy({ top: haut, behavior: "instant" });
}

/**
 * Défile en douceur, juste assez pour que le bas de `el` soit à `marge` px
 * du bas de l'écran. Renvoie de quoi l'arrêter net : le défilement doux du
 * navigateur, lui, continue sous la question suivante quand on enchaîne vite.
 */
export function defilerJusqua(el, marge, { doux = true, duree = 260 } = {}) {
  const ecart = el ? el.getBoundingClientRect().bottom + marge - window.innerHeight : 0;
  if (ecart <= 0) return () => {};
  if (!doux) { window.scrollBy({ top: ecart, behavior: "instant" }); return () => {}; }
  const depart = window.scrollY, t0 = performance.now();
  let image = requestAnimationFrame(function pas(t) {
    const p = Math.min(1, Math.max(0, (t - t0) / duree));
    window.scrollTo({ top: depart + ecart * (1 - (1 - p) ** 3), behavior: "instant" });
    if (p < 1) image = requestAnimationFrame(pas);
  });
  return () => cancelAnimationFrame(image);
}

/**
 * Enchaînement des questions d'un quiz. `cle` : la question affichée.
 *   carteRef  à poser sur la carte de la question
 *   sortir    à appeler dans le geste, juste avant de changer de question
 * Au changement, la carte suivante est ramenée en haut si on avait défilé.
 */
export function useCarteVolante(cle) {
  const carteRef = useRef(null);
  const sortie = useRef(null);
  const reduit = useReducedMotion();
  const sortir = useCallback(() => {
    const el = carteRef.current;
    if (!el) return;
    sortie.current = { haut: el.getBoundingClientRect().top, copie: reduit ? undefined : faireSortir(el) };
  }, [reduit]);
  useLayoutEffect(() => {
    const s = sortie.current;
    sortie.current = null;
    const ecran = carteRef.current?.closest(".gr-ecran");
    if (!s || !ecran) return;
    remonterEnHaut(ecran);
    if (s.copie) s.copie.style.top = `${s.haut - s.copie.parentElement.getBoundingClientRect().top}px`;
  }, [cle]);
  return { carteRef, sortir };
}
