// Tocaí — src/screens/toolbox/sonsGrattage.js
// Lecteur de l'entraîneur de rythmiques (Outils › Rythmique) : chargement des
// sons, horloge, décompte, clic et accélération.
//
// Le jeu est décrit geste par geste dans music/jeuGrattage.js et joué corde par
// corde par cordesGrattage.js : aucune boucle, le tempo est libre de 40 à 160.
import * as Tone from "tone";
import { unlockAudio } from "../../audioEngine.js";
import { deplierMotif, tempoAccelere, mesuresParTour, bornerBpm } from "../../music/grattage.js";
import { STYLES, styleDe, accordDuMotif, accordALaCase, notesNecessaires, creerMain } from "../../music/jeuGrattage.js";
import { creerCordes, notesACharger, retardDecodeur } from "./cordesGrattage.js";

const BASE = (import.meta.env?.BASE_URL ?? "/") + "audio/";
const DOSSIER = BASE + "cordes/";
const CLICS = { fort: "hd/batterie/rim_16.mp3", faible: "hd/batterie/rim_8.mp3" };

/** Les trois façons de travailler. */
export const MODES = [
  { id: "ecouter", label: "Écouter", detail: "Le modèle seul, pour entendre la rythmique" },
  { id: "jouer",   label: "Jouer avec", detail: "Le modèle plus bas, tu joues par-dessus" },
  { id: "seul",    label: "Flèches et clic", detail: "Sans guitare : à toi de jouer" },
];

/**
 * Niveau (dB) du modèle : plus bas quand on joue par-dessus. Les coups brefs
 * (skank, cordes étouffées) sont remontés pour paraître aussi forts que les
 * accords tenus ; écarts mesurés.
 */
const niveauModele = ({ mode, son, motif }) =>
  (mode === "jouer" ? -11 : 1) + (son === "etouffe" ? 5 : styleDe(motif) === "skank" ? 4 : 0);

// ── Sons ───────────────────────────────────────────────────────────────────

let socle = null;        // promesse : description, planches et clics
const notes = new Map(); // nom → promesse d'AudioBuffer
const sons = new Map();  // nom → AudioBuffer prêt à jouer

const charger = async (url) => (await Tone.ToneAudioBuffer.fromUrl(url)).get();

function chargerSocle() {
  if (!socle) {
    socle = (async () => {
      const r = await fetch(DOSSIER + "cordes.json");
      if (!r.ok) throw new Error(`cordes.json : ${r.status}`);
      const banque = await r.json();
      const planches = [banque.percussions.f, ...Object.values(banque.etouffes).map(e => e.f)];
      const [repere, fort, faible] = await Promise.all([
        charger(DOSSIER + "repere.mp3"), charger(BASE + CLICS.fort), charger(BASE + CLICS.faible),
        ...planches.map(async f => sons.set(f, await charger(DOSSIER + f))),
      ]);
      return { banque: { ...banque, sons, retard: retardDecodeur(repere) }, clic: { fort, faible }, planches };
    })();
    socle.catch(() => { socle = null; });
  }
  return socle;
}

function chargerNote(nom) {
  if (!notes.has(nom)) {
    const p = charger(`${DOSSIER}${nom}.mp3`).then(b => { if (notes.get(nom) === p) sons.set(nom, b); });
    notes.set(nom, p);
    p.catch(() => { if (notes.get(nom) === p) notes.delete(nom); });
  }
  return notes.get(nom);
}

/**
 * Charge de quoi jouer un motif sur une grille d'accords. Les notes des autres
 * exercices sont oubliées (elles restent dans le cache du navigateur) : toutes
 * décodées, elles pèseraient plus de 100 Mo en mémoire.
 */
async function chargerPour(motif, grille) {
  const s = await chargerSocle();
  const { essentiels, variantes } = notesACharger(s.banque, STYLES[styleDe(motif)].guitare, notesNecessaires(motif, grille));
  await Promise.all(essentiels.map(chargerNote));
  const utiles = new Set([...essentiels, ...variantes]);
  for (const nom of notes.keys()) if (!utiles.has(nom)) { notes.delete(nom); sons.delete(nom); }
  // Les variantes arrivent pendant l'écoute ; s'il en manque une, on s'en passe.
  Promise.all(variantes.map(chargerNote)).catch(() => {});
  return s;
}

// ── Lecteur ────────────────────────────────────────────────────────────────

/**
 * Planifie le motif sur le Transport et rappelle l'écran à chaque case.
 * `rappels` : { onCase(index), onDecompte(n | null), onTempo(bpm), onAccord(id | null) }.
 * Les réglages se changent en cours de lecture.
 *
 * Certains gestes précèdent leur temps (les doigts qui quittent un accord, le
 * retour de la pompe) : chaque case est donc jouée un quart de temps à
 * l'avance, sur une horloge plus fine que la grille affichée.
 */
export function creerLecteur(rappels = {}) {
  const etat = {
    motif: null, cases: [], son: "etouffe", accord: null, grille: [], mode: "ecouter", clic: true,
    bpm: 80, acceleration: false, depart: 80, decompte: true,
  };
  let clics = null, main = null, cordes = null, bus = null, busClic = null, limiteur = null;
  let idRepete = null, tic = 0, parCase = 1, toursDebut = 0, demande = 0;
  let attente = {}; // réglages changés pendant un chargement

  const transport = () => Tone.getTransport();
  const brut = () => Tone.getContext().rawContext;
  const dessiner = (f, time) => Tone.getDraw().schedule(f, time);
  const tour = () => (etat.cases.length ? Math.floor(Math.max(0, tic / parCase) / etat.cases.length) : 0);

  function jouerClic(time, fort) {
    const src = new Tone.ToneBufferSource(fort ? clics.fort : clics.faible).connect(busClic);
    src.onended = () => src.dispose();
    src.start(time, 0, undefined, Tone.dbToGain(fort ? -4 : -7));
  }

  function nbDecompte(motif) {
    const parMesure = motif.temps / mesuresParTour(motif);
    if (parMesure < 3) return parMesure * 2;  // 6/8 : deux mesures de pulsations
    return Math.min(parMesure, 4);
  }

  /** Les gestes de la case `k`, dont le temps tombe en `T`. */
  function jouerCase(k, T) {
    const dc = 60 / transport().bpm.value / etat.motif.pas, maintenant = brut().currentTime;
    for (const g of main.gestes({ motif: etat.motif, cases: etat.cases, k, T, dc, son: etat.son, grille: etat.grille })) cordes.jouer(g, maintenant);
  }

  /** Décompte, clic, tempo et affichage de la case `k`. */
  function marquerCase(k, time) {
    const m = etat.motif, n = etat.cases.length;
    if (k < 0) {
      if ((k % m.pas) === 0) {
        const reste = -k / m.pas;
        jouerClic(time, reste === nbDecompte(m));
        dessiner(() => rappels.onDecompte?.(reste), time);
      }
      return;
    }
    const i = k % n;
    if (k === 0) dessiner(() => rappels.onDecompte?.(null), time);
    if (i === 0 && etat.acceleration) {
      const bpm = tempoAccelere(etat.depart, (tour() - toursDebut) * mesuresParTour(m));
      if (bpm !== Math.round(transport().bpm.value)) {
        transport().bpm.setValueAtTime(bpm, time);
        etat.bpm = bpm;
        dessiner(() => rappels.onTempo?.(bpm), time);
      }
    }
    const c = etat.cases[i];
    if (c.sous === 0 && (etat.clic || etat.mode === "seul")) jouerClic(time, c.temps % (m.temps / mesuresParTour(m)) === 0);
    const accord = accordALaCase(m, etat.grille, n, k);
    dessiner(() => { rappels.onAccord?.(accord); rappels.onCase?.(i); }, time);
  }

  function surTic(time) {
    if (!etat.motif) return;
    const place = ((tic % parCase) + parCase) % parCase, k = Math.floor(tic / parCase);
    if (place === 0) marquerCase(k, time);
    if (place === parCase - 1 && k + 1 >= 0 && etat.mode !== "seul") {
      jouerCase(k + 1, time + 60 / transport().bpm.value / etat.motif.pas / parCase);
    }
    tic += 1;
  }

  function arreterTout() {
    const tr = transport();
    if (idRepete != null) { tr.clear(idRepete); idRepete = null; }
    tr.stop();
    if (cordes) {
      const c = cordes;
      cordes = null;
      c.couper(brut().currentTime);
      setTimeout(() => c.dispose(), 900); // après la fin de la résonance
    }
  }

  return {
    /** Renvoie false si la lecture a été arrêtée ou relancée pendant le chargement. */
    async demarrer(reglages) {
      const moi = ++demande;
      attente = {};
      await unlockAudio();
      const grille = accordDuMotif(reglages.motif, reglages.accord).grille;
      const s = await chargerPour(reglages.motif, grille);
      if (moi !== demande) return false;
      clics = s.clic;
      arreterTout();
      Object.assign(etat, reglages, attente, { grille });
      etat.cases = deplierMotif(etat.motif);
      etat.bpm = etat.depart = bornerBpm(etat.bpm);
      if (!bus) {
        limiteur = new Tone.Limiter(-4).toDestination(); // attaque de 3 ms : marge de 4 dB
        bus = new Tone.Volume(0).connect(limiteur);
        busClic = new Tone.Volume(0).toDestination();
      }
      bus.volume.value = niveauModele(etat);
      bus.mute = etat.mode === "seul";
      main = creerMain();
      cordes = creerCordes(brut(), s.banque, STYLES[styleDe(etat.motif)].guitare);
      Tone.connect(cordes.sortie, bus);
      const tr = transport();
      tr.stop(); tr.cancel(0);
      tr.bpm.value = etat.bpm;
      parCase = { 1: 4, 2: 2, 3: 2, 4: 1 }[etat.motif.pas] ?? 1;
      // Un tic d'avance : la première case se prépare aussi.
      tic = (etat.decompte ? -nbDecompte(etat.motif) * etat.motif.pas : 0) * parCase - 1;
      toursDebut = 0;
      idRepete = tr.scheduleRepeat(surTic, `${Math.round(tr.PPQ / etat.motif.pas / parCase)}i`, 0);
      tr.start("+0.08");
      return true;
    },
    arreter() {
      demande += 1;
      arreterTout();
      rappels.onCase?.(-1);
      rappels.onDecompte?.(null);
      rappels.onAccord?.(null);
    },
    /** Change un réglage en cours de lecture. */
    regler(changes) {
      const { accord, ...reste } = changes;
      Object.assign(etat, reste);
      Object.assign(attente, reste);
      if (accord && etat.motif && idRepete != null) {
        // La nouvelle grille prend la suite dès que ses notes sont là.
        const moi = ++demande, { grille } = accordDuMotif(etat.motif, accord);
        chargerPour(etat.motif, grille).then(() => { if (moi === demande) etat.grille = grille; }).catch(() => {});
      }
      if ("bpm" in changes) {
        // Tempo changé à la main : l'accélération repart de là.
        etat.bpm = etat.depart = bornerBpm(changes.bpm);
        toursDebut = tour();
        try { transport().bpm.value = etat.bpm; } catch { /* pas d'audio */ }
      }
      if (changes.acceleration) {
        etat.depart = etat.bpm;
        toursDebut = tour() + 1;
      }
      if (("mode" in changes || "son" in changes) && bus && etat.motif) {
        bus.mute = etat.mode === "seul";
        if (!bus.mute) bus.volume.rampTo(niveauModele(etat), 0.05);
      }
    },
    dispose() {
      this.arreter();
      try { bus?.dispose(); busClic?.dispose(); limiteur?.dispose(); } catch { /* noop */ }
      bus = busClic = limiteur = null;
    },
  };
}
