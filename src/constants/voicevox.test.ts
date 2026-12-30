import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import {
  cardVoice,
  clipVoices,
  conversationVoices,
  KANJI_VOICE,
  miniDialogueVoices,
  READING_VOICE,
  SENTENCE_VOICE,
  voicevoxAudioPath,
  WORD_VOICE
} from '@/constants/voicevox.ts';
import type { CourseLevel, DialogueSpeaker } from '@/types/course.ts';

const LEVELS: CourseLevel[] = ['n5', 'n4'];
const WOMAN = 'ja-JP-Neural2-B';
const SECOND_MAN = 'ja-JP-Chirp3-HD-Charon';

describe('miniDialogueVoices', () => {
  const man: DialogueSpeaker = {
    name: 'ミラー',
    gender: 'male'
  };
  const woman: DialogueSpeaker = {
    name: '佐藤',
    gender: 'female'
  };

  it('follows the gender of the speakers, whoever speaks first', () => {
    expect(miniDialogueVoices([{ speaker: man }, { speaker: woman }])).toEqual([
      SENTENCE_VOICE,
      WOMAN
    ]);
    expect(miniDialogueVoices([{ speaker: woman }, { speaker: man }, { speaker: woman }])).toEqual([
      WOMAN,
      SENTENCE_VOICE,
      WOMAN
    ]);
  });

  it('gives two speakers of one gender different voices', () => {
    expect(
      miniDialogueVoices([
        { speaker: man },
        {
          speaker: {
            name: '駅員',
            gender: 'male'
          }
        }
      ])
    ).toEqual([SENTENCE_VOICE, SECOND_MAN]);
  });

  it('has at least two named speakers in every mini dialogue of the courses', () => {
    const wrong = LEVELS.flatMap((level) =>
      getCourse(level, 'vi').lessons.flatMap((lesson) =>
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
  it('gives the first man the sentence voice, whoever speaks first', () => {
    const voices = conversationVoices(
      [
        {
          id: 'a',
          name: 'A',
          gender: 'male'
        },
        {
          id: 'b',
          name: 'B',
          gender: 'female'
        },
        {
          id: 'c',
          name: 'C',
          gender: 'male'
        }
      ],
      [{ speakerId: 'b' }, { speakerId: 'a' }, { speakerId: 'c' }]
    );

    expect([voices.get('b'), voices.get('a'), voices.get('c')]).toEqual([
      WOMAN,
      SENTENCE_VOICE,
      SECOND_MAN
    ]);
  });

  it('has a voice of its own for every speaker of a scene', () => {
    const shared = LEVELS.flatMap((level) =>
      getCourse(level, 'vi').lessons.flatMap((lesson) =>
        (lesson.conversation ?? [])
          .filter(({ speakers, lines }) => {
            const voices = [...conversationVoices(speakers, lines).values()];

            return new Set(voices).size < voices.length;
          })
          .map(({ id }) => `${level}:${id}`)
      )
    );

    expect(shared).toEqual([]);
  });
});

describe('clipVoices', () => {
  it('tries only the Google clip of a Google voice', () => {
    expect(clipVoices(WOMAN)).toEqual([WOMAN]);
    expect(clipVoices(SECOND_MAN)).toEqual([SECOND_MAN]);
    expect(clipVoices(SENTENCE_VOICE)).toEqual([SENTENCE_VOICE]);
  });

  it('falls back from a VOICEVOX voice to the reading voice, trying no clip twice', () => {
    expect(clipVoices(14)).toEqual([14, READING_VOICE]);
    expect(clipVoices(READING_VOICE)).toEqual([READING_VOICE]);
  });
});

describe('cardVoice', () => {
  it('reads words, phrases, kanji and grammar in the Google voice, the rest in the reading voice', () => {
    expect(
      cardVoice({
        id: 'n5:1:私',
        type: 'vocab'
      })
    ).toBe(WORD_VOICE);
    expect(
      cardVoice({
        id: 'n5:1:どうぞ',
        type: 'phrase'
      })
    ).toBe(WORD_VOICE);
    expect(
      cardVoice({
        id: 'g',
        type: 'grammar',
        grammar: { level: 'n5' }
      })
    ).toBe(WORD_VOICE);
    expect(
      cardVoice({
        id: 'g',
        type: 'grammar',
        grammar: { level: 'n4' }
      })
    ).toBe(WORD_VOICE);
    expect(
      cardVoice({
        id: 'kanji:一',
        type: 'kanji'
      })
    ).toBe(KANJI_VOICE);
    expect(
      cardVoice({
        id: 'kanji:word:一つ:ひとつ',
        type: 'vocab'
      })
    ).toBe(KANJI_VOICE);
    expect(
      cardVoice({
        id: 'kana:h:あ',
        type: 'kana'
      })
    ).toBe(READING_VOICE);
    expect(voicevoxAudioPath('ねこ', WORD_VOICE)).toMatch(/^ja-JP-Neural2-C\/\w+\.m4a$/);
  });
});

describe('clip names', () => {
  const name = (text: string) => voicevoxAudioPath(text, WORD_VOICE);

  it('tell apart words that share only the writing or only the reading', () => {
    expect(name('{降|お}ります')).not.toBe(name('{降|ふ}ります'));
    expect(name('{雨|あめ}')).not.toBe(name('{飴|あめ}'));
  });

  it('are the same however the furigana is split, and with learner spaces', () => {
    expect(name('{降|お}ります')).toBe(name('{降ります|おります}'));
    expect(name('{私|わたし}は {学|がく}{生|せい}です。')).toBe(
      name('{私|わたし}は{学生|がくせい}です。')
    );
  });

  it('do not change for a text with no furigana', () => {
    expect(name('ねこ')).toBe(name('{ねこ|ねこ}'));
  });
});
