// Leçon du module « scales » + les questions de quiz qui s'y rattachent.
// Format « leçon en cartes » décrit dans src/content/README.md.
//
// Airs repères : seul le TITRE des chansons est cité (aucune parole, aucune
// mélodie jouée) ; on ne fait entendre que les deux notes de l'intervalle.

const deux = (a, b) => ({ type: "intervalle", notes: [a, b] });

export default {
  id: "scales-oreille-02", level: 3,
  title: "Reconnaître un intervalle à l'oreille",
  duration: 8,
  gropiTip: "Tes propres airs marchent mieux que les miens. Prends une chanson que tu adores, cherche ses deux premières notes sur une corde, compte les cases : tu as un nouveau repère.",
  cartes: [
    { type: "idee", titre: "Un air pour chaque distance", texte: [
      "Tu sais compter un intervalle. Pour le reconnaître à l'oreille, inutile de compter : associe-le au début d'un air que tu connais par cœur.",
      "Quatre repères suffisent pour commencer.",
    ], bloc: { type: "ecoute", caption: "Quatre intervalles montants depuis Do", data: { sons: [
      { titre: "Tierce majeure", sous: "« Oh When the Saints », les deux premières notes", audio: deux("C4", "E4") },
      { titre: "Quarte juste", sous: "« La Marseillaise », le premier saut", audio: deux("C4", "F4") },
      { titre: "Quinte juste", sous: "« Ah ! vous dirai-je, maman », le premier saut", audio: deux("C4", "G4") },
      { titre: "Octave", sous: "« Over the Rainbow », les deux premières notes", audio: deux("C4", "C5") },
    ] } } },
    { type: "question", q: "Quel intervalle entends-tu ?", o: ["Tierce majeure", "Quarte juste", "Quinte juste", "Octave"], a: 3, exp: "La même note, plus haut : c'est l'octave, comme au début d'« Over the Rainbow ». Les deux notes se fondent presque en une.", audio: deux("E3", "E4") },
    { type: "idee", titre: "Trois gestes, dans l'ordre", texte: [
      "Écoute les deux notes. Chante-les, de la première à la deuxième. Puis lance un air repère depuis la première.",
      "Il colle ? Tu as trouvé. Il va trop haut ou pas assez ? Essaie le repère voisin.",
    ] },
    { type: "question", q: "Et celui-ci ?", o: ["Tierce majeure", "Quarte juste", "Quinte juste", "Octave"], a: 2, exp: "C'est une quinte juste : le premier saut d'« Ah ! vous dirai-je, maman ». Un son large et ouvert, celui du power chord.", audio: deux("D3", "A3") },
    { type: "a-toi", titre: "Chante d'abord, vérifie ensuite", consigne: "Joue La à vide, corde 5. Chante la quarte avec ton air repère, puis vérifie en case 5. Fais pareil pour la tierce (case 4), la quinte (case 7) et l'octave (case 12). Ta voix d'abord, le doigt après.", bloc: { type: "tab", caption: "Depuis La à vide : tierce majeure, quarte, quinte, octave", text: "Tab — corde 5 : 0 et 4, 0 et 5, 0 et 7, 0 et 12. Les notes : La Do#, La Ré, La Mi, La La.", data: { lines: [
      "e|--------|--------|--------|---------|",
      "B|--------|--------|--------|---------|",
      "G|--------|--------|--------|---------|",
      "D|--------|--------|--------|---------|",
      "A|-0---4--|-0---5--|-0---7--|-0---12--|",
      "E|--------|--------|--------|---------|",
    ] } } },
    { type: "idee", titre: "Quarte ou quinte ?", texte: [
      "Ce sont les deux qu'on confond le plus : seules deux cases les séparent.",
      "La quarte ressemble à un appel, un départ. La quinte sonne plus large, plus posée. Dans le doute, chante les deux airs repères : un seul tombe juste.",
    ], bloc: { type: "ecoute", caption: "Depuis la même note, La", data: { sons: [
      { titre: "Quarte juste", sous: "La, Ré", audio: deux("A3", "D4") },
      { titre: "Quinte juste", sous: "La, Mi", audio: deux("A3", "E4") },
    ] } } },
    { type: "question", q: "Quarte ou quinte ?", o: ["Quarte juste", "Quinte juste"], a: 0, exp: "C'est une quarte : Sol, Do. « La Marseillaise » tombe juste, « Ah ! vous dirai-je, maman » monterait trop haut.", audio: deux("G3", "C4") },
    { type: "question", quizId: "q-scales-70" },
    { type: "recap", points: [
      "Un air repère par intervalle : tierce, quarte, quinte, octave.",
      "Écoute, chante, puis compare avec l'air : c'est lui qui répond.",
      "Cinq minutes d'Ear Training par jour, dans Pratique, et ça devient un réflexe.",
    ] },
  ],
  quiz: ["q-scales-68", "q-scales-69", "q-scales-70"],
};

export const quiz = [
  {id:"q-scales-68",courseId:"scales",lessonId:"scales-oreille-02",lvl:2,q:"« Ah ! vous dirai-je, maman » commence par Do, Do, Sol, Sol. De quel intervalle est-ce le repère ?",o:["La tierce majeure","La quarte juste","La quinte juste","L'octave"],a:2,exp:"De Do à Sol, on compte Do, Ré, Mi, Fa, Sol : cinq noms, une quinte. Sept demi-tons, donc juste.",xp:30},
  {id:"q-scales-69",courseId:"scales",lessonId:"scales-oreille-02",lvl:2,q:"Tu chantes ton air repère de la quinte, mais il monte plus haut que la note entendue. Quel intervalle essaies-tu ensuite ?",o:["La quarte, un peu plus petite","L'octave, nettement plus grande","La sixte, un peu plus grande","La quinte, chantée plus fort"],a:0,exp:"Ton repère va trop haut : l'intervalle est plus petit. La quarte juste, deux demi-tons au-dessous, est la première à essayer.",xp:30},
  {id:"q-scales-70",courseId:"scales",lessonId:"scales-oreille-02",lvl:2,q:"Tu chantes une quinte juste en partant de Mi. Sur quelle note arrives-tu ?",o:["La","Si","Do","Sol"],a:1,exp:"Mi, Fa, Sol, La, Si : cinq noms, une quinte, et sept demi-tons. Mi et Si, ce sont aussi les deux notes du power chord E5.",xp:30},
];
