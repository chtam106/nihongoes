/** Seconds as a player clock: `0:07`, `12:30`. */
export function formatClock(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));

  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
