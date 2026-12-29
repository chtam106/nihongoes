import type { Bilingual } from '@/i18n/bilingual.ts';
import type {
  JlptListeningKind,
  ListeningExercise,
  ListeningLine,
  ListeningQuestion,
  ListeningSpeaker
} from '@/types/listening.ts';
import type { MockPicture } from '@/types/mock-test.ts';
import type { RubyText } from '@/utils/ruby-text.ts';

/** A Japanese line with its translation: `[ja, { vi, en }]`. */
export type DrillText = readonly [ja: RubyText, translation: Bilingual];

/** A line of the talk: who says it (a speaker id), then the text. */
export type DrillLine = readonly [speakerId: string, ja: RubyText, translation: Bilingual];

/** 課題理解 / ポイント理解: a scene, a question, a talk, and printed choices. */
export type TalkItem = {
  /** The narrator's scene (みせで おとこの ひとと…). */
  scene: DrillText;
  /** Read before the talk and again after it. */
  question: DrillText;
  talk: readonly DrillLine[];
  choices: RubyText[];
  /** Drawn choices, one per entry of `choices` (which stay as their labels). */
  choicePictures?: MockPicture[];
  answer: number;
};

/** 発話表現 (a situation) / 即時応答 (a remark): three choices that are only spoken. */
export type SpokenItem = {
  /** 発話表現: the situation, read by the narrator and printed. */
  situation?: DrillText;
  /** 即時応答: what is said, to be answered. */
  remark?: DrillLine;
  /** Who says the choices. */
  replyBy: string;
  choices: readonly [DrillText, DrillText, DrillText];
  answer: number;
};

type DrillBase = {
  id: string;
  /** The instruction as the real paper words it. */
  instruction: DrillText;
  title: Bilingual;
  intro: Bilingual;
  speakers: ListeningSpeaker[];
};

const NARRATOR: ListeningSpeaker = {
  id: 'narrator',
  name: 'ナレーター',
  gender: 'female',
  voice: 30
};

/** The silences of the real tape (roughly), as in the mock test (`tape.ts`). */
const INSTRUCTION_PAUSE_MS = 1500;
const EXAMPLE_END_PAUSE_MS = 2000;
const NUMBER_PAUSE_MS = 800;
const READ_CHOICES_PAUSE_MS = 10000;
const ANSWER_PAUSE_MS = 8000;
const SPOKEN_ANSWER_PAUSE_MS = 5000;

const QUESTION_NUMBERS: RubyText[] = [
  '{一|いち}ばん',
  '{二|に}ばん',
  '{三|さん}ばん',
  '{四|よん}ばん',
  '{五|ご}ばん',
  '{六|ろく}ばん',
  '{七|なな}ばん',
  '{八|はち}ばん'
];
const EXAMPLE_NUMBER: DrillText = [
  'れい',
  {
    vi: 'Ví dụ.',
    en: 'Example.'
  }
];
const CHOICE_NUMBERS = ['いち', 'に', 'さん'];

const NANTO_IIMASU: DrillText = [
  'なんと {言|い}いますか。',
  {
    vi: 'Bạn nói thế nào?',
    en: 'What do you say?'
  }
];

const narrate = (
  [ja, translation]: DrillText,
  pauseAfterMs?: number
): ListeningLine<Bilingual> => ({
  speakerId: NARRATOR.id,
  ja,
  translation,
  pauseAfterMs
});

const guide = (text: DrillText, pauseAfterMs?: number): ListeningLine<Bilingual> => ({
  ...narrate(text, pauseAfterMs),
  guide: true
});

const say = ([speakerId, ja, translation]: DrillLine): ListeningLine<Bilingual> => ({
  speakerId,
  ja,
  translation
});

/** How the tape gives the example's answer before the questions begin. */
const exampleAnswer = (answer: number) =>
  guide(
    [
      `いちばん いい ものは ${QUESTION_NUMBERS[answer]}です。ですから、こたえは このように かきます。では、はじめます。`,
      {
        vi: `Đáp án đúng nhất là số ${answer + 1}, nên đánh dấu như thế này. Bây giờ bắt đầu.`,
        en: `The best answer is number ${answer + 1}, so it is marked like this. Now we begin.`
      }
    ],
    EXAMPLE_END_PAUSE_MS
  );

/**
 * The exercise as one tape, like the real one: the instruction, the example (れい) with its answer,
 * then each question after its number.
 */
function drillExercise<Item extends { answer: number }>(
  kind: JlptListeningKind,
  { speakers, instruction, ...base }: DrillBase,
  [example, ...items]: readonly [Item, ...Item[]],
  linesOf: (item: Item) => ListeningLine<Bilingual>[],
  questionOf: (item: Item, id: string) => ListeningQuestion
): ListeningExercise<Bilingual> {
  const parts = [
    [guide(instruction, INSTRUCTION_PAUSE_MS)],
    [
      narrate(EXAMPLE_NUMBER, NUMBER_PAUSE_MS),
      // Its scene and question are translated in the player: the example is not scored.
      ...linesOf(example).map((line) =>
        line.speakerId === NARRATOR.id && !CHOICE_NUMBERS.includes(line.ja)
          ? {
              ...line,
              guide: true
            }
          : line
      ),
      exampleAnswer(example.answer)
    ],
    ...items.map((item, index) => [
      narrate(
        [
          QUESTION_NUMBERS[index],
          {
            vi: `Câu ${index + 1}.`,
            en: `Question ${index + 1}.`
          }
        ],
        NUMBER_PAUSE_MS
      ),
      ...linesOf(item)
    ])
  ];
  const partStarts: number[] = [];
  const lines: ListeningLine<Bilingual>[] = [];

  for (const part of parts) {
    partStarts.push(lines.length);
    lines.push(...part);
  }

  return {
    ...base,
    kind,
    speakers: [NARRATOR, ...speakers],
    // A question type of the real test takes the whole course.
    afterLesson: 25,
    lines,
    drill: {
      instruction: instruction[0],
      example: questionOf(example, `${base.id}-example`),
      partStarts
    },
    questions: items.map((item, index) => questionOf(item, `${base.id}-${index + 1}`))
  };
}

/**
 * A 課題理解 or ポイント理解 exercise (the first item is the example): the latter leaves time to read
 * the choices before the talk.
 */
export function talkDrill(
  kind: Extract<JlptListeningKind, 'taskListening' | 'pointListening'>,
  base: DrillBase,
  items: readonly [TalkItem, ...TalkItem[]]
): ListeningExercise<Bilingual> {
  return drillExercise(
    kind,
    base,
    items,
    (item) => [
      narrate(item.scene),
      narrate(item.question, kind === 'pointListening' ? READ_CHOICES_PAUSE_MS : undefined),
      ...item.talk.map(say),
      narrate(item.question, ANSWER_PAUSE_MS)
    ],
    (item, id) => ({
      id,
      prompt: item.question[0],
      choices: item.choices,
      choicePictures: item.choicePictures,
      answer: item.answer
    })
  );
}

/**
 * A 発話表現 or 即時応答 exercise (the first item is the example): the choices are heard, never
 * printed before the results.
 */
export function spokenDrill(
  kind: Extract<JlptListeningKind, 'utteranceListening' | 'quickResponse'>,
  base: DrillBase,
  items: readonly [SpokenItem, ...SpokenItem[]]
): ListeningExercise<Bilingual> {
  return drillExercise(
    kind,
    base,
    items,
    (item) => [
      ...(item.situation ? [narrate(item.situation), narrate(NANTO_IIMASU)] : []),
      ...(item.remark ? [say(item.remark)] : []),
      ...item.choices.flatMap(([ja, translation], choice) => [
        narrate([
          CHOICE_NUMBERS[choice],
          {
            vi: `${choice + 1}.`,
            en: `${choice + 1}.`
          }
        ]),
        {
          ...say([item.replyBy, ja, translation]),
          pauseAfterMs: choice === item.choices.length - 1 ? SPOKEN_ANSWER_PAUSE_MS : undefined
        }
      ])
    ],
    (item, id) => ({
      id,
      prompt: item.situation?.[0] ?? item.remark?.[1] ?? '',
      promptShown: Boolean(item.situation),
      choices: item.choices.map(([ja]) => ja),
      spoken: true,
      answer: item.answer
    })
  );
}
