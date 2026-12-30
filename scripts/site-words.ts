/**
 * What the site reads in a Google voice: course vocab, useful phrases, reference words, kanji and
 * grammar flashcards (`collectSiteWords`), example sentences and dialogues (`collectSiteSentences`).
 */
import { COURSE_LEVELS, getCourse, isCourseLevel } from '@/constants/courses';
import { getN5Reference } from '@/constants/courses/n5/reference';
import { verbSpeech } from '@/constants/courses/n5/reference/verb-speech';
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
import {
  rubyPlain,
  rubyReading,
  spokenCell,
  spokenWord,
  vocabKana,
  vocabKanji,
  type RubyText
} from '@/utils/ruby-text';
import { phraseSsml, wordYomigana, yomiganaSsml } from '@/utils/yomigana';
import type { GrammarExample, ReferenceBlock, VocabItem } from '@/types/course';

/** The N5 reference page (`/n5/reference`): its verb tables, charts and example sentences. */
const N5_REFERENCE = 'n5-reference';

/**
 * Every level `pnpm google:audio` makes, in the order to make them: the courses, the N5
 * reference page, the Kanji N5 and N4 units and the kanji tracks.
 */
export const GOOGLE_LEVELS: readonly string[] = [
  ...COURSE_LEVELS,
  N5_REFERENCE,
  'kanji-n5',
  'kanji-n4',
  ...kanjiTracksIn('vi').map(({ slug }) => `kanji:${slug}`)
];

export type SiteWord = {
  id: string;
  /** As written, in kanji. */
  text: string;
  /** In kana, from its furigana. */
  reading: string;
  /** What the site passes to `speakJapanese`, with its furigana: names the file. */
  siteText: RubyText;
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
    siteText: ja,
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
    siteText: spokenWord({
      speech: item.speech,
      kana: vocabKana(item),
      kanji: vocabKanji(item)
    }),
    ssml: yomiganaSsml(text, wordYomigana(reading)),
    voice: WORD_VOICE
  };
}

const kanjiWord = (id: string, text: string, reading: string): SiteWord => ({
  id,
  text,
  reading,
  siteText: spokenWord({
    kana: reading,
    kanji: text
  }),
  ssml: yomiganaSsml(text, wordYomigana(reading)),
  voice: KANJI_VOICE
});

/** A form of a verb of the reference page's tables, sent whole, so its accent is right. */
function verbWord(id: string, ja: RubyText): SiteWord {
  const text = rubyPlain(ja);
  const reading = rubyReading(ja);

  return {
    id,
    text,
    reading,
    siteText: ja,
    ssml: yomiganaSsml(text, wordYomigana(reading)),
    voice: WORD_VOICE
  };
}

/** A phrase or table cell with furigana, spoken as its `speech` when it has one. */
function phraseWord(id: string, ja: RubyText, speech?: string): SiteWord {
  const siteText = spokenCell({
    ja,
    speech
  });
  const text = spokenJapanese(rubyPlain(siteText));
  const reading = sentenceReading(siteText);

  return {
    id,
    text,
    reading,
    siteText,
    ssml: speech ? yomiganaSsml(text, wordYomigana(reading)) : phraseSsml(ja),
    voice: WORD_VOICE
  };
}

/** What a reference block reads aloud: its words, the phrases of a list, the cells of a table. */
function referenceWords(id: string, block: ReferenceBlock): SiteWord[] {
  const phrase = (key: string, ja: RubyText, speech?: string) =>
    phraseWord(`${id}.${key}`, ja, speech);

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

/**
 * The words of the N5 reference page: the verb tables (the ます, て, dictionary and た forms) and the
 * cells of the appendix charts.
 */
function n5ReferenceWords(): SiteWord[] {
  const { verbs, appendix } = getN5Reference('vi');

  return [
    ...Object.entries(verbs).flatMap(([group, { masu, nai }]) => [
      ...masu.flatMap((row, index) => [
        verbWord(`${group}:masu${index}`, verbSpeech(row)),
        verbWord(`${group}:te${index}`, verbSpeech(row, row.te)),
        verbWord(`${group}:dict${index}`, verbSpeech(row, row.dict))
      ]),
      ...nai.map((row, index) => verbWord(`${group}:ta${index}`, verbSpeech(masu[index], row.ta)))
    ]),
    ...appendix.flatMap((section) =>
      section.rows.flatMap((row, rowIndex) =>
        row.flatMap((cell, cellIndex) =>
          cell.ja
            ? [phraseWord(`${section.id}:${rowIndex}.${cellIndex}`, cell.ja, cell.speech)]
            : []
        )
      )
    )
  ];
}

/** The example sentences of the N5 reference page's articles, each read in SENTENCE_VOICE. */
function n5ReferenceSentences(): SiteWord[] {
  return getN5Reference('vi').columns.flatMap((article) =>
    [article, ...(article.subsections ?? [])].flatMap((part, partIndex) =>
      (part.examples ?? []).map(({ ja }, index) =>
        sentence(`${article.id}:${partIndex}.${index}`, ja, SENTENCE_VOICE)
      )
    )
  );
}

/**
 * `level`: n5, n4, `n5-reference` (the reference page), `kanji-n5` / `kanji-n4` (their units) or a
 * kanji track (`kanji:grade-1`).
 */
export function collectSiteWords(
  level: string,
  from = 1,
  to = Number.MAX_SAFE_INTEGER
): SiteWord[] {
  const inRange = (lesson: { number: number }) => lesson.number >= from && lesson.number <= to;

  if (level === N5_REFERENCE) {
    return n5ReferenceWords();
  }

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
        reading: spokenJapanese(rubyReading(siteText)),
        siteText,
        // A particle は / へ stays as written; a word is sent whole, so its accent is right.
        ssml: !/[はへ]/.test(ja.replace(/\{[^}]*\}/g, ''))
          ? yomiganaSsml(text, wordYomigana(rubyReading(siteText)))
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
  if (level === N5_REFERENCE) {
    return n5ReferenceSentences();
  }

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
