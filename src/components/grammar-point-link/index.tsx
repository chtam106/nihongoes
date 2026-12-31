'use client';

import { lazy, Suspense, useState, type MouseEvent, type ReactNode } from 'react';
import { Link, type LinkProps } from '@mui/material';
import { AppLink } from '@/components/app-link';
import type { GrammarFlashcardData } from '@/constants/flashcards/card-item.ts';
import { loadCourseCards } from '@/features/flashcards/use-course-cards.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { findGrammarPoint } from './find-point.ts';

// The modal shows a grammar point card, whose explanation holds links like this one: loaded on
// the first click, which also keeps it out of the page's own code.
const GrammarDetailsDialog = lazy(() =>
  import('@/components/grammar-details-dialog').then((module) => ({
    default: module.GrammarDetailsDialog
  }))
);

type GrammarPointLinkProps = {
  /** The point's place on its lesson page, `/n5/lesson-9#grammar-2`. */
  href: string;
  children: ReactNode;
} & Omit<LinkProps, 'href' | 'onClick' | 'children'>;

/** A click with a modifier or another button keeps the browser's own behavior (new tab...). */
function isPlainClick(event: MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/**
 * A mention of a grammar point. A click opens the whole point in a modal, as a grammar flashcard
 * does, so the learner stays on the page they were reading (per the user's choice); the modal
 * links to the point on its lesson page. The address stays on the link for a click with Ctrl or
 * Cmd, for search engines and for a page that has no script yet.
 */
export function GrammarPointLink({ href, children, ...linkProps }: GrammarPointLinkProps) {
  const locale = usePageLocale();
  const [grammar, setGrammar] = useState<GrammarFlashcardData | null>(null);
  const [open, setOpen] = useState(false);
  // Takes the grammar of every lesson, once per visit, as soon as the learner points at a link.
  const load = () => loadCourseCards(locale, 'grammar');

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainClick(event)) {
      return;
    }

    // The address with the page's language, read now: the event is gone once the data is here.
    const address = event.currentTarget.href;

    event.preventDefault();
    load()
      .then((lessons) => {
        const found = findGrammarPoint(lessons, href);

        if (!found) {
          window.location.assign(address);
          return;
        }

        setGrammar(found);
        setOpen(true);
      })
      .catch(() => window.location.assign(address));
  };

  return (
    <>
      <Link
        component={AppLink}
        to={href}
        onClick={handleClick}
        onPointerEnter={() => void load().catch(() => {})}
        onFocus={() => void load().catch(() => {})}
        {...linkProps}
      >
        {children}
      </Link>
      {grammar && (
        <Suspense fallback={null}>
          <GrammarDetailsDialog grammar={grammar} open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
