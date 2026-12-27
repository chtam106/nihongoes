'use client';

import { useMemo } from 'react';
import { SectionNav, type SectionNavItem } from '@/components/section-nav';
import type { Lesson } from '@/constants/courses/index.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type LessonSectionNavProps = {
  lesson: Lesson;
};

/** The section jump menu of a course lesson. */
export function LessonSectionNav({ lesson }: LessonSectionNavProps) {
  const { t } = useTranslation();
  const items = useMemo((): SectionNavItem[] => {
    return [
      {
        id: 'vocab',
        label: t('course.vocabulary')
      },
      ...(lesson.phrases && lesson.phrases.length > 0
        ? [
            {
              id: 'phrases',
              label: t('course.phrasesHeading')
            }
          ]
        : []),
      ...(lesson.grammar.length > 0
        ? [
            {
              id: 'grammar',
              label: t('course.grammar')
            }
          ]
        : []),
      ...(lesson.conversation && lesson.conversation.length > 0
        ? [
            {
              id: 'conversation',
              label: t('course.conversationHeading')
            }
          ]
        : []),
      {
        id: 'practice',
        label: t('course.practiceHeading')
      },
      ...(lesson.reference && lesson.reference.length > 0
        ? [
            {
              id: 'reference',
              label: t('course.referenceHeading')
            }
          ]
        : [])
    ];
  }, [lesson, t]);

  return <SectionNav items={items} />;
}
