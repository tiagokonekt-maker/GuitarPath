// Tocaí — src/screens/toolbox/cordesGrattage.js
// Une guitare corde par corde : joue les gestes de music/jeuGrattage.js avec de
// vraies notes isolées (public/audio/cordes). Chaque corde sonne jusqu'à ce
// qu'on la rejoue ou que la main l'étouffe, comme sur l'instrument.
//
// `creerCordes(ctx, banque)` ne dépend que de Web Audio : il marche aussi bien
// en direct que dans un OfflineAudioContext (mesures).
//
// Une voix : note → filtre (médiator doux ou franc, puis assombri quand la main
// se pose) → volume → pièce. La « pièce » est une réponse impulsionnelle
// calculée ici : quelques réflexions proches et une queue très courte.

const db = (x) => 10 ** (x / 20);

// Équilibre des six cordes (dB), du Mi grave au Mi aigu.
const NIVEAU_CORDE = {
  acier: [-21, -22.5, -22.5, -23.5, -25.5, -26.5],
  nylon: [-21, -22.5, -22.5, -23, -24.5, -25.5],
};
const LETTRE = { acier: "a", nylon: "n" };
// Place de l'attaque (s) : dans une planche, 50 ms après le début de chaque
// case ; pour une note, elle est dans cordes.json. repere.mp3 a une impulsion à
// 100 ms, qui révèle le retard propre au décodeur MP3 du navigateur.
const ATTAQUE_PLANCHE = 0.05, REPERE = 0.1;
const AVANCE = 0.004; // la voix démarre un peu avant son attaque

const nomNote = (guitare, corde, frette, prise) => `${LETTRE[guitare]}${corde}${frette}${prise}`;

/** Prise (1 douce, 2 normale, 3 franche) selon la force du coup. */
function priseSelonForce({ force, doigt }, guitare) {
  if (doigt) return force < .5 ? 1 : 2;
  const [a, b] = guitare === "nylon" ? [.3, .62] : [.42, .7];
  return force < a ? 1 : force < b ? 2 : 3;
}

/**
 * Fichiers de notes utiles pour jouer `notes` (« corde:frette ») :
 * `essentiels` avant de démarrer ; `variantes`, la case voisine ramenée à la
 * bonne hauteur, pour que deux coups de suite ne soient jamais identiques.
 */
export function notesACharger(banque, guitare, notes) {
  const essentiels = [], variantes = [];
  for (const cle of notes) {
    const [c, f] = cle.split(":").map(Number);
    for (const v of [1, 2, 3]) {
      essentiels.push(nomNote(guitare, c, f, v));
      for (const d of [1, -1]) if (banque.notes[nomNote(guitare, c, f + d, v)]) variantes.push(nomNote(guitare, c, f + d, v));
    }
  }
  return { essentiels, variantes: [...new Set(variantes)].filter(n => !essentiels.includes(n)) };
}

/** Retard (s) ajouté par l'encodage et le décodage MP3, lu sur repere.mp3. */
export function retardDecodeur(buffer) {
  const x = buffer.getChannelData(0);
  let i = 0;
  for (let j = 1; j < x.length; j++) if (Math.abs(x[j]) > Math.abs(x[i])) i = j;
  return i / buffer.sampleRate - REPERE;
}

/** Son direct, réflexions proches et courte résonance ; l'acier est un peu adouci vers 3 kHz. */
function reponsePiece(ctx, guitare) {
  const sr = ctx.sampleRate, n = Math.round(.6 * sr), sec = new Float32Array(n);
  sec[0] = 1;
  if (guitare === "acier") {
    const A = 10 ** (-5 / 40), w = 2 * Math.PI * 3300 / sr, al = Math.sin(w) / 1.5, cos = Math.cos(w), a0 = 1 + al / A;
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < n; i++) {
      const x = sec[i], y = ((1 + al * A) * x - 2 * cos * x1 + (1 - al * A) * x2 + 2 * cos * y1 - (1 - al / A) * y2) / a0;
      x2 = x1; x1 = x; y2 = y1; y1 = y; sec[i] = y;
    }
  }
  const buffer = ctx.createBuffer(1, n, sr), out = buffer.getChannelData(0);
  out.set(sec);
  for (const [ms, niveau] of [[7.3, -17], [11.9, -19], [17.1, -21], [23.7, -23]]) {
    const d = Math.round(ms * sr / 1000), g = db(niveau);
    for (let i = d; i < n; i++) out[i] += sec[i - d] * g;
  }
  const amorti = 1 - Math.exp(-2 * Math.PI * 2306 / sr);
  for (const [ms, retour] of [[29.7, .62], [37.1, .59], [41.1, .57], [43.7, .55]]) {
    const d = Math.round(ms * sr / 1000), ligne = new Float32Array(d);
    let j = 0, l = 0;
    for (let i = 0; i < n; i++) {
      const y = ligne[j];
      l += (y - l) * amorti;
      ligne[j] = sec[i] + l * retour;
      j = (j + 1) % d;
      out[i] += y * .035;
    }
  }
  return buffer;
}

/**
 * La guitare. `banque` : { ...cordes.json, sons: Map(nom → AudioBuffer), retard }.
 * Renvoie { sortie, jouer(geste, tMin), couper(t), dispose() }.
 */
export function creerCordes(ctx, banque, guitare, alea = Math.random) {
  const piece = ctx.createConvolver();
  piece.normalize = false;
  piece.buffer = reponsePiece(ctx, guitare);
  const porte = ctx.createGain(); // se ferme à l'arrêt
  porte.connect(piece);
  // Un « tchk » n'a pas de grave : la main posée le mange.
  const sansGrave = ctx.createBiquadFilter();
  sansGrave.type = "highpass"; sansGrave.frequency.value = 80; sansGrave.Q.value = -6;
  sansGrave.connect(porte);

  const cordes = Array(6).fill(null); // la voix qui sonne sur chaque corde
  const voix = new Set(), dernier = {};
  const { acier } = NIVEAU_CORDE, niveaux = NIVEAU_CORDE[guitare] ?? acier;
  const planche = banque.etouffes[guitare];

  /** Une prise parmi `liste`, jamais la même deux fois de suite pour `cle`. */
  function tirer(cle, liste) {
    const choix = liste.length > 1 ? liste.filter(x => x !== dernier[cle]) : liste;
    return (dernier[cle] = choix[Math.floor(alea() * choix.length)]);
  }

  function lancer({ buffer, debut, duree, t, vol, cents = 0, coupure, vers = porte }) {
    const src = ctx.createBufferSource(), gain = ctx.createGain();
    const filtre = coupure ? ctx.createBiquadFilter() : null;
    src.buffer = buffer;
    src.playbackRate.value = 2 ** (cents / 1200);
    if (filtre) {
      filtre.type = "lowpass"; filtre.Q.value = -6;
      filtre.frequency.setValueAtTime(Math.min(coupure, ctx.sampleRate * .45), t);
      src.connect(filtre); filtre.connect(gain);
    } else src.connect(gain);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + .0014);
    gain.connect(vers);
    if (duree) src.start(t, debut, duree); else src.start(t, debut);
    const v = { src, gain, filtre, vol, etouffee: false };
    voix.add(v);
    src.onended = () => { voix.delete(v); src.disconnect(); filtre?.disconnect(); gain.disconnect(); };
    return v;
  }

  function jouerCorde(g, t) {
    const { corde, frette, force } = g, t0 = t - AVANCE;
    // La corde rejouée se tait : c'est la même qui repart.
    const avant = cordes[corde];
    if (avant) {
      avant.gain.gain.setTargetAtTime(0, t - .003, .0035);
      avant.src.stop(t + .04);
      cordes[corde] = null;
    }
    const volume = niveaux[corde] + 10 * (force - .58) + g.db, prise = priseSelonForce(g, guitare);
    if (g.etouffe) {
      const prises = planche.prises;
      let l = prises.filter(p => p[0] === corde && p[2] === prise && p[1] === frette);
      if (!l.length || l[0] === dernier[`x${corde}`]) l = prises.filter(p => p[0] === corde && p[2] === prise);
      const p = tirer(`x${corde}`, l);
      const tau = .017 + .009 * (5 - corde) / 5;
      const v = lancer({
        buffer: banque.sons.get(planche.f), t: t0, duree: .16,
        debut: p[5] * planche.pas + ATTAQUE_PLANCHE - AVANCE + banque.retard,
        vol: db(volume + 6 - p[4]), cents: -p[3], coupure: (4200 + force * 3800) * 1.6, vers: sansGrave,
      });
      v.gain.gain.setTargetAtTime(0, t0 + .005, tau);
      v.filtre.frequency.setTargetAtTime(700, t0 + .005, tau / .8);
      return;
    }
    // La note, ou sa voisine d'une case remise à la bonne hauteur ; à défaut
    // (chargement en cours), une prise d'une autre force.
    let liste = [];
    for (const v of [prise, 2, 1, 3]) {
      liste = [0, 1, -1].map(d => ({ d, nom: nomNote(guitare, corde, frette + d, v) })).filter(x => banque.sons.has(x.nom));
      if (liste.length) break;
    }
    if (!liste.length) return;
    const noms = liste.map(x => x.nom), nom = tirer(corde, noms), { d } = liste[noms.indexOf(nom)];
    const [cents, niveau, attaque] = banque.notes[nom];
    cordes[corde] = lancer({
      buffer: banque.sons.get(nom), t: t0, debut: Math.max(0, attaque / 1000 - AVANCE + banque.retard),
      vol: db(volume - niveau), cents: -d * 100 - cents,
      coupure: (guitare === "nylon" ? 6500 : 9000) * 1.6 + force * 7000 * 1.6,
    });
  }

  /** La main se pose : la corde s'éteint et s'assombrit, sans coupure nette. */
  function etouffer({ corde, tau }, t) {
    const v = cordes[corde];
    if (!v || v.etouffee) return;
    v.etouffee = true;
    v.gain.gain.setTargetAtTime(v.vol * .018, t, tau);
    v.gain.gain.setTargetAtTime(0, t + tau * 6, .3);
    v.filtre.frequency.setTargetAtTime(420, t, tau / .8);
    v.src.stop(t + tau * 6 + 1.2);
  }

  function percussion({ type, force }, t) {
    const { prises, pas, f } = banque.percussions;
    const p = tirer(type, prises.filter(x => x[0] === type));
    lancer({
      buffer: banque.sons.get(f), t, duree: p[1],
      debut: prises.indexOf(p) * pas + ATTAQUE_PLANCHE + banque.retard,
      vol: (type === "frappe" ? .34 : .24) / .9 * db(9 * (force - .6)),
    });
  }

  return {
    sortie: piece,
    /** Joue un geste ; `tMin` : plus tôt possible (l'instant présent du contexte). */
    jouer(g, tMin = 0) {
      const t = Math.max(g.t, tMin + .006);
      if (g.type === "corde") jouerCorde(g, t);
      else if (g.type === "etouffer") etouffer(g, t);
      else percussion(g, t);
    },
    couper(t) {
      porte.gain.setTargetAtTime(0, t, .012);
      for (const v of voix) { try { v.src.stop(t + .08); } catch { /* déjà finie */ } }
    },
    dispose() {
      for (const v of voix) { try { v.src.stop(); } catch { /* déjà finie */ } }
      porte.disconnect(); sansGrave.disconnect(); piece.disconnect();
    },
  };
}
