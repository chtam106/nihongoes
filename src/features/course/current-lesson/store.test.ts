import { describe, expect, it } from 'vitest';
import { latestLessonPerKind, sanitizeCurrentLessonStore } from './store.ts';

const entry = {
  course: 'JLPT N5',
  lessonId: 'lesson-3',
  number: 3,
  title: 'Địa điểm',
  path: '/n5/lesson-3',
  at: 100
};

const kanjiEntry = {
  ...entry,
  course: 'Kanji N5',
  path: '/kanji-n5/unit-3'
};

describe('sanitizeCurrentLessonStore', () => {
  it('keeps valid entries and stamps the track key', () => {
    expect(
      sanitizeCurrentLessonStore({
        n5: entry,
        'kanji:n5': kanjiEntry
      })
    ).toEqual({
      n5: {
        ...entry,
        trackKey: 'n5'
      },
      'kanji:n5': {
        ...kanjiEntry,
        trackKey: 'kanji:n5'
      }
    });
  });

  it('drops bad keys and malformed entries', () => {
    expect(
      sanitizeCurrentLessonStore({
        'N 5': entry,
        'kanji:grade-1': entry,
        n4: {
          ...entry,
          number: '3'
        },
        n5: {
          ...entry,
          path: '//evil.example'
        },
        'kanji:n4': {
          ...entry,
          title: 5
        }
      })
    ).toEqual({});
  });

  it('reads names an older build kept as { vi }', () => {
    expect(
      sanitizeCurrentLessonStore({
        n5: {
          ...entry,
          course: { vi: entry.course },
          title: { vi: entry.title }
        }
      })
    ).toEqual({
      n5: {
        ...entry,
        trackKey: 'n5'
      }
    });
  });

  it('falls back to empty for non-objects', () => {
    expect(sanitizeCurrentLessonStore(null)).toEqual({});
    expect(sanitizeCurrentLessonStore([entry])).toEqual({});
  });
});

describe('latestLessonPerKind', () => {
  it('keeps the latest JLPT lesson and the latest kanji lesson, newest first', () => {
    const store = sanitizeCurrentLessonStore({
      n5: entry,
      n4: {
        ...entry,
        lessonId: 'lesson-27',
        path: '/n4/lesson-27',
        at: 300
      },
      'kanji:n5': {
        ...kanjiEntry,
        at: 200
      },
      'kanji:n4': {
        ...kanjiEntry,
        at: 400
      }
    });

    expect(latestLessonPerKind(store).map((item) => item.trackKey)).toEqual(['kanji:n4', 'n4']);
  });
});
