/**
 * What the site reads in a Google voice: course vocab, useful phrases, reference words, kanji and
 * grammar flashcards (`collectSiteWords`), example sentences and dialogues (`collectSiteSentences`).
 */
import { getCourse, isCourseLevel } from '@/constants/courses';
import {
  conversationVoices,
  GOOGLE_GRAMMAR_LEVELS,
  KANJI_VOICE,
  miniDialogueVoices,
  SENTENCE_VOICE,
  WORD_VOICE,
  type GoogleVoice
} from '@/constants/voicevox';
import { collectKanjiN4Speech } from '@/features/kanji-n4/spoken-texts';
import { collectKanjiN5Speech } from '@/features/kanji-n5/spoken-texts';
import { kanjiTracksIn } from '@/constants/kanji/tracks';
import { engineWord, isKanaText, sentenceReading, wordReading } from '@/utils/spoken-reading';
import { spokenJapanese } from '@/utils/japanese-display';
import { rubyPlain, vocabKana, type RubyText } from '@/utils/ruby-text';
import { phraseSsml, wordYomigana, yomiganaSsml } from '@/utils/yomigana';
import type { GrammarExample, ReferenceBlock, VocabItem } from '@/types/course';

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
  voice: GoogleVoice;
};

/** A sentence with furigana, read by `voice`. */
function sentence(id: string, ja: RubyText, voice: GoogleVoice): SiteWord {
  return {
    id,
    text: spokenJapanese(rubyPlain(ja)),
    reading: sentenceReading(ja),
    siteText: rubyPlain(ja),
    ssml: phraseSsml(ja),
    voice
  };
}

function courseWord(id: string, item: VocabItem): SiteWord {
  const { text } = engineWord(item);
  const reading = wordReading(item);

  return {
    id,
    text,
    reading,
    siteText: item.speech ?? vocabKana(item),
    ssml: yomiganaSsml(text, wordYomigana(reading)),
    voice: WORD_VOICE
  };
}

const kanjiWord = (id: string, text: string, reading: string): SiteWord => ({
  id,
  text,
  reading,
  siteText: reading,
  ssml: yomiganaSsml(text, wordYomigana(reading)),
  voice: KANJI_VOICE
});

/** What a reference block reads aloud: its words, the phrases of a list, the cells of a table. */
function referenceWords(id: string, block: ReferenceBlock): SiteWord[] {
  const phrase = (key: string, ja: RubyText, speech?: string): SiteWord => ({
    id: `${id}.${key}`,
    text: spokenJapanese(rubyPlain(ja)),
    reading: speech ?? spokenJapanese(sentenceReading(ja)),
    siteText: speech ?? rubyPlain(ja),
    ssml: speech
      ? yomiganaSsml(spokenJapanese(rubyPlain(ja)), wordYomigana(speech))
      : phraseSsml(ja),
    voice: WORD_VOICE
  });

  if (block.kind === 'vocab') {
    return block.items.map((item, index) => courseWord(`${id}.${index}`, item));
  }

  if (block.kind === 'list') {
    return block.rows.flatMap((row, index) =>
      row.ja && !row.number ? [phrase(String(index), row.ja)] : []
    );
  }

  if (block.kind === 'table') {
    return block.rows.flatMap((row, rowIndex) =>
      [row.country, row.person, ...row.languages].map((cell, index) =>
        phrase(`${rowIndex}.${index}`, cell.ja, cell.speech)
      )
    );
  }

  return [];
}

/** `level`: n5, n4, `kanji-n5` / `kanji-n4` (their units) or a kanji track (`kanji:grade-1`). */
export function collectSiteWords(
  level: string,
  from = 1,
  to = Number.MAX_SAFE_INTEGER
): SiteWord[] {
  const inRange = (lesson: { number: number }) => lesson.number >= from && lesson.number <= to;

  if (isCourseLevel(level)) {
    return getCourse(level, 'vi')
      .lessons.filter(inRange)
      .flatMap((lesson) => [
        ...lesson.vocab.map((item, index) => courseWord(`${lesson.number}:${index}`, item)),
        ...(lesson.phrases ?? []).map((item, index) => {
          const phrase = courseWord(`${lesson.number}:p${index}`, item);

          // One with its own `speech` or `reading` is read from that, not from its furigana.
          return item.speech || item.reading
            ? phrase
            : {
                ...phrase,
                ssml: phraseSsml(item.word)
              };
        }),
        ...(lesson.reference ?? []).flatMap((block, index) =>
          referenceWords(`${lesson.number}:r${index}`, block)
        ),
        ...(GOOGLE_GRAMMAR_LEVELS.includes(level) ? lesson.grammar : []).flatMap(
          (point, pointIndex) =>
            (point.flashcardSentences ?? []).map(({ ja }, index) =>
              sentence(`${lesson.number}:g${pointIndex}.${index}`, ja, WORD_VOICE)
            )
        )
      ]);
  }

  if (level === 'kanji-n5' || level === 'kanji-n4') {
    const collect = level === 'kanji-n5' ? collectKanjiN5Speech : collectKanjiN4Speech;

    return collect(from, to).words.map(({ id, ja, siteText }) => {
      const text = spokenJapanese(rubyPlain(ja));

      return {
        id,
        text,
        // Without [な], which is not read.
        reading: spokenJapanese(siteText),
        siteText,
        // A particle は / へ stays as written; a word is sent whole, so its accent is right.
        ssml: !/[はへ]/.test(ja.replace(/\{[^}]*\}/g, ''))
          ? yomiganaSsml(text, wordYomigana(siteText))
          : phraseSsml(ja),
        voice: WORD_VOICE
      };
    });
  }

  const track = kanjiTracksIn('vi').find(({ slug }) => `kanji:${slug}` === level);

  if (!track) {
    throw new Error(`Unknown level "${level}"`);
  }

  return track.lessons.filter(inRange).flatMap((lesson) =>
    lesson.kanji.flatMap((entry) => {
      const id = `${lesson.number}:${entry.char}`;

      // Only words are read aloud, never a bare on/kun reading.
      return entry.examples.map((example) => {
        const text = example.parts.map((part) => part.text).join('');
        const reading = example.parts.map((part) => part.reading).join('');

        return kanjiWord(`${id}:${text}`, text, reading);
      });
    })
  );
}

/** False when the furigana leaves a digit or a Latin letter, so Google cannot be told the reading. */
export const hasKanaReading = (word: SiteWord) => isKanaText(word.reading);

/** The examples of a grammar point: each alone in SENTENCE_VOICE, a mini dialogue in its speakers' voices. */
function exampleSentences(id: string, examples: readonly GrammarExample[]): SiteWord[] {
  return examples.map((example, index) => {
    const lines = examples.filter(
      ({ dialogueGroup }) => dialogueGroup && dialogueGroup === example.dialogueGroup
    );

    return sentence(
      `${id}${index}`,
      example.ja,
      example.dialogueGroup ? miniDialogueVoices(lines)[lines.indexOf(example)] : SENTENCE_VOICE
    );
  });
}

/** The example sentences, conjugation tables and dialogues of a level (none on a kanji track). */
export function collectSiteSentences(
  level: string,
  from = 1,
  to = Number.MAX_SAFE_INTEGER
): SiteWord[] {
  if (level === 'kanji-n5' || level === 'kanji-n4') {
    const collect = level === 'kanji-n5' ? collectKanjiN5Speech : collectKanjiN4Speech;

    return collect(from, to).sentences.map(({ id, ja, voice }) => sentence(id, ja, voice));
  }

  if (!isCourseLevel(level)) {
    return [];
  }

  return getCourse(level, 'vi')
    .lessons.filter(({ number }) => number >= from && number <= to)
    .flatMap((lesson) => [
      ...lesson.grammar.flatMap((point, pointIndex) => {
        const id = `${lesson.number}:g${pointIndex}`;

        return [
          ...exampleSentences(`${id}:e`, point.examples),
          ...exampleSentences(`${id}:a`, point.answers?.examples ?? []),
          ...(point.formTables ?? []).flatMap((table, tableIndex) =>
            table.rows.flatMap((row, rowIndex) =>
              [row.polite, row.plain].map((cell, cellIndex) =>
                sentence(`${id}:t${tableIndex}.${rowIndex}.${cellIndex}`, cell.ja, SENTENCE_VOICE)
              )
            )
          )
        ];
      }),
      ...(lesson.conversation ?? []).flatMap((scene) => {
        const voices = conversationVoices(scene.speakers, scene.lines);

        return scene.lines.map((line, index) =>
          sentence(
            `${lesson.number}:${scene.id}:${index}`,
            line.ja,
            voices.get(line.speakerId) ?? SENTENCE_VOICE
          )
        );
      })
    ]);
}
