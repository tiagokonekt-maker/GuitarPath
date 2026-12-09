// ═══════════════════════════════════════════════════════════════════════════
// Stickers (illustrations des badges et des nœuds du parcours) :
// manifeste + liste de prompts.
//
//   node scripts/generer-stickers.mjs            → écrit les fichiers (si changés)
//   node scripts/generer-stickers.mjs --verifier → code 1 s'ils sont périmés
//
// - src/design/stickers.js : ids qui ont une image dans
//   public/stickers/<id>.webp. Les écrans n'affichent l'image que pour ces
//   ids et gardent l'icône actuelle pour les autres : aucune requête vers une
//   image absente, donc pas de 404 ni de clignotement pendant la transition.
//   Déposer un fichier suffit, Vite relance ce script.
// - docs/stickers-gemini.md : les prompts Gemini (source :
//   scripts/stickers-prompts.mjs).
//
// Idempotent. Lancé par Vite (dev et build, voir vite.config.js) ; le test
// test/stickers.test.mjs échoue si les fichiers sont périmés.
// ═══════════════════════════════════════════════════════════════════════════

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import process from "node:process";

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = resolve(ICI, "..");
export const DOSSIER_IMAGES = join(RACINE, "public", "stickers");
export const FICHIER_MANIFESTE = join(RACINE, "src", "design", "stickers.js");
export const FICHIER_PROMPTS = join(RACINE, "docs", "stickers-gemini.md");

export function idsDisponibles() {
  if (!existsSync(DOSSIER_IMAGES)) return [];
  return readdirSync(DOSSIER_IMAGES)
    .filter(f => /^[a-z0-9_]+\.webp$/.test(f))
    .map(f => f.slice(0, -5))
    .sort();
}

export function manifeste(ids) {
  return `// Généré par scripts/generer-stickers.mjs — ne pas modifier à la main.
// Stickers dont l'illustration existe dans public/stickers/<id>.webp.
export const STICKERS = new Set(${JSON.stringify(ids, null, 2)});

/** Chemin de l'image, ou null tant qu'elle n'existe pas (garder l'icône). */
export const stickerSrc = (id) => (STICKERS.has(id) ? \`/stickers/\${id}.webp\` : null);
`;
}

export async function listePrompts() {
  const { STICKERS_AVEC_PROMPT, STYLE, MASCOTTE, promptMascotte, ICONE_APP } = await import(pathToFileURL(join(ICI, "stickers-prompts.mjs")).href);
  const lignes = [
    "# Stickers Tocaí — prompts Gemini",
    "",
    "_Généré par `scripts/generer-stickers.mjs` depuis `scripts/stickers-prompts.mjs` : modifier les prompts là-bas._",
    "",
    `${STICKERS_AVEC_PROMPT.length} images : les badges de l'écran Progression, les emblèmes de module et de domaine (Parcours, Pratique, Quiz, Exercices…), puis le coffre d'unité.`,
    "",
    "## Mode d'emploi",
    "",
    "1. Dans Gemini, **joindre `public/mascotte-rocker.webp`** à chaque demande : c'est la référence de style (le prompt dit « match the attached mascot »). Pour les 4 coffres, rester dans la même conversation et joindre aussi le premier coffre obtenu, pour garder le même objet.",
    "2. Coller le prompt. Si le rendu dérive (fond non uni, texte, ombre), redemander en rappelant la ligne concernée.",
    "3. Enregistrer l'image sous le nom indiqué (`<id>.png`).",
    "4. Détourer et convertir : ouvrir l'atelier local `/banc/stickers.html` sur le serveur de dev, y déposer les images ; il retire le fond gris, recadre, réduit à 256 px et enregistre `public/stickers/<id>.webp`. Sans l'atelier : fond transparent, carré recadré au ras de la bordure blanche, 256 × 256, WebP, déposé dans `public/stickers/`.",
    "",
    "Format visé : carré, fond gris uni #8A8A8A (retiré ensuite), aucun texte, lisible à 48 px.",
    "",
    "## Préambule commun",
    "",
    "Déjà inclus dans chaque prompt ci-dessous.",
    "",
    "```text",
    STYLE,
    "```",
    "",
  ];
  let cat = null;
  for (const s of STICKERS_AVEC_PROMPT) {
    if (s.cat !== cat) { cat = s.cat; lignes.push(`## ${cat}`, ""); }
    lignes.push(`### ${s.label} — \`${s.id}.png\``, "", `Teinte ${s.tint} · ${s.detail}`, "", "```text", s.prompt ?? "(motif manquant)", "```", "");
  }
  lignes.push(
    "## Mascotte · poses à refaire",
    "",
    "Tourinho en pied, pas en autocollant : pas de bordure blanche. Ces poses remplacent `public/mascotte-<pose>.webp` (dessinées après coup, elles n'avaient pas le costume mariachi noir des 8 autres). Joindre `public/mascotte-wave.webp` comme référence, enregistrer l'image sous `mascotte-<pose>.png` ; le détourage (fond gris retiré au ras du trait brun) se fait à part, l'atelier des stickers suppose une bordure blanche.",
    "",
  );
  for (const m of MASCOTTE) {
    lignes.push(`### ${m.label} — \`mascotte-${m.id}.png\``, "", `Rôle ${m.role} · ${m.detail}`, "", "```text", promptMascotte(m), "```", "");
  }
  lignes.push(
    "## Icône d'app — `icone-app.png`",
    "",
    "Tête de Tourinho plein cadre sur orange, sans bordure ni transparence : elle est ensuite déclinée en icon-192, icon-512, apple-touch-icon et icônes adaptables Android. Joindre `public/mascotte-wave.webp` comme référence. Le logo à côté du nom (et le favicon) est le sticker `logo_gropi`, section Identité.",
    "",
    "```text", ICONE_APP, "```", "",
  );
  return lignes.join("\n");
}

// Fins de ligne normalisées : avec core.autocrlf, Git peut extraire ces
// fichiers en CRLF sous Windows sans qu'ils soient périmés pour autant.
const lire = (fichier) => existsSync(fichier) ? readFileSync(fichier, "utf8").replace(/\r\n/g, "\n") : null;

const ecrire = (fichier, contenu) => {
  if (lire(fichier) === contenu) return false;
  writeFileSync(fichier, contenu);
  return true;
};

export async function attendus() {
  return [[FICHIER_MANIFESTE, manifeste(idsDisponibles())], [FICHIER_PROMPTS, await listePrompts()]];
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const fichiers = await attendus();
  if (process.argv.includes("--verifier")) {
    const perimes = fichiers.filter(([f, c]) => lire(f) !== c);
    for (const [f] of perimes) console.error(`Périmé : ${f} — lancer node scripts/generer-stickers.mjs`);
    process.exit(perimes.length ? 1 : 0);
  }
  for (const [f, c] of fichiers) if (ecrire(f, c)) console.log(`Écrit : ${f}`);
}
