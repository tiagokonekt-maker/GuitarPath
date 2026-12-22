import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

// Compilé avant import : Node refuse le JSON importé sans attribut (sonsHD.json),
// que Vite accepte.
const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL("../src/sonsHorsLigne.js", import.meta.url))],
  bundle: true, write: false, format: "esm", platform: "node", external: ["tone"], logLevel: "error",
});
const { urlsHorsLigne } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString("base64")}`);

const PUBLIC = fileURLToPath(new URL("../public", import.meta.url));
const banque = JSON.parse(readFileSync(`${PUBLIC}/audio/grattage/banque.json`, "utf8"));
const urls = urlsHorsLigne(banque);

test("chaque son listé existe, une seule fois", () => {
  assert.deepEqual(urls.filter(u => !existsSync(PUBLIC + u)), []);
  assert.equal(new Set(urls).size, urls.length);
});

test("aucun son utile n'est oublié", () => {
  for (const d of ["guitar", "drums", "grattage", "hd/piano", "hd/rhodes", "hd/basse", "hd/batterie"]) {
    const absents = readdirSync(`${PUBLIC}/audio/${d}`)
      .filter(f => /\.(mp3|wav)$/.test(f) && !urls.includes(`/audio/${d}/${f}`));
    assert.deepEqual(absents, [], d);
  }
});
