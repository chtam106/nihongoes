'use client';

import type { ReactNode } from 'react';
import type { RubySegment } from '@/types/course.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { formatJapaneseDisplay, shownJapanese } from '@/utils/japanese-display.ts';
import { renderJapaneseText } from '@/utils/japanese-text.tsx';

type FuriganaTextProps = {
  text: string;
  ruby?: RubySegment[];
  /** Shows the readings with furigana turned off too: the learner asked for this one. */
  always?: boolean;
};

/** Japanese surface with authored furigana when the user has furigana turned on. */
export function FuriganaText({ text, ruby, always = false }: FuriganaTextProps): ReactNode {
  const [preferences] = useUserPreferences();

  if (always && ruby?.length) {
    // Marked for `index.css`, which hides every other reading while furigana is off.
    return <span data-furigana="always">{renderJapaneseText(text, ruby)}</span>;
  }

  if (preferences.showFurigana && ruby?.length) {
    return renderJapaneseText(text, ruby);
  }

  // Learner spaces go here too, as in renderJapaneseText.
  return shownJapanese(formatJapaneseDisplay(text));
}
