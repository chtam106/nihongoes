import { describe, expect, it } from 'vitest';
import {
  getAlphabetItems,
  getExerciseRowScopeOptionsForOverview,
  resolveExerciseScope,
  type ExerciseOverviewScope,
  type ExerciseRowScope
} from './alphabet-charts.ts';

function asked(overview: ExerciseOverviewScope, from: ExerciseRowScope, to: ExerciseRowScope | '') {
  const options = getExerciseRowScopeOptionsForOverview(overview, (key) => key);

  return getAlphabetItems('hiragana', resolveExerciseScope(overview, from, to, options)).length;
}

describe('resolveExerciseScope', () => {
  it('asks every row listed between the two, voiced and yōon rows included', () => {
    expect(asked('all', 'row-1', 'row-1')).toBe(5);
    expect(asked('all', 'row-1', 'row-1-dakuten')).toBe(10);
    expect(asked('all', 'row-0', '')).toBe(getAlphabetItems('hiragana', 'all').length);
    expect(asked('yoon', 'yoon-row-0', '')).toBe(getAlphabetItems('hiragana', 'yoon').length);
    expect(asked('seion', 'row-0', 'row-1')).toBe(10);
  });
});
