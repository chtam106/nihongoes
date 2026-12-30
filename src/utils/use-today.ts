import { useSyncExternalStore } from 'react';
import { dayNumber } from '@/constants/flashcards/srs.ts';
import { subscribeDayChange } from '@/utils/day-change.ts';

/** Today as a day number. A page left open draws again when the day changes. */
export function useToday() {
  // Without the arrow React would pass nothing, but `dayNumber` takes a date.
  return useSyncExternalStore(
    subscribeDayChange,
    () => dayNumber(),
    () => dayNumber()
  );
}
