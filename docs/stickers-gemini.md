# Stickers Tocaí — prompts Gemini

_Généré par `scripts/generer-stickers.mjs` depuis `scripts/stickers-prompts.mjs` : modifier les prompts là-bas._

77 images : les badges de l'écran Progression, les emblèmes de module et de domaine (Parcours, Pratique, Quiz, Exercices…), puis le coffre d'unité.

## Mode d'emploi

1. Dans Gemini, **joindre `public/mascotte-rocker.webp`** à chaque demande : c'est la référence de style (le prompt dit « match the attached mascot »). Pour les 4 coffres, rester dans la même conversation et joindre aussi le premier coffre obtenu, pour garder le même objet.
2. Coller le prompt. Si le rendu dérive (fond non uni, texte, ombre), redemander en rappelant la ligne concernée.
3. Enregistrer l'image sous le nom indiqué (`<id>.png`).
4. Détourer et convertir : ouvrir l'atelier local `/banc/stickers.html` sur le serveur de dev, y déposer les images ; il retire le fond gris, recadre, réduit à 256 px et enregistre `public/stickers/<id>.webp`. Sans l'atelier : fond transparent, carré recadré au ras de la bordure blanche, 256 × 256, WebP, déposé dans `public/stickers/`.

Format visé : carré, fond gris uni #8A8A8A (retiré ensuite), aucun texte, lisible à 48 px.

## Préambule commun

Déjà inclus dans chaque prompt ci-dessous.

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.
```

## Badges · Premiers pas

### Première leçon — `first_lesson.png`

Teinte primary · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a small pennant flag on a wooden pole planted in a round grassy mound; the flag carries a simple white eighth-note symbol.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### Premier exercice — `first_exercise.png`

Teinte green · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a single chunky guitar pick with a short motion swoosh, as if it just strummed its first chord.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### Premier quiz — `first_quiz.png`

Teinte amber · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a round thought bubble holding one big friendly question-mark symbol.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### Premiers pas franchis — `debut_done.png`

Teinte blue · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a ribbon rosette award with a guitar pick at its center and two short ribbon tails.

Main accent color: bright blue #1E62C7, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

## Badges · Jours de pratique

### 3 jours — `streak_3.png`

Teinte amber · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a small cheerful flame.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### 7 jours — `streak_7.png`

Teinte coral · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a lively two-tongued flame wrapped around a guitar pick.

Main accent color: raspberry #C4306A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### 30 jours — `streak_30.png`

Teinte coral · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: the headstock and upper neck of a guitar engulfed in a big roaring flame.

Main accent color: raspberry #C4306A, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

## Badges · Expérience

### 500 XP — `xp_500.png`

Teinte primary · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a plump five-pointed star with a tiny music note shine on it.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### 2 000 XP — `xp_2000.png`

Teinte primary · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a bold lightning bolt striking diagonally across a guitar pick.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### 5 000 XP — `xp_5000.png`

Teinte primary · rareté legend

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a trophy cup whose two handles are shaped like guitar headstocks.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: legendary — render the main subject in polished gold with a radiant sunburst behind it and a few sparkles, all inside the sticker border.
```

## Badges · Maîtrise

### 10 exercices — `ex_10.png`

Teinte green · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a single guitar pick bearing a big white check mark.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### 25 exercices — `ex_25.png`

Teinte green · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: three guitar picks fanned out like playing cards, the front one bearing a check mark.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### Tous les exercices — `ex_all.png`

Teinte green · rareté legend

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a round medal hanging from a short ribbon, the medal embossed with an electric guitar silhouette.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: legendary — render the main subject in polished gold with a radiant sunburst behind it and a few sparkles, all inside the sticker border.
```

### Premier ancrage — `anchor_1.png`

Teinte green · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a small ship anchor with a music note on its crown.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### 10 leçons ancrées — `anchor_10.png`

Teinte green · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a ship anchor wrapped with a coiled guitar string.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### 30 leçons ancrées — `anchor_30.png`

Teinte green · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a heavy ship anchor firmly sunk into a round rock, with a guitar string coiled around its shank.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

## Badges · Skill

### Manche maîtrisé — `skill_neck.png`

Teinte amber · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a half-unrolled treasure map that shows a guitar fretboard, with a dotted path running along the frets to a bold X.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### Gammes maîtrisées — `skill_scales.png`

Teinte green · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a short staircase of five steps with music notes hopping up them.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### Harmonie pro — `skill_harmony.png`

Teinte primary · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: three round note heads stacked vertically like a snowman, each a different shade, forming a chord.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### Rythme solide — `skill_rhythm.png`

Teinte blue · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a classic wooden pyramid metronome with its pendulum caught mid-swing.

Main accent color: bright blue #1E62C7, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### Improvisateur — `skill_impro.png`

Teinte pink · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a magic wand whose tip is a guitar pick, trailing a swirl of tiny music notes.

Main accent color: magenta #C430A5, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

## Badges · Quiz

### Quiz parfait — `quiz_perfect.png`

Teinte amber · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a sheet of paper with one big circled check mark and a small star sticker in its corner.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### 50 quiz réussis — `quiz_50.png`

Teinte amber · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a cheerful cartoon brain wearing big over-ear headphones.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### 100 quiz réussis — `quiz_100.png`

Teinte amber · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a royal crown whose points are shaped like guitar picks.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

## Badges · Leçons

### 25 leçons — `lessons_25.png`

Teinte primary · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a closed hardcover book with a music note on the cover and a ribbon bookmark sticking out.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### 50 leçons — `lessons_50.png`

Teinte primary · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a stack of three hardcover books with a guitar pick standing on top like a bookmark.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

## Badges · Pratique

### 10 défis libres — `practice_10.png`

Teinte coral · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a tumbling die; its top face shows a guitar pick instead of pips.

Main accent color: raspberry #C4306A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### 30 défis du jour — `daily_30.png`

Teinte coral · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a chunky tear-off desk calendar block with a lightning bolt on its front page (no numbers).

Main accent color: raspberry #C4306A, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

### 5 modules finis — `all_modules.png`

Teinte green · rareté legend

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a snowy mountain peak with a guitar-pick-shaped flag planted on its summit.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: legendary — render the main subject in polished gold with a radiant sunburst behind it and a few sparkles, all inside the sticker border.
```

## Badges · Régularité

### Semaine pleine — `full_week.png`

Teinte pink · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a small wall calendar card showing a single row of seven filled round dots, with a check mark above them.

Main accent color: magenta #C430A5, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

## Badges · Compétences

### Première compétence au niveau 3 — `comp_first.png`

Teinte primary · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a signal-strength meter of three ascending rounded bars, all three lit up.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### 10 compétences au niveau 3 — `comp_10.png`

Teinte primary · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a faceted gemstone with a music note glinting inside it.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

### Manche cartographié — `comp_manche.png`

Teinte amber · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a round compass whose needle is a guitar pick, lying over a short section of guitar fretboard.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

### Oreille affûtée — `comp_oreille.png`

Teinte green · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a big cartoon bull ear (like the mascot's) with music notes and sound waves flowing into it.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

### Bâtisseur d'accords — `comp_accords.png`

Teinte coral · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a builder's hard hat with a guitar pick emblem on the front.

Main accent color: raspberry #C4306A, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

## Badges · Improviser

### Première impro — `jam_1.png`

Teinte pink · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a small vintage guitar combo amplifier with one music note popping out of its speaker.

Main accent color: magenta #C430A5, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### 10 impros — `jam_10.png`

Teinte pink · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a guitar amplifier stack (head on a cabinet) blasting several music notes and sound waves.

Main accent color: magenta #C430A5, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### 5 heures d'impro — `jam_5h.png`

Teinte pink · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: an hourglass whose falling sand is made of tiny music notes.

Main accent color: magenta #C430A5, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

### 10 contraintes tenues — `jam_c10.png`

Teinte amber · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a round bullseye target with a guitar pick stuck dead center like a dart.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### 50 contraintes tenues — `jam_c50.png`

Teinte amber · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a wrestling-style championship belt whose center plate is a guitar pick.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

## Badges · Grade

### Bébé rockeur — `grade_bebe_rockeur.png`

Teinte amber · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: head-and-shoulders portrait of the bull mascot as a baby: tiny horns, a pacifier, hugging a tiny toy guitar.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### Gratteur du dimanche — `grade_gratteur_dimanche.png`

Teinte green · rareté commun

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: head-and-shoulders portrait of the bull mascot in a straw sun hat, relaxed smile, strumming an acoustic guitar.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Rarity: common — the subject alone, no extra effects.
```

### Guitariste de feu de camp — `grade_campeur_feu_camp.png`

Teinte coral · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: head-and-shoulders portrait of the bull mascot with an acoustic guitar, lit by a small campfire in the foreground.

Main accent color: raspberry #C4306A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### Chevalier des riffs — `grade_chevalier_riffs.png`

Teinte primary · rareté rare

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: head-and-shoulders portrait of the bull mascot wearing a knight's helmet with raised visor, holding an electric guitar upright like a sword.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: rare — add two small four-pointed sparkles tucked inside the sticker border.
```

### Seigneur du solo — `grade_seigneur_solo.png`

Teinte pink · rareté epique

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: head-and-shoulders portrait of the bull mascot wearing a small crown and a cape, eyes closed, bending a note on an electric guitar.

Main accent color: magenta #C430A5, balanced with the mascot's warm browns and creams.

Rarity: epic — place a soft warm circular glow burst behind the subject, plus three small sparkles, all inside the sticker border.
```

### Star légendaire — `grade_star_legendaire.png`

Teinte primary · rareté legend

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: head-and-shoulders portrait of the bull mascot wearing star-shaped sunglasses, playing a golden electric guitar.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Rarity: legendary — render the main subject in polished gold with a radiant sunburst behind it and a few sparkles, all inside the sticker border.
```

## Modules et domaines

### Premiers pas — `module_debut.png`

Teinte coral · emblème de module ou de domaine

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a young two-leaf green sprout growing out of the round soundhole of a small acoustic guitar body.

Main accent color: raspberry #C4306A, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Manche — `module_neck.png`

Teinte amber · emblème de module ou de domaine

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a short section of guitar neck seen from the front, with a bright map pin standing on one of its frets.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Gammes & modes — `module_scales.png`

Teinte green · emblème de module ou de domaine

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: five round music note heads rising in an arc like the steps of a rainbow.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Harmonie — `module_harmony.png`

Teinte purple · emblème de module ou de domaine

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a small chord-diagram card (a grid of six strings and four frets) with three colored finger dots on it.

Main accent color: violet #6B4FCC, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Rythme & phrasing — `module_rhythm.png`

Teinte blue · emblème de module ou de domaine

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a snare drum with two crossed drumsticks resting on top.

Main accent color: bright blue #1E62C7, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Improvisation — `module_impro.png`

Teinte pink · emblème de module ou de domaine

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a small electric guitar with a burst of colorful music notes and swirls flying out of it.

Main accent color: magenta #C430A5, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Annexes — `module_annexes.png`

Teinte primary · emblème de module ou de domaine

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: an open little toolbox holding a guitar string winder, a coiled spare string and a small screwdriver.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Oreille (domaine Pratique) — `module_ear.png`

Teinte teal · emblème de module ou de domaine

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a tuning fork ringing, with curved sound waves and a small music note radiating from its prongs.

Main accent color: deep teal #1A8276, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Théorie (domaine Pratique : gammes + harmonie) — `domaine_theorie.png`

Teinte green · emblème de module ou de domaine

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: an open music notebook showing a short staff with a rising scale of notes, a pencil resting across the page.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

## Parcours · coffre d'unité

### Coffre fermé (unité en cours) — `coffre_ferme.png`

Teinte amber · coffre du parcours

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a closed wooden treasure chest with brass corners and a keyhole shaped like a guitar pick.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Coffre, vérification à passer — `coffre_verif.png`

Teinte primary · coffre du parcours

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a closed wooden treasure chest (brass corners, guitar-pick keyhole) with a small clipboard checklist leaning against its front.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Coffre prêt à ouvrir — `coffre_pret.png`

Teinte amber · coffre du parcours

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a closed wooden treasure chest (brass corners, guitar-pick keyhole) with warm golden light leaking out of its lid seam and a few sparkles.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

### Coffre ouvert — `coffre_ouvert.png`

Teinte green · coffre du parcours

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a wooden treasure chest with brass corners, wide open, overflowing with gold coins and a couple of guitar picks.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

## Parcours · Tourinho

### Tourinho mystère (unité verrouillée) — `gropi_mystere.png`

Teinte primary · teaser d'unité verrouillée

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: head-and-shoulders of the bull mascot peeking out from behind a big chunky rounded question mark, one hand gripping its edge, one eyebrow raised and a mischievous, inviting smile.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Usage: shown small (about 48 pixels) next to a short teaser text, so frame it tight: head, horns and one hand only, the question mark as big as the head.
```

## Pratique · séance du jour

### Étape Révision — `etape_revision.png`

Teinte primary · étape de la séance du jour

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a small fanned stack of three flash cards, the front one showing a big friendly question mark symbol, with a chunky circular refresh arrow looping around the stack.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Usage: shown small (about 36 pixels) at the start of a list row, so keep the silhouette compact and roughly square.
```

### Étape Guitare en main — `etape_guitare.png`

Teinte amber · étape de la séance du jour

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: an acoustic guitar standing upright next to a small wooden pyramid metronome whose pendulum is caught mid-swing.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Usage: shown small (about 36 pixels) at the start of a list row, so keep the silhouette compact and roughly square.
```

### Étape Jouer (Jam Session) — `etape_jouer.png`

Teinte pink · étape de la séance du jour

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a vintage stage microphone on a short stand, a soft spotlight cone behind it and a few colorful music notes bouncing around it, ready for a jam.

Main accent color: magenta #C430A5, balanced with the mascot's warm browns and creams.

Usage: shown small (about 36 pixels) at the start of a list row, so keep the silhouette compact and roughly square.
```

## Outils

### Outil Métronome — `outil_metronome.png`

Teinte blue · onglet de la boîte à outils

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a classic wooden pyramid metronome seen from the front, its pendulum caught mid-swing with two short motion arcs.

Main accent color: bright blue #1E62C7, balanced with the mascot's warm browns and creams.

Usage: shown tiny (about 28 pixels) above a tab label, so keep one bold, compact, roughly square silhouette with very few details.
```

### Outil Accordeur — `outil_accordeur.png`

Teinte green · onglet de la boîte à outils

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a small clip-on guitar tuner clamped on the headstock of a guitar, its round screen showing a needle pointing straight up in the green zone.

Main accent color: fresh green #1A8C52, balanced with the mascot's warm browns and creams.

Usage: shown tiny (about 28 pixels) above a tab label, so keep one bold, compact, roughly square silhouette with very few details.
```

### Outil Tablature — `outil_tablature.png`

Teinte purple · onglet de la boîte à outils

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a sheet of paper with six thin horizontal lines and a few small round dots placed on them like a guitar tab, a short pencil resting diagonally across it.

Main accent color: violet #6B4FCC, balanced with the mascot's warm browns and creams.

Usage: shown tiny (about 28 pixels) above a tab label, so keep one bold, compact, roughly square silhouette with very few details.
```

### Outil Morceaux — `outil_morceaux.png`

Teinte pink · onglet de la boîte à outils

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a pair of chunky over-ear headphones resting on a vinyl record sleeve with a music note on it.

Main accent color: magenta #C430A5, balanced with the mascot's warm browns and creams.

Usage: shown tiny (about 28 pixels) above a tab label, so keep one bold, compact, roughly square silhouette with very few details.
```

## Parcours · unité

### Unité-palier — `unite_palier.png`

Teinte primary · bandeau d'une unité-palier

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a short staircase whose steps are guitar frets, climbing to a small pennant flag at the top.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Usage: shown small inside a round path button (about 40 pixels), so keep the overall silhouette compact and roughly round.
```

## Ear Training · modes

### Oreille · Intervalles — `oreille_intervalles.png`

Teinte teal · mode d'Ear Training

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: two round music note heads, one higher than the other, joined by a curved double-headed arrow.

Main accent color: deep teal #1A8276, balanced with the mascot's warm browns and creams.

Usage: shown small (about 32 to 40 pixels) in a list or a button, so keep the silhouette compact and roughly square.
```

### Oreille · Qualité d'accord — `oreille_qualite.png`

Teinte teal · mode d'Ear Training

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: two little stacks of three note heads side by side, the left stack with a tiny happy face and the right one with a tiny melancholic face.

Main accent color: deep teal #1A8276, balanced with the mascot's warm browns and creams.

Usage: shown small (about 32 to 40 pixels) in a list or a button, so keep the silhouette compact and roughly square.
```

### Oreille · Accord en tonalité — `oreille_tonalite.png`

Teinte teal · mode d'Ear Training

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a stack of three round note heads resting on a big golden old-fashioned key.

Main accent color: deep teal #1A8276, balanced with the mascot's warm browns and creams.

Usage: shown small (about 32 to 40 pixels) in a list or a button, so keep the silhouette compact and roughly square.
```

### Oreille · Suites d'accords — `oreille_suites.png`

Teinte teal · mode d'Ear Training

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: three small rounded cards in a row, each with a stack of note heads, linked by two short curved arrows.

Main accent color: deep teal #1A8276, balanced with the mascot's warm browns and creams.

Usage: shown small (about 32 to 40 pixels) in a list or a button, so keep the silhouette compact and roughly square.
```

### Oreille · Dictée mélodique — `oreille_dictee.png`

Teinte teal · mode d'Ear Training

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a pencil writing a short wavy line of music notes on a small staff, a curved sound wave coming in from the side.

Main accent color: deep teal #1A8276, balanced with the mascot's warm browns and creams.

Usage: shown small (about 32 to 40 pixels) in a list or a button, so keep the silhouette compact and roughly square.
```

## Identité

### Logo · tête de Tourinho — `logo_gropi.png`

Teinte primary · logo à côté du nom Tocaí, favicon

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: just the head of the bull mascot facing forward, a friendly confident smile, cream horns, brown hair tuft and big round eyes, nothing else.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Usage: the app's logo, shown tiny (16 to 32 pixels) next to the name Tocaí and as a browser tab icon, so keep a bold, simple, roughly round silhouette with very few details.
```

## Morceaux · types

### Morceau · Mélodie — `morceau_melodie.png`

Teinte primary · type de morceau

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a flowing ribbon of four music notes rising and falling in a gentle wave.

Main accent color: warm orange #E85D1A, balanced with the mascot's warm browns and creams.

Usage: shown small (about 32 to 40 pixels) in a list or a button, so keep the silhouette compact and roughly square.
```

### Morceau · Riff — `morceau_riff.png`

Teinte coral · type de morceau

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a rock hand gesture (index and pinky raised) with a small lightning bolt beside it.

Main accent color: raspberry #C4306A, balanced with the mascot's warm browns and creams.

Usage: shown small (about 32 to 40 pixels) in a list or a button, so keep the silhouette compact and roughly square.
```

### Morceau · Accords — `morceau_accords.png`

Teinte amber · type de morceau

```text
Die-cut sticker illustration used as an icon in a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes, slight tilt for energy. One single centered subject with a compact silhouette filling about 80% of the frame, wrapped in a thick, clean, uniform white sticker border (about 5% of the image width) that follows the outer silhouette. Square 1:1 image. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no drop shadow. Absolutely no text, letters, numbers or logos. It must read clearly as a 48-pixel icon: one bold recognizable shape, few details, strong value contrast.

Subject: a hand strumming across the strings over the soundhole of an acoustic guitar, with curved motion lines.

Main accent color: honey amber #C97B1A, balanced with the mascot's warm browns and creams.

Usage: shown small (about 32 to 40 pixels) in a list or a button, so keep the silhouette compact and roughly square.
```

## Mascotte · poses à refaire

Tourinho en pied, pas en autocollant : pas de bordure blanche. Ces poses remplacent `public/mascotte-<pose>.webp` (dessinées après coup, elles n'avaient pas le costume mariachi noir des 8 autres). Joindre `public/mascotte-wave.webp` comme référence, enregistrer l'image sous `mascotte-<pose>.png` ; le détourage (fond gris retiré au ras du trait brun) se fait à part, l'atelier des stickers suppose une bordure blanche.

### Tourinho zen — `mascotte-zen.png`

Rôle calme · erreur, « recommencer sans stress », série à 0, pause

```text
Full-body character illustration of the attached mascot, for a guitar-learning app. Keep it exactly the same character as the attached image: a friendly brown bull with a darker brown hair tuft, big round dark eyes, a pink muzzle, cream horns, pink inner ears, brown hooves for hands and feet and a tail with a dark tuft; same outfit: a short black mariachi jacket with gold embroidery, a white shirt, a red sash at the waist and black trousers. Same drawing style: bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes. Portrait 4:5 image, the whole character visible from horns to feet and centered, filling about 85% of the height, with nothing cropped. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no ground shadow, no white outline around the character. Absolutely no text, letters, numbers, speech bubbles or logos. It must still read at 44 pixels high: a clear silhouette and an obvious expression.

Pose: standing relaxed, eyes gently closed and a soft peaceful smile, taking a slow deep breath with one hoof resting on his chest; his acoustic guitar hangs calmly on his back by its strap; two tiny soft breath swirls float near his muzzle.
```

### Tourinho choix — `mascotte-choix.png`

Rôle choix · choisir un objectif, une gamme, un chemin (onboarding, Pratique)

```text
Full-body character illustration of the attached mascot, for a guitar-learning app. Keep it exactly the same character as the attached image: a friendly brown bull with a darker brown hair tuft, big round dark eyes, a pink muzzle, cream horns, pink inner ears, brown hooves for hands and feet and a tail with a dark tuft; same outfit: a short black mariachi jacket with gold embroidery, a white shirt, a red sash at the waist and black trousers. Same drawing style: bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes. Portrait 4:5 image, the whole character visible from horns to feet and centered, filling about 85% of the height, with nothing cropped. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no ground shadow, no white outline around the character. Absolutely no text, letters, numbers, speech bubbles or logos. It must still read at 44 pixels high: a clear silhouette and an obvious expression.

Pose: standing next to a small wooden signpost with two blank arrows pointing left and right, one hoof on his chin and his head slightly tilted, eyes looking up at the arrows with a curious, eager half-smile; acoustic guitar slung on his back.
```

### Tourinho histoire — `mascotte-histoire.png`

Rôle anecdote · anecdote d'histoire de la musique

```text
Full-body character illustration of the attached mascot, for a guitar-learning app. Keep it exactly the same character as the attached image: a friendly brown bull with a darker brown hair tuft, big round dark eyes, a pink muzzle, cream horns, pink inner ears, brown hooves for hands and feet and a tail with a dark tuft; same outfit: a short black mariachi jacket with gold embroidery, a white shirt, a red sash at the waist and black trousers. Same drawing style: bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes. Portrait 4:5 image, the whole character visible from horns to feet and centered, filling about 85% of the height, with nothing cropped. Background: plain flat solid medium grey (#8A8A8A), perfectly uniform edge to edge — no gradient, no texture, no checkerboard, no scene, no floor, no ground shadow, no white outline around the character. Absolutely no text, letters, numbers, speech bubbles or logos. It must still read at 44 pixels high: a clear silhouette and an obvious expression.

Pose: a storyteller holding a big open old book with a leather cover in one arm, the other hoof raised with the index up as if saying "did you know…", eyebrows raised and an amused, knowing smile; three small music notes float up out of the open book; acoustic guitar slung on his back.
```

## Icône d'app — `icone-app.png`

Tête de Tourinho plein cadre sur orange, sans bordure ni transparence : elle est ensuite déclinée en icon-192, icon-512, apple-touch-icon et icônes adaptables Android. Joindre `public/mascotte-wave.webp` comme référence. Le logo à côté du nom (et le favicon) est le sticker `logo_gropi`, section Identité.

```text
App icon for a guitar-learning app. Match the cartoon style of the attached mascot (a friendly brown bull): bold, even dark-brown outlines, flat warm colors with a single soft cel-shading tone and one small glossy highlight, chunky rounded playful shapes. Subject: the head of the bull mascot only, facing forward, a friendly confident smile, cream horns, brown hair tuft, big round dark eyes and a pink muzzle. No body, no guitar, no props. Square 1:1 image, full bleed: a flat solid warm orange background (#E85D1A) from edge to edge, no gradient, no texture, no rounded corners, no frame, no white sticker border, no drop shadow on the background. Center the head and keep it inside the central circle of the canvas (the head with its horns about 62% of the width), with even orange space all around: phones crop the icon to a circle or a rounded square. Absolutely no text, letters or logos. It must read clearly at 48 pixels: one bold silhouette, strong contrast between the brown head and the orange background.
```
