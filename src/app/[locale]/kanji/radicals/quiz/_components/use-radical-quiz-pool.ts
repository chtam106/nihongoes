import { usePersistentState } from '@/utils/use-persistent-state.ts';
import {
  DEFAULT_RADICAL_QUIZ_POOL,
  RADICAL_QUIZ_POOL_STORAGE_KEY,
  sanitizeRadicalQuizPool
} from './radical-quiz-pool.ts';

export function useRadicalQuizPool() {
  return usePersistentState(
    RADICAL_QUIZ_POOL_STORAGE_KEY,
    DEFAULT_RADICAL_QUIZ_POOL,
    sanitizeRadicalQuizPool
  );
}
