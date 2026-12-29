'use client';

import { createContext, type ReactNode } from 'react';
import type { PictureAlts } from './picture-alts.ts';

/** The alt texts of the pictures of the page, in its language. */
export const PictureAltsContext = createContext<PictureAlts<string>>({});

type PictureAltsProviderProps = {
  /** Only the folders the page shows, picked by the server page. */
  alts: PictureAlts<string>;
  children: ReactNode;
};

/** Gives every `UnitImage` of a unit page its alt text. */
export function PictureAltsProvider({ alts, children }: PictureAltsProviderProps) {
  return <PictureAltsContext value={alts}>{children}</PictureAltsContext>;
}
