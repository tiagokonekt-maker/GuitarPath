// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-triades-01", level: 7,
  title: "Improviser avec les triades",
  duration: 9,
  gropiTip: "Coupe l'accompagnement et joue ton solo tout seul. Si on devine les changements d'accords sans les entendre, c'est gagné.",
  cartes: [
    { type: "idee", titre: "Oublie la gamme un moment", texte: [
      "Trois notes par accord, et rien d'autre. Impossible de jouer à côté : tu joues l'accord lui-même.",
      "Le solo raconte alors la grille tout seul, même sans personne derrière.",
    ] },
    { type: "a-toi", titre: "La grille, note par note",
      consigne: "Mêmes formes que ton accompagnement en triades, mais une corde à la fois. Une mesure par accord : Sol, Ré, Mi mineur, Do. Garde la main en place, sans plaquer l'accord.",
      bloc: { type: "tab", caption: "Sol, Ré, Mi mineur, Do en triades égrenées", text: "Tab — corde 3 : case 4 ; corde 2 : case 3 ; corde 1 : case 3 ; corde 2 : case 3 ; corde 1 : case 2 ; corde 2 : case 3 ; corde 3 : case 2 ; corde 2 : case 3 ; corde 1 : case 3 ; corde 2 : case 5 ; corde 3 : case 4 ; corde 2 : case 5 ; corde 1 : case 3 ; corde 2 : case 5 ; corde 3 : case 5. Les notes : Si Ré Sol Ré, puis Fa# Ré La Ré, puis Sol Mi Si Mi, puis Sol Mi Do.", data: { lines: [
      "e|---------3-------|-2---------------|-3---------------|-3---------------|",
      "B|-----3-------3---|-----3-------3---|-----5-------5---|-----5-----------|",
      "G|-4---------------|---------2-------|---------4-------|---------5-------|",
      "D|-----------------|-----------------|-----------------|-----------------|",
      "A|-----------------|-----------------|-----------------|-----------------|",
      "E|-----------------|-----------------|-----------------|-----------------|",
    ] } },
      bpm: 70, minuteur: 120 },
    { type: "question", quizId: "q-impro-67" },
    { type: "idee", titre: "Entre par la voisine", texte: [
      "Au changement, ne repars pas de la fondamentale. Prends la note du nouvel accord la plus proche de celle que tu joues.",
      "Sur la tab, Ré (corde 2 case 3) amène Fa#, puis Ré amène Sol. Les accords changent, la ligne reste souple.",
    ] },
    { type: "question", quizId: "q-impro-68" },
    { type: "a-toi", titre: "Trois notes libres",
      consigne: "Enregistre la grille, une mesure par accord. Improvise avec les trois notes de chaque accord, dans l'ordre et le rythme que tu veux. Une seule règle : une note du nouvel accord sur chaque temps 1.",
      bloc: { type: "tab", caption: "Tes quatre réservoirs, cordes 3-2-1", text: "Tab — accords de trois notes, cordes 3, 2, 1 : Sol 4-3-3 ; Ré 2-3-2 ; Mi mineur 4-5-3 ; Do 5-5-3.", data: { lines: [
      "e|-3---|-2---|-3---|-3---|",
      "B|-3---|-3---|-5---|-5---|",
      "G|-4---|-2---|-4---|-5---|",
      "D|-----|-----|-----|-----|",
      "A|-----|-----|-----|-----|",
      "E|-----|-----|-----|-----|",
    ] } },
      bpm: 70, minuteur: 240 },
    { type: "idee", titre: "Puis remets la gamme", texte: [
      "Quand les triades tiennent, ajoute des notes de la gamme pour les relier. Elles passent, les triades se posent.",
      "Tu viens de retrouver ta façon d'improviser, mais avec une ossature : la grille s'entend dans ton solo.",
    ] },
    { type: "question", quizId: "q-impro-69" },
    { type: "recap", points: [
      "Trois notes par accord : le solo raconte la grille.",
      "Au changement, entre par la note la plus proche.",
      "Ajoute ensuite la gamme pour relier les triades.",
    ] },
  ],
  quiz: ["q-impro-67", "q-impro-68", "q-impro-69"],
};

export const quiz = [
  {id:"q-impro-67",courseId:"impro",lessonId:"impro-triades-01",lvl:2,q:"L'accord de Ré majeur sonne et tu n'as droit qu'à sa triade. Quelles notes peux-tu jouer ?",o:["Ré, Sol, La", "Ré, Fa#, La", "Ré, Fa, La", "Ré, Mi, Fa#"],a:1,exp:"Ré majeur : 1, 3 et 5, donc Ré, Fa# et La. Avec Fa naturel, ce serait Ré mineur.",xp:35},
  {id:"q-impro-68",courseId:"impro",lessonId:"impro-triades-01",lvl:3,q:"Tu finis la mesure de Do sur Mi, et l'accord suivant est Fa. Quelle entrée est la plus proche ?",o:["La, une quarte plus haut", "Do, une tierce plus bas", "Do, une sixte plus haut", "Fa, un demi-ton plus haut"],a:3,exp:"Mi monte d'un demi-ton sur Fa, la fondamentale du nouvel accord : une arrivée en douceur, et très nette.",xp:40},
  {id:"q-impro-69",courseId:"impro",lessonId:"impro-triades-01",lvl:2,q:"Ton solo en triades sonne juste, mais un peu raide. Qu'ajoutes-tu ?",o:["Des notes de la gamme entre les triades", "Une quatrième note à chaque triade", "Les mêmes triades, plus vite", "Des notes hors tonalité sur les temps forts"],a:0,exp:"La gamme relie, les triades posent. Les notes de passage adoucissent la ligne sans brouiller la grille.",xp:35},
];
