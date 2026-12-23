// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "harm-c2-04", level: 6,
  title: "Les inversions de triades et leur usage",
  duration: 8,
  gropiTip: "Joue C, puis G/B (x20003), puis Am : grâce à la 1re inversion de G, la basse descend Do-Si-La par degrés conjoints. Un enchaînement très courant à garder sous les doigts.",
  cartes: [
    { type: "idee", titre: "État fondamental : 1 à la basse", texte: [
      "Une triade peut se ranger de trois façons. La position « normale » met la fondamentale au grave : Do, Mi, Sol.",
      "L'accord sonne stable, ancré. C'est celle que tu plaques le plus souvent.",
    ], bloc: {
      type: "chord_diagram",
      caption: "C — état fondamental (Do en basse, corde 5 case 3)",
      data: { name: "C", frets: [-1,3,2,0,1,0], fingers: [0,3,2,0,1,0], startFret: 1 },
    } },
    { type: "idee", titre: "1re inversion : 3 à la basse", texte: [
      "La tierce passe au grave : Mi, Sol, Do. On l'écrit C/E, « C avec Mi à la basse ».",
      "Le son est plus ouvert, moins affirmé. Sur ton C ouvert, il suffit de laisser sonner la corde 6 à vide.",
    ], bloc: {
      type: "chord_diagram",
      caption: "C/E — 1ère inversion (Mi en basse, corde 6 à vide)",
      data: { name: "C/E", frets: [0,3,2,0,1,0], fingers: [0,3,2,0,1,0], startFret: 1 },
    } },
    { type: "question", quizId: "q-harm-28-app" },
    { type: "idee", titre: "2e inversion : 5 à la basse", texte: [
      "La quinte passe au grave : Sol, Do, Mi, noté C/G.",
      "C'est la moins stable des trois : la quinte à la basse crée une légère tension. On l'emploie surtout comme accord de passage.",
    ], bloc: {
      type: "chord_diagram",
      caption: "C/G — 2e inversion (Sol en basse, corde 6 case 3)",
      data: { name: "C/G", frets: [3,3,2,0,1,0], fingers: [3,4,2,0,1,0], startFret: 1 },
    } },
    { type: "question", quizId: "q-harm-p6-c204-01" },
    { type: "idee", titre: "Le voice-leading", texte: [
      "Passer d'un accord à l'autre en bougeant le moins possible : on garde les notes communes, on déplace les autres d'un ton ou d'un demi-ton.",
      "Dans C - G - Am - F, la basse saute Do → Sol → La. Avec G/B, elle descend Do → Si → La : une vraie ligne mélodique.",
    ] },
    { type: "idee", titre: "Trois cordes suffisent", texte: [
      "Pour travailler les inversions, les triades sur trois cordes aiguës sont l'outil idéal.",
      "C sur les cordes 3, 2 et 1 : corde 3 à vide, corde 2 case 1, corde 1 à vide donnent Sol, Do, Mi. Sol à la basse : 2e inversion.",
    ] },
    { type: "a-toi", titre: "La basse qui descend",
      consigne: "Enchaîne C, G/B, Am, puis F (ou Fmaj7, xx3210), une mesure chacun, quatre coups au clic. Écoute la basse : Do, Si, La. Rejoue ensuite avec un G normal et compare.",
      bloc: { type: "chord_diagram", caption: "G/B — x20003 : G en 1re inversion, Si à la basse", data: { name: "G/B", frets: [-1,2,0,0,0,3], fingers: [0,2,0,0,0,3], startFret: 1 } },
      bpm: 60 },
    { type: "question", quizId: "q-harm-58" },
    { type: "recap", points: [
      "État fondamental : 1 à la basse ; 1re inversion : 3 ; 2e inversion : 5.",
      "C/E se lit « C avec Mi à la basse ».",
      "Les inversions servent le voice-leading : C → G/B → Am fait descendre la basse.",
    ] },
  ],
  quiz: ["q-harm-28", "q-harm-29", "q-harm-58", "q-harm-p6-c204-01", "q-harm-28-app"],
};

export const quiz = [
  {id:"q-harm-28",courseId:"harmony",lessonId:"harm-c2-04",lvl:1,q:"Dans une 1ère inversion, quelle note de l'accord est à la basse ?",o:["La fondamentale", "La quinte", "La septième", "La tierce"],a:3,exp:"1ère inversion = tierce à la basse. C : Mi - Sol - Do, noté C/E.",xp:30},
  {id:"q-harm-28-app",courseId:"harmony",lessonId:"harm-c2-04",lvl:1,q:"Tu joues G en 1re inversion. Quelle note est à la basse ?",o:["Si","Sol","Ré","La"],a:0,exp:"1re inversion = la tierce à la basse. G = Sol, Si, Ré : la tierce est Si, d'où G/B.",xp:25},
  {id:"q-harm-29",courseId:"harmony",lessonId:"harm-c2-04",lvl:2,q:"À quoi servent surtout les inversions dans un enchaînement d'accords ?",o:["À réduire les sauts entre les accords", "À changer la tonalité du morceau", "À rendre chaque accord plus fort et plus riche", "À remplacer les accords mineurs"],a:0,exp:"C'est le voice-leading : on garde les notes communes et on déplace les autres au plus court.",xp:40},
  {id:"q-harm-58",courseId:"harmony",lessonId:"harm-c2-04",lvl:2,q:"Dans C - G - Am - F, quel G fait descendre la basse Do → Si → La ?",o:["G/B, 1re inversion","G/D, 2e inversion","G à l'état fondamental","G/A, avec la 9e en basse"],a:0,exp:"En 1re inversion, la tierce de G (Si) passe à la basse : Do (C) → Si (G/B) → La (Am). La basse descend par degrés au lieu de sauter Do → Sol → La.",xp:40},
  {id:"q-harm-p6-c204-01",courseId:"harmony",lessonId:"harm-c2-04",lvl:2,q:"Tu lis l'accord C/G. Que joues-tu ?",o:["C, en 2e inversion","C, en 1re inversion","G, en 2e inversion","G, en 1re inversion"],a:0,exp:"C/G = l'accord de C avec Sol à la basse. Sol est la quinte de Do : quinte à la basse, c'est la 2e inversion.",xp:35},
];
