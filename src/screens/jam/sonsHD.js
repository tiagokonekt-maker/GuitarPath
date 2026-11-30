// Groply — screens/jam/sonsHD.js
// Échantillons « HD » du backing (tous les styles).
//
// Ce qui change par rapport aux sons d'origine (MP3 56 kbps mono, une seule
// frappe par note) :
//   • plusieurs NUANCES enregistrées (douce, moyenne, forte) : une note jouée
//     doucement n'est plus la même note baissée de volume, elle a le timbre
//     d'une frappe douce ;
//   • batterie en STÉRÉO, mélange de micros de proximité, d'overheads et de
//     pièce : la vraie pièce de l'enregistrement, pas une réverbération ;
//   • variantes de frappe (round-robin) : deux coups ne sonnent jamais pareil ;
//   • encodage 96 à 128 kbps au lieu de 56.
//
// Sources (fichiers générés hors du dépôt, cf. public/audio/hd/SOURCES.txt) :
//   piano    Salamander Grand Piano, Alexander Holm — CC-BY 3.0
//   rhodes   jRhodes3d (Rhodes Mark I Stage 73 de 1977), Jeff Learman — CC-BY 4.0
//            Accompagnement du blues, du rock et du funk (src/jam/styles.js).
//   basse    Black And Blue Basses (« darkblack », 5 cordes), Karoryfer Samples — CC0
//            Choisie à l'oreille contre la Fashionbass (même éditeur) et une
//            contrebasse pizzicato : plus ronde et plus pleine. Passée dans
//            une couleur d'ampli (JamSession.jsx) : une basse enregistrée en
//            direct sonne cliquetante et maigre sans ampli.
//   batterie Virtuosity Drums — CC0

import MANIFESTE from "./sonsHD.json";

/**
 * Sons HD ? Oui pour tous les styles (validés à l'oreille sur le blues,
 * puis étendus). `?sons=classiques` dans l'adresse force les sons
 * d'origine : de quoi comparer les deux à l'oreille.
 */
export function utiliserSonsHD() {
  try { return new URLSearchParams(window.location.search).get("sons") !== "classiques"; }
  catch { return true; }
}

export const BASE_HD = "/audio/hd/";

const fichierNote = (note, couche) => `${note.replace("#", "s")}_${couche}.mp3`;

/** { "C3_p": "C3_p.mp3"… } : toutes les notes de toutes les couches d'un instrument. */
export function urlsInstrument(nom) {
  const { notes, couches } = MANIFESTE[nom];
  const urls = {};
  for (const c of couches) for (const n of notes) urls[`${n}_${c}`] = fichierNote(n, c);
  return urls;
}

/** { "kick_1_1": "kick_1_1.mp3"… } : tous les échantillons de batterie. */
export function urlsBatterie() {
  const urls = {};
  for (const couches of Object.values(MANIFESTE.batterie)) {
    for (const fichiers of couches) for (const f of fichiers) urls[f.replace(/\.mp3$/, "")] = f;
  }
  return urls;
}

/**
 * Couche de nuance pour une vélocité (0–1). Près d'une frontière, l'une ou
 * l'autre couche au hasard : le passage d'un timbre à l'autre ne tombe
 * jamais toujours au même endroit.
 */
export function coucheDe(velocite, nbCouches, rng = Math.random) {
  const v = Math.max(0, Math.min(1, velocite + (rng() - 0.5) * 0.1));
  return Math.min(nbCouches - 1, Math.floor(v * nbCouches));
}

/**
 * Instrument à nuances : un Tone.Sampler par couche, tous vers la même
 * sortie. Même interface que le Sampler qu'il remplace (triggerAttackRelease,
 * chain, releaseAll, dispose).
 *
 * La nuance est portée surtout par l'échantillon choisi ; la vélocité ne
 * module plus le volume que d'environ 6 dB, sinon une note douce serait
 * doublement atténuée (échantillon doux ET volume baissé).
 */
export function creerInstrumentHD(Tone, buffers, nom, { release = 1, volume = 0, mainHumaine = false } = {}) {
  const { notes, couches } = MANIFESTE[nom];
  const sortie = new Tone.Volume(volume);
  const samplers = couches.map(c => new Tone.Sampler({
    urls: Object.fromEntries(notes.map(n => [n, buffers.get(`${n}_${c}`)])),
    release,
  }).connect(sortie));
  const jouer = (note, dur, time, vel = 0.8) => {
    const s = samplers[coucheDe(vel, samplers.length)];
    s.triggerAttackRelease(note, dur, time, 0.5 + 0.5 * Math.max(0, Math.min(1, vel)));
  };
  return {
    triggerAttackRelease(notes, dur, time, vel = 0.8) {
      // Accord : chaque note choisit sa couche (les doigts ne frappent
      // jamais tous exactement aussi fort).
      if (!Array.isArray(notes)) { jouer(notes, dur, time, vel); return; }
      notes.forEach((n, i) => {
        if (!mainHumaine) { jouer(n, dur, time, vel); return; }
        // Main de pianiste (mainHumaine) : les doigts touchent le clavier à
        // quelques millisecondes d'écart, chacun avec sa force, et la note
        // du dessus — celle que l'oreille suit — sort un peu plus et un peu
        // avant. Écart limité à 5 ms : à 12 ms, l'accord sonnait « baveux ».
        const dessus = i === notes.length - 1 && notes.length > 1;
        const v = vel + (dessus ? 0.05 : 0) + (Math.random() - 0.5) * 0.06;
        jouer(n, dur, time + (dessus ? 0 : 0.001 + Math.random() * 0.004), Math.max(0.05, Math.min(1, v)));
      });
    },
    chain(...noeuds) { sortie.chain(...noeuds); return this; },
    releaseAll() { for (const s of samplers) { try { s.releaseAll(); } catch { /* noop */ } } },
    dispose() { for (const s of samplers) { try { s.dispose(); } catch { /* noop */ } } sortie.dispose(); },
  };
}

// Niveau de chaque élément dans le kit (dB), réglé à l'oreille : les
// échantillons gardent leurs niveaux naturels (normalisés ensemble).
const NIVEAU_BATTERIE = { kick: -1, snare: -3, rim: -4, hihat: -9, pedalHat: -10, hihatOpen: -11, ride: -10, crash: -10 };

/**
 * Kit de batterie HD. `jouer(element, time, velocite)` : la vélocité choisit
 * la couche de nuance, puis une variante différente de la précédente.
 * Renvoie false si l'élément n'existe pas dans le kit HD (toms : l'appelant
 * passe alors au kit d'origine).
 */
export function creerKitHD(Tone, buffers, sortie) {
  const voix = new Set();
  const derniere = {};
  return {
    jouer(element, time, velocite) {
      const couches = MANIFESTE.batterie[element];
      if (!couches) return false;
      const fichiers = couches[coucheDe(velocite, couches.length)];
      let i = Math.floor(Math.random() * fichiers.length);
      if (fichiers.length > 1 && fichiers[i] === derniere[element]) i = (i + 1) % fichiers.length;
      derniere[element] = fichiers[i];
      const src = new Tone.ToneBufferSource(buffers.get(fichiers[i].replace(/\.mp3$/, "")));
      src.connect(sortie);
      voix.add(src);
      src.onended = () => voix.delete(src);
      const db = (NIVEAU_BATTERIE[element] ?? -6) + (velocite - 0.8) * 6;
      src.start(time, 0, undefined, Tone.dbToGain(db));
      return true;
    },
    dispose() {
      for (const s of voix) { try { s.stop(); s.disconnect(); } catch { /* déjà terminée */ } }
      voix.clear();
    },
  };
}
