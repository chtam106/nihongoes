import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import { rubyPlain, rubyReading, rubySegments, type RubyText } from '@/utils/ruby-text.ts';

export type VerbMode = 'te' | 'nai' | 'dictionary';
export type VerbSubgroupId =
  | 'godanUtsuru'
  | 'godanMbn'
  | 'godanKu'
  | 'godanGu'
  | 'godanSu'
  | 'ichidan'
  | 'irregular';

export type PracticeVerb<T = string> = {
  dictionary: string;
  masu: string;
  te: string;
  nai: string;
  meaning: T;
  specialTe?: boolean;
  specialNai?: boolean;
  /** The part written in kanji, with its furigana (`{買|か}い{物|もの}`). */
  stem?: RubyText;
};

const kanjiStem: Record<string, RubyText> = {
  あう: '{会|あ}',
  まつ: '{待|ま}',
  いう: '{言|い}',
  おわる: '{終|お}',
  あそぶ: '{遊|あそ}',
  のむ: '{飲|の}',
  よむ: '{読|よ}',
  やすむ: '{休|やす}',
  すむ: '{住|す}',
  あるく: '{歩|ある}',
  かく: '{書|か}',
  きく: '{聞|き}',
  いく: '{行|い}',
  はたらく: '{働|はたら}',
  いそぐ: '{急|いそ}',
  およぐ: '{泳|およ}',
  ぬぐ: '{脱|ぬ}',
  さわぐ: '{騒|さわ}',
  そそぐ: '{注|そそ}',
  はなす: '{話|はな}',
  かえす: '{返|かえ}',
  だす: '{出|だ}',
  けす: '{消|け}',
  なくす: '{無|な}',
  たべる: '{食|た}',
  みる: '{見|み}',
  おきる: '{起|お}',
  ねる: '{寝|ね}',
  でる: '{出|で}',
  くる: '{来|く}',
  べんきょうする: '{勉|べん}{強|きょう}',
  でんわする: '{電|でん}{話|わ}',
  かいものする: '{買|か}い{物|もの}'
};

/** Attach the authored kanji stem to each curated verb. */
function withKanji(verb: PracticeVerb): PracticeVerb {
  const stem = kanjiStem[verb.dictionary];
  return stem
    ? {
        ...verb,
        stem
      }
    : verb;
}

export type VerbPracticeGroup<T = string> = {
  id: VerbSubgroupId;
  label: T;
  verbs: PracticeVerb<T>[];
};

export type VerbChoice<T = string> = { id: string; label: T };
export type VerbQuestion<T = string> = {
  verb: PracticeVerb<T>;
  options: VerbChoice<T>[];
  correctId: string;
};

const groups: Omit<VerbPracticeGroup, 'verbs'>[] = [
  {
    id: 'godanUtsuru',
    label: 'Nhóm I · う／つ／る → って'
  },
  {
    id: 'godanMbn',
    label: 'Nhóm I · む／ぶ／ぬ → んで'
  },
  {
    id: 'godanKu',
    label: 'Nhóm I · く → いて'
  },
  {
    id: 'godanGu',
    label: 'Nhóm I · ぐ → いで'
  },
  {
    id: 'godanSu',
    label: 'Nhóm I · す → して'
  },
  {
    id: 'ichidan',
    label: 'Nhóm II · る → て／ない'
  },
  {
    id: 'irregular',
    label: 'Nhóm III · する／くる'
  }
];

/** Curated examples: exactly five verbs in each subgroup, with explicit answer forms. */
const verbsByGroup: Record<VerbSubgroupId, PracticeVerb<Bilingual>[]> = {
  godanUtsuru: [
    {
      dictionary: 'あう',
      masu: 'あいます',
      te: 'あって',
      nai: 'あわない',
      meaning: {
        vi: 'gặp',
        en: 'meet'
      }
    },
    {
      dictionary: 'まつ',
      masu: 'まちます',
      te: 'まって',
      nai: 'またない',
      meaning: {
        vi: 'đợi, chờ',
        en: 'wait'
      }
    },
    {
      dictionary: 'いう',
      masu: 'いいます',
      te: 'いって',
      nai: 'いわない',
      meaning: {
        vi: 'nói',
        en: 'say'
      }
    },
    {
      dictionary: 'おわる',
      masu: 'おわります',
      te: 'おわって',
      nai: 'おわらない',
      meaning: {
        vi: 'kết thúc',
        en: 'finish'
      }
    },
    {
      dictionary: 'ある',
      masu: 'あります',
      te: 'あって',
      nai: 'ない',
      meaning: {
        vi: 'có, tồn tại (đồ vật)',
        en: 'exist (things)'
      },
      specialNai: true
    }
  ],
  godanMbn: [
    {
      dictionary: 'あそぶ',
      masu: 'あそびます',
      te: 'あそんで',
      nai: 'あそばない',
      meaning: {
        vi: 'chơi, đi chơi',
        en: 'play, have fun'
      }
    },
    {
      dictionary: 'のむ',
      masu: 'のみます',
      te: 'のんで',
      nai: 'のまない',
      meaning: {
        vi: 'uống',
        en: 'drink'
      }
    },
    {
      dictionary: 'よむ',
      masu: 'よみます',
      te: 'よんで',
      nai: 'よまない',
      meaning: {
        vi: 'đọc',
        en: 'read'
      }
    },
    {
      dictionary: 'やすむ',
      masu: 'やすみます',
      te: 'やすんで',
      nai: 'やすまない',
      meaning: {
        vi: 'nghỉ ngơi, nghỉ học/làm',
        en: 'rest, take a day off'
      }
    },
    {
      dictionary: 'すむ',
      masu: 'すみます',
      te: 'すんで',
      nai: 'すまない',
      meaning: {
        vi: 'sống, cư trú',
        en: 'live, reside'
      }
    }
  ],
  godanKu: [
    {
      dictionary: 'あるく',
      masu: 'あるきます',
      te: 'あるいて',
      nai: 'あるかない',
      meaning: {
        vi: 'đi bộ',
        en: 'walk'
      }
    },
    {
      dictionary: 'かく',
      masu: 'かきます',
      te: 'かいて',
      nai: 'かかない',
      meaning: {
        vi: 'viết',
        en: 'write'
      }
    },
    {
      dictionary: 'きく',
      masu: 'ききます',
      te: 'きいて',
      nai: 'きかない',
      meaning: {
        vi: 'nghe, hỏi',
        en: 'listen, ask'
      }
    },
    {
      dictionary: 'いく',
      masu: 'いきます',
      te: 'いって',
      nai: 'いかない',
      meaning: {
        vi: 'đi',
        en: 'go'
      },
      specialTe: true
    },
    {
      dictionary: 'はたらく',
      masu: 'はたらきます',
      te: 'はたらいて',
      nai: 'はたらかない',
      meaning: {
        vi: 'làm việc',
        en: 'work'
      }
    }
  ],
  godanGu: [
    {
      dictionary: 'いそぐ',
      masu: 'いそぎます',
      te: 'いそいで',
      nai: 'いそがない',
      meaning: {
        vi: 'vội, làm nhanh lên',
        en: 'hurry'
      }
    },
    {
      dictionary: 'およぐ',
      masu: 'およぎます',
      te: 'およいで',
      nai: 'およがない',
      meaning: {
        vi: 'bơi',
        en: 'swim'
      }
    },
    {
      dictionary: 'ぬぐ',
      masu: 'ぬぎます',
      te: 'ぬいで',
      nai: 'ぬがない',
      meaning: {
        vi: 'cởi (quần áo)',
        en: 'take off (clothes)'
      }
    },
    {
      dictionary: 'さわぐ',
      masu: 'さわぎます',
      te: 'さわいで',
      nai: 'さわがない',
      meaning: {
        vi: 'làm ồn',
        en: 'make noise'
      }
    },
    {
      dictionary: 'そそぐ',
      masu: 'そそぎます',
      te: 'そそいで',
      nai: 'そそがない',
      meaning: {
        vi: 'rót, đổ',
        en: 'pour'
      }
    }
  ],
  godanSu: [
    {
      dictionary: 'はなす',
      masu: 'はなします',
      te: 'はなして',
      nai: 'はなさない',
      meaning: {
        vi: 'nói, trò chuyện',
        en: 'speak, talk'
      }
    },
    {
      dictionary: 'かえす',
      masu: 'かえします',
      te: 'かえして',
      nai: 'かえさない',
      meaning: {
        vi: 'trả lại',
        en: 'return (something)'
      }
    },
    {
      dictionary: 'だす',
      masu: 'だします',
      te: 'だして',
      nai: 'ださない',
      meaning: {
        vi: 'lấy ra, nộp',
        en: 'take out, submit'
      }
    },
    {
      dictionary: 'けす',
      masu: 'けします',
      te: 'けして',
      nai: 'けさない',
      meaning: {
        vi: 'tắt, xóa',
        en: 'turn off, erase'
      }
    },
    {
      dictionary: 'なくす',
      masu: 'なくします',
      te: 'なくして',
      nai: 'なくさない',
      meaning: {
        vi: 'làm mất',
        en: 'lose (something)'
      }
    }
  ],
  ichidan: [
    {
      dictionary: 'たべる',
      masu: 'たべます',
      te: 'たべて',
      nai: 'たべない',
      meaning: {
        vi: 'ăn',
        en: 'eat'
      }
    },
    {
      dictionary: 'みる',
      masu: 'みます',
      te: 'みて',
      nai: 'みない',
      meaning: {
        vi: 'xem, nhìn',
        en: 'see, watch'
      }
    },
    {
      dictionary: 'おきる',
      masu: 'おきます',
      te: 'おきて',
      nai: 'おきない',
      meaning: {
        vi: 'thức dậy',
        en: 'get up'
      }
    },
    {
      dictionary: 'ねる',
      masu: 'ねます',
      te: 'ねて',
      nai: 'ねない',
      meaning: {
        vi: 'ngủ',
        en: 'sleep'
      }
    },
    {
      dictionary: 'でる',
      masu: 'でます',
      te: 'でて',
      nai: 'でない',
      meaning: {
        vi: 'ra, rời khỏi',
        en: 'leave, go out'
      }
    }
  ],
  irregular: [
    {
      dictionary: 'する',
      masu: 'します',
      te: 'して',
      nai: 'しない',
      meaning: {
        vi: 'làm',
        en: 'do'
      }
    },
    {
      dictionary: 'くる',
      masu: 'きます',
      te: 'きて',
      nai: 'こない',
      meaning: {
        vi: 'đến',
        en: 'come'
      }
    },
    {
      dictionary: 'べんきょうする',
      masu: 'べんきょうします',
      te: 'べんきょうして',
      nai: 'べんきょうしない',
      meaning: {
        vi: 'học',
        en: 'study'
      }
    },
    {
      dictionary: 'でんわする',
      masu: 'でんわします',
      te: 'でんわして',
      nai: 'でんわしない',
      meaning: {
        vi: 'gọi điện thoại',
        en: 'make a phone call'
      }
    },
    {
      dictionary: 'かいものする',
      masu: 'かいものします',
      te: 'かいものして',
      nai: 'かいものしない',
      meaning: {
        vi: 'mua sắm',
        en: 'go shopping'
      }
    }
  ]
};

export function createVerbPracticeGroups(locale: Locale): VerbPracticeGroup[] {
  return groups.map((group) => {
    const verbs = verbsByGroup[group.id];
    if (verbs.length !== 5)
      throw new Error(`Verb subgroup ${group.id} must contain exactly five verbs.`);
    return {
      ...group,
      verbs: inLocale(verbs, locale).map(withKanji)
    };
  });
}

export function displayVerbForm(verb: PracticeVerb, form: string) {
  if (!verb.stem)
    return {
      text: form,
      ruby: undefined
    };
  if (verb.dictionary === 'くる') {
    // 来 changes its reading by form: きます／きて, こない, くる.
    if (!/^[きこく]/.test(form))
      return {
        text: form,
        ruby: undefined
      };
    return {
      text: `来${form.slice(1)}`,
      ruby: [
        {
          base: '来',
          reading: form[0]
        }
      ]
    };
  }
  // The kanji replaces only its own reading, so okurigana stays: たべて → 食べて, おわって → 終わって.
  const reading = rubyReading(verb.stem);
  if (!form.startsWith(reading))
    return {
      text: form,
      ruby: undefined
    };
  return {
    text: `${rubyPlain(verb.stem)}${form.slice(reading.length)}`,
    ruby: rubySegments(verb.stem)
  };
}

/**
 * A form as a quiz choice. 来る stays in kana: 来ない would hide which reading a choice means
 * when furigana is off.
 */
export function displayVerbChoice(verb: PracticeVerb, form: string) {
  return verb.dictionary === 'くる'
    ? {
        text: form,
        ruby: undefined
      }
    : displayVerbForm(verb, form);
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

/** Te endings of the five Group 1 patterns, used to build wrong answers. */
const GODAN_TE_ENDINGS = ['って', 'んで', 'いて', 'いで', 'して'];
/** Dictionary ending → あ-row sound used before ない in Group 1. */
const A_ROW: Record<string, string> = {
  う: 'わ',
  く: 'か',
  ぐ: 'が',
  す: 'さ',
  つ: 'た',
  ぬ: 'な',
  ぶ: 'ば',
  む: 'ま',
  る: 'ら'
};

/** Dictionary endings, used to build wrong Group 1 dictionary forms. */
const U_ROW = ['う', 'く', 'ぐ', 'す', 'つ', 'む', 'ぶ', 'る'];
/** い/え-row sound → う-row sound, for treating a Group 2 verb as Group 1 (みます → みむ). */
const TO_U_ROW: Record<string, string> = {
  い: 'う',
  き: 'く',
  ぎ: 'ぐ',
  し: 'す',
  ち: 'つ',
  に: 'ぬ',
  び: 'ぶ',
  み: 'む',
  り: 'る',
  え: 'う',
  け: 'く',
  げ: 'ぐ',
  せ: 'す',
  て: 'つ',
  ね: 'ぬ',
  べ: 'ぶ',
  め: 'む',
  れ: 'る'
};

/** Wrong dictionary forms: wrong group, wrong う-row sound, or the wrong reading of 来. */
function wrongDictionaryAnswers(verb: PracticeVerb, subgroup: VerbSubgroupId) {
  const masuStem = verb.masu.slice(0, -2);
  const traps: string[] = [];
  const others: string[] = [];
  if (subgroup === 'irregular') {
    if (verb.dictionary === 'くる') {
      traps.push('きる', 'こる');
      others.push('くう', 'きく');
    } else {
      const prefix = verb.dictionary.slice(0, -2);
      traps.push(`${prefix}しる`);
      // する alone would leave a lone す, plainly wrong.
      if (prefix) traps.push(`${prefix}す`);
      others.push(`${prefix}さる`, `${prefix}せる`);
    }
    return {
      traps,
      others
    };
  }
  if (subgroup === 'ichidan') {
    // Treating a Group 2 verb as Group 1: たべます → たぶ. A stem of one kana keeps it (みます → みむ),
    // or the choice would be a lone む.
    const shifted = TO_U_ROW[masuStem.slice(-1)];
    if (shifted) traps.push(`${masuStem.length > 1 ? masuStem.slice(0, -1) : masuStem}${shifted}`);
    traps.push(`${masuStem}う`);
    others.push(...['く', 'す', 'む', 'ぶ'].map((ending) => `${masuStem}${ending}`));
    return {
      traps,
      others
    };
  }
  // Treating a Group 1 verb as Group 2: かきます → かきる.
  traps.push(`${masuStem}る`);
  const stem = verb.dictionary.slice(0, -1);
  others.push(...U_ROW.map((ending) => `${stem}${ending}`));
  return {
    traps,
    others
  };
}

/**
 * Wrong answers a learner plausibly picks. `traps` are the classic mistakes
 * (wrong group, forgetting the exception); `others` apply other Group 1 patterns.
 */
function wrongAnswers(verb: PracticeVerb, mode: VerbMode, subgroup: VerbSubgroupId) {
  if (mode === 'dictionary') return wrongDictionaryAnswers(verb, subgroup);
  const masuStem = verb.masu.slice(0, -2);
  const traps: string[] = [];
  const others: string[] = [];

  if (subgroup === 'irregular') {
    const prefix = verb.dictionary.slice(0, -2);
    const isKuru = verb.dictionary === 'くる';
    if (mode === 'te') {
      traps.push(...(isKuru ? ['くって', 'こて'] : [`${prefix}すって`, `${prefix}しって`]));
      others.push(...(isKuru ? ['くて', 'きって'] : [`${prefix}すて`, `${prefix}さって`]));
    } else {
      traps.push(...(isKuru ? ['きない', 'くない'] : [`${prefix}すない`, `${prefix}さない`]));
      others.push(
        ...(isKuru ? ['くらない', 'きらない'] : [`${prefix}すらない`, `${prefix}しらない`])
      );
    }
    return {
      traps,
      others
    };
  }

  const stem = verb.dictionary.slice(0, -1);
  if (mode === 'te') {
    // Treating a Group 1 verb as Group 2 (かきて), or the reverse (たべって).
    traps.push(subgroup === 'ichidan' ? `${stem}って` : `${masuStem}て`);
    // Applying the regular rule to an exception: 行きます → 行いて.
    if (verb.specialTe) traps.push(`${stem}いて`);
    others.push(...GODAN_TE_ENDINGS.map((ending) => `${stem}${ending}`));
    if (subgroup !== 'ichidan') others.push(`${stem}て`);
  } else {
    traps.push(subgroup === 'ichidan' ? `${stem}らない` : `${masuStem}ない`);
    const last = verb.dictionary.slice(-1);
    // う verbs: い → あ instead of わ (あいます → ああない).
    if (last === 'う') traps.push(`${stem}あない`);
    // Applying the regular rule to an exception: あります → あらない.
    if (verb.specialNai) traps.push(`${stem}${A_ROW[last]}ない`);
    others.push(...['か', 'が', 'さ', 'ま', 'ら', 'わ'].map((sound) => `${stem}${sound}ない`));
    others.push(`${verb.dictionary}ない`);
  }
  return {
    traps,
    others
  };
}

export function createVerbQuestion(
  verb: PracticeVerb,
  mode: VerbMode,
  subgroup: VerbSubgroupId
): VerbQuestion {
  const correct = verb[mode];
  const { traps, others } = wrongAnswers(verb, mode, subgroup);
  const unique = (items: string[]) =>
    items.filter((item, index) => item !== correct && items.indexOf(item) === index);
  // Up to two classic mistakes, then fill with other patterns.
  const picked = shuffle(unique(traps)).slice(0, 2);
  const rest = shuffle(unique(others).filter((item) => !picked.includes(item)));
  const distractors = [...picked, ...rest].slice(0, 3);
  const options = shuffle([correct, ...distractors]).map((label, index) => ({
    id: `choice-${index}`,
    label
  }));
  return {
    verb,
    options,
    correctId: options.find((choice) => choice.label === correct)?.id ?? options[0].id
  };
}

export function createVerbQuizDeck(groups: VerbPracticeGroup[], mode: VerbMode) {
  const items = groups.flatMap((group) =>
    group.verbs.map((verb) => ({
      verb,
      groupId: group.id
    }))
  );
  return shuffle(items).map(({ verb, groupId }) => createVerbQuestion(verb, mode, groupId));
}
