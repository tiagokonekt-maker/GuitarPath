// Tocaí — src/screens/toolbox/sonsGrattage.js
// Moteur sonore de l'entraîneur de rythmiques (Outils › Rythmique).
//
// Principe : UN ÉCHANTILLON PAR COUP, déclenché par le Transport de Tone.js.
// Jamais une boucle étirée : le tempo se règle librement de 40 à 160 BPM sans
// le moindre artefact, puisque chaque coup reste l'enregistrement d'origine.
//
// Deux sons : « cordes étouffées » (chaque coup fait « tchk », le rythme seul)
// ou « accord » (l'accord choisi sonne ; les coups marqués x restent étouffés).
// Les prises sont décrites dans public/audio/grattage/banque.json ; le choix
// d'une prise par coup est dans src/music/banqueGrattage.js. Changer de banque
// (tes propres enregistrements) ne demande que de remplacer ce dossier.
//
// Le coup suivant étouffe le précédent, comme la main sur les cordes ; un coup
// dans le vide laisse sonner : on choisit alors une prise qui tient jusqu'au
// coup suivant. Chaque prise est ramenée au même diapason (justesse mesurée).
// Variation humaine : quelques ms, moins d'un dB, prise différente de la
// précédente (grattage.js › humaniser).
//
// Banque « prises » (version 2, tes enregistrements) : chaque coup vient
// d'une vraie rythmique jouée en continu, découpée avec son contexte. Le coup
// commence 20 ms avant son attaque (l'amorce, qui contient la fin du coup
// d'avant) et le précédent s'efface pendant ce temps : un fondu enchaîné.
// L'échantillon est choisi d'après le coup d'avant et la résonance voulue,
// il garde le décalage du guitariste sur le clic (son groove), et seule la
// nuance voulue par le motif corrige son volume. Pour passer à cette banque :
// banc/grattages-brut/outils/construire.mjs.
import * as Tone from "tone";
import { unlockAudio } from "../../audioEngine.js";
import {
  deplierMotif, nuanceDb, nuanceGolpe, humaniser, tempoAccelere, mesuresParTour, bornerBpm,
  NIVEAU_GOLPE_DB, NIVEAU_FRAPPE_DB,
} from "../../music/grattage.js";
import {
  choisirPrise, choisirGolpe, choisirSegment, choisirGolpeSegment, correctionDb, estBanquePrises, fichiersDeBanque,
} from "../../music/banqueGrattage.js";

const BASE = (import.meta.env?.BASE_URL ?? "/") + "audio/";
const DOSSIER = "grattage/";

/** Les trois façons de travailler. */
export const MODES = [
  { id: "ecouter", label: "Écouter", detail: "Le modèle seul, pour entendre la rythmique" },
  { id: "jouer",   label: "Jouer avec", detail: "Le modèle plus bas, tu joues par-dessus" },
  { id: "seul",    label: "Flèches et clic", detail: "Sans guitare : à toi de jouer" },
];

// Niveaux (dB) du bus du modèle selon le mode.
const NIVEAU_MODELE = { ecouter: 0, jouer: -12, seul: 0 };
// Niveau visé pour chaque prise (normalisation) : le volume perçu d'un coup
// est celui de son moment le plus fort, mesuré sur 50 ms dans le premier
// quart de seconde. Tous les coups d'un même son sortent ainsi au même volume ;
// seule la nuance du motif les distingue.
const SONIE_CIBLE_DB = -15;
// Crête maximale d'une prise de grattage avant la nuance du motif. Les
// percussions (golpe, frappe) sont des claquements : beaucoup de crête pour
// peu d'énergie, elles ont droit à plus.
const CRETE_MAX = 0.5;
const CRETE_MAX_PERCUSSION = 0.95;


// Banque « prises » : fondu enchaîné entre deux coups (s), un peu plus que
// l'amorce ; groove gardé au plus (s), au-delà ce serait une erreur de prise.
const FONDU = 0.03;
const GROOVE_MAX = 0.03;

const FICHIERS_CLIC = { fort: "hd/batterie/rim_16.mp3", faible: "hd/batterie/rim_8.mp3" };

let banquePromesse = null;
let chargement = null;

/** La description de la banque (banque.json), chargée une fois. */
export function chargerBanque() {
  if (!banquePromesse) {
    banquePromesse = fetch(BASE + DOSSIER + "banque.json").then(r => {
      if (!r.ok) throw new Error(`banque.json : ${r.status}`);
      return r.json();
    });
    banquePromesse.catch(() => { banquePromesse = null; });
  }
  return banquePromesse;
}

/**
 * Charge (une fois) la banque et ses fichiers.
 * Renvoie { banque, buffers: Map(fichier → buffer), gains: Map(prise → gain),
 * tchk: Map(fichier → buffer), clic: { fort, faible } }.
 */
export function chargerSonsGrattage() {
  if (chargement) return chargement;
  chargement = (async () => {
    const banque = await chargerBanque();
    const charger = (chemin) => Tone.ToneAudioBuffer.fromUrl(BASE + chemin);
    const buffers = new Map();
    await Promise.all(fichiersDeBanque(banque).map(async f => buffers.set(f, await charger(DOSSIER + f))));
    const clic = async () => {
      const [fort, faible] = await Promise.all([charger(FICHIERS_CLIC.fort), charger(FICHIERS_CLIC.faible)]);
      return { fort, faible };
    };
    // Banque « prises » : les volumes sont déjà réglés (segment.gain).
    if (estBanquePrises(banque)) return { banque, buffers, gains: new Map(), tchk: new Map(), clic: await clic() };
    // « tchk » provisoire : l'attaque d'un coup franc, coupée net.
    const tchk = new Map();
    const prises = [
      ...Object.values(banque.etouffe ?? {}).flat(),
      ...Object.values(banque.percussion ?? {}).flat(),
      ...(banque.accords ?? []).flatMap(a => ["bas", "haut", "basCourt", "hautCourt"].flatMap(k => a[k] ?? [])),
    ];
    for (const p of prises) if (p.tchk && !tchk.has(p.f)) tchk.set(p.f, construireTchk(buffers.get(p.f)));
    // Chaque prise ramenée au même volume perçu : la nuance vient ensuite du
    // motif, le timbre de la prise (un coup fort enregistré sonne plus
    // brillant). La crête est plafonnée, sinon un accent saturerait.
    const percussions = new Set(Object.values(banque.percussion ?? {}).flat());
    const gains = new Map();
    for (const p of prises) {
      const buf = p.tchk ? tchk.get(p.f) : buffers.get(p.f);
      const debut = p.tchk ? 0 : p.debut ?? 0;
      const duree = p.tchk ? buf.duration : p.duree ?? buf.duration - debut;
      const { sonie, crete } = niveau(buf, debut, duree);
      const plafond = percussions.has(p) ? CRETE_MAX_PERCUSSION : CRETE_MAX;
      gains.set(p, (p.gain ?? 1) * Math.min(Tone.dbToGain(SONIE_CIBLE_DB - sonie), plafond / crete));
    }
    return { banque, buffers, gains, tchk, clic: await clic() };
  })();
  chargement.catch(() => { chargement = null; });
  return chargement;
}

/** RMS (dB) et crête d'une fenêtre d'un buffer. */
function niveau(buf, debut, duree) {
  const d = buf.getChannelData(0);
  const sr = buf.sampleRate;
  const i0 = Math.round(sr * debut);
  const n = Math.max(1, Math.min(d.length - i0, Math.round(sr * duree)));
  let crete = 1e-6;
  for (let i = i0; i < i0 + n; i++) crete = Math.max(crete, Math.abs(d[i]));
  // sonie : RMS maximal sur 50 ms (pas de 5 ms) dans les 250 premières ms
  const w = Math.min(n, Math.round(sr * 0.05)), fin = i0 + Math.min(n, Math.round(sr * 0.25));
  let sonie = -200;
  for (let a = i0; a + w <= fin; a += Math.round(sr * 0.005)) {
    let e = 0;
    for (let i = a; i < a + w; i++) e += d[i] * d[i];
    sonie = Math.max(sonie, 10 * Math.log10(e / w + 1e-12));
  }
  return { sonie, crete };
}

/**
 * « Tchk » provisoire : l'attaque d'un vrai coup, coupée en quelques
 * millisecondes, comme quand la main gauche posée sans appuyer empêche les
 * cordes de sonner. Remplacé par de vrais coups étouffés dès qu'ils sont
 * enregistrés.
 */
function construireTchk(buf) {
  const sr = buf.sampleRate;
  const src = buf.getChannelData(0);
  const n = Math.round(sr * 0.09);
  const out = new Float32Array(n);
  const tenue = 0.006, chute = 0.011; // s
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const env = t < tenue ? 1 : Math.exp(-(t - tenue) / chute);
    out[i] = (src[i] ?? 0) * env;
  }
  return Tone.ToneAudioBuffer.fromArray(out);
}

/**
 * Lecteur : planifie le motif sur le Transport et rappelle l'écran à chaque
 * case. `rappels` : { onCase(index), onDecompte(n | null), onTempo(bpm) }.
 * Les réglages se changent en cours de lecture (ils sont relus à chaque case).
 */
export function creerLecteur(rappels = {}) {
  const etat = {
    motif: null, cases: [], son: "etouffe", accord: null, mode: "ecouter", clic: true,
    bpm: 80, acceleration: false, depart: 80, decompte: true,
  };
  let sons = null, bus = null, busClic = null, chaine = [], idRepete = null, k = 0, toursDebut = 0;
  let precedente = null, dernier = null;
  const voix = new Set();
  const derniere = new Map();

  const transport = () => Tone.getTransport();

  function jouerCoup(coup, time, dureeCase, tenue) {
    const db = nuanceDb(coup);
    if (db == null || !sons) return;
    const choix = choisirPrise(sons.banque, coup, { son: etat.son, accord: etat.accord, derniere, tenue });
    if (!choix) return;
    const { prise, demiTons, couper } = choix;
    // Variation humaine : timing et force seulement. Jamais de désaccord
    // aléatoire : d'un coup à l'autre, une vraie guitare garde son diapason.
    const h = humaniser(coup, Math.random, { variantes: 3, ecartDb: 0.8 });
    const buf = prise.tchk ? sons.tchk.get(prise.f) : sons.buffers.get(prise.f);
    const t = Math.max(time + h.decalage, Tone.now());
    // Le nouveau coup étouffe le précédent : les mêmes cordes repartent.
    if (precedente) { try { precedente.stop(t + 0.004); } catch { /* déjà finie */ } }
    const src = new Tone.ToneBufferSource({
      url: buf,
      playbackRate: Math.pow(2, (demiTons * 100 - (prise.cents ?? 0)) / 1200),
      fadeOut: 0.03,
      curve: "exponential",
    }).connect(bus);
    voix.add(src);
    src.onended = () => { voix.delete(src); src.dispose(); };
    const debut = (prise.tchk ? 0 : prise.debut ?? 0) + h.variante * 0.002;
    const duree = couper ? dureeCase * 0.55 : prise.tchk ? undefined : prise.duree;
    const percussion = coup.frappe ? NIVEAU_FRAPPE_DB : 0;
    src.start(t, debut, duree, (sons.gains.get(prise) ?? 1) * Tone.dbToGain(db + percussion + h.gainDb));
    precedente = prise.tchk || etat.son === "etouffe" || coup.etouffe || coup.frappe ? null : src;
  }

  /** Golpe : le doigt tape la table ; l'accord, lui, continue de sonner. */
  function jouerGolpe(coup, time) {
    const prise = sons && choisirGolpe(sons.banque, coup, { derniere });
    if (!prise) return;
    const h = humaniser(coup, Math.random, { variantes: 1, ecartDb: 0.8 });
    const src = new Tone.ToneBufferSource({ url: sons.buffers.get(prise.f), fadeOut: 0.02 }).connect(bus);
    voix.add(src);
    src.onended = () => { voix.delete(src); src.dispose(); };
    const t = Math.max(time + h.decalage, Tone.now());
    src.start(t, prise.debut ?? 0, prise.duree, (sons.gains.get(prise) ?? 1) * Tone.dbToGain(nuanceGolpe(coup) + NIVEAU_GOLPE_DB + h.gainDb));
  }

  // ── Banque « prises » ──

  /**
   * Joue un coup à l'instant `time` de la grille. `avant` : le coup joué
   * juste avant ({ sens, s }), `tenue` : temps (s) jusqu'au coup suivant.
   */
  function jouerSegment(coup, time, dureeCase, tenue, avant) {
    if (!sons) return;
    const bpm = transport().bpm.value;
    const choix = choisirSegment(sons.banque, coup, { son: etat.son, accord: etat.accord, avant, tenue, bpm, derniere });
    if (!choix) return;
    const { segment: s, demiTons, couper } = choix;
    const buf = sons.buffers.get(s.f);
    // Groove de la prise (proportionnel au tempo), plus un rien de hasard.
    const echelle = Math.min(1.5, Math.max(0.6, (s.bpm ?? bpm) / bpm));
    const groove = Math.max(-GROOVE_MAX, Math.min(GROOVE_MAX, (s.groove ?? 0) / 1000 * echelle));
    const h = humaniser(coup, Math.random, { ecartMs: 3, ecartDb: 0.6 });
    const attaque = Math.max(time + groove + h.decalage, Tone.now() + s.attaque);
    const t0 = attaque - s.attaque;
    // Fondu enchaîné : le coup précédent s'efface pendant l'amorce de celui-ci.
    if (precedente) { try { precedente.stop(t0); } catch { /* déjà finie */ } }
    const src = new Tone.ToneBufferSource({
      url: buf, playbackRate: Math.pow(2, demiTons / 12), fadeOut: FONDU, curve: "linear",
    }).connect(bus);
    voix.add(src);
    src.onended = () => { voix.delete(src); src.dispose(); };
    const duree = couper ? Math.min(s.duree, s.attaque + dureeCase * 0.55) : s.duree;
    src.start(t0, s.debut, duree, (s.gain ?? 1) * Tone.dbToGain(correctionDb(coup, s) + h.gainDb));
    precedente = src;
    // Golpe : déjà dans l'échantillon (compás enregistré), sinon ajouté.
    if (coup.golpe && !s.golpe) jouerGolpeSegment(coup, attaque);
  }

  /** Golpe seul : le doigt tape la table ; l'accord, lui, continue de sonner. */
  function jouerGolpeSegment(coup, attaque) {
    const s = sons && choisirGolpeSegment(sons.banque, coup, { derniere });
    if (!s) return;
    const golpe = { ...coup, joue: false };
    const src = new Tone.ToneBufferSource({ url: sons.buffers.get(s.f), fadeOut: 0.02 }).connect(bus);
    voix.add(src);
    src.onended = () => { voix.delete(src); src.dispose(); };
    const t = Math.max(attaque, Tone.now() + s.attaque);
    src.start(t - s.attaque, s.debut, s.duree, (s.gain ?? 1) * Tone.dbToGain(correctionDb(golpe, s)));
  }

  function jouerClic(time, fort) {
    if (!sons) return;
    const src = new Tone.ToneBufferSource(fort ? sons.clic.fort : sons.clic.faible).connect(busClic);
    src.onended = () => src.dispose();
    src.start(time, 0, undefined, Tone.dbToGain(fort ? -4 : -7));
  }

  function nbDecompte(motif) {
    const parMesure = motif.temps / mesuresParTour(motif);
    if (parMesure < 3) return parMesure * 2;  // 6/8 : deux mesures de pulsations
    return Math.min(parMesure, 4);
  }

  function surCase(time) {
    const m = etat.motif;
    if (!m) return;
    const n = etat.cases.length;
    const dureeCase = 60 / transport().bpm.value / m.pas;
    if (k < 0) {
      // Décompte : un clic par temps, chiffres à l'écran.
      if ((k % m.pas + m.pas) % m.pas === 0) {
        const reste = -k / m.pas;
        jouerClic(time, reste === nbDecompte(m));
        Tone.getDraw().schedule(() => rappels.onDecompte?.(reste), time);
      }
      k += 1;
      return;
    }
    const i = k % n;
    if (i === 0) {
      if (k === 0) Tone.getDraw().schedule(() => rappels.onDecompte?.(null), time);
      if (etat.acceleration) {
        const tours = Math.floor(k / n) - toursDebut;
        const bpm = tempoAccelere(etat.depart, tours * mesuresParTour(m));
        if (bpm !== Math.round(transport().bpm.value)) {
          transport().bpm.setValueAtTime(bpm, time);
          etat.bpm = bpm;
          Tone.getDraw().schedule(() => rappels.onTempo?.(bpm), time);
        }
      }
    }
    const c = etat.cases[i];
    if (c.sous === 0 && (etat.clic || etat.mode === "seul")) {
      const tempsParMesure = m.temps / mesuresParTour(m);
      jouerClic(time, c.temps % tempsParMesure === 0);
    }
    if (c.joue && etat.mode !== "seul") {
      // Temps jusqu'au prochain coup joué : l'accord doit sonner jusque-là.
      let vide = 1;
      while (vide < n && !etat.cases[(i + vide) % n].joue) vide++;
      if (estBanquePrises(sons?.banque)) {
        // Le coup d'avant (s'il est récent) : l'enchaînement à retrouver.
        const avant = dernier && time - dernier.time < 2 ? { sens: dernier.sens, s: time - dernier.time } : null;
        jouerSegment(c, time, dureeCase, vide * dureeCase, avant);
        dernier = { sens: c.sens, time };
      } else jouerCoup(c, time, dureeCase, vide * dureeCase);
    }
    if (c.golpe && etat.mode !== "seul") {
      if (!estBanquePrises(sons?.banque)) jouerGolpe(c, time);
      else if (!c.joue) jouerGolpeSegment(c, time);
    }
    Tone.getDraw().schedule(() => rappels.onCase?.(i), time);
    k += 1;
  }

  return {
    async demarrer(reglages) {
      await unlockAudio();
      sons = await chargerSonsGrattage();
      Object.assign(etat, reglages);
      etat.cases = deplierMotif(etat.motif);
      etat.bpm = bornerBpm(etat.bpm);
      etat.depart = etat.bpm;
      if (!bus) {
        // Le modèle passe par un compresseur doux (comme au mixage d'une vraie
        // guitare : il resserre les écarts de volume entre les coups sans
        // écraser les accents), puis un limiteur qui interdit la saturation.
        chaine = [
          new Tone.Compressor({ threshold: -22, ratio: 2.5, knee: 8, attack: 0.004, release: 0.15 }),
          new Tone.Gain(Tone.dbToGain(1.5)),
          // Tone.Limiter n'est pas un mur (attaque de 3 ms) : marge de 4 dB.
          new Tone.Limiter(-4),
        ];
        bus = new Tone.Volume(NIVEAU_MODELE[etat.mode]).chain(...chaine, Tone.getDestination());
        busClic = new Tone.Volume(0).toDestination();
      }
      bus.volume.value = NIVEAU_MODELE[etat.mode];
      bus.mute = etat.mode === "seul";
      const tr = transport();
      tr.stop(); tr.cancel(0);
      tr.bpm.value = etat.bpm;
      k = etat.decompte ? -nbDecompte(etat.motif) * etat.motif.pas : 0;
      toursDebut = 0;
      precedente = dernier = null;
      idRepete = tr.scheduleRepeat(surCase, `${Math.round(tr.PPQ / etat.motif.pas)}i`, 0);
      tr.start("+0.08");
    },
    arreter() {
      const tr = transport();
      if (idRepete != null) { tr.clear(idRepete); idRepete = null; }
      tr.stop();
      for (const s of voix) { try { s.stop(Tone.now() + 0.01); } catch { /* finie */ } }
      precedente = dernier = null;
      rappels.onCase?.(-1);
      rappels.onDecompte?.(null);
    },
    /** Tempo changé à la main : repart de là pour l'accélération. */
    regler(changes) {
      Object.assign(etat, changes);
      if ("bpm" in changes) {
        etat.bpm = bornerBpm(changes.bpm);
        etat.depart = etat.bpm;
        toursDebut = etat.cases.length ? Math.floor(Math.max(0, k) / etat.cases.length) : 0;
        try { transport().bpm.value = etat.bpm; } catch { /* pas d'audio */ }
      }
      if ("acceleration" in changes && changes.acceleration) {
        etat.depart = etat.bpm;
        toursDebut = etat.cases.length ? Math.floor(Math.max(0, k) / etat.cases.length) + 1 : 0;
      }
      if ("mode" in changes && bus) {
        bus.mute = etat.mode === "seul";
        if (!bus.mute) bus.volume.rampTo(NIVEAU_MODELE[etat.mode], 0.05);
      }
    },
    dispose() {
      this.arreter();
      try { bus?.dispose(); busClic?.dispose(); chaine.forEach(n => n.dispose()); } catch { /* noop */ }
      bus = busClic = null;
      chaine = [];
    },
  };
}
