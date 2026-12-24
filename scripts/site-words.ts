/** What the site reads in a Google voice: course vocab, useful phrases, kanji, grammar flashcards. */
import { getCourse, isCourseLevel } from '@/constants/courses';
import { GOOGLE_GRAMMAR_LEVELS, KANJI_VOICE, WORD_VOICE } from '@/constants/voicevox';
import { kanjiTracks } from '@/constants/kanji/tracks';
import { engineWord, isKanaText, sentenceReading, wordReading } from '@/utils/spoken-reading';
import { parseRubyText, vocabKana } from '@/utils/ruby-text';
import { phraseSsml, wordYomigana, yomiganaSsml } from '@/utils/yomigana';
import type { VocabItem } from '@/types/course';

export type SiteWord = {
  id: string;
  /** As written, in kanji. */
  text: string;
  /** In kana, from its furigana. */
  reading: string;
  /** What the site passes to `speakJapanese`: names the file. */
  siteText: string;
  /** What Google is sent. */
  ssml: string;
};

function courseWord(id: string, item: VocabItem): SiteWord {
  const { text } = engineWord(item);
  const reading = wordReading(item);

  return {
    id,
    text,
    reading,
    siteText: item.speech ?? vocabKana(item),
    ssml: yomiganaSsml(text, wordYomigana(reading))
  };
}

const kanjiWord = (id: string, text: string, reading: string): SiteWord => ({
  id,
  text,
  reading,
  siteText: reading,
  ssml: yomiganaSsml(text, wordYomigana(reading))
});

/** The Google voice of a level's words. */
export const siteWordsVoice = (level: string): typeof WORD_VOICE =>
  level.startsWith('kanji:') ? KANJI_VOICE : WORD_VOICE;

/** `level`: n5, n4 or a kanji track (`kanji:grade-1`). */
export function collectSiteWords(
  level: string,
  from = 1,
  to = Number.MAX_SAFE_INTEGER
): SiteWord[] {
  const inRange = (lesson: { number: number }) => lesson.number >= from && lesson.number <= to;

  if (isCourseLevel(level)) {
    return getCourse(level)
      .lessons.filter(inRange)
      .flatMap((lesson) => [
        ...lesson.vocab.map((item, index) => courseWord(`${lesson.number}:${index}`, item)),
        ...(lesson.phrases ?? []).map((item, index) => {
          const phrase = courseWord(`${lesson.number}:p${index}`, item);

          // One with its own `speech` or `reading` is read from that, not from its furigana.
          return item.speech || item.reading ? phrase : { ...phrase, ssml: phraseSsml(item.word) };
        }),
        ...(GOOGLE_GRAMMAR_LEVELS.includes(level) ? lesson.grammar : []).flatMap(
          (point, pointIndex) =>
            (point.flashcardSentences ?? []).map(({ ja }, index) => {
              const { text } = parseRubyText(ja);

              return {
                id: `${lesson.number}:g${pointIndex}.${index}`,
                text,
                reading: sentenceReading(ja),
                siteText: text,
                ssml: phraseSsml(ja)
              };
            })
        )
      ]);
  }

  const track = kanjiTracks.find(({ slug }) => `kanji:${slug}` === level);

  if (!track) {
    throw new Error(`Unknown level "${level}"`);
  }

  return track.lessons.filter(inRange).flatMap((lesson) =>
    lesson.kanji.flatMap((entry) => {
      const id = `${lesson.number}:${entry.char}`;
      // The flashcard reads the first of these, the writing page the second.
      const readings = [
        (entry.kunyomi[0] ?? entry.onyomi[0] ?? entry.char).replace(/\./g, ''),
        (entry.onyomi[0] ?? entry.kunyomi[0] ?? entry.char).replace('.', '')
      ];

      return [
        ...[...new Set(readings)].map((reading) => kanjiWord(`${id}:${reading}`, reading, reading)),
        ...entry.examples.map((example) => {
          const text = example.parts.map((part) => part.text).join('');
          const reading = example.parts.map((part) => part.reading).join('');

          return kanjiWord(`${id}:${text}`, text, reading);
        })
      ];
    })
  );
}

/** False when the furigana leaves a digit or a Latin letter, so Google cannot be told the reading. */
export const hasKanaReading = (word: SiteWord) => isKanaText(word.reading);
