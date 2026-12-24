# Contenu pédagogique

Tout ce que l'élève lit, ses quiz et ses exercices. L'app n'importe que
`index.js`, qui rassemble le reste et exporte `COURSES`, `QUIZ` et `EXERCISES`.

```
content/
  parcours.js               L'ORDRE DU PARCOURS : paliers → unités → leçons
  index.js                  assemble tout (ordre des modules)
  cours/<module>/index.js   infos du module + ordre de ses leçons
  cours/<module>/<id>.js    une leçon + ses questions de quiz
  exercices/<module>.js     les exercices du module
```

Modules : `debut` (Premiers pas), `neck` (manche), `scales` (gammes),
`harmony` (harmonie), `rhythm` (rythme), `impro` (improvisation).

`debut` est un module d'initiation (`prelude: true` dans son index) : ses
leçons forment le palier 0 de `parcours.js`, avant le palier 1, et portent
`level: 0`. Il n'entre pas dans le test de placement, et il est facultatif pour qui joue déjà
(voir `debutFacultatif` dans `src/store/pathEngine.js`).

## Modifier une leçon

Ouvrir `cours/<module>/<id>.js`. Le fichier contient :

- `export default { … }` : la leçon (`id`, `level`, `title`, `duration`,
  `content` = les blocs affichés — ou `cartes`, voir « Leçons en cartes »
  plus bas —, `quiz` = les questions rattachées à la leçon) ;
- `export const quiz = [ … ]` : les questions **rattachées** à cette leçon
  (`lessonId` = l'id de la leçon).

Attention, ce sont deux choses différentes : le champ `quiz` de la leçon est
une liste d'**identifiants**, et il peut citer des questions d'autres leçons
(révision). Le tableau `quiz` exporté contient les questions elles-mêmes.

Blocs de `content` les plus courants : `p` (paragraphe), `h` (intertitre),
`tip` (conseil), `ref` (écoute de référence), et les diagrammes
(`chord_diagram`, `fretboard`, `scale_pattern`, `rhythm_grid`…) rendus par
`src/diagrams.jsx` et `src/Fretboard.jsx`. Copier un bloc existant est le
plus sûr. Le bloc `tab` (`data.lines` = 6 lignes ASCII, corde 1 en haut,
`text` = la même tab dite en mots, `caption` = légende) sert aux leçons de
tablature : `src/diagrams.jsx` (TabBlock) l'affiche en police à chasse fixe,
défilable horizontalement, et donne `text` aux lecteurs d'écran. Un paragraphe peut porter une image : `img`, `imgAlt`, `imgSide`.

## Accords en lettres, notes en français

On écrit **B7** (l'accord) et **si** (la note) : les accords s'écrivent en
lettres partout ailleurs, les notes se disent en français. La règle est
annoncée à l'accueil ; elle vaut pour tous les textes que voit l'élève.

| Ce qu'on nomme | On écrit | On n'écrit pas |
|---|---|---|
| Un accord, une triade, un power chord | C, Em, B7, F#m, Bb, Dsus4, E5, C/E | Do, Mi mineur, Si7, Lam |
| Une grille | G – D – Em – C | Sol – Ré – Mi mineur – Do |
| La forme d'un accord (barrés, CAGED) | la forme de E, la forme de Am | la forme de Mi |
| L'arpège d'un accord | l'arpège de Am | l'arpège de La mineur |
| Une note, une corde, une basse, une fondamentale | Si, Ré#, la corde de La | B, D#, la corde de A |
| Une tonalité, une gamme, un mode | en Do majeur, gamme de La mineur, La dorien, blues en La | en C, gamme de Am |

- « B7 = Si, Ré#, Fa#, La » : l'accord en lettres, ses notes en français.
- Pas d'élision : « l'accord de Am », « un E7 » ; le plus simple est « l'accord Am ».
- Majeur : la lettre seule (« G », pas « G majeur »). Mineur : « Em ».
- Une fondamentale jouée à la basse est une note : « le Do à la basse de C ».
- Exception : quand une leçon présente un accord pour la première fois, elle
  peut le lire à voix haute une fois : « Em se dit Mi mineur ».
- L'accordeur et les tablatures d'ailleurs nomment aussi les cordes en lettres
  (E A D G B E) : on le dit dans les leçons qui en parlent, nulle part ailleurs.
- Les coups de main droite s'écrivent ↓ et ↑, jamais B et H : B est un accord.

`npm test` refuse les accords écrits en français (`scripts/notation.mjs`) :
« Lam », « Sol7 », « l'accord de Do », « la forme de La ».

## Leçons en cartes

Une leçon peut remplacer `content` par `cartes` : une carte par écran, la
guitare en main, avec des questions et des moments « À toi de jouer » au fil
de la leçon (écran : `src/lecon/LeconCartes.jsx`, logique pure et contrôles :
`src/lecon/cartes.js`). Une leçon sans `cartes` garde son rendu article.
Les 18 leçons de `debut` sont dans ce format ; on n'y garde plus `content`
(une seule version du texte, que le vérificateur contrôle vraiment).

```js
export default {
  id: "debut-c2-02", level: 0, unite: 2,
  title: "Tes deux premiers accords : Mi mineur et La mineur",
  duration: 7,
  gropiTip: "…",                       // affiché sur la carte récap
  cartes: [
    // Une idée : un titre court, 1 à 3 paragraphes (≈ 60 mots en tout,
    // avertissement au-delà de 70), et au plus UN diagramme (tout bloc de
    // renderDiagramBlock : chord_diagram, strum_pattern, tab… avec son
    // bouton d'écoute).
    { type: "idee", titre: "Mi mineur (Em)", texte: [
      "Majeur (2) sur la corde 5, case 2 ; annulaire (3) sur la corde 4, case 2.",
      "Ses trois notes : Mi, Sol et Si.",
    ], bloc: { type: "chord_diagram", caption: "…", data: { name: "Em", frets: [0, 2, 2, 0, 0, 0] } } },

    // Une question liée au quiz : énoncé, choix et explication viennent de
    // la question q-debut-25 (rien à recopier), et la réponse alimente la
    // révision espacée (REVIEW_ANSWER, sans XP, une fois par jour).
    { type: "question", quizId: "q-debut-25" },

    // …ou une question propre à la carte (ne passe pas en révision).
    { type: "question", q: "Combien de cordes gratte-t-on ?", o: ["5", "6"], a: 1, exp: "Les six." },

    // …ou une question d'oreille : un bouton « Écouter » au-dessus des choix,
    // qui restent bloqués tant qu'on n'a pas écouté. Jamais avec `quizId`.
    { type: "question", q: "Cet accord est…", o: ["Majeur", "Mineur"], a: 1, exp: "C'est Mi mineur.",
      audio: { type: "accord", notes: ["E3", "G3", "B3"] } },

    // À toi de jouer : une consigne, un diagramme facultatif, un clic de
    // métronome facultatif (bpm, 30–240) et/ou un minuteur (secondes, 10–600).
    { type: "a-toi", titre: "Une minute de changements",
      consigne: "Mi mineur, La mineur… le plus de changements possible.",
      bloc: { type: "chord_diagram", caption: "…", data: { name: "Am", frets: [-1, 0, 2, 2, 1, 0] } },
      bpm: 60, minuteur: 60 },

    // Le récap, toujours en dernier : exactement 3 points à retenir.
    { type: "recap", points: ["…", "…", "…"] },
  ],
  quiz: ["q-debut-25", "q-debut-26", "q-debut-27", "q-debut-28"],   // inchangé
};
```

Règles vérifiées par `npm test` (`scripts/verifier-contenu.mjs`) :

- **Bloquant** : type de carte inconnu, champ requis manquant, `a` hors des
  choix, `quizId` inexistant, `quizId` accompagné d'un `q`/`o`/`a`/`exp`
  réécrit, bloc de diagramme inconnu ou sans `data`, récap absent ou pas en
  dernier, aucune question ou aucun « À toi de jouer ».
- **Avertissement** : idée de plus de 70 mots, moins de 6 ou plus de 10
  cartes, plus de 3 idées d'affilée sans question.
- Les diagrammes et le texte des cartes passent par les mêmes contrôles
  musicaux que `content` (accords recalculés, « Note (corde X case Y) »…).

Conseils d'écriture : une idée par carte ; une question toutes les 2 ou 3
idées ; au moins un « À toi de jouer » avec de quoi jouer (accords à 60 BPM,
rythmique avec son `strum_pattern`, tab à lire) ; un même diagramme réutilisé
se déclare une fois en constante en tête de fichier.

À l'écran : barre de progression (« 3 / 9 »), bouton principal « Continuer »
(« Passer » sur une question pas encore répondue, « C'est fait » sur un « À
toi de jouer », « Terminer la leçon » sur le récap), « Retour », balayage
gauche/droite, flèches du clavier. La carte en cours est mémorisée dans
`localStorage` (`groply:lecon-carte:<id>`) : on reprend là où on s'était
arrêté.

### Faire écouter

Le bloc `ecoute` affiche une liste de sons, chacun avec son bouton :
`{ type: "ecoute", caption: "…", data: { sons: [{ titre, sous, audio }] } }`.
Le champ `audio` (le même que pour une question d'oreille) prend quatre formes,
notes en notation anglaise avec leur octave (`"C#4"`) :

- `{ type: "intervalle", notes: ["A3", "D4"], mode: "harmonic" }` : l'une après
  l'autre, ou ensemble avec `mode: "harmonic"` ;
- `{ type: "accord", notes: ["C3", "E3", "G3"] }` ;
- `{ type: "suite", accords: [["A2", "C3", "E3"], ["F2", "A2", "C3"]], forces: [0.3, 1] }` :
  `forces` est facultatif (0,1 très doux, 1 fort) ;
- `{ type: "melodie", notes: ["C4", "D4"], durees: [1, 0.5] }` : durées en temps
  (facultatives).

`test/lecon-ecoute.test.mjs` recalcule chaque son et le compare au texte : une
bonne réponse fausse, ou un libellé qui ne correspond pas aux notes, fait
échouer le test. Un choix d'un genre nouveau demande d'y ajouter sa règle.

Un `strum_pattern` accepte `accents: [2, 6]` (indices des cases) : ces coups
ressortent, les autres sont joués doucement. Sous une tab, écrire « Les notes :
Do Ré Mi. » dans `text` : le test les compare à la tab.

## Ajouter une leçon

1. Copier une leçon du même module, la renommer `<nouvel-id>.js` et changer
   son `id` (le nom du fichier doit être l'id).
2. L'ajouter dans `cours/<module>/index.js` (une ligne `import` et la liste
   `LECONS`), puis dans une unité de `parcours.js`, à sa place dans le parcours.
3. `npm test` : `scripts/verifier-contenu.mjs` signale un fichier oublié
   dans l'index, un id en double, une question qui pointe vers une leçon
   inexistante, une réponse hors des choix proposés, etc.

**Après toute modification du contenu** (leçon, question, exercice) :
l'app ne charge au démarrage que `index-app.js` (métadonnées, quiz,
exercices) et va chercher le texte d'une leçon à son ouverture
(`corps-lecons.js`). Ces deux fichiers sont générés depuis `index.js` :
`npm run contenu:app` les met à jour. C'est automatique avec `npm run dev`,
`npm run build` et `npm test` ; il faut juste penser à les commiter avec le
reste (un test échoue s'ils sont périmés et affiche la commande).

## Questions de quiz

Quand la réponse est une case, ajoute `manche` : on la touche sur le manche au
lieu de choisir « Case 7 ». Les options `o` et `a` restent (elles servent au
test de niveau et à la correction).

```js
manche: { cibles: [[5, 3]], depart: [[6, 8]] }   // [corde, case] ; 0 = à vide
```

`cibles` liste toutes les cases justes, `depart` les notes déjà posées. Cases 0
à 12 seulement. Détail : `src/store/reponseManche.js`.

Format compact, une question par ligne :
`{ id, courseId, lessonId, lvl, q, o: [choix…], a: index de la bonne réponse, exp, xp }`.
`courseId` est le module **évalué** par la question, qui peut différer du
dossier de la leçon (par exemple des questions d'impro sur une leçon
d'harmonie).

Règles de qualité (contrôlées par `npm test`, section « Qualité des quiz »
du vérificateur, et `test/quiz-qualite.test.mjs`) :

- au moins **3 questions** dans le `quiz` de chaque leçon article ;
- **pas de doublon** d'énoncé ; deux questions sur la même notion doivent
  l'aborder sous des angles différents (définition, application, oreille) ;
- **pas de « selon la leçon »** ni d'anecdote à mémoriser : on vérifie une
  compétence (reconnaître, appliquer, raisonner) ;
- une leçon ne cite **jamais une question d'une leçon placée plus loin**
  dans le parcours (sinon l'élève est interrogé sur ce qu'il n'a pas vu) ;
- des choix **parallèles** : même forme, longueur voisine ; une précision
  entre parenthèses ou une réponse nettement plus longue trahit la bonne
  réponse (rappel ℹ du vérificateur) ; des distracteurs **plausibles**
  (erreurs réelles d'élève), jamais « un pouvoir magique » ;
- une seule réponse juste : vérifier qu'aucun distracteur n'est aussi
  défendable (enharmonie, accord commun à deux tonalités…).
- **jamais de question « cadeau »**, qui donne sa réponse (bloquant,
  section « Questions cadeaux » du vérificateur, logique dans
  `src/lecon/cartes.js`, tests dans `test/questions-cadeaux.test.mjs`) :
  - pas de **doigté noté en 6 caractères** (`x02220`, `xx3211`, `022xxx`…)
    dans un énoncé : « Pour l'accord de La majeur, depuis quelle corde
    grattes-tu ? », pas « Sur La (x02220)… ». Seule exception, listée dans
    `DOIGTE_AUTORISE` : les questions dont la compétence est justement de
    décoder la notation (`q-debut-24`). Les symboles de tab (« 5h7 »,
    « 7b9 ») ne sont pas concernés ;
  - dans une leçon en cartes, la **bonne réponse ne figure pas sur la carte
    affichée juste avant** la question (titre, texte, consigne, légende ;
    comparaison sans accents ni ponctuation, réponses d'au moins 4
    caractères et pas seulement des chiffres). Plutôt que de faire relire,
    faire **appliquer** : la carte explique Do majeur, la question demande
    Ré majeur ; la carte place Si sur la corde 3, la question demande Do.
    On peut aussi éloigner la question (au moins une carte entre les deux,
    pour un vrai rappel) ou ajouter une question d'application (id suffixé
    `-app`), la question d'origine restant au `quiz` de la leçon pour la
    révision. Un faux positif réel va dans `REPONSE_PRECEDENTE_AUTORISEE`
    (clé `leçon>question`), avec un commentaire qui le justifie.

Supprimer une question : retirer son id de tous les `quiz` de leçon et des
cartes (`quizId`). Les entrées de révision déjà enregistrées chez les élèves
pour cet id deviennent des orphelines sans effet. Préférer réécrire une
question (même id) quand la notion reste évaluée.

## Ordre des leçons et prérequis

Tout se décide dans `parcours.js` : dans quelle unité est une leçon, et à
quelle place. Le champ `level` de la leçon répète le numéro de son palier.
`test/parcours.test.mjs` refuse une leçon oubliée ou en double, un `level`
faux, une unité de moins de 2 ou plus de 8 leçons, et une question citée avant
la leçon qui l'explique. Quand une leçon s'appuie sur une autre, ajouter la
paire à la table `PREREQUIS` de ce test.

L'identifiant d'une unité est définitif : la progression des utilisateurs y
est attachée. On peut renommer son titre, y ajouter une leçon ou insérer une
unité au milieu : personne n'est bloqué ni renvoyé en arrière.

## Exercices

`exercices/<module>.js` : un tableau d'exercices. Exercice guidé (`steps`,
`tip`) ou exercice sur le manche (`type: "fretboard_exercise"`, `stages`).
`courseLink` / `unlockedBy` désignent les leçons qui les débloquent.

## Conseils de Tourinho

Tourinho (la mascotte) parle à deux endroits : le **conseil de la leçon**, écrit
dans chaque leçon, et le **conseil du jour** du popup d'accueil, tiré d'un
catalogue.

### Le conseil d'une leçon (`gropiTip`)

Chaque leçon porte un champ `gropiTip`, juste après `duration` :

```js
export default {
  id: "rhy-c4-03", level: 6,
  title: "Le palm mute : étouffer pour créer du groove",
  duration: 9,
  gropiTip: "Si ton palm mute tue complètement la note, recule un peu la paume vers le chevalet…",
  content: [ … ],
```

- Une ou deux phrases (≈ 220 caractères max), tutoiement, **propres à CETTE
  leçon** : un mini-exercice, un piège à éviter, un moyen mnémotechnique, ou
  un fait amusant vérifiable. Ne pas recopier un bloc `tip` de la leçon.
- Musicalement exact. Les positions écrites « Note (corde X case Y) » sont
  recalculées par `scripts/verifier-contenu.mjs`, comme dans le reste du
  contenu.
- Affiché avec la pose « idée » : en fin de leçon (bulle « Le conseil de
  Tourinho ») et dans la bulle de Tourinho sur le nœud « En cours » du Parcours.
- Une leçon sans `gropiTip` n'est pas une erreur : le vérificateur le
  signale en simple rappel, et le Parcours affiche un message générique.

### Le catalogue du conseil du jour (`src/store/gropiCatalogue.js`)

Une entrée par conseil :

```js
{ id: "t-rhy-palm-mute", type: "tip", modules: ["rhythm"], niveau: [4, 9], mots: ["palm mute"],
  text: "Pour le palm mute, pose le tranchant de la paume juste sur le chevalet…" },
```

| Champ | Rôle |
|---|---|
| `id` | **Stable**, jamais renommé : il est mémorisé dans l'historique de l'élève (`state.gropiVus`). Préfixes : `t-` conseil, `a-` anecdote, `p-` progression. |
| `type` | `tip` (conseil pratique, pose idée), `anecdote` (histoire de la musique, pose histoire), `progress` (rappel calculé, pose fierté). |
| `modules` | `["all"]` ou des modules (`debut`, `neck`, `scales`, `harmony`, `rhythm`, `impro`). |
| `niveau` | Facultatif, `[min, max]` : paliers où le conseil a du sens (0 = Premiers pas). |
| `lecons` | Facultatif : ids des leçons pour lesquelles il est taillé (priorité maximale). |
| `mots` | Facultatif : mots-clés cherchés dans le titre de la leçon en cours (minuscules, sans accents). |
| `text` | Une chaîne ; pour `progress`, une fonction `(state, ctx) => chaîne`. |
| `cond` | Facultatif, `(state, ctx) => booléen` (ex. `ctx.jourSemaine === 1`, `ctx.toReview >= 10`). |
| `priorite` | `progress` uniquement : passe devant quand un rappel est permis. |
| `pose` | Facultatif : remplace la pose du type (`rocker` pour une série, etc.). |

Règles pour les **anecdotes** : uniquement des faits vérifiables, jamais de
paroles de chanson ni de citation inventée. Dans le doute, on ne l'ajoute pas.

Comment le conseil du jour est choisi (`pickTip`, `src/store/gropiTips.js`) :
le contexte est la prochaine leçon de l'unité en cours ; on préfère un
conseil écrit pour cette leçon, puis un mot-clé de son titre, puis son
module, puis le générique. Aucun conseil n'est répété tant qu'il en reste
un jamais vu dans ce contexte ; un rappel de progression au plus une fois
sur quatre ; le même conseil toute la journée (bouton « Un autre conseil »
pour en changer). `npm test` vérifie le catalogue (ids uniques, modules et
leçons existants) et le tirage (`test/gropi.test.mjs`).

Les poses par rôle (conseil, anecdote, verrouillé, écoute, erreur…) sont
réunies dans `src/design/gropiPoses.js`.
