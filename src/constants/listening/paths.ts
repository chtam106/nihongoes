/**
 * Light, client-safe facts about the listening exercises (luyện nghe): paths and the exercise ids of
 * each level. The exercises themselves are in `index.ts` (server side).
 */
export const LISTENING_PATH = '/listening';

export const LISTENING_LEVELS = ['n5'] as const;

export type ListeningLevel = (typeof LISTENING_LEVELS)[number];

/**
 * Exercise ids of each level, in the order the site shows and numbers them: exercises of one kind
 * stand together, the JLPT question types last (`index.test.ts` checks it).
 */
export const LISTENING_IDS: Record<ListeningLevel, readonly string[]> = {
  n5: [
    'self-introduction',
    'my-day',
    'new-office',
    'new-neighbor',
    'garbage-day',
    'busy-morning',
    'dog-walk',
    'cooking-together',
    'seasons-talk',
    'concert-ticket',
    'watching-baseball',
    'winter-holiday',
    'transfer-news',
    'shopping',
    'greengrocer',
    'restaurant',
    'hair-salon',
    'post-office',
    'using-the-atm',
    'at-the-doctor',
    'taxi-ride',
    'apartment-hunting',
    'school-festival',
    'moving-day',
    'phone-call',
    'overtime-call',
    'hotel-booking',
    'directions',
    'which-train',
    'class-notice',
    'store-announcement',
    'weather-forecast',
    'old-watch-story',
    'lost-cat-story',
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
