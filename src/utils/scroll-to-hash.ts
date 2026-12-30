/** The id in a hash, or the raw text when its `%` codes are broken (`#100%`), which would throw. */
function hashId(rawHash: string) {
  const id = rawHash.slice(1);

  try {
    return decodeURIComponent(id);
  } catch {
    return id;
  }
}

/** Scroll to a hash target, retrying until layout stabilizes (fonts, lazy content). */
export function scrollToHashTarget(rawHash: string) {
  if (!rawHash) {
    window.scrollTo({ top: 0 });
    return () => {};
  }

  const id = hashId(rawHash);
  let raf = 0;
  let frames = 0;
  let lastTop = Number.NaN;

  const scrollToHash = () => {
    frames += 1;
    const target = document.getElementById(id);

    if (target) {
      target.scrollIntoView({ block: 'start' });
      const top = Math.round(target.getBoundingClientRect().top);

      if (top === lastTop) {
        return;
      }

      lastTop = top;
    }

    if (frames < 60) {
      raf = requestAnimationFrame(scrollToHash);
    }
  };

  scrollToHash();

  return () => {
    cancelAnimationFrame(raf);
  };
}

/** Update the URL hash without adding a browser history entry, then scroll to it. */
export function replaceSectionHash(id: string) {
  const nextHash = `#${id}`;

  if (window.location.hash !== nextHash) {
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}${nextHash}`
    );
  }

  scrollToHashTarget(nextHash);
}
