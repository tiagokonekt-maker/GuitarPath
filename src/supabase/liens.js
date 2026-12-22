// Tocaí — supabase/liens.js
// Messages des liens reçus par email, et session gardée sur l'appareil.
// Fonctions pures (testées dans test/liens-email.test.mjs) : useAuth.js, lui,
// importe le client Supabase, qui exige `import.meta.env`.

/** Marqueur ajouté à l'adresse de retour de l'email d'inscription. */
export const LIEN_INSCRIPTION = "inscription";

const AUTRE_NAVIGATEUR = /code verifier|flow state/i;
const PERIME = /expired|invalid/i;

/**
 * Message à montrer quand un lien d'email n'a pas ouvert de session, ou null
 * si aucun cas particulier ne s'applique (traduction générale).
 *
 * Lien d'inscription ouvert dans un autre navigateur (très courant sur
 * téléphone : l'app Mail a le sien) : Supabase a DÉJÀ confirmé l'adresse
 * avant de renvoyer ici, seule l'ouverture automatique de la session échoue.
 * Dire « demande un nouveau lien » bloquait la personne pour rien.
 */
export function messageLien(erreur, lien) {
  const m = String(erreur?.message ?? "");
  const inscription = lien === LIEN_INSCRIPTION;
  if (AUTRE_NAVIGATEUR.test(m)) {
    return inscription
      ? { type: "info", texte: "Ton email est confirmé. Connecte-toi avec ton mot de passe." }
      : { type: "erreur", texte: "Ce lien s'est ouvert dans un autre navigateur. Si tu viens de t'inscrire, ton email est confirmé : connecte-toi. Pour un mot de passe oublié, refais la demande ici." };
  }
  // Certaines messageries visitent les liens avant toi : il a pu déjà servir.
  if (inscription && PERIME.test(m)) {
    return { type: "erreur", texte: "Ce lien a expiré ou a déjà servi. Essaie de te connecter ; sinon, demande un nouvel email de confirmation." };
  }
  return null;
}

/** Vrai si l'échec vient du réseau (et non d'une session refusée par le serveur). */
export const estPanneReseau = (erreur) => erreur?.name === "AuthRetryableFetchError";

/**
 * Compte de la session enregistrée sur l'appareil, même si son jeton a expiré.
 * Sert uniquement à ouvrir l'app hors-ligne sur les données déjà locales :
 * aucun accès au serveur n'est possible sans jeton valable.
 */
export function utilisateurEnregistre(storage, cle) {
  try {
    const session = JSON.parse(storage.getItem(cle) || "null");
    return session?.refresh_token && session?.user?.id ? session.user : null;
  } catch { return null; }
}
