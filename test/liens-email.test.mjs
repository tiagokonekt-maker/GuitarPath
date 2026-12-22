import { test } from "node:test";
import assert from "node:assert/strict";
import { messageLien, estPanneReseau, utilisateurEnregistre, LIEN_INSCRIPTION } from "../src/supabase/liens.js";

const SANS_VERIFICATEUR = { message: "PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device" };

test("inscription confirmée depuis un autre navigateur : on invite à se connecter, sans erreur", () => {
  const m = messageLien(SANS_VERIFICATEUR, LIEN_INSCRIPTION);
  assert.equal(m.type, "info");
  assert.match(m.texte, /confirmé/);
  assert.doesNotMatch(m.texte, /nouveau/);
});

test("lien sans origine connue (mot de passe, ancien email) : les deux cas sont expliqués", () => {
  const m = messageLien(SANS_VERIFICATEUR, null);
  assert.equal(m.type, "erreur");
  assert.match(m.texte, /connecte-toi/);
  assert.match(m.texte, /mot de passe oublié/);
});

test("lien d'inscription déjà utilisé : essayer de se connecter d'abord", () => {
  assert.match(messageLien({ message: "Email link is invalid or has expired" }, LIEN_INSCRIPTION).texte, /Essaie de te connecter/);
});

test("les autres erreurs gardent leur traduction générale", () => {
  assert.equal(messageLien({ message: "Failed to fetch" }, LIEN_INSCRIPTION), null);
  assert.equal(messageLien({ message: "Token has expired" }, null), null);
});

test("seule une panne réseau autorise l'ouverture sur la session locale", () => {
  assert.equal(estPanneReseau({ name: "AuthRetryableFetchError" }), true);
  assert.equal(estPanneReseau({ name: "AuthApiError" }), false);
  assert.equal(estPanneReseau(null), false);
});

test("compte enregistré sur l'appareil : lu même expiré, ignoré s'il est incomplet", () => {
  const stockage = (v) => ({ getItem: () => v });
  assert.deepEqual(utilisateurEnregistre(stockage(JSON.stringify({ refresh_token: "r", expires_at: 1, user: { id: "u1" } })), "k"), { id: "u1" });
  assert.equal(utilisateurEnregistre(stockage(JSON.stringify({ user: { id: "u1" } })), "k"), null);
  assert.equal(utilisateurEnregistre(stockage("pas du json"), "k"), null);
  assert.equal(utilisateurEnregistre(stockage(null), "k"), null);
});
