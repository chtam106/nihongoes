import type { RubyText } from '@/utils/ruby-text.ts';

export type TargetPiece = {
  text: RubyText;
  /** A word this unit teaches: underlined, its reading hidden until asked for. */
  target: boolean;
};

/** Split `__{火|か}{曜|よう}{日|び}__です。` into plain pieces and target words. */
export function splitTargets(markup: string): TargetPiece[] {
  return markup
    .split('__')
    .map((text, index) => ({
      text,
      target: index % 2 === 1
    }))
    .filter((piece) => piece.text !== '');
}

/** The markup with no target marks, for speech. */
export function withoutTargets(markup: string): RubyText {
  return markup.replaceAll('__', '');
}
