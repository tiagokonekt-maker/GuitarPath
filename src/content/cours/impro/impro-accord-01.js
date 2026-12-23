// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const note = (string, fret, label, root = false) => ({ string, fret, label, color: root ? "amber" : "green", ...(root ? { root: true } : {}) });
const manche = (caption, notes) => ({ type: "fretboard", caption, data: { frets: 5, startFret: 0, showStringNames: true, showFretNumbers: true, markerFrets: [3, 5], notes } });

export default {
  id: "impro-accord-01", level: 4,
  title: "Improviser avec les notes d'un accord",
  duration: 9,
  gropiTip: "Avant d'improviser, gratte l'accord une fois et laisse-le sonner. Tes trois notes sont déjà dedans : tu ne fais que les cueillir une par une.",
  cartes: [
    { type: "idee", titre: "Trois notes sûres", texte: [
      "Tu as improvisé avec La, Do et Mi : ce sont les notes de La mineur. L'idée marche avec tous les accords.",
      "Sur un accord, ses trois notes sonnent toujours juste. L'accord change ? Tes notes changent avec lui.",
    ] },
    { type: "idee", titre: "La mineur, sur les cordes aiguës", texte: [
      "En bas du manche : La (corde 3, case 2), Do (corde 2, case 1), Mi (corde 1, case 0).",
      "Plus haut, tout en case 5 : Do, Mi, La. Les mêmes notes, dans un autre ordre.",
    ], bloc: manche("Les notes de La mineur, à deux endroits", [note(3, 2, "La", true), note(2, 1, "Do"), note(1, 0, "Mi"), note(3, 5, "Do"), note(2, 5, "Mi"), note(1, 5, "La", true)]) },
    { type: "question", quizId: "q-impro-40" },
    { type: "a-toi", titre: "Une conversation en La mineur", consigne: "Joue la question de la tab, laisse un silence, puis réponds avec les mêmes notes en finissant sur La. Quatre fois en bas du manche, puis quatre fois en case 5.", bloc: { type: "tab", caption: "Question, silence, réponse : les notes de La mineur", text: "Tab — question : corde 3 case 2, corde 2 case 1, corde 1 à vide. Silence. Réponse : corde 1 à vide, corde 2 case 1, corde 3 case 2. Les notes : La Do Mi, puis Mi Do La.", data: { lines: [
      "e|--------0-----|-0-----------|",
      "B|-----1--------|----1--------|",
      "G|-2------------|-------2-----|",
      "D|--------------|-------------|",
      "A|--------------|-------------|",
      "E|--------------|-------------|",
    ] } }, bpm: 70 },
    { type: "idee", titre: "Do, presque au même endroit", texte: [
      "L'accord de Do partage deux notes avec La mineur : Do et Mi. Une seule bouge : La devient Sol.",
      "En bas : Sol (corde 3, case 0), Do (corde 2, case 1), Mi (corde 1, case 0). Plus haut : Do (corde 3, case 5), Mi (corde 2, case 5), Sol (corde 1, case 3).",
    ], bloc: manche("Les notes de Do, aux deux mêmes endroits", [note(3, 0, "Sol"), note(2, 1, "Do", true), note(1, 0, "Mi"), note(3, 5, "Do", true), note(2, 5, "Mi"), note(1, 3, "Sol")]) },
    { type: "question", quizId: "q-impro-41" },
    { type: "a-toi", titre: "Suis le changement", consigne: "Quatre temps sur La mineur, quatre sur Do. Joue la tab, puis invente la tienne. Au moment où l'accord change, fais entendre Sol : c'est lui qui annonce Do.", bloc: { type: "tab", caption: "La mineur, puis Do", text: "Tab — sur La mineur : corde 3 case 2, corde 2 case 1, corde 1 à vide, corde 2 case 1. Sur Do : corde 3 à vide, corde 2 case 1, corde 1 à vide, corde 2 case 1. Les notes : La Do Mi Do, puis Sol Do Mi Do.", data: { lines: [
      "e|-------0-----|-------0-----|",
      "B|----1-----1--|----1-----1--|",
      "G|-2-----------|-0-----------|",
      "D|-------------|-------------|",
      "A|-------------|-------------|",
      "E|-------------|-------------|",
    ] } }, bpm: 70 },
    { type: "a-toi", titre: "Deux minutes à toi", consigne: "Enregistre sur ton téléphone quatre mesures de La mineur, quatre de Do, plusieurs fois. Improvise par-dessus : trois notes par accord, des silences, et toujours une vraie fin de phrase.", minuteur: 120 },
    { type: "question", quizId: "q-impro-42" },
    { type: "recap", points: [
      "Sur un accord, ses trois notes sonnent toujours juste.",
      "De La mineur à Do, une seule note bouge : La devient Sol.",
      "Faire entendre la note qui change, c'est suivre l'harmonie.",
    ] },
  ],
  quiz: ["q-impro-40", "q-impro-41", "q-impro-42"],
};

export const quiz = [
  {id:"q-impro-40",courseId:"impro",lessonId:"impro-accord-01",lvl:1,q:"Sur un accord de Mi mineur, quelles trois notes sonnent toujours juste ?",o:["Mi, Fa, Sol","Mi, Sol, Si","Mi, La, Do","Mi, Sol, Do"],a:1,exp:"Ce sont les trois notes de l'accord : Mi la fondamentale, Sol la tierce mineure, Si la quinte.",xp:25},
  {id:"q-impro-41",courseId:"impro",lessonId:"impro-accord-01",lvl:2,q:"L'accord passe de Mi mineur à Sol majeur. Quelles notes ont-ils en commun ?",o:["Mi et Sol","Mi et Ré","Si et Ré","Sol et Si"],a:3,exp:"Mi mineur : Mi, Sol, Si. Sol majeur : Sol, Si, Ré. Sol et Si restent, Mi devient Ré.",xp:30},
  {id:"q-impro-42",courseId:"impro",lessonId:"impro-accord-01",lvl:2,q:"Ta phrase s'arrête sur l'accord de Do. Sur quelle note finir pour qu'elle sonne la plus posée ?",o:["Ré","Fa","Do","La"],a:2,exp:"La fondamentale de l'accord est son point le plus stable. Mi et Sol marchent aussi ; Ré et Fa demandent une suite.",xp:30},
];
