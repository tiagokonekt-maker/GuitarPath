// Leçon du module « debut » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

const SOL = { type: "chord_diagram", caption: "G — 320003, les 6 cordes", data: { name: "G", frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], startFret: 1 } };
const RE = { type: "chord_diagram", caption: "D — xx0232, cordes 4 à 1", data: { name: "D", frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2], startFret: 1 } };

export default {
  id: "debut-c2-03", level: 0,
  title: "G et D : tes premiers accords majeurs",
  duration: 7,
  gropiTip: "Dans D, ton majeur (corde 1, case 2) joue Fa#, la note qui rend l'accord majeur. Recule-le en case 1 : il joue Fa, et tu obtiens Dm (xx0231).",
  cartes: [
    { type: "idee", titre: "Deux accords lumineux", texte: [
      "Après deux accords mineurs, plutôt mélancoliques, voici tes premiers accords majeurs, plus lumineux.",
      "On prend le temps d'en apprendre deux, G et D, et surtout de passer de l'un à l'autre. C t'attend dans la leçon suivante.",
    ] },
    { type: "idee", titre: "G (Sol majeur) : 320003", texte: [
      "Majeur (2) sur la corde 6 en case 3, index (1) sur la corde 5 en case 2, annulaire (3) sur la corde 1 en case 3. On gratte les six cordes. Notes : Sol, Si, Ré.",
      "Variante plus pleine, pour plus tard : 320033.",
    ], bloc: SOL },
    { type: "question", quizId: "q-debut-53" },
    { type: "idee", titre: "D (Ré majeur) : xx0232", texte: [
      "Index (1) sur la corde 3 en case 2, majeur (2) sur la corde 1 en case 2, annulaire (3) sur la corde 2 en case 3 : un petit triangle.",
      "Notes : Ré, Fa#, La. Les deux grosses cordes ne jouent pas : ton geste part de la corde 4, à vide.",
    ], bloc: RE },
    { type: "a-toi", titre: "Corde par corde", consigne: "Pose D et joue ses quatre cordes une par une, puis gratte-le quatre fois. Une corde étouffée ? Arrondis le doigt d'à côté. Fais pareil avec G et ses six cordes. Prends ton temps, sans clic.", bloc: RE },
    { type: "question", quizId: "q-debut-29" },
    { type: "idee", titre: "De G à D : l'annulaire guide", texte: [
      "Dans les deux accords, l'annulaire est en case 3. Il passe seulement de la corde 1 à la corde 2.",
      "Pose-le en premier : l'index et le majeur savent alors où aller. Pour revenir à G, même chose dans l'autre sens.",
    ] },
    { type: "a-toi", titre: "G, D, G, D", consigne: "Quatre coups vers le bas sur G, quatre sur D, sans t'arrêter. Trop rapide ? Laisse passer quatre clics entre les deux accords, puis deux, puis aucun.", bloc: SOL, bpm: 60, minuteur: 120 },
    { type: "question", quizId: "q-debut-32" },
    { type: "recap", points: [
      "G = 320003, sur les six cordes. D = xx0232, depuis la corde 4.",
      "Entre les deux, l'annulaire reste en case 3 et change de corde : il guide la main.",
      "Doigts arrondis : la corde 1 de D et les cordes à vide de G doivent sonner.",
    ] },
  ],
  quiz: ["q-debut-29", "q-debut-31", "q-debut-32", "q-debut-53"],
};

export const quiz = [
  {id:"q-debut-29",courseId:"debut",lessonId:"debut-c2-03",lvl:1,q:"Pour l'accord de D, depuis quelle corde commences-tu à gratter ?",o:["La corde 6 (Mi grave)","La corde 5 (La)","La corde 4 (Ré)","La corde 3 (Sol)"],a:2,exp:"On part de la corde 4 à vide : c'est le Ré, la fondamentale de l'accord. Les cordes 6 et 5 ne sont pas jouées (xx0232), sinon l'accord sonne lourd et flou.",xp:25},
  {id:"q-debut-31",courseId:"debut",lessonId:"debut-c2-03",lvl:2,q:"Quelles sont les notes de l'accord de G ?",o:["Sol, Si, Ré","Sol, Si♭, Ré","Sol, Do, Mi","Sol, La, Si"],a:0,exp:"G = Sol, Si, Ré. Sur la guitare (320003) : Sol, Si, Ré, Sol, Si, Sol, de la corde 6 à la corde 1.",xp:30},
  {id:"q-debut-32",courseId:"debut",lessonId:"debut-c2-03",lvl:2,q:"L'accord de D contient Ré, La et…",o:["Fa","Fa#","Sol","Si"],a:1,exp:"D = Ré, Fa#, La. C'est la corde 1 case 2 qui donne le Fa#. Avec un Fa naturel, ce serait Dm.",xp:30},
  {id:"q-debut-53",courseId:"debut",lessonId:"debut-c2-03",lvl:1,q:"Dans l'accord de G, quelles cordes sonnent à vide ?",o:["Les cordes 4, 3 et 2","Les cordes 6, 5 et 1","Les cordes 3, 2 et 1","Les cordes 5, 4 et 3"],a:0,exp:"Tes trois doigts sont sur les cordes 6, 5 et 1. Les trois du milieu, 4, 3 et 2, sonnent à vide : Ré, Sol et Si.",xp:25},
];
