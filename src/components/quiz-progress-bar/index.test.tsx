import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { QuizProgressBar } from './index.tsx';

describe('QuizProgressBar', () => {
  it('drops the gaps on a long quiz, where they would leave no room for the segments', () => {
    const { rerender } = render(
      <QuizProgressBar total={81} current={0} results={[]} label="81 questions" />
    );
    expect(getComputedStyle(screen.getByRole('progressbar')).gap).toBe('2px');

    rerender(<QuizProgressBar total={260} current={0} results={[]} label="260 questions" />);
    expect(getComputedStyle(screen.getByRole('progressbar')).gap).toBe('0px');
  });
});
