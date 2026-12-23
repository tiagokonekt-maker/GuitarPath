// Leçon du module « impro » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "impro-voix-01", level: 6,
  title: "Copier une voix",
  duration: 9,
  gropiTip: "Prends une chanteuse ou un chanteur que tu aimes et concentre-toi sur les fins de phrases : ça tremble, ça tombe, ça s'arrête net ? Choisis une fin et vole-la pour ta guitare.",
  cartes: [
    { type: "idee", titre: "Une voix n'a pas de cases", texte: [
      "Quand on chante, on glisse d'une note à l'autre, on arrive un peu par en dessous, on laisse trembler la fin.",
      "La guitare, elle, saute de case en case. Tes nouveaux gestes servent à ça : lui rendre une voix.",
    ] },
    { type: "idee", titre: "À chaque effet son geste", texte: [
      "La voix arrive par en dessous : slide. Elle s'arrache vers le haut : bend.",
      "Deux notes sur la même syllabe : hammer-on ou pull-off. Une note tenue qui vit : vibrato.",
    ] },
    { type: "question", quizId: "q-impro-49" },
    { type: "a-toi", titre: "La phrase nue",
      consigne: "Joue ces quatre notes, sans aucun effet, puis chante-les sur « la ». Écoute ta voix : où glisse-t-elle, où tremble-t-elle ? C'est ta voix qui décide de la suite.",
      bloc: { type: "tab", caption: "Quatre notes, sans rien", text: "Tab — corde 3 : cases 5, 7, 5 ; corde 4 : case 7. Les notes : Do Ré Do La.", data: { lines: [
      "e|-----------------|",
      "B|-----------------|",
      "G|-5---7---5-------|",
      "D|-------------7---|",
      "A|-----------------|",
      "E|-----------------|",
    ] } },
      bpm: 60 },
    { type: "idee", titre: "La même, habillée", texte: [
      "On garde les notes et le rythme. On ajoute un slide pour arriver sur Ré, un pull-off pour redescendre, un vibrato sur la fin.",
      "Trois gestes, pas plus. Un effet sur chaque note, et plus rien ne ressort.",
    ], bloc: { type: "tab", caption: "Slide, pull-off, vibrato", text: "Tab — corde 3 : cases 5 glissée jusqu'à 7, 7 liée à 5 ; corde 4 : case 7 avec vibrato.", data: { lines: [
      "e|-------------------|",
      "B|-------------------|",
      "G|-5/7---7p5---------|",
      "D|-------------7~~~--|",
      "A|-------------------|",
      "E|-------------------|",
    ] } } },
    { type: "a-toi", titre: "Nue, puis habillée",
      consigne: "Une fois sans effet, une fois avec, en boucle. Puis déplace un seul geste : le vibrato au début, ou le slide à la fin. Garde la version qui ressemble à quelqu'un.",
      bloc: { type: "tab", caption: "Slide, pull-off, vibrato", text: "Tab — corde 3 : cases 5 glissée jusqu'à 7, 7 liée à 5 ; corde 4 : case 7 avec vibrato.", data: { lines: [
      "e|-------------------|",
      "B|-------------------|",
      "G|-5/7---7p5---------|",
      "D|-------------7~~~--|",
      "A|-------------------|",
      "E|-------------------|",
    ] } },
      bpm: 60, minuteur: 120 },
    { type: "idee", titre: "Respire", texte: [
      "Un solo sans fin, c'est quelqu'un qui parle sans reprendre son souffle.",
      "Expire en jouant. Plus d'air ? Ta phrase est finie : lève les doigts, inspire, repars.",
    ] },
    { type: "question", quizId: "q-impro-50" },
    { type: "a-toi", titre: "Ta voix, puis tes doigts",
      consigne: "Fredonne trois ou quatre notes. Cherche-les dans la position 1 de La. Ajoute le geste que ta voix faisait vraiment, et aucun autre. Cinq phrases, en respirant entre chacune.",
      bloc: { type: "scale_pattern", caption: "La pentatonique mineure, position 1", data: { startFret: 4, endFret: 9, rootColor: "amber", noteColor: "primary", strings: [
      { frets: [5, 8], root: [5] },
      { frets: [5, 7], root: [] },
      { frets: [5, 7], root: [7] },
      { frets: [5, 7], root: [] },
      { frets: [5, 8], root: [] },
      { frets: [5, 8], root: [5] },
    ] } },
      minuteur: 240 },
    { type: "recap", points: [
      "Slide, bend, legato et vibrato imitent ce que fait une voix.",
      "Un ou deux effets par phrase suffisent.",
      "Chante d'abord, joue ensuite, et respire entre les phrases.",
    ] },
  ],
  quiz: ["q-impro-49", "q-impro-50", "q-impro-51"],
};

export const quiz = [
  {id:"q-impro-49",courseId:"impro",lessonId:"impro-voix-01",lvl:1,q:"Une voix chante deux notes sur la même syllabe, sans coupure. Quel geste s'en approche le plus ?",o:["Attaquer deux fois au médiator", "Étouffer la corde entre les deux", "Attaquer une fois et lier la seconde", "Jouer les deux notes ensemble"],a:2,exp:"Une syllabe, une attaque : la seconde note vient de la main gauche, en hammer-on ou en pull-off.",xp:30},
  {id:"q-impro-50",courseId:"impro",lessonId:"impro-voix-01",lvl:2,q:"Tes solos s'enchaînent sans pause. Quel exercice règle le mieux le problème ?",o:["Expirer en jouant, s'arrêter à court d'air", "Baisser le tempo de moitié", "Ne jouer que des notes longues", "Compter les notes de chaque phrase"],a:0,exp:"Le souffle donne des phrases de longueur naturelle, comme quand tu parles. C'est ton corps qui place les silences.",xp:35},
  {id:"q-impro-51",courseId:"impro",lessonId:"impro-voix-01",lvl:2,q:"Ta phrase a un bend, un slide, un trille et un vibrato pour cinq notes. Elle sonne chargée. Que gardes-tu ?",o:["Tout, mais joué plus doucement", "Le trille, le plus spectaculaire", "Aucun effet, jamais", "Le geste que ta voix ferait"],a:3,exp:"Un effet attire l'oreille : s'il y en a partout, plus rien ne ressort. Chante la phrase, et garde ce que tu entends.",xp:35},
];
