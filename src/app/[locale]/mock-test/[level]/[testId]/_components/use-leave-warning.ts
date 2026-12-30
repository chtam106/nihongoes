import { useEffect, useRef } from 'react';

/** Marks the extra history entry a test sits on, so Back can be asked about before it leaves. */
const GUARD_KEY = 'mockTestGuard';

function onGuardEntry() {
  return Boolean((window.history.state as Record<string, unknown> | null)?.[GUARD_KEY]);
}

/** The page a click on a link opens in this tab, or `null` when it opens none. */
function linkClicked(event: MouseEvent) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    !(event.target instanceof Element)
  ) {
    return null;
  }

  const link = event.target.closest<HTMLAnchorElement>('a[href]');

  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) {
    return null;
  }

  const samePage =
    link.origin === window.location.origin &&
    link.pathname === window.location.pathname &&
    link.search === window.location.search;

  return samePage ? null : link;
}

/**
 * Leaving a test loses its answers, so ask first: the browser asks on a reload or a closed tab,
 * this hook on a link of the site and on Back, which never unload the page.
 */
export function useLeaveWarning(active: boolean, message: string) {
  const activeRef = useRef(active);
  const messageRef = useRef(message);

  useEffect(() => {
    activeRef.current = active;
    messageRef.current = message;
  }, [active, message]);

  useEffect(() => {
    const path = window.location.pathname;
    // The learner already said yes: the browser must not ask a second time.
    let leaving = false;

    // Back from this extra entry stays on the page, which leaves time to ask.
    if (!onGuardEntry()) {
      window.history.pushState({ [GUARD_KEY]: true }, '', window.location.href);
    }

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (activeRef.current && !leaving) {
        event.preventDefault();
      }
    };

    const onClick = (event: MouseEvent) => {
      if (!activeRef.current || !linkClicked(event)) {
        return;
      }

      if (window.confirm(messageRef.current)) {
        leaving = true;
        return;
      }

      event.preventDefault();
      event.stopPropagation();
    };

    const onPopState = () => {
      if (window.location.pathname !== path || onGuardEntry()) {
        return;
      }

      if (!activeRef.current || window.confirm(messageRef.current)) {
        leaving = true;
        window.history.back();
        return;
      }

      window.history.forward();
    };

    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);
}
