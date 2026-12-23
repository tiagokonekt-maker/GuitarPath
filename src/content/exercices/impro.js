// Exercices du module « impro ». Format décrit dans src/content/README.md.

export default [
  // ═══ IMPRO ═══
  {id:"ex-impro-01",mod:"impro",lvl:1,title:"Impro 3 notes Am",dur:10,bpm:70,courseLink:"scales-c3-01",steps:["Backing Am 70 BPM. Joue UNIQUEMENT 3 notes : La (corde 4 case 7), Do (corde 3 case 5), Mi (corde 2 case 5).","5 minutes : varie le rythme et l'ordre, jamais les notes.","Ajoute 2 notes : Ré (corde 3 case 7), Sol (corde 2 case 8).","5 min avec ces 5 notes = penta complète pos. 1."],tip:"Contrainte = créativité. Plus de notes ≠ plus de musicalité.",xp:55},

  {id:"ex-impro-02",mod:"impro",lvl:2,title:"Cibler les guide tones",dur:12,bpm:80,courseLink:"harm-c8-01",steps:["Backing Dm7-G7-Cmaj7 80 BPM.","Sur Dm7 : termine ta phrase sur Fa (3) ou Do (♭7).","Sur G7 : cible Si (3) ou Fa (♭7).","Sur Cmaj7 : cible Mi (3) ou Si (M7)."],tip:"Cibler les guide tones = sonner immédiatement 'sur l'accord'. Truc n°1 du jazz.",xp:80},

  {id:"ex-impro-03",mod:"impro",lvl:3,title:"Impro modale dorien 10 min",dur:15,bpm:90,courseLink: "scales-c5-02",steps:["Drone Ré (corde 4 à vide ou app drone).","Joue uniquement Ré dorien : Ré-Mi-Fa-Sol-La-Si-Do.","Construis des phrases de 4-8 notes contenant TOUTES Si.","10 min non-stop. Enregistre. Écoute après."],tip:"Sans Si, dorien sonne mineur générique. Avec Si, c'est une autre couleur.",xp:90},

  {id:"ex-impro-04",mod:"impro",lvl:3,title:"Approche chromatique",dur:12,bpm:70,courseLink:"harm-c8-01",steps:["Backing Cmaj7 70 BPM. Cible Mi (3 de Cmaj7).","Avant chaque Mi, joue Fa (1/2 ton au-dessus). Phrase : Fa→Mi.","Ou : joue Mib (1/2 ton en dessous). Phrase : Mib→Mi.","Mélange les 2 approches dans une impro de 5 min."],tip:"Chromatisme = note tendue → note cible. Source du son bebop.",xp:75},

  {id:"ex-impro-05",mod:"impro",lvl:3,title:"Enclosure de Sol sur Cmaj7",dur:10,bpm:75,courseLink:"harm-c8-01",steps:["Cible : Sol (5 de Cmaj7).","Encadre Sol par : Lab (chrome au-dessus) et Fa# (chrome en dessous).","Lick : Lab-Fa#-Sol. Joue cette enclosure 10 fois.","Intègre dans une impro libre sur Cmaj7."],tip:"Enclosure = arrivée 'parfaite' sur la cible. Très utilisé en bebop.",xp:80},

  {
    id:"ex-fret-08", type:"fretboard_exercise", mod:"impro", lvl:3,
    title:"Cibler les guide tones en impro", dur:12, xp:95,
    unlockedBy:["harm-c8-01","scales-c3-01"],
    courseLink:"harm-c8-01",
    stages:[
      {
        instruction:"Sur G7 : repère toutes les notes Si (3e — guide tone)",
        concept:{type:"find_note",root:"B"},
        selectionRules:{mode:"all"},
        fretRange:[0,12], stringRange:[1,6],
        display:{showNotes:false},
        hint:"Si est à vide sur la corde 2. Ce sont tes notes d'arrivée sur G7.",
        exp:"Si en corde 6 case 7, corde 5 case 2, corde 4 case 9, corde 3 case 4, corde 2 à vide, corde 1 case 7. Cibles d'arrivée sur G7.",
        xp:25
      },
      {
        instruction:"Sur G7 : repère toutes les notes Fa (7e — tension à résoudre)",
        concept:{type:"find_note",root:"F"},
        selectionRules:{mode:"all"},
        fretRange:[0,12], stringRange:[1,6],
        display:{showNotes:false},
        hint:"Fa est case 1 corde 1. Cette note veut descendre vers Mi (résolution).",
        exp:"Fa en corde 6 case 1, corde 5 case 8, corde 4 case 3, corde 3 case 10, corde 2 case 6, corde 1 case 1. Tension → résolution vers Mi de Cmaj7.",
        xp:25
      },
      {
        instruction:"Sur Cmaj7 : repère toutes les notes Mi (3e — couleur majeure)",
        concept:{type:"find_note",root:"E"},
        selectionRules:{mode:"all"},
        fretRange:[0,12], stringRange:[1,6],
        display:{showNotes:false},
        hint:"Mi est à vide sur les cordes 6 et 1. Note de repos de Cmaj7.",
        exp:"Mi en corde 6 à vide, corde 5 case 7, corde 4 case 2, corde 3 case 9, corde 2 case 5, corde 1 à vide. Résolution naturelle depuis Fa de G7.",
        xp:25
      }
    ],
    tip:"Cibler les guide tones (3e + 7e) de chaque accord = la différence entre 'sonner sur l'accord' et 'jouer des notes au hasard'."
  },

  // Lot 4 : exercices des secondes moitiés des leçons d'impro scindées.
  {id:"ex-impro-cadence-01",mod:"impro",lvl:3,title:"G7 → Cmaj7 : résoudre les guide tones",dur:10,bpm:70,unlockedBy:["impro-03b"],courseLink:"impro-03b",steps:["Boucle G7 et Cmaj7, une mesure chacun, au clic à 70.","Sur G7, pose Si (corde 3 case 4) et Fa (corde 2 case 6) ensemble ; sur Cmaj7, Do (corde 3 case 5) et Mi (corde 2 case 5).","Sur G7, ajoute Lab (corde 1 case 4) en fin de mesure, puis pose Sol (corde 1 case 3) sur Cmaj7.","Trois minutes d'impro en Do majeur : chaque Cmaj7 commence sur Mi ou Do, jamais sur Fa tenu."],tip:"Si une phrase sonne fausse sur Cmaj7, cherche le Fa tenu : c'est presque toujours lui.",xp:75},

  {id:"ex-impro-couleurs-01",mod:"impro",lvl:3,title:"Am7 : La penta, puis Mi penta",dur:10,bpm:70,unlockedBy:["impro-06b"],courseLink:"impro-06b",steps:["Fais tourner Am7 (en boucle ou dans « Improviser »).","Deux minutes en La pentatonique mineure, position 1 (case 5).","Deux minutes en Mi pentatonique mineure autour de la case 7 : finis tes phrases sur Si (corde 1 case 7) ou Ré (corde 1 case 10).","Deux minutes en alternant : une phrase dans chaque gamme."],tip:"La 9e (Si) flotte, la tonique (La) conclut : choisis selon que la phrase doit relancer ou finir.",xp:75},

  {id:"ex-impro-enjambe-01",mod:"impro",lvl:3,title:"Enjamber le changement",dur:12,bpm:70,unlockedBy:["impro-04b"],courseLink:"impro-04b",steps:["ii-V-I en Do (Dm7, G7, Cmaj7) au clic à 70, ou « Improviser » en Jazz ii-V-I.","Fin de chaque mesure de Dm7 : Do (corde 3 case 5), puis Si (corde 3 case 4) au temps 1 de G7.","Fin de chaque mesure de G7 : Fa (corde 2 case 6), puis Mi (corde 2 case 5) au temps 1 de Cmaj7.","Improvise librement entre ces arrivées : seules les fins de mesure sont imposées."],tip:"Pense la phrase depuis sa cible : choisis d'abord où tu arrives, puis remonte vers le début.",xp:80},

  {id:"ex-impro-sommet-01",mod:"impro",lvl:3,title:"Un solo de 12 mesures, un sommet",dur:15,bpm:80,unlockedBy:["impro-05b"],courseLink:"impro-05b",steps:["Blues 12 mesures en La (« Improviser », ou un A7 en boucle), et enregistre-toi.","Mesures 1 à 4 : peu de notes, longues, en position 1 (case 5).","Mesures 5 à 8 : monte vers la case 12, plus dense ; sommet vers la mesure 8.","Mesures 9 à 12 : redescends et finis sur La, note longue. Réécoute l'enregistrement, repère la mesure où se trouve ton sommet et, s'il arrive trop tôt ou trop tard, rejoue le solo en le plaçant vers les deux tiers (mesure 8)."],tip:"Si ta courbe est plate, rejoue en t'interdisant l'aigu avant la mesure 7.",xp:85},

  // ═══ UN EXERCICE PAR LEÇON ═══
  {id:"ex-impro-intro-01-01",mod:"impro",lvl:1,title:"Trois notes, quatre contraintes de rythme",dur:8,bpm:70,unlockedBy:["impro-intro-01"],courseLink:"impro-intro-01",steps:["Main en place : La (corde 6 case 5) à l'index, Do (corde 6 case 8) à l'auriculaire, Mi (corde 5 case 7) à l'annulaire. Clic à 70.","Une minute : une seule note par mesure, toujours sur le temps 1. Choisis laquelle à chaque fois.","Une minute : le motif de la leçon (1, « et » du 2, 4), en changeant l'ordre des trois notes à chaque mesure.","Une minute : joue seulement sur les « et », jamais sur les temps.","Deux minutes libres : mélange ces rythmes, avec une mesure de silence de temps en temps, et termine sur La."],tip:"Si tu t'ennuies avec trois notes, c'est que le rythme ne bouge pas assez : change d'abord quand tu joues.",xp:50},

  {id:"ex-impro-01-01",mod:"impro",lvl:2,title:"Questions en suspens, réponses posées",dur:10,bpm:70,unlockedBy:["impro-01"],courseLink:"impro-01",steps:["Clic à 70, La pentatonique mineure en position 1 (case 5). Joue la question de la leçon et tiens la dernière note : elle reste en l'air.","Deux mesures de silence, puis la réponse, qui se pose sur La.","Garde la même question et invente trois réponses différentes, chacune finie sur La, Do ou Mi.","Inverse : invente trois questions de quatre notes au plus, finies sur Sol ou Ré, et réponds à chacune.","Deux minutes : alterne question, silence, réponse, sans jamais remplir les deux mesures de silence."],tip:"Compte le silence à voix basse : « 1, 2, 3, 4 » deux fois. Il fait partie de la phrase autant que les notes.",xp:65},

  {
    id:"ex-impro-02-01", type:"fretboard_exercise", mod:"impro", lvl:3,
    title:"Les cibles de Am7, A7 et D7", dur:10, xp:85,
    unlockedBy:["impro-02"],
    courseLink:"impro-02",
    stages:[
      {
        instruction:"Position 1 (cases 5 à 8) : sélectionne toutes les notes de l'accord Am7",
        concept:{type:"find_chord",root:"A",quality:"min7"},
        selectionRules:{mode:"all"},
        fretRange:[5,8], stringRange:[1,6],
        display:{showNotes:false},
        hint:"Quatre notes : la fondamentale, la tierce mineure, la quinte et la septième mineure. Toutes sont dans la pentatonique.",
        exp:"Am7 = La, Do, Mi, Sol. Dans la position 1, ce sont les notes où tes phrases sonnent posées.",
        xp:25
      },
      {
        instruction:"Sur A7, la note qui fait entendre l'accord est sa tierce majeure : trouve-la entre les cases 4 et 9",
        concept:{type:"find_interval",root:"A",interval:4},
        selectionRules:{mode:"all"},
        fretRange:[4,9], stringRange:[1,6],
        display:{showNotes:false},
        hint:"Quatre demi-tons au-dessus de La. Elle n'est pas dans la pentatonique mineure de La.",
        exp:"La tierce de A7 est Do# : corde 6 case 9, corde 5 case 4, corde 3 case 6 et corde 1 case 9. Sur A7, elle remplace le Do de la pentatonique.",
        xp:30
      },
      {
        instruction:"Sur D7, trouve sa tierce majeure entre les cases 0 et 12",
        concept:{type:"find_interval",root:"D",interval:4},
        selectionRules:{mode:"all"},
        fretRange:[0,12], stringRange:[1,6],
        display:{showNotes:false},
        hint:"Quatre demi-tons au-dessus de Ré.",
        exp:"La tierce de D7 est Fa# : corde 6 case 2, corde 5 case 9, corde 4 case 4, corde 3 case 11, corde 2 case 7, corde 1 case 2.",
        xp:30
      }
    ],
    tip:"Ensuite, guitare en main : alterne A7 et D7 au clic, et pose sur le 1 de chaque accord la tierce que tu viens de trouver."
  },

  {id:"ex-impro-03-01",mod:"impro",lvl:3,title:"Approches vers Mi et vers La",dur:10,bpm:70,unlockedBy:["impro-03"],courseLink:"impro-03",steps:["Am en boucle (ou « Improviser » en Blues mineur, tonalité La), clic à 70. Rejoue d'abord la tab de la leçon : trois arrivées sur Do.","Cible Mi (corde 2 case 5) : approche par en dessous depuis Ré# (corde 2 case 4), puis par au-dessus depuis Fa (corde 2 case 6). La cible tombe sur le temps fort.","Enclosure de Mi : Fa, Ré#, puis Mi sur le temps 1. Quatre fois.","Même travail vers La (corde 1 case 5), depuis Sol# (corde 1 case 4) et La# (corde 1 case 6).","Deux minutes d'impro dans la pentatonique : chaque fin de phrase arrive sur Do, Mi ou La par une approche."],tip:"La note d'approche ne se tient jamais : elle passe vite, sur un temps faible, et c'est la cible qu'on fait durer.",xp:75},

  {id:"ex-impro-04-01",mod:"impro",lvl:3,title:"La case qui bouge, en Sol",dur:12,bpm:60,unlockedBy:["impro-04"],courseLink:"impro-04",steps:["Rejoue la tab de la leçon sur Dm7, G7, Cmaj7, deux notes au temps 1 de chaque accord.","Transpose en Sol : Am7, D7, Gmaj7. Sur Am7, pose la 3e et la 7e sur les cordes 3 et 2, autour de la case 5.","Pour D7, puis Gmaj7, cherche la 3e et la 7e en ne bougeant qu'une case à la fois, comme en Do.","Vérifie à l'oreille et au manche : d'un accord à l'autre, une note reste en place et l'autre descend d'un demi-ton. Si deux notes bougent, reprends la recherche.","Boucle Am7, D7, Gmaj7 au clic à 60 : une seule de ces notes par accord, puis brode autour."],tip:"La 7e d'un accord descend d'un demi-ton vers la 3e du suivant ; l'autre note ne bouge pas. Cherche ce glissement, pas une nouvelle forme.",xp:85},

  {id:"ex-impro-05-01",mod:"impro",lvl:3,title:"Un motif, quatre transformations",dur:12,bpm:70,unlockedBy:["impro-05"],courseLink:"impro-05",steps:["Am en boucle (ou « Improviser » en Blues mineur, tonalité La), clic à 70. Motif : Do (corde 3 case 5), Ré (corde 3 case 7), Mi (corde 2 case 5). Joue-le quatre fois, toujours au même endroit de la mesure.","Déplace-le : même motif, mais commence sur le temps 2, puis sur le « et » du 3.","Étire-le : chaque note dure deux fois plus longtemps.","Monte-le d'un cran dans la pentatonique : Ré, Mi, Sol (corde 2 case 8), même rythme.","Enchaîne les quatre versions comme un petit solo de huit mesures, et finis sur La (corde 4 case 7)."],tip:"Une seule chose change à la fois : l'oreille reconnaît le motif et suit son évolution.",xp:80},

  {id:"ex-impro-06-01",mod:"impro",lvl:3,title:"Le lick blues en Ré",dur:12,bpm:70,unlockedBy:["impro-06"],courseLink:"impro-06",steps:["Rejoue le lick de la leçon en La, au clic à 70 : bend, descente, approche chromatique, vibrato.","Transpose-le en Ré, cinq cases plus haut : bend de Sol (corde 3 case 12) jusqu'à la hauteur de La (corde 3 case 14), puis Do (corde 2 case 13) et La (corde 2 case 10).","Approche chromatique : Sol (corde 5 case 10), Sol# (corde 5 case 11), La (corde 5 case 12), puis Ré (corde 4 case 12) avec vibrato.","D7 en boucle (ou « Improviser » en Blues 12 mesures, tonalité Ré) : place le lick au début de chaque grille, puis transforme-le (un autre rythme, une note de moins, une autre fin)."],tip:"Vérifie ton bend avant de le tirer : joue d'abord la note cible, puis pousse la corde jusqu'à l'entendre.",xp:85},

  {id:"ex-impro-oreille-01-01",mod:"impro",lvl:2,title:"Relève, puis réponds",dur:10,bpm:70,unlockedBy:["impro-oreille-01"],courseLink:"impro-oreille-01",steps:["Joue les deux riffs de la leçon de mémoire, au clic à 70.","Choisis dans ta musique un riff court, cinq ou six notes, joué lentement. Chante-le jusqu'à le savoir.","Trouve sa première note, puis avance par morceaux de deux notes.","Une fois relevé, garde ses notes et change la fin : tu viens d'inventer une réponse."],tip:"Choisis d'abord des riffs joués seuls, sans batterie ni chant par-dessus : ton oreille a moins à trier.",xp:60},

  {id:"ex-impro-accord-01-01",mod:"impro",lvl:2,title:"Quatre accords, quatre réservoirs",dur:10,bpm:70,unlockedBy:["impro-accord-01"],courseLink:"impro-accord-01",steps:["Écris les trois notes de Em, C, G et D. Trouve-les sur les cordes 3, 2 et 1.","Joue-les une par une au clic, quatre temps par accord : Em, C, G, D.","Enregistre la grille, une mesure par accord, puis improvise avec les seules notes de l'accord en cours.","Refais un tour en commençant chaque mesure par la note qui n'était pas dans l'accord d'avant."],tip:"Trop rapide ? Garde une seule note par accord, mais la bonne, pile sur le temps 1.",xp:55},

  {id:"ex-impro-majeure-01-01",mod:"impro",lvl:2,title:"Une mélodie de huit mesures",dur:12,bpm:70,unlockedBy:["impro-majeure-01"],courseLink:"impro-majeure-01",steps:["Enregistre G, C, D, G, deux fois, une mesure par accord.","Improvise une phrase courte sur les deux premières mesures. Elle te plaît ? Retiens-la.","Rejoue-la, puis change seulement la fin pour la poser sur Sol.","Assemble : phrase, réponse, phrase, fin. Joue la mélodie entière trois fois sans la modifier."],tip:"Une bonne mélodie se chante. Si tu n'arrives pas à la fredonner, enlève des notes.",xp:55},

  {id:"ex-impro-position-01-01",mod:"impro",lvl:1,title:"Six notes, dix phrases",dur:8,bpm:70,unlockedBy:["impro-position-01"],courseLink:"impro-position-01",steps:["Dans le petit coin (cordes 3, 2, 1), joue une phrase de trois notes et finis sur La.","Rejoue-la avec un autre rythme. Puis un autre. Cinq versions.","Change une seule note et refais cinq versions.","Improvise une minute : une mesure jouée, une mesure vide."],tip:"Compte les temps vides à voix haute : c'est là que la prochaine phrase se prépare.",xp:60},

  {id:"ex-impro-voix-01-01",mod:"impro",lvl:2,title:"Chanter, copier, habiller",dur:10,bpm:60,unlockedBy:["impro-voix-01"],courseLink:"impro-voix-01",steps:["Fredonne une phrase de trois notes, puis trouve-la dans la position 1.","Joue-la nue, deux fois, au clic.","Ajoute un slide au départ, puis un vibrato à la fin.","Refais l'exercice avec quatre phrases différentes, en respirant entre chacune."],tip:"Enregistre ta voix puis ta guitare : l'écart entre les deux te dit quoi travailler.",xp:60},

  {id:"ex-impro-relever-lick-01-01",mod:"impro",lvl:2,title:"Un lick, quatre jours",dur:12,bpm:null,unlockedBy:["impro-relever-lick-01"],courseLink:"impro-relever-lick-01",steps:["Jour 1 : choisis un lick de moins de cinq secondes et apprends à le chanter.","Jour 2 : trouve-le sur le manche, au ralenti, par groupes de deux ou trois notes.","Jour 3 : joue-le avec l'original, puis transpose-le de cinq cases.","Jour 4 : change la fin et glisse-le dans une improvisation."],tip:"Un lick lent et chantant vaut mieux qu'un rapide : tu le ressortiras vraiment.",xp:60},

  {id:"ex-impro-solo-blues-01-01",mod:"impro",lvl:2,title:"Question, question, réponse",dur:12,bpm:70,unlockedBy:["impro-solo-blues-01"],courseLink:"impro-solo-blues-01",steps:["Écris une question de deux mesures dans la position 1. Joue-la, puis laisse deux mesures vides.","Joue-la deux fois de suite, avec ses silences.","Trouve une réponse qui descend et finit sur La.","Assemble les douze mesures sur un blues en La, trois fois de suite."],tip:"Tu te perds dans la grille ? Compte seulement les groupes de quatre mesures : un, deux, trois.",xp:60},

  {id:"ex-impro-une-corde-01-01",mod:"impro",lvl:2,title:"La corde solitaire",dur:8,bpm:60,unlockedBy:["impro-une-corde-01"],courseLink:"impro-une-corde-01",steps:["Corde 2, La pentatonique mineure : cases 1, 3, 5, 8, 10, en montant et en descendant.","Corde 1 : cases 3, 5, 8, 10, 12, même chose.","Improvise deux minutes sur la corde 2, avec un slide par phrase.","Rejoue ta meilleure phrase dans la position 1."],tip:"Si tu hésites, chante la note suivante avant de la chercher.",xp:60},

  {id:"ex-impro-traverser-01-01",mod:"impro",lvl:3,title:"Trois coutures invisibles",dur:10,bpm:60,unlockedBy:["impro-traverser-01"],courseLink:"impro-traverser-01",steps:["Corde 3, de la case 7 à la 9, dix fois : la main arrive en position 2.","Corde 2, de la case 10 à la 13, dix fois : position 3.","Corde 1, de la case 12 à la 15, dix fois : position 4.","Improvise une phrase qui utilise deux de ces passages, puis une autre qui redescend."],tip:"Écoute le son du slide : s'il couine, relâche un peu la pression pendant le trajet.",xp:60},

  {id:"ex-impro-cinq-zones-01-01",mod:"impro",lvl:3,title:"Le solo tiré au sort",dur:10,bpm:66,unlockedBy:["impro-cinq-zones-01"],courseLink:"impro-cinq-zones-01",steps:["Écris C, A, G, E et D sur cinq papiers et tire-en deux.","Enregistre un accord de C tenu pendant deux minutes.","Improvise une minute dans la première zone, une minute dans la seconde.","Refais l'exercice en passant d'une zone à l'autre au milieu d'une phrase."],tip:"Plaque l'accord de la zone une seconde avant de commencer : tes doigts savent alors où se poser.",xp:60},

  {id:"ex-impro-triades-01-01",mod:"impro",lvl:3,title:"Un solo sans gamme",dur:10,bpm:70,unlockedBy:["impro-triades-01"],courseLink:"impro-triades-01",steps:["G, D, Em, C : égrène chaque triade sur les cordes 3-2-1, une note par temps.","Même grille, deux notes par accord seulement, au choix.","Entre dans chaque accord par la note la plus proche de la précédente.","Improvise quatre tours : trois notes par accord, rythme libre."],tip:"Joue la grille à la voix ou au téléphone en même temps : sans elle, tu ne sauras pas si tu la racontes.",xp:60},

  {id:"ex-impro-penta-accords-01-01",mod:"impro",lvl:3,title:"Do#, Fa#, Sol#",dur:10,bpm:66,unlockedBy:["impro-penta-accords-01"],courseLink:"impro-penta-accords-01",steps:["Trouve les trois tierces dans la position 1 : Do# (corde 3 case 6), Fa# (corde 2 case 7), Sol# (corde 4 case 6).","A7, D7, A7, E7, une mesure chacun : joue la tierce sur chaque temps 1, et rien d'autre.","Ajoute deux notes de pentatonique avant chaque tierce.","Improvise sur un blues en La : une tierce par changement d'accord."],tip:"Chante « do dièse, fa dièse, sol dièse » sur la grille avant de jouer : l'oreille passe devant.",xp:60},

  {id:"ex-impro-relever-chant-01-01",mod:"impro",lvl:3,title:"Un refrain en degrés",dur:12,bpm:null,unlockedBy:["impro-relever-chant-01"],courseLink:"impro-relever-chant-01",steps:["Choisis un refrain et trouve sa note de repos.","Chante la première phrase et écris ses degrés.","Joue-la dans le grave, puis une octave plus haut.","Ajoute les gestes de la voix, puis joue par-dessus la chanson."],tip:"Une phrase entière et juste vaut mieux qu'un refrain à moitié faux : avance phrase par phrase.",xp:60},

  {id:"ex-impro-chanter-01-01",mod:"impro",lvl:3,title:"Chaque note passe par la voix",dur:8,bpm:60,unlockedBy:["impro-chanter-01"],courseLink:"impro-chanter-01",steps:["Position 1 de La : joue une note au hasard, chante-la, dix fois.","Chante d'abord, cherche ensuite la note : dix fois.","Même travail avec des phrases de trois notes.","Improvise deux minutes en chantant tout ce que tu joues."],tip:"Trop haut pour ta voix ? Chante une octave plus bas : l'oreille fait le même travail.",xp:60},

  {id:"ex-impro-chanson-sans-tab-01-01",mod:"impro",lvl:3,title:"Une chanson par semaine",dur:20,bpm:null,unlockedBy:["impro-chanson-sans-tab-01"],courseLink:"impro-chanson-sans-tab-01",steps:["Écoute la chanson en entier et dessine sa carte : parties et nombre de mesures.","Trouve la note de repos, puis les basses du couplet et du refrain.","Ajoute les accords, puis la rythmique, en jouant avec l'enregistrement.","Relève la première phrase du chant. Compare avec une tab seulement à la fin."],tip:"Un trou dans la grille n'empêche pas de jouer : étouffe les cordes et reprends à l'accord suivant.",xp:60},

  {id:"ex-impro-relever-solo-01-01",mod:"impro",lvl:3,title:"Les notes longues d'abord",dur:15,bpm:null,unlockedBy:["impro-relever-solo-01"],courseLink:"impro-relever-solo-01",steps:["Choisis huit mesures d'un solo lent et trouve la grille qui est dessous.","Relève uniquement la note longue de chaque mesure.","Écris à côté : fondamentale, tierce, quinte, ou autre.","Remplis avec les notes brèves, puis joue avec l'enregistrement."],tip:"À moitié vitesse, une phrase rapide redevient une phrase lente que tu sais déjà relever.",xp:60},

  {id:"ex-impro-trois-guitaristes-01-01",mod:"impro",lvl:3,title:"Le carnet de vols",dur:15,bpm:70,unlockedBy:["impro-trois-guitaristes-01"],courseLink:"impro-trois-guitaristes-01",steps:["Relève trois à six notes d'un solo que tu aimes.","Écris l'idée en une phrase, sans parler de son ni d'émotion.","Joue trois versions : autre fin, autre départ, autre registre.","Place l'idée trois fois dans une improvisation de deux minutes."],tip:"Une page par idée. Quand une page a un mois, relis-la : ce qui revient tout seul dans tes solos est acquis.",xp:60},

  {id:"ex-impro-sans-app-01-01",mod:"impro",lvl:3,title:"Le bilan du dimanche",dur:10,bpm:70,unlockedBy:["impro-sans-app-01"],courseLink:"impro-sans-app-01",steps:["Enregistre deux minutes d'improvisation, toujours sur la même grille.","Réécoute et note de 1 à 5 : rythme, arrivées sur les accords, silences.","Prends la note la plus basse et écris un objectif : un geste, un endroit, un tempo.","Écoute la prise d'il y a un mois avant de ranger la guitare."],tip:"Garde les mauvaises prises : ce sont elles qui te montreront le chemin parcouru.",xp:60},

  {id:"ex-impro-projet-final-01-01",mod:"impro",lvl:3,title:"Une nouvelle grille, un nouveau morceau",dur:30,bpm:72,unlockedBy:["impro-projet-final-01"],courseLink:"impro-projet-final-01",steps:["Écris une grille de huit mesures avec un accord emprunté ou une dominante secondaire.","Analyse-la : maison, intrus, origine, cibles.","Enregistre l'accompagnement, puis trois prises de solo.","Choisis-en une et explique trois de tes choix à voix haute."],tip:"Refais-le tous les trois mois avec une autre grille : tu auras vite un album.",xp:100},
];
