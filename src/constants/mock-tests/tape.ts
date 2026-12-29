/**
 * The listening paper as the tape plays it: every line with its voice and the silence after it.
 * Pure (no React), so `scripts/voicevox-audio.ts` makes one clip per line from the same texts
 * the page speaks, and the pauses stay in code: change them here, no clip is remade.
 */
import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { MockMondai, MockQuestion, MockSection, MockTest } from '@/types/mock-test.ts';
import type { DialoguePlayLine } from '@/utils/dialogue-player.ts';
import { formatJapaneseDisplay } from '@/utils/japanese-display.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';

/** A line of the tape, always in a VOICEVOX voice (MOCK_TEST_VOICES). */
type TapeLine = DialoguePlayLine & { voice?: number };

/**
 * The tape's voices, the same for every learner like the real recording (the dialogue voice
 * order in the settings does not apply): an announcer, an adult woman and an adult man.
 */
export const MOCK_TEST_VOICES = {
  /** No.7 アナウンス */
  narrator: 30,
  /** 九州そら ノーマル */
  female: 16,
  /** 雀松朱司 */
  male: 52
} as const;

const NARRATOR = 'narrator';
/** Answer time after a question with printed choices, as on the real tape (roughly). */
const ANSWER_PAUSE_MS = 8000;
/** Answer time after spoken choices (発話表現, 即時応答): shorter on the real tape. */
const SPOKEN_ANSWER_PAUSE_MS = 5000;
/** Silence after a mondai's instruction and after a question number. */
const INSTRUCTION_PAUSE_MS = 1500;
const NUMBER_PAUSE_MS = 800;
/** ポイント理解: after the question, time to read the printed choices before the talk. */
export const READ_CHOICES_PAUSE_MS = 10000;
/** After the opening announcement and after the example's worked answer. */
const ANNOUNCEMENT_PAUSE_MS = 2000;

/** What the tape says before the first mondai and after the last, in the real test's manner. */
const TAPE_OPENING =
  'これから ちょうかいの しけんを はじめます。もんだいようしを あけて ください。もんだいようしに メモを とっても いいです。';
const TAPE_CLOSING = 'これで ちょうかいの しけんを おわります。';
const TAPE_OPENING_TRANSLATION: Bilingual = {
  vi: 'Phần thi nghe bắt đầu. Hãy mở tập đề. Bạn có thể ghi chú vào tập đề.',
  en: 'The listening test begins now. Please open the question booklet. You may take notes in it.'
};
const TAPE_CLOSING_TRANSLATION: Bilingual = {
  vi: 'Phần thi nghe kết thúc tại đây.',
  en: 'This is the end of the listening test.'
};
/** How the real test reads the numbers before spoken choices. */
const CHOICE_NUMBERS = ['いち', 'に', 'さん', 'よん'];

/** How the tape gives the example's answer and shows where it is marked on the answer sheet. */
function exampleAnswerText(mondaiNumber: number, answer: number): string {
  const choice = `${answer + 1}ばん`;

  return `いちばん いい ものは ${choice}です。かいとうようしの もんだい${mondaiNumber}の れいの ところを みて ください。いちばん いい ものは ${choice}ですから、こたえは このように かきます。では、はじめます。`;
}

function exampleAnswerTranslation(mondaiNumber: number, answer: number): Bilingual {
  const n = answer + 1;

  return {
    vi: `Đáp án đúng nhất là số ${n}. Hãy xem chỗ câu ví dụ của phần ${mondaiNumber} trên phiếu trả lời. Đáp án đúng nhất là số ${n}, nên đánh dấu như thế này. Bây giờ bắt đầu.`,
    en: `The best answer is number ${n}. Look at the example for part ${mondaiNumber} on the answer sheet. The best answer is number ${n}, so it is marked like this. Now we begin.`
  };
}

/**
 * The number of the first question of each mondai: the reading papers number on through the
 * paper, while listening starts again at 1ばん in each mondai.
 */
export function mondaiStartNumbers(section: MockSection): number[] {
  if (section.score === 'listening') {
    return section.mondai.map(() => 1);
  }

  let next = 1;

  return section.mondai.map((mondai) => {
    const start = next;

    next += mondai.questions.length;

    return start;
  });
}

/** The voice of a speaker, the narrator for a line with no speaker. */
export function mockVoiceOf(speakerId: string | undefined, mondai: MockMondai): number {
  const speaker = mondai.speakers?.find((candidate) => candidate.id === speakerId);

  if (!speaker) {
    return MOCK_TEST_VOICES.narrator;
  }

  return MOCK_TEST_VOICES[speaker.gender];
}

/** Who says the spoken choices: the speaker the script does not use (a reply), else the woman. */
function responderOf(question: MockQuestion, mondai: MockMondai): string | undefined {
  const used = new Set(question.script?.map((line) => line.speakerId).filter(Boolean));
  const other = mondai.speakers?.find((speaker) => !used.has(speaker.id));

  return used.size > 0 ? other?.id : mondai.speakers?.find((s) => s.gender === 'female')?.id;
}

function tapeLine(text: string, speakerId: string | undefined, mondai: MockMondai): TapeLine {
  return {
    text: formatJapaneseDisplay(rubyPlain(text)),
    voice: mockVoiceOf(speakerId, mondai),
    speaker: speakerId ?? NARRATOR
  };
}

/** Every line read for a listening question, in the order of the real test (the review replays it). */
export function listeningLines(question: MockQuestion, mondai: MockMondai): TapeLine[] {
  const responder = responderOf(question, mondai);

  return [
    ...(question.script ?? []).map((scriptLine) =>
      tapeLine(scriptLine.ja, scriptLine.speakerId, mondai)
    ),
    ...(question.scriptQuestion ? [tapeLine(question.scriptQuestion, undefined, mondai)] : []),
    ...(question.spokenChoices ?? []).flatMap((choice, index) => [
      tapeLine(CHOICE_NUMBERS[index], undefined, mondai),
      tapeLine(choice, responder, mondai)
    ])
  ];
}

/** ポイント理解: the narrator's opening lines (scene and question), after which the reading time falls. */
function leadingNarratorCount(lines: readonly TapeLine[]): number {
  const index = lines.findIndex((line) => line.speaker !== NARRATOR);

  return index === -1 ? 0 : index;
}

/** A question's lines, with the reading time (ポイント理解) and the answer time placed. */
function questionTape(question: MockQuestion, mondai: MockMondai): TapeLine[] {
  const lines = listeningLines(question, mondai);
  const readAfter = mondai.kind === 'pointListening' ? leadingNarratorCount(lines) - 1 : -1;
  const answerPause = question.spokenChoices ? SPOKEN_ANSWER_PAUSE_MS : ANSWER_PAUSE_MS;

  return lines.map((line, index) => {
    if (index === lines.length - 1) {
      return {
        ...line,
        pauseAfterMs: answerPause
      };
    }

    return index === readAfter
      ? {
          ...line,
          pauseAfterMs: READ_CHOICES_PAUSE_MS
        }
      : line;
  });
}

export type ListeningTape = {
  lines: TapeLine[];
  /** Per line, the question it belongs to (`もんだい2 3ばん`), null in an announcement or instruction. */
  labels: (string | null)[];
  /** Per line, what an announcement, instruction or the example's narrator says; undefined on a question's lines. */
  translations: (string | undefined)[];
};

/**
 * The whole listening paper as one tape, like the real one: the opening, then per mondai its
 * instruction, the example (れい) with its answer, each question, and the closing. Each line is
 * its own clip, so the silences between them are set here.
 */
export function listeningTapeLines(section: MockSection, locale: Locale): ListeningTape {
  const starts = mondaiStartNumbers(section);
  const lines: TapeLine[] = [];
  const labels: (string | null)[] = [];
  const translations: (string | undefined)[] = [];
  const push = (line: TapeLine, label: string | null, translation?: string) => {
    lines.push(line);
    labels.push(label);
    translations.push(translation);
  };
  const narrator = (mondai: MockMondai, text: string, pauseAfterMs: number) => ({
    ...tapeLine(text, undefined, mondai),
    pauseAfterMs
  });
  const first = section.mondai[0];

  if (first) {
    push(
      narrator(first, TAPE_OPENING, ANNOUNCEMENT_PAUSE_MS),
      null,
      TAPE_OPENING_TRANSLATION[locale]
    );
  }

  section.mondai.forEach((mondai, mondaiIndex) => {
    const mondaiNumber = mondaiIndex + 1;

    push(
      narrator(mondai, mondai.instruction, INSTRUCTION_PAUSE_MS),
      null,
      mondai.instructionTranslation
    );

    if (mondai.example) {
      const label = `もんだい${mondaiNumber} れい`;

      push(narrator(mondai, 'れい', NUMBER_PAUSE_MS), label);
      const { script = [], scriptQuestionTranslation } = mondai.example;
      // The scene and question; the example is not scored, so its translation gives nothing away.
      const said = [...script.map((line) => line.translation), scriptQuestionTranslation];

      questionTape(mondai.example, mondai).forEach((line, index) => push(line, label, said[index]));
      push(
        narrator(
          mondai,
          exampleAnswerText(mondaiNumber, mondai.example.answer),
          ANNOUNCEMENT_PAUSE_MS
        ),
        label,
        exampleAnswerTranslation(mondaiNumber, mondai.example.answer)[locale]
      );
    }

    mondai.questions.forEach((question, questionIndex) => {
      const number = starts[mondaiIndex] + questionIndex;
      const label = `もんだい${mondaiNumber} ${number}ばん`;

      push(narrator(mondai, `${number}ばん`, NUMBER_PAUSE_MS), label);
      questionTape(question, mondai).forEach((line) => push(line, label));
    });
  });

  const last = section.mondai.at(-1);

  if (last) {
    push(narrator(last, TAPE_CLOSING, 0), null, TAPE_CLOSING_TRANSLATION[locale]);
  }

  return {
    lines,
    labels,
    translations
  };
}

/** Every clip a test's listening can play (the tape and the review replays), one per text and voice. */
export function mockTestClips(test: MockTest): { text: string; voice: number }[] {
  const clips = new Map<string, { text: string; voice: number }>();

  for (const section of test.sections.filter((entry) => entry.score === 'listening')) {
    for (const line of listeningTapeLines(section, 'vi').lines) {
      const voice = line.voice ?? MOCK_TEST_VOICES.narrator;

      clips.set(`${voice}|${line.text}`, {
        text: line.text,
        voice
      });
    }
  }

  return [...clips.values()];
}

/**
 * Where each part of the tape starts (an announcement or instruction, an example, a question):
 * the line indexes the previous / next / replay buttons jump to.
 */
export function tapeSegmentStarts(labels: readonly (string | null)[]): number[] {
  return labels.flatMap((label, index) =>
    index === 0 || label === null || label !== labels[index - 1] ? [index] : []
  );
}
