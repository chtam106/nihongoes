/**
 * Light, client-safe facts about the listening exercises (luyện nghe): paths and the exercise ids of
 * each level. The exercises themselves are in `index.ts` (server side).
 */
export const LISTENING_PATH = '/listening';

export const LISTENING_LEVELS = ['n5'] as const;

export type ListeningLevel = (typeof LISTENING_LEVELS)[number];

/**
 * Exercise ids of each level, in the order the site shows and numbers them: by the course lesson
 * they come after (`afterLesson`), the JLPT question types last (`index.test.ts` checks it).
 */
export const LISTENING_IDS: Record<ListeningLevel, readonly string[]> = {
  n5: [
    'tokyo-weekend',
    'package-from-home',
    'karaoke-plan',
    'family-photo',
    'bus-stop-chat',
    'summer-plans',
    'post-office',
    'greengrocer',
    'garbage-day',
    'taxi-ride',
    'seasons-talk',
    'cooking-together',
    'at-the-doctor',
    'my-day',
    'store-announcement',
    'weather-forecast',
    'busy-morning',
    'new-neighbor',
    'dog-walk',
    'restaurant',
    'apartment-hunting',
    'directions',
    'which-train',
    'lost-cat-story',
    'phone-call',
    'new-office',
    'concert-ticket',
    'using-the-atm',
    'overtime-call',
    'part-time-job-message',
    'class-notice',
    'watching-baseball',
    'winter-holiday',
    'transfer-news',
    'shopping',
    'bicycle-rental',
    'hotel-booking',
    'school-festival',
    'moving-day',
    'old-watch-story',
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
