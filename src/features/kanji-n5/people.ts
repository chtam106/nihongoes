import type { DialogueSpeaker, Gender } from '@/types/course.ts';

/** The people who speak in the units, as in `.claude/rules/characters.md`. */
const PEOPLE = {
  アレックス: 'male',
  ケン: 'male',
  タワポン: 'male',
  トム: 'male',
  マイ: 'female',
  マリア: 'female',
  ミラー: 'male',
  ユキ: 'female',
  リン: 'female',
  ワン: 'male',
  中川: 'female',
  佐藤: 'female',
  小川: 'male',
  山川: 'male',
  山田: 'male',
  木村: 'female',
  田中: 'male',
  イー: 'female',
  カリナ: 'female',
  キム: 'female',
  クララ: 'female',
  グプタ: 'male',
  シュミット: 'male',
  ハンス: 'male',
  リー: 'female',
  ワット: 'male',
  中村: 'female',
  伊藤: 'female',
  宮崎: 'female',
  山本: 'female',
  林: 'female',
  渡辺: 'female',
  高橋: 'male',
  鈴木: 'male'
} as const satisfies Record<string, Gender>;

type Person = keyof typeof PEOPLE;

type Role =
  | '店員'
  | '係員'
  | '駅員'
  | '受付'
  | '医者'
  | '客'
  | '学生'
  | '課長'
  | '部長'
  | '社員'
  | '警官'
  | '記者'
  | '運転手'
  | '大家'
  | '母'
  | '父'
  | '妻'
  | '夫'
  | '娘'
  | '息子';

/** Someone with a name of their own. */
export const person = (name: Person): DialogueSpeaker => ({
  name,
  gender: PEOPLE[name]
});

/** Someone known by the job alone, another person in every dialogue. */
export const woman = (name: Role): DialogueSpeaker => ({
  name,
  gender: 'female'
});

export const man = (name: Role): DialogueSpeaker => ({
  name,
  gender: 'male'
});
