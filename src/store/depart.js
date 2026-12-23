// Tocaí — store/depart.js
// « Par quoi je commence ? » : la prochaine chose à faire sur le parcours et
// les mots de la carte de départ (screens/CarteDepart.jsx). Logique pure.
import { questionsPour } from "./seance.js";

/**
 * La prochaine étape du parcours, ou null s'il est fini. Ce n'est pas
 * toujours une leçon : après la dernière d'une unité viennent sa vérification,
 * puis son coffre.
 *   { type: "chest", action: "ouvrir" | "verifier", id, key, unit }
 *   { type: "lesson", id, key, unit, lesson }
 * `suite` : la leçon qui attend malgré la vérification (unité facultative, ou
 * d'avant le point de départ) — la vérification ne doit pas barrer la route.
 */
export function etapeSuivante(path, completedLessons = {}) {
  // Un coffre gagné passe d'abord : on sort d'une vérification réussie.
  const aOuvrir = path.find(u => u.bonusClaimable);
  if (aOuvrir) return { type: "chest", action: "ouvrir", id: aOuvrir.id, key: `chest:${aOuvrir.id}`, unit: aOuvrir };
  const unit = path.find(u => u.isCurrent);
  const lesson = unit?.lessons.find(l => !completedLessons[l.id]) || null;
  const aVerifier = path.find(u => u.unlocked && u.needsCheck);
  if (aVerifier) return { type: "chest", action: "verifier", id: aVerifier.id, key: `chest:${aVerifier.id}`, unit: aVerifier, suite: lesson };
  return lesson ? { type: "lesson", id: lesson.id, key: `lesson:${lesson.id}`, unit, lesson } : null;
}

/**
 * Les mots de la carte de départ.
 * @param carte     index de la carte où la leçon a été laissée (0 : pas entamée)
 * @param debutant  aucune leçon faite
 */
export function texteDepart(etape, { carte = 0, debutant = false } = {}) {
  if (!etape) return { surtitre: "Parcours terminé", titre: "Entretiens ce que tu sais", bouton: "Pratiquer" };
  if (etape.type === "chest") {
    return etape.action === "ouvrir"
      ? { surtitre: "Unité réussie", titre: etape.unit.title, bouton: "Ouvrir le coffre" }
      : { surtitre: "Leçons finies", titre: etape.unit.title, bouton: "Vérifier" };
  }
  const { title, duration } = etape.lesson;
  if (carte > 0) return { surtitre: `En cours · carte ${carte + 1}`, titre: title, bouton: "Reprendre" };
  return { surtitre: `Leçon · ${duration} min`, titre: title, bouton: debutant ? "Commencer" : "Continuer" };
}

/**
 * La petite révision proposée à côté : cinq minutes au plus, moins s'il y a
 * peu à revoir, null s'il n'y a rien. Au plus un tiers de questions nouvelles,
 * comme dans la vraie session.
 */
export function revisionCourte({ toReview = 0, neverSeen = 0 } = {}) {
  const cible = questionsPour(5);
  const questions = Math.min(cible, toReview + Math.min(neverSeen, Math.ceil(cible / 3)));
  return questions > 0 ? { cible, minutes: Math.max(1, Math.round(questions / 1.4)) } : null;
}
