import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { GrammarPointCard } from '@/components/grammar-point-card';
import { getCourse } from '@/constants/courses/index.ts';
import type { GrammarPoint } from '@/types/course.ts';
import { messagesIn } from '@/i18n/messages/index.ts';

describe('GrammarPointCard', () => {
  // The examples are read from their furigana markup, which must not reach the page.
  it('never shows the furigana markup of its examples', () => {
    const examplesOf = ({ examples, answers }: GrammarPoint) => [
      ...examples,
      ...(answers?.examples ?? [])
    ];
    const point = getCourse('n5', 'vi')
      .lessons.flatMap(({ grammar }) => grammar)
      .find((one) => examplesOf(one).some(({ dialogueGroup }) => dialogueGroup))!;
    const { container } = render(
      <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
        <GrammarPointCard point={point} />
      </NextIntlClientProvider>
    );

    expect(container.textContent).toContain(examplesOf(point)[0].meaning);
    expect(container.textContent).not.toMatch(/[{}|]/);
  });
});
