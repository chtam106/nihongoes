import { describe, expect, it } from 'vitest';
import type { Bilingual } from '@/i18n/bilingual.ts';
import { SITEMAP_PATHS } from '@/constants/routes.ts';
import {
  grammarLinksIn,
  parseGrammarLinkTarget,
  resolveGrammarLinks,
  splitGrammarLinks
} from '@/utils/grammar-links.ts';
import { n4Course } from './n4/index.ts';
import { n5Course } from './n5/index.ts';
import { grammarLinkHref } from './grammar-links.ts';
import type { GrammarPoint } from './types.ts';

const courses = {
  n5: n5Course,
  n4: n4Course
};

type Explanation = { where: string; text: Bilingual };

function explanations(): Explanation[] {
  return Object.values(courses).flatMap((course) =>
    course.lessons.flatMap((lesson) =>
      lesson.grammar.flatMap((point: GrammarPoint<Bilingual>) => [
        {
          where: `${course.level} ${lesson.number} ${point.pattern}`,
          text: point.explanation
        },
        ...(point.answers?.explanation
          ? [
              {
                where: `${course.level} ${lesson.number} ${point.pattern} (answers)`,
                text: point.answers.explanation
              }
            ]
          : [])
      ])
    )
  );
}

describe('grammar links', () => {
  it('splits resolved links from plain text', () => {
    expect(splitGrammarLinks('khác với [から](/n5/lesson-9#grammar-2) ở chỗ')).toEqual([
      { text: 'khác với ' },
      {
        text: 'から',
        href: '/n5/lesson-9#grammar-2'
      },
      { text: ' ở chỗ' }
    ]);
    expect(splitGrammarLinks('[から](n5-9: nope)')).toEqual([{ text: 'から' }]);
  });

  it('reads a target with its level, lesson and pattern', () => {
    expect(parseGrammarLinkTarget('n4-28: V ながら')).toEqual({
      level: 'n4',
      lessonNumber: 28,
      pattern: 'V ながら'
    });
    expect(parseGrammarLinkTarget('bài 9')).toBeUndefined();
  });

  it('points every link at a page of the site or a grammar point that exists once in its lesson', () => {
    const broken: string[] = [];

    for (const { where, text } of explanations()) {
      for (const language of ['vi', 'en'] as const) {
        for (const { label, target } of grammarLinksIn(text[language])) {
          // A page of the site (`/guides/verb-forms#groups`) rather than a grammar point.
          if (target.startsWith('/')) {
            if (!SITEMAP_PATHS.includes(target.split('#')[0])) {
              broken.push(`${where} [${language}]: [${label}](${target})`);
            }

            continue;
          }

          const parsed = parseGrammarLinkTarget(target);
          const lesson =
            parsed &&
            courses[parsed.level as keyof typeof courses]?.lessons.find(
              (item) => item.number === parsed.lessonNumber
            );
          const matches =
            lesson?.grammar.filter((point) => point.pattern === parsed?.pattern) ?? [];

          if (!parsed || !grammarLinkHref(courses, parsed) || matches.length !== 1) {
            broken.push(`${where} [${language}]: [${label}](${target})`);
          }
        }
      }
    }

    expect(broken).toEqual([]);
  });

  // The English is rewritten after the Vietnamese settles, so it may still lack a link the
  // Vietnamese has; it may never link to a point the Vietnamese does not.
  it('links the English only to points the Vietnamese links to', () => {
    const differ = explanations()
      .filter(({ text }) => {
        const targets = new Set(grammarLinksIn(text.vi).map((link) => link.target));

        return grammarLinksIn(text.en).some((link) => !targets.has(link.target));
      })
      .map(({ where }) => where);

    expect(differ).toEqual([]);
  });

  // A grammar point is a link and a word is named bare, so no explanation names a lesson by
  // its number (per the user's choice). The English gets the same rule after its own pass.
  it('names no lesson by its number in a Vietnamese explanation', () => {
    const numbered = explanations()
      .filter(({ text }) => /\b[Bb]ài \d+/u.test(text.vi))
      .map(({ where, text }) => `${where}: ${text.vi.match(/.{0,30}[Bb]ài \d+.{0,10}/u)?.[0]}`);

    expect(numbered).toEqual([]);
  });

  it('turns a target into the path of the point on its lesson page', () => {
    const lesson = n5Course.lessons[8];
    const pattern = lesson.grammar[0].pattern;
    const text = resolveGrammarLinks(`x [y](n5-9: ${pattern})`, (target) =>
      grammarLinkHref(courses, target)
    );

    expect(text).toBe('x [y](/n5/lesson-9#grammar-1)');
  });
});
