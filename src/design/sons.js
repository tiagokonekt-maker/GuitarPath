// Tocaí — design/sons.js
// Sons d'interface : clic, bonne réponse, erreur, fin de leçon.
//
// Tout est calculé à la volée (Web Audio) : aucun fichier à télécharger, rien
// à attendre, ça marche hors ligne. Les notes viennent de la pentatonique de
// Do majeur, la même couleur que les fanfares de guitare d'audioEngine.js.
//
// Règles :
//   • un son répond toujours à un geste, jamais à un simple affichage ;
//   • volume bas : ces sons passent sous la guitare, pas devant ;
//   • jamais nécessaire : l'information est aussi à l'écran ;
//   • coupés d'un seul réglage (Réglages › Audio), mémorisé sur l'appareil.
import { useSyncExternalStore } from "react";

const CLE = "groply:sons-interface";
const abonnes = new Set();

/** Vrai sauf si la personne a coupé les sons de l'interface. */
export function sonsActifs() {
  try { return localStorage.getItem(CLE) !== "0"; } catch { return true; }
}

export function definirSonsActifs(actifs) {
  try { localStorage.setItem(CLE, actifs ? "1" : "0"); } catch { /* stockage indisponible */ }
  abonnes.forEach(f => f());
}

const abonner = (f) => { abonnes.add(f); return () => abonnes.delete(f); };
export const useSonsActifs = () => useSyncExternalStore(abonner, sonsActifs, () => true);

// ── Fabrication ──────────────────────────────────────────────────────────────

/** Une lame de bois : fondamentale douce + harmonique très brève à l'attaque. */
function lame(ctx, sortie, { f, t, duree = 0.35, vol = 0.2, brillance = 0.22 }) {
  for (const [rapport, niveau, d] of [[1, vol, duree], [3.98, vol * brillance, Math.min(0.07, duree)]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = f * rapport;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(niveau, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(sortie);
    o.start(t); o.stop(t + d + 0.02);
  }
}

/** Petit clic : une note qui tombe très vite, sans hauteur reconnaissable. */
function tic(ctx, sortie, { de, a, t, vol }) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(de, t);
  o.frequency.exponentialRampToValueAtTime(a, t + 0.03);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
  o.connect(g); g.connect(sortie);
  o.start(t); o.stop(t + 0.06);
}

const SOL4 = 392, DO5 = 523.25, MI5 = 659.25, SOL5 = 783.99, DO6 = 1046.5, MI6 = 1318.5;
// Bonnes réponses d'affilée : la même phrase, un cran plus haut à chaque fois.
const MONTEE = [0, 2, 4, 5];

const LA5 = 880, RE6 = 1174.7, SOL6 = 1568;

export const SONS = {
  clic:   (ctx, s, t) => tic(ctx, s, { de: 640, a: 330, t, vol: 0.16 }),
  retour: (ctx, s, t) => tic(ctx, s, { de: 460, a: 250, t, vol: 0.14 }),
  juste:  (ctx, s, t, { serie = 1 } = {}) => {
    const k = 2 ** (MONTEE[Math.max(0, Math.min(MONTEE.length, serie) - 1)] / 12);
    lame(ctx, s, { f: SOL5 * k, t, duree: 0.2, vol: 0.17 });
    lame(ctx, s, { f: DO6 * k, t: t + 0.085, duree: 0.42, vol: 0.2 });
  },
  // Sans punir : deux notes graves et feutrées, qui descendent d'un ton.
  faux:   (ctx, s, t) => {
    lame(ctx, s, { f: 293.66, t, duree: 0.16, vol: 0.2, brillance: 0.05 });
    lame(ctx, s, { f: 261.63, t: t + 0.11, duree: 0.26, vol: 0.2, brillance: 0.05 });
  },
  // Le couvercle (clac grave), puis les pièces qui montent.
  coffre: (ctx, s, t) => {
    tic(ctx, s, { de: 300, a: 120, t, vol: 0.24 });
    [SOL5, LA5, DO6, RE6, MI6, SOL6].forEach((f, i) => lame(ctx, s, { f, t: t + 0.1 + i * 0.055, duree: 0.3 + i * 0.09, vol: 0.12 }));
  },
  // Le briquet, puis la flamme qui monte.
  serie:  (ctx, s, t) => {
    tic(ctx, s, { de: 900, a: 240, t, vol: 0.16 });
    [DO5, SOL5, DO6].forEach((f, i) => lame(ctx, s, { f, t: t + 0.06 + i * 0.09, duree: 0.34 + i * 0.16, vol: 0.17 }));
  },
  // Quarte ascendante, comme la fanfare de guitare, et un éclat dans l'aigu.
  badge:  (ctx, s, t) => {
    lame(ctx, s, { f: SOL5, t, duree: 0.3, vol: 0.18 });
    [DO6, MI6, SOL6].forEach((f, i) => lame(ctx, s, { f, t: t + 0.12 + i * 0.05, duree: 0.9, vol: 0.13 }));
  },
  fin:    (ctx, s, t) => {
    [SOL4, DO5, MI5, SOL5, DO6].forEach((f, i) => lame(ctx, s, { f, t: t + i * 0.075, duree: 0.5, vol: 0.16 }));
    [DO5, SOL5, MI6].forEach(f => lame(ctx, s, { f, t: t + 0.46, duree: 0.95, vol: 0.12 }));
  },
};

// ── Lecture ──────────────────────────────────────────────────────────────────
let ctx = null, sortie = null, veille = null;

/**
 * Joue un son d'interface. À appeler dans le geste (clic, appui) : c'est la
 * seule condition sous laquelle iOS laisse démarrer l'audio.
 */
export function jouerSon(nom, options) {
  if (!sonsActifs() || !SONS[nom] || typeof window === "undefined") return false;
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC({ latencyHint: "interactive" });
      sortie = ctx.createGain();
      sortie.gain.value = 0.8;
      sortie.connect(ctx.destination);
    }
    if (ctx.state !== "running") ctx.resume();
    SONS[nom](ctx, sortie, ctx.currentTime + 0.005, options);
    // Au repos, le contexte s'endort : il ne consomme rien entre deux gestes.
    clearTimeout(veille);
    veille = setTimeout(() => { ctx?.suspend?.(); }, 5000);
    return true;
  } catch { return false; }
}
