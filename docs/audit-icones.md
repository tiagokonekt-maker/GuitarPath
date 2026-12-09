# Audit des icônes « logo » — décembre 2026

But : remplacer les petites icônes au trait (Tabler) qui jouent le rôle de
logo — une tuile, une carte, une pastille qui *représente* quelque chose —
par des stickers Tourinho : un existant quand il dit déjà la même chose
(cohérence), sinon un nouveau généré sur Gemini.

Restent des icônes au trait : les commandes d'interface (retour, chevrons,
+/−, fermer, play/stop, réglages, corbeille…), les statuts (✓, ✗, cadenas,
pause), la barre de navigation du bas, les étiquettes texte des leçons
(« L'idée », « Vérifie »…) et les petites icônes dans une phrase (16 px).
Un sticker y serait illisible ou alourdirait un geste.

Toujours avec repli : tant qu'une image manque, l'icône actuelle reste.

## 1. Stickers existants à réutiliser (rien à générer)

| Où | Aujourd'hui | Sticker | Pourquoi |
|---|---|---|---|
| Accueil · carte « jours de série » | flamme | `streak_3` | la flamme des badges de série |
| Accueil · carte grade (« Gratteur du dimanche ») | médaille | `grade_<id>` | le sticker du grade lui-même |
| Accueil · bouton « Défi du jour » | éclair | `daily_30` | le calendrier-éclair des badges de défis |
| Progrès · grade sous le titre | icône du grade | `grade_<id>` | idem accueil |
| Progrès · pastille « 6 jours » (photo) | flamme | `streak_3` | idem |
| Progrès · tuile Série | flamme | `streak_3` | idem |
| Progrès · tuile Exercices | ✓ dans un cercle | `etape_guitare` | même image que l'étape « Guitare en main » |
| Progrès · tuile Leçons | livre | `lessons_25` | le livre des badges de leçons |
| Toast « Badge débloqué » | médaille | sticker du badge | on voit le badge qu'on vient de gagner |
| Parcours · bandeau d'unité Annexes | livres | `module_annexes` | l'emblème du module |
| Vérification d'unité ratée · « À revoir » | livre | `module_<module>` de la leçon | comme dans le parcours |
| Quiz · carte « Quiz du jour » | étoile | `first_quiz` | la bulle « ? » des badges de quiz |
| Leçon · « associée à N questions de quiz » | carnet | `first_quiz` | idem |
| Onboarding · « Je débute complètement » | étincelles | `module_debut` | la pousse de Premiers pas |
| Onboarding · « Je connais quelques accords » | médiator | `module_harmony` | la grille d'accord |
| Onboarding · « Je joue depuis un moment » | note | `module_impro` | la guitare électrique en fête |
| Boîte à outils · onglet Accords | note | `module_harmony` | grille d'accord |
| Boîte à outils · onglet Manche | médiator | `module_neck` | emblème Manche |
| Boîte à outils · Jam Session | note + | `etape_jouer` | le micro de l'étape Jouer |
| Boîte à outils · Ear Training | oreille | `module_ear` | le diapason de l'Oreille |
| Pratique · domaine › « En libre » (6 lignes) | ▶ | l'outil ouvert : `outil_accordeur`, `module_neck`, `first_quiz`, `module_ear`, `outil_metronome`, `etape_jouer` | la ligne dit où elle mène |
| Défi libre · « Génère ton défi » | dé | `practice_10` | le dé des badges de défis |
| Manche · « Exercice terminé ! » | trophée | `ex_10` | le badge d'exercices |

## 2. Nouveaux stickers à générer (13)

| Id | Où | Idée de motif |
|---|---|---|
| `outil_metronome` | Boîte à outils, Pratique « En libre » | métronome pyramide en bois, balancier en mouvement |
| `outil_accordeur` | Boîte à outils, Pratique « En libre » | accordeur à pince sur une tête de guitare, aiguille au centre |
| `outil_tablature` | Boîte à outils | feuille de tablature (6 lignes, petits chiffres stylisés) avec un crayon |
| `outil_morceaux` | Boîte à outils | casque audio posé sur une pochette de vinyle |
| `unite_palier` | Parcours, bandeau d'une unité-palier | escalier de touches de manche qui monte vers un petit drapeau |
| `oreille_intervalles` | Ear Training, mode | deux notes reliées par une flèche qui monte et descend |
| `oreille_qualite` | Ear Training, mode | trois notes empilées, une face souriante et une face triste |
| `oreille_tonalite` | Ear Training, mode | accord empilé posé sur une petite clé (de maison) dorée |
| `oreille_suites` | Ear Training, mode | trois cartes d'accord en file reliées par des flèches |
| `oreille_dictee` | Ear Training, mode | oreille + crayon qui écrit des notes sur une portée |
| `morceau_melodie` | Morceaux, « Joue-le maintenant » | ruban de notes qui ondule |
| `morceau_riff` | Morceaux, « Joue-le maintenant » | médiator frappé d'un éclair (variante : poing rock) |
| `morceau_accords` | Morceaux, « Joue-le maintenant » | main qui gratte, traits de mouvement sur les cordes |

## 3. On garde l'icône au trait

- Barre de navigation (Parcours, Outils, Pratique, Progrès).
- Boutons et commandes : retour, chevrons, +/−, play/stop, fermer, réglages,
  télécharger, corbeille, réessayer, déconnexion.
- Statuts : ✓, ✗, cadenas, pause, alerte, « +XP ».
- Étiquettes de cartes de leçon (« L'idée », « Vérifie », « À toi de
  jouer », « Récap ») : ce sont des pastilles de texte.
- Petites icônes dans une phrase : « Lié à la leçon », astuce 💡,
  « Joue-le maintenant », « Nouveau dans ton vivier ».
- Réglages : thème système / clair / sombre.
- Onboarding · durée (horloge sur chaque option) : 4 fois la même icône,
  autant ne rien mettre.
