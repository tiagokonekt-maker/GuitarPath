// Tocaí — sonsHorsLigne.js
// Tous les sons à télécharger pour jouer sans connexion (Réglages › Audio).
// Avant, seule la guitare l'était : la Jam et la Rythmique restaient muettes.
//
// Les MP3 « classiques » de piano et de basse n'y sont pas : ils ne servent
// que si les sons HD, listés ici, n'ont pas pu se charger.
import { listSampleUrls } from "./audioEngine.js";
import { BASE_HD, urlsInstrument, urlsBatterie } from "./screens/jam/sonsHD.js";
import { fichiersDeBanque } from "./music/banqueGrattage.js";

const BASE_BATTERIE = "/audio/drums/";
const BASE_GRATTAGE = "/audio/grattage/";

/** Batterie d'origine : chargée avec le kit HD, qui n'a pas de toms. */
const BATTERIE_ORIGINE = [
  "kick1", "kick2", "kick3", "snare1", "snare2", "hihat1", "hihat2", "hihat3",
  "hihatOpen1", "hihatOpen2", "ride1", "ride2", "crash1", "crash2", "tomLow1", "tomMid1",
];

/** Liste des adresses, à partir de la description de la banque de grattage. */
export function urlsHorsLigne(banque) {
  return [...new Set([
    ...listSampleUrls(),
    ...["piano", "rhodes", "basse"].flatMap(nom =>
      Object.values(urlsInstrument(nom)).map(f => `${BASE_HD}${nom}/${f}`)),
    ...Object.values(urlsBatterie()).map(f => `${BASE_HD}batterie/${f}`),
    ...BATTERIE_ORIGINE.map(f => `${BASE_BATTERIE}${f}.mp3`),
    `${BASE_GRATTAGE}banque.json`,
    ...fichiersDeBanque(banque).map(f => BASE_GRATTAGE + f),
  ])];
}

export async function listerSonsHorsLigne() {
  const r = await fetch(`${BASE_GRATTAGE}banque.json`);
  if (!r.ok) throw new Error(`banque.json : ${r.status}`);
  return urlsHorsLigne(await r.json());
}
