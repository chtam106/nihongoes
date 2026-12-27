import { describe, expect, it } from 'vitest';
import { messagesIn } from '@/i18n/messages/index.ts';
import type { TranslationTree } from '@/types/i18n.ts';

function flatten(tree: TranslationTree, prefix = ''): Map<string, string> {
  return new Map(
    Object.entries(tree).flatMap(([key, value]): [string, string][] =>
      typeof value === 'string'
        ? [[`${prefix}${key}`, value]]
        : [...flatten(value, `${prefix}${key}.`)]
    )
  );
}

/** `{count}` and `{count, plural, ...}` both ask for `count`. */
function params(message: string): string[] {
  const names = [...message.matchAll(/\{([a-z]\w*)(?=[,}])/g)].map((match) => match[1]);

  return [...new Set(names)].sort();
}

/** Singular and plural differ in English only; the caller passes `count` anyway. */
const COUNT_IN_ENGLISH_ONLY = 'flashcards.reviewPromptNudge';

const en = flatten(messagesIn('en'));
const vi = flatten(messagesIn('vi'));
const VIETNAMESE = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

describe('UI messages in both languages', () => {
  it('have the same keys', () => {
    expect([...en.keys()].filter((key) => !vi.has(key))).toEqual([]);
    expect([...vi.keys()].filter((key) => !en.has(key))).toEqual([]);
  });

  it('ask for the same values', () => {
    const different = [...en].filter(
      ([key, message]) =>
        key !== COUNT_IN_ENGLISH_ONLY && params(message).join() !== params(vi.get(key) ?? '').join()
    );

    expect(different.map(([key]) => key)).toEqual([]);
  });

  it('have no Vietnamese left in the English ones', () => {
    expect([...en].filter(([, message]) => VIETNAMESE.test(message))).toEqual([]);
  });
});
