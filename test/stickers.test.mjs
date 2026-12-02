// Stickers (badges, parcours) : prompts complets, manifeste à jour, images valides.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { BADGES } from "../src/store/badges.js";
import { COURSES } from "../src/content/index.js";
import { MOTIFS, PARCOURS, STICKERS_AVEC_PROMPT } from "../scripts/stickers-prompts.mjs";
import { attendus, idsDisponibles, DOSSIER_IMAGES } from "../scripts/generer-stickers.mjs";

test("chaque badge et chaque module a son prompt Gemini, sans motif orphelin", () => {
  const ids = new Set(STICKERS_AVEC_PROMPT.map(s => s.id));
  assert.equal(ids.size, STICKERS_AVEC_PROMPT.length, "id en double");
  for (const s of STICKERS_AVEC_PROMPT) assert.ok(s.prompt, `prompt manquant pour ${s.id}`);
  for (const c of COURSES) assert.ok(ids.has(`module_${c.id}`), `pas d'emblème pour le module ${c.id}`);
  const badges = new Set(BADGES.map(b => b.id));
  for (const id of Object.keys(MOTIFS)) assert.ok(badges.has(id), `motif sans badge : ${id}`);
  for (const p of PARCOURS) assert.ok(!badges.has(p.id), `id de parcours qui masque un badge : ${p.id}`);
});

test("manifeste et liste de prompts à jour (node scripts/generer-stickers.mjs)", async () => {
  for (const [fichier, contenu] of await attendus()) {
    assert.ok(existsSync(fichier), `absent : ${fichier}`);
    assert.equal(readFileSync(fichier, "utf8").replace(/\r\n/g, "\n"), contenu, `périmé : ${fichier}`);
  }
});

test("chaque image de public/stickers/ porte un id connu, en WebP raisonnable", () => {
  const ids = new Set(STICKERS_AVEC_PROMPT.map(s => s.id));
  for (const id of idsDisponibles()) {
    assert.ok(ids.has(id), `public/stickers/${id}.webp ne correspond à aucun badge ni nœud du parcours`);
    const fichier = join(DOSSIER_IMAGES, `${id}.webp`);
    const tete = readFileSync(fichier).subarray(0, 12).toString("latin1");
    assert.ok(tete.startsWith("RIFF") && tete.endsWith("WEBP"), `${id}.webp n'est pas un WebP`);
    assert.ok(statSync(fichier).size <= 80_000, `${id}.webp dépasse 80 Ko`);
  }
});
