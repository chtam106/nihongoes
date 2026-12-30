import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MockChoice, MockChoiceGroup } from '@/components/mock-choice';

function Question() {
  const [picked, setPicked] = useState<number>();

  return (
    <MockChoiceGroup label="1" onSelect={setPicked}>
      {[0, 1, 2].map((index) => (
        <MockChoice
          key={index}
          number={index + 1}
          selected={picked === index}
          tabStop={index === (picked ?? 0)}
          onSelect={() => setPicked(index)}
        />
      ))}
    </MockChoiceGroup>
  );
}

const radios = () => screen.getAllByRole('radio');
const picked = () => radios().map((radio) => radio.getAttribute('aria-checked') === 'true');
const tabStops = () => radios().map((radio) => radio.tabIndex === 0);

describe('MockChoiceGroup', () => {
  it('is one Tab stop: the first choice, then the picked one', () => {
    render(<Question />);
    expect(tabStops()).toEqual([true, false, false]);
    expect(picked()).toEqual([false, false, false]);

    fireEvent.click(radios()[2]);
    expect(tabStops()).toEqual([false, false, true]);
  });

  it('moves and picks with the arrow keys, around the ends', () => {
    render(<Question />);
    radios()[0].focus();

    fireEvent.keyDown(radios()[0], { key: 'ArrowDown' });
    expect(radios()[1]).toHaveFocus();
    expect(picked()).toEqual([false, true, false]);

    fireEvent.keyDown(radios()[1], { key: 'ArrowLeft' });
    fireEvent.keyDown(radios()[0], { key: 'ArrowUp' });
    expect(radios()[2]).toHaveFocus();
    expect(picked()).toEqual([false, false, true]);

    fireEvent.keyDown(radios()[2], { key: 'ArrowRight' });
    expect(picked()).toEqual([true, false, false]);
  });

  it('leaves the browser its own shortcuts', () => {
    render(<Question />);
    fireEvent.keyDown(radios()[0], {
      key: 'ArrowRight',
      altKey: true
    });
    expect(picked()).toEqual([false, false, false]);
  });

  it('has no radios for the worked example', () => {
    render(
      <MockChoiceGroup label="れい">
        <MockChoice number={1} selected readOnly />
      </MockChoiceGroup>
    );
    expect(screen.queryByRole('radiogroup')).toBeNull();
    expect(screen.queryByRole('radio')).toBeNull();
  });
});
