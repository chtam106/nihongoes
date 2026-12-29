import type { CSSProperties } from 'react';
import Image from 'next/image';

type UnitImageProps = {
  /** The unit it belongs to, or `people` for the portraits every unit shares. */
  unit: number | 'people';
  /** `getUp` is the file `get-up.png`. */
  name: string;
  /** Width and height of its frame. The file has the same shape at any resolution. */
  size?: [width: number, height: number];
  /** The widest it is shown, in px; as wide as its card without it. */
  maxWidth?: number;
  align?: 'center' | 'start';
  /** Leave out for a decorative picture: the word is written next to it. */
  alt?: string;
  style?: CSSProperties;
};

/** Scenes kept as JPEG; every other picture is a PNG. */
const JPEG_PICTURES = new Set(['unit-9/buy', 'unit-12/handmade']);

export function unitImagePath(unit: UnitImageProps['unit'], name: string) {
  const file = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

  if (unit === 'people') {
    return `/people/${file}.png`;
  }

  const path = `unit-${unit}/${file}`;
  const extension = JPEG_PICTURES.has(path) ? 'jpg' : 'png';

  // Kanji N4 goes on with the numbers of Kanji N5, from Unit 21.
  return `/kanji-n${unit > 20 ? 4 : 5}/${path}.${extension}`;
}

/**
 * A picture of a unit: a PNG or JPEG file in `public/kanji-n5`, `public/kanji-n4` or `public/people`, never drawn in code.
 * Its size on the page comes from here only, so a sharper file never makes it bigger.
 */
export function UnitImage({
  unit,
  name,
  size: [width, height] = [162, 108],
  maxWidth,
  align = 'center',
  alt = '',
  style
}: UnitImageProps) {
  return (
    <Image
      src={unitImagePath(unit, name)}
      alt={alt}
      width={width}
      height={height}
      // Served as is, so it uses none of Vercel's monthly image optimizations.
      unoptimized
      style={{
        display: 'block',
        width: '100%',
        maxWidth,
        height: 'auto',
        // The frame keeps its shape whatever the shape of the file.
        aspectRatio: `${width} / ${height}`,
        objectFit: 'contain',
        marginInline: align === 'center' ? 'auto' : undefined,
        ...style
      }}
    />
  );
}
