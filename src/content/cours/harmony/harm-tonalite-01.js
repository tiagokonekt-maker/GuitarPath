// Leçon du module « harmony » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.

export default {
  id: "harm-tonalite-01", level: 7,
  title: "Trouver la tonalité d'une chanson",
  duration: 10,
  gropiTip: "Fais-le avec la radio : une chanson, trente secondes pour trouver la note de repos en fredonnant. Vérifie ensuite sur la corde 6. Au bout de vingt chansons, c'est un réflexe.",
  cartes: [
    { type: "idee", titre: "Cherche la maison", texte: [
      "Pendant que la chanson joue, fredonne une note et tiens-la. Change-la jusqu'à ce qu'elle semble pouvoir durer toujours.",
      "Mets sur pause : la note que tu as envie de chanter pour finir, c'est elle. Trouve-la sur la corde 6.",
    ] },
    { type: "idee", titre: "Majeur ou mineur ?", texte: [
      "Tu as la note de repos, La par exemple. Joue La majeur sur la chanson, puis La mineur.",
      "L'un se fond, l'autre grince. Fie-toi à ton oreille, pas aux paroles : il y a des chansons tristes en majeur.",
    ] },
    { type: "question", q: "Cette suite revient chez elle. Elle est en…", o: ["Majeur", "Mineur"], a: 1, exp: "La mineur, Fa, Sol, La mineur. Le premier et le dernier accord disent la maison.", audio: { type: "suite", accords: [["A2", "E3", "A3", "C4", "E4"], ["F2", "C3", "F3", "A3", "C4", "F4"], ["G2", "B2", "D3", "G3", "B3", "G4"], ["A2", "E3", "A3", "C4", "E4"]] } },
    { type: "question", q: "Et celle-ci ?", o: ["Majeur", "Mineur"], a: 0, exp: "Sol, Mi mineur, Do, Ré, Sol. Il y a un accord mineur en route, mais le repos est majeur.", audio: { type: "suite", accords: [["G2", "B2", "D3", "G3", "B3", "G4"], ["E2", "B2", "E3", "G3", "B3", "E4"], ["C3", "E3", "G3", "C4", "E4"], ["D3", "A3", "D4", "F#4"], ["G2", "B2", "D3", "G3", "B3", "G4"]] } },
    { type: "idee", titre: "Confirme avec trois accords", texte: [
      "En majeur, essaie I, IV et V : pour Sol, ce sont Sol, Do et Ré.",
      "En mineur, essaie i, iv et v : pour La mineur, ce sont La mineur, Ré mineur et Mi mineur, souvent changé en Mi. S'ils tombent juste, tu tiens la tonalité.",
    ] },
    { type: "question", quizId: "q-harm-89" },
    { type: "idee", titre: "Le piège des jumelles", texte: [
      "Do majeur et La mineur ont les mêmes notes et les mêmes accords. Les accords seuls ne tranchent donc pas.",
      "Ce qui tranche, c'est l'endroit où ça se repose. Écoute la fin du refrain, et le tout dernier accord.",
    ], bloc: { type: "ecoute", caption: "Mêmes accords, deux maisons", data: { sons: [
      { titre: "Se pose sur Do", sous: "Do, La mineur, Fa, Sol, Do", audio: { type: "suite", accords: [["C3", "E3", "G3", "C4", "E4"], ["A2", "E3", "A3", "C4", "E4"], ["F2", "C3", "F3", "A3", "C4", "F4"], ["G2", "B2", "D3", "G3", "B3", "G4"], ["C3", "E3", "G3", "C4", "E4"]] } },
      { titre: "Se pose sur La mineur", sous: "La mineur, Fa, Do, Sol, La mineur", audio: { type: "suite", accords: [["A2", "E3", "A3", "C4", "E4"], ["F2", "C3", "F3", "A3", "C4", "F4"], ["C3", "E3", "G3", "C4", "E4"], ["G2", "B2", "D3", "G3", "B3", "G4"], ["A2", "E3", "A3", "C4", "E4"]] } },
    ] } } },
    { type: "a-toi", titre: "Trois chansons, trois tonalités",
      consigne: "Choisis trois chansons que tu connais bien. Pour chacune : la note de repos, majeur ou mineur, puis les trois accords pour vérifier. Écris le résultat à côté du titre.",
      minuteur: 600 },
    { type: "question", quizId: "q-harm-90" },
    { type: "recap", points: [
      "La note de repos d'abord : celle que tu pourrais tenir pour finir.",
      "Essaie l'accord majeur, puis le mineur, et vérifie avec trois accords.",
      "Entre deux tonalités relatives, c'est le repos qui décide.",
    ] },
  ],
  quiz: ["q-harm-89", "q-harm-90", "q-harm-91"],
};

export const quiz = [
  {id:"q-harm-89",courseId:"harmony",lessonId:"harm-tonalite-01",lvl:2,q:"Une chanson se pose sur Ré, et l'accord majeur colle. Quels accords essaies-tu pour confirmer ?",o:["Ré, Fa et Do", "Ré, Sol et La", "Ré, Mi et Si", "Ré, La mineur et Sol mineur"],a:1,exp:"I, IV et V en Ré majeur : Ré, Sol, La. S'ils tombent juste, la tonalité est confirmée.",xp:35},
  {id:"q-harm-90",courseId:"harmony",lessonId:"harm-tonalite-01",lvl:3,q:"Tous les accords d'une chanson sont dans Fa majeur, mais chaque refrain se repose sur le vi. Quelle tonalité annonces-tu ?",o:["Fa majeur", "Do majeur", "Ré mineur", "Si♭ majeur"],a:2,exp:"Le vi de Fa majeur est Ré mineur, sa relative. Mêmes accords, mais le repos décide : la chanson est en Ré mineur.",xp:40},
  {id:"q-harm-91",courseId:"harmony",lessonId:"harm-tonalite-01",lvl:2,q:"Tu hésites entre deux notes de repos possibles. Quel test est le plus parlant ?",o:["Compter les accords de la chanson", "Prendre la première note du chant", "Choisir la plus grave", "Couper la musique et chanter la fin"],a:3,exp:"Quand la musique s'arrête, ta voix va d'elle-même au point de repos. La première note du chant, elle, peut être n'importe laquelle.",xp:35},
];
