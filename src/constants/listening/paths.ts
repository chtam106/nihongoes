/**
 * Light, client-safe facts about the listening exercises (luyện nghe): paths and the exercise ids of
 * each level. The exercises themselves are in `index.ts` (server side).
 */
export const LISTENING_PATH = '/listening';

export const LISTENING_LEVELS = ['n5'] as const;

export type ListeningLevel = (typeof LISTENING_LEVELS)[number];

/** Exercise ids of each level, in order (`index.test.ts` checks they match the exercises). */
export const LISTENING_IDS: Record<ListeningLevel, readonly string[]> = {
  n5: [
    'self-introduction',
    'class-notice',
    'shopping',
    'phone-call',
    'directions',
    'weekend-plans',
    'kyoto-trip',
    'umbrella-story',
    'store-announcement',
    'my-day',
    'restaurant',
    'at-the-doctor',
    'lost-bag',
    'birthday-present',
    'which-train',
    'running-late',
    'lost-cat-story',
    'weather-forecast',
    'jlpt-task',
    'jlpt-point',
    'jlpt-utterance',
    'jlpt-response'
  ]
};

export function isListeningLevel(value: string): value is ListeningLevel {
  return (LISTENING_LEVELS as readonly string[]).includes(value);
}

/** `JLPT N5` */
export function listeningLevelName(level: ListeningLevel): string {
  return `JLPT ${level.toUpperCase()}`;
}

export function listeningPath(level: ListeningLevel, id: string): string {
  return `${LISTENING_PATH}/${level}/${id}`;
}

/** Every exercise page, for the sitemap. */
export const LISTENING_SITEMAP_PATHS: readonly string[] = LISTENING_LEVELS.flatMap((level) =>
  LISTENING_IDS[level].map((id) => listeningPath(level, id))
);
