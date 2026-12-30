import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { QUIZ_ADVANCE_DELAY_MS } from '@/constants/quiz.ts';
import { messagesIn } from '@/i18n/messages/index.ts';
import { VerbPracticePage } from './page.tsx';
import { createVerbPracticeGroups } from './verbs.ts';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn()
  }),
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
  permanentRedirect: vi.fn()
}));

const [group] = createVerbPracticeGroups('vi');
// Two verbs of one group: two questions, then the result.
const groups = [
  {
    ...group,
    verbs: group.verbs.slice(0, 2)
  }
];
const ANSWERS = ['会って', '待って'];

const page = (
  <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
    <VerbPracticePage mode="te" groups={groups} />
  </NextIntlClientProvider>
);

const plain = (element: Element) => {
  const copy = element.cloneNode(true) as Element;
  copy.querySelectorAll('rt').forEach((rt) => rt.remove());
  return copy.textContent ?? '';
};
const choices = () => within(screen.getByRole('group')).getAllByRole('button');
const rightChoice = () => choices().find((choice) => ANSWERS.includes(plain(choice)))!;
const status = () => screen.getByRole('status').textContent;
const advance = () => act(() => vi.advanceTimersByTime(QUIZ_ADVANCE_DELAY_MS));

describe('VerbPracticePage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('draws the heading and the guide on the server, the shuffled quiz in the browser', () => {
    const html = renderToString(page);

    expect(html).toContain('Luyện thể <span lang="ja">て</span>');
    expect(html).toContain('Nhóm 1');
    expect(html).not.toContain('role="group"');
  });

  it('takes a keyboard learner to the next question, then to the result', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    // jsdom forgets that the focus came from the keyboard as soon as Enter becomes a click.
    const matches = Element.prototype.matches;
    vi.spyOn(Element.prototype, 'matches').mockImplementation(function (this: Element, selector) {
      return selector === ':focus-visible'
        ? this === document.activeElement
        : matches.call(this, selector);
    });
    render(page);

    for (let question = 0; question < 2; question += 1) {
      act(() => rightChoice().focus());
      await user.keyboard('{Enter}');
      expect(status()).toBe('Đúng');
      advance();

      if (question === 0) {
        expect(choices()[0]).toHaveFocus();
        expect(status()).toContain('Câu 2 / 2');
      }
    }

    expect(screen.getByRole('group', { name: 'Kết quả' })).toHaveFocus();
  });

  it('leaves the focus alone after a click', () => {
    render(page);
    fireEvent.click(rightChoice(), { detail: 1 });
    advance();

    expect(status()).toContain('Câu 2 / 2');
    expect(document.body).toHaveFocus();
  });

  it('says which choice was wrong', () => {
    render(page);
    const wrong = choices().find((choice) => choice !== rightChoice())!;
    fireEvent.click(wrong, { detail: 1 });

    expect(status()).toBe(`${plain(wrong)}: Chưa đúng, thử lại`);
  });
});
