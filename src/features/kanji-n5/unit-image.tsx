'use client';

import { useContext, type CSSProperties } from 'react';
import Image from 'next/image';
import { CUTOUT_PICTURES } from './cutout-pictures.ts';
import { PictureAltsContext } from './picture-alts-context.tsx';

type UnitImageProps = {
  /** The unit it belongs to, or `people` for the portraits every unit shares. */
  unit: number | 'people';
  /** `getUp` is the file `get-up.jpg`, or `get-up.png` when it is one of `CUTOUT_PICTURES`. */
  name: string;
  /** Width and height of its frame. The file has the same shape at any resolution. */
  size?: [width: number, height: number];
  /** The widest it is shown, in px; as wide as its card without it. */
  maxWidth?: number;
  align?: 'center' | 'start';
  style?: CSSProperties;
};

/** The folder and the file name, without its extension, of a picture. */
function pictureFile(unit: UnitImageProps['unit'], name: string) {
  return {
    folder: unit === 'people' ? unit : `unit-${unit}`,
    file: name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
  };
}

export function unitImagePath(unit: UnitImageProps['unit'], name: string) {
  const { folder, file } = pictureFile(unit, name);

  if (unit === 'people') {
    return `/people/${file}.png`;
  }

  const extension = CUTOUT_PICTURES[folder]?.includes(file) ? 'png' : 'jpg';

  // Kanji N4 goes on with the numbers of Kanji N5, from Unit 21.
  return `/kanji-n${unit > 20 ? 4 : 5}/${folder}/${file}.${extension}`;
}

/**
 * A picture of a unit: a file in `public/kanji-n5`, `public/kanji-n4` or `public/people`, never drawn in code.
 * Its alt text comes from `picture-alts.ts` of the series, through the frame of the page.
 * Its size on the page comes from here only, so a sharper file never makes it bigger.
 */
export function UnitImage({
  unit,
  name,
  size: [width, height] = [162, 108],
  maxWidth,
  align = 'center',
  style
}: UnitImageProps) {
  const { folder, file } = pictureFile(unit, name);
  const alts = useContext(PictureAltsContext);

  return (
    <Image
      src={unitImagePath(unit, name)}
      alt={alts[folder]?.[file] ?? ''}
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
