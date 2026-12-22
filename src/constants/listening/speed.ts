/** Playback speeds of the listening exercises, in the order the speed button steps through. */
export const LISTENING_SPEEDS = [0.75, 1, 1.25] as const;

export type ListeningSpeed = (typeof LISTENING_SPEEDS)[number];

export const DEFAULT_LISTENING_SPEED: ListeningSpeed = 1;

/** The speed after `speed`, back to the slowest after the fastest. */
export function nextListeningSpeed(speed: ListeningSpeed): ListeningSpeed {
  return LISTENING_SPEEDS[(LISTENING_SPEEDS.indexOf(speed) + 1) % LISTENING_SPEEDS.length];
}

/** `0.75x`, `1x`. */
export function formatListeningSpeed(speed: number): string {
  return `${speed}x`;
}
