// Tocaí — design/Sticker.jsx
// Illustrations « Stickers Tourinho » (public/stickers/, listées dans
// design/stickers.js), avec repli sur l'icône d'avant tant que l'image
// n'existe pas ou si elle ne charge pas (hors ligne, pas encore en cache).
import { useState } from "react";
import { stickerSrc } from "./stickers.js";
import { IconTile } from "./ui.jsx";

/**
 * Sticker `id` en `size` px, ou `repli`.
 * `deborde` : px gagnés de chaque côté par marge négative. L'autocollant a
 * son propre air autour de la bordure blanche ; à la place d'une tuile, il
 * peut donc déborder un peu sans paraître plus grand, et sans décaler la mise
 * en page. `children` n'est rendu qu'avec l'image (pastille, etc.).
 */
export function Sticker({ id, size, repli = null, deborde = 0, className, style, children }) {
  const [ko, setKo] = useState(false);
  const src = ko ? null : stickerSrc(id);
  if (!src) return repli;
  const cote = size + deborde * 2;
  return <>
    <img src={src} alt="" aria-hidden="true" width={cote} height={cote} className={className}
      loading="lazy" decoding="async" draggable={false} onError={() => setKo(true)}
      style={{ width: cote, height: cote, margin: -deborde, flexShrink: 0, objectFit: "contain", pointerEvents: "none", ...style }} />
    {children}
  </>;
}

/**
 * Emblème illustré d'un module ou d'un domaine (`id` de sticker, ex.
 * "module_neck"), à la place d'une IconTile de même taille : c'est elle qui
 * reste affichée en repli (avec `style`, qui ne concerne que la tuile).
 */
export function Embleme({ id, size = 36, icon, tone, style }) {
  return <Sticker id={id} size={size} deborde={3}
    repli={<IconTile icon={icon} tone={tone} size={size} style={style} />} />;
}
