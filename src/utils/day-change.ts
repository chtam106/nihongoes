/** Tells when the day may have changed: at midnight, and when the reader comes back to the tab. */
export function subscribeDayChange(onChange: () => void) {
  let timer = 0;

  const waitForMidnight = () => {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    window.clearTimeout(timer);
    timer = window.setTimeout(check, midnight.getTime() - now.getTime() + 1000);
  };
  // A sleeping computer or a tab in the background can miss the timer.
  const check = () => {
    onChange();
    waitForMidnight();
  };

  waitForMidnight();
  document.addEventListener('visibilitychange', check);
  window.addEventListener('focus', check);

  return () => {
    window.clearTimeout(timer);
    document.removeEventListener('visibilitychange', check);
    window.removeEventListener('focus', check);
  };
}
