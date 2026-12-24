import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import { conversationVoices, miniDialogueVoices, READING_VOICE } from '@/constants/voicevox.ts';
import type { CourseLevel, DialogueSpeaker } from '@/types/course.ts';

const LEVELS: CourseLevel[] = ['n5', 'n4'];

describe('miniDialogueVoices', () => {
  const man: DialogueSpeaker = { name: 'ミラー', gender: 'male' };
  const woman: DialogueSpeaker = { name: '佐藤', gender: 'female' };

  it('follows the gender of the speakers, whoever speaks first', () => {
    expect(miniDialogueVoices([{ speaker: man }, { speaker: woman }])).toEqual([READING_VOICE, 14]);
    expect(miniDialogueVoices([{ speaker: woman }, { speaker: man }, { speaker: woman }])).toEqual([
      14,
      READING_VOICE,
      14
    ]);
  });

  it('gives two speakers of one gender different voices', () => {
    expect(
      miniDialogueVoices([{ speaker: man }, { speaker: { name: '駅員', gender: 'male' } }])
    ).toEqual([READING_VOICE, 11]);
  });

  it('has at least two named speakers in every mini dialogue of the courses', () => {
    const wrong = LEVELS.flatMap((level) =>
      getCourse(level).lessons.flatMap((lesson) =>
        lesson.grammar.flatMap((point) =>
          [point.examples, point.answers?.examples ?? []].flatMap((examples) =>
            [...new Set(examples.flatMap(({ dialogueGroup }) => dialogueGroup ?? []))]
              .filter((group) => {
                const lines = examples.filter(({ dialogueGroup }) => dialogueGroup === group);

                return (
                  lines.some(({ speaker }) => !speaker?.name) ||
                  new Set(lines.map(({ speaker }) => speaker?.name)).size < 2
                );
              })
              .map((group) => `${level}:${lesson.number} ${group}`)
          )
        )
      )
    );

    expect(wrong).toEqual([]);
  });
});

describe('conversationVoices', () => {
  it('gives the first man the reading voice, whoever speaks first', () => {
    const voices = conversationVoices(
      [
        { id: 'a', name: 'A', gender: 'male' },
        { id: 'b', name: 'B', gender: 'female' },
        { id: 'c', name: 'C', gender: 'male' }
      ],
      [{ speakerId: 'b' }, { speakerId: 'a' }, { speakerId: 'c' }]
    );

    expect([voices.get('b'), voices.get('a'), voices.get('c')]).toEqual([14, READING_VOICE, 11]);
  });
});
