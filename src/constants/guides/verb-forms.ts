import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import type { Locale } from '@/i18n/locale.ts';
import type { RubyText } from '@/utils/ruby-text.ts';
import type { GrammarFormTable } from '@/types/course.ts';

export type VerbFormId =
  | 'masu'
  | 'te'
  | 'nai'
  | 'dictionary'
  | 'ta'
  | 'potential'
  | 'volitional'
  | 'imperative'
  | 'prohibitive'
  | 'conditional'
  | 'passive'
  | 'causative';

/**
 * A form of the three sample verbs, one a group: 書きます, 食べます, します. `kuru` is the same form
 * of 来ます, shown only in the Group 3 line of the form's card, never in the chart.
 */
export type SampleForms = {
  group1: RubyText;
  group2: RubyText;
  group3: RubyText;
  kuru: RubyText;
};

/** A sample verb of the chart, in its ます form. */
export type SampleVerb = {
  group: 1 | 2 | 3;
  ja: RubyText;
};

/**
 * How to make a form, in a few words next to the sample verb: for Group 1 and Group 2, or one line
 * for every group. Group 3 has none: its two verbs are learned by heart.
 */
export type VerbFormFormulas<T = string> = {
  all?: T;
  group1?: T;
  group2?: T;
};

/** A grammar point that uses the form: `pattern` is its key in that lesson's data. */
export type VerbFormPattern<T = string> = {
  lesson: number;
  pattern: string;
  meaning: T;
};

/** A sentence of a lesson's grammar point, by its text without furigana. */
export type LessonExampleRef = {
  lesson: number;
  pattern: string;
  ja: string;
};

export type VerbForm<T = string> = {
  id: VerbFormId;
  /** `Thể て`. */
  name: T;
  /** The name without `Thể`, for the chart: `て`, `Khả năng`. */
  short: T;
  /** What it says, in two or three words under its name in the chart. */
  gloss: T;
  /** The Japanese name: `て{形|けい}`. */
  ja: RubyText;
  /** The lesson that teaches it. */
  lesson: number;
  /** The form its rule starts from, when that is not the ます form: た from て. */
  from?: VerbFormId;
  use: T;
  forms: SampleForms;
  /** One sentence of a lesson that uses the form, shown and spoken as on the lesson page. */
  example: LessonExampleRef;
  /** A form with a practice page: its rules come from that page's guide, not from `formulas`. */
  practice?: 'te' | 'nai' | 'dictionary';
  formulas?: VerbFormFormulas<T>;
  /** Tables of other word classes in this form (the ば form of adjectives and nouns). */
  tables?: GrammarFormTable<T>[];
  notes?: T[];
  patterns?: VerbFormPattern<T>[];
};

/** One row of sounds of a Group 1 verb, and the forms made from it. */
export type SoundRow = {
  row: string;
  stem: RubyText;
  forms: {
    id: VerbFormId;
    ja: RubyText;
  }[];
};

type Section<T> = {
  title: T;
  intro: T;
};

export type VerbFormsGuide<T = string> = {
  lead: T;
  chart: {
    title: T;
    /** Names the sample verbs: the one place that gives their meaning and their furigana. */
    intro: T;
    /** What the color in the chart means. */
    legend: T;
    /** The title of the closed list of the forms of 来ます, the Group 3 verb the chart leaves out. */
    kuruTitle: T;
    samples: SampleVerb[];
    notes: T[];
  };
  groups: Section<T>;
  rows: Section<T> & {
    items: SoundRow[];
    /** Above the chart of every sound: what a row is, and how to read the chart. */
    gridIntro: T;
    /** Above `branches`. */
    branchesIntro: T;
    /** Forms quickest to make from another form. */
    branches: {
      from: VerbFormId;
      to: VerbFormId;
    }[];
    notes: T[];
  };
  details: {
    title: T;
  };
  plain: Section<T> & {
    /** The plain forms of verbs, adjectives and nouns: lesson 20 links here instead of holding them. */
    tables: GrammarFormTable<T>[];
  };
  forms: VerbForm<T>[];
};

const verbFormsGuide: VerbFormsGuide<Bilingual> = {
  lead: {
    vi: 'Động từ tiếng Nhật đổi đuôi để diễn tả phủ định, quá khứ, khả năng, mệnh lệnh, ... Mỗi dạng như vậy gọi là một thể ({形|けい}).',
    en: 'A Japanese verb changes its ending to say "not", "did", "can", "do it!" and more. Each of these shapes is called a form ({形|けい}).'
  },
  chart: {
    title: {
      vi: 'Bảng tổng hợp 12 thể',
      en: 'All 12 forms in one chart'
    },
    intro: {
      vi: 'Cả trang dùng chung ba động từ mẫu, mỗi nhóm một từ: {書|か}きます (viết) của nhóm 1, {食|た}べます (ăn) của nhóm 2 và します (làm) của nhóm 3.',
      en: 'The whole page uses the same three sample verbs, one for each group: {書|か}きます (to write) for Group 1, {食|た}べます (to eat) for Group 2 and します (to do) for Group 3.'
    },
    legend: {
      vi: 'Trong bảng, chữ màu hồng là phần khác với thể ます.',
      en: 'In the chart, the pink part is what differs from the ます form.'
    },
    kuruTitle: {
      vi: 'Các thể của {来|き}ます',
      en: 'The forms of {来|き}ます'
    },
    samples: [
      {
        group: 1,
        ja: '{書|か}きます'
      },
      {
        group: 2,
        ja: '{食|た}べます'
      },
      {
        group: 3,
        ja: 'します'
      }
    ],
    notes: [
      {
        vi: 'Động từ ở thể khả năng, thể bị động và thể sai khiến lại trở thành động từ nhóm 2, nên chia tiếp được ({書|か}ける → {書|か}けます, {書|か}けない, {書|か}けて).',
        en: 'A verb in the potential, passive or causative form is a Group 2 verb in its own right, so it conjugates further ({書|か}ける → {書|か}けます, {書|か}けない, {書|か}けて).'
      },
      {
        vi: 'Nhóm 3 còn có {来|き}ます (đến). Chữ Hán của từ này đổi cách đọc theo thể: き, こ hoặc く. Các từ ghép như {勉|べん}{強|きょう}します, {持|も}って{来|き}ます chia y như します và {来|き}ます.',
        en: 'Group 3 also has {来|き}ます (to come). Its kanji is read き, こ or く, depending on the form. Compounds such as {勉|べん}{強|きょう}します and {持|も}って{来|き}ます conjugate just like します and {来|き}ます.'
      },
      {
        vi: '{食|た}べられる có ở cả dòng Khả năng lẫn dòng Bị động: ở nhóm 2 và {来|き}ます, hai thể này giống hệt nhau. Thể khả năng thường đi với が (さしみが {食|た}べられます: ăn được sashimi). Trong câu bị động, người gây ra việc đó đi với に ({弟|おとうと}に ケーキを {食|た}べられました: bị em trai ăn mất bánh).',
        en: '{食|た}べられる appears on both the Potential line and the Passive line: for Group 2 verbs and {来|き}ます, the two forms look exactly the same. The potential form usually takes が (さしみが {食|た}べられます: can eat sashimi). In the passive, the one who does it takes に ({弟|おとうと}に ケーキを {食|た}べられました: my brother ate my cake).'
      }
    ]
  },
  groups: {
    title: {
      vi: 'Ba nhóm động từ',
      en: 'The three verb groups'
    },
    intro: {
      vi: 'Mỗi thể có cách chia riêng cho từng nhóm động từ, nên việc đầu tiên là biết động từ thuộc nhóm nào. Nhìn thể ます là biết được nhóm của phần lớn động từ, chỉ một số từ phải học thuộc.',
      en: 'Each form is made differently for each verb group, so the first step is to know which group a verb belongs to. The ます form tells you the group of most verbs, and only a few have to be memorized.'
    }
  },
  rows: {
    title: {
      vi: 'Năm hàng âm của nhóm 1',
      en: 'Group 1 and the five rows of sounds'
    },
    intro: {
      vi: 'Ở nhóm 1, âm đứng trước ます đổi sang hàng nào trong năm hàng あ, い, う, え, お của bảng hiragana là tùy thể cần chia. Mỗi hàng cho ra một hoặc vài thể. Thuộc năm hàng này là chia được gần hết các thể của nhóm 1.',
      en: 'In Group 1, the form you want decides which of the five rows of the hiragana chart, あ, い, う, え or お, the sound before ます moves to. Each row gives one or more forms. Know these five rows and you can make almost every form of a Group 1 verb.'
    },
    items: [
      {
        row: 'あ',
        stem: '{書|か}か',
        forms: [
          {
            id: 'nai',
            ja: '{書|か}かない'
          },
          {
            id: 'passive',
            ja: '{書|か}かれる'
          },
          {
            id: 'causative',
            ja: '{書|か}かせる'
          }
        ]
      },
      {
        row: 'い',
        stem: '{書|か}き',
        forms: [
          {
            id: 'masu',
            ja: '{書|か}きます'
          }
        ]
      },
      {
        row: 'う',
        stem: '{書|か}く',
        forms: [
          {
            id: 'dictionary',
            ja: '{書|か}く'
          },
          {
            id: 'prohibitive',
            ja: '{書|か}くな'
          }
        ]
      },
      {
        row: 'え',
        stem: '{書|か}け',
        forms: [
          {
            id: 'potential',
            ja: '{書|か}ける'
          },
          {
            id: 'imperative',
            ja: '{書|か}け'
          },
          {
            id: 'conditional',
            ja: '{書|か}けば'
          }
        ]
      },
      {
        row: 'お',
        stem: '{書|か}こ',
        forms: [
          {
            id: 'volitional',
            ja: '{書|か}こう'
          }
        ]
      }
    ],
    notes: [
      {
        vi: 'Động từ nhóm 1 có い ngay trước ます: khi đổi sang hàng あ thì い thành わ, không phải あ ({買|か}います → {買|か}わない, {買|か}われる, {買|か}わせる). Sang các hàng khác thì vẫn đổi bình thường ({買|か}う, {買|か}える, {買|か}おう).',
        en: 'When a Group 1 verb has い right before ます, its あ-row sound is わ, not あ ({買|か}います → {買|か}わない, {買|か}われる, {買|か}わせる). The other rows change as usual ({買|か}う, {買|か}える, {買|か}おう).'
      },
      {
        vi: 'Thể て và thể た không chia theo năm hàng âm này ({書|か}いて, {読|よ}んで, {待|ま}って). Xem cách chia ở thẻ Thể て bên dưới.',
        en: 'The て and た forms are not made from these five rows ({書|か}いて, {読|よ}んで, {待|ま}って). See the て form card below for how to make them.'
      }
    ],
    gridIntro: {
      vi: 'Mỗi hàng gồm các âm có cùng một nguyên âm: hàng あ là a (か, さ, た, ...), hàng え là e (け, せ, て, ...). Với động từ nhóm 1 khác, tìm âm đứng trước ます ở hàng い rồi nhìn theo cột của âm đó:',
      en: 'Each row shares one vowel: a in the あ row (か, さ, た, ...), e in the え row (け, せ, て, ...). For any other Group 1 verb, find the sound before ます in the い row, then follow its column:'
    },
    branchesIntro: {
      vi: 'Thể た và thể cấm chỉ chia nhanh nhất từ một thể khác:',
      en: 'The た form and the prohibitive form are quickest to make from another form:'
    },
    branches: [
      {
        from: 'te',
        to: 'ta'
      },
      {
        from: 'dictionary',
        to: 'prohibitive'
      }
    ]
  },
  details: {
    title: {
      vi: 'Cách chia và cách dùng từng thể',
      en: 'How to make and use each form'
    }
  },
  plain: {
    title: {
      vi: 'Thể thường là gì',
      en: 'What is the plain form?'
    },
    intro: {
      vi: 'Thể thường ({普|ふ}{通|つう}{形|けい}) là tên chung của bốn dạng: thể nguyên dạng ({書|か}く), thể ない ({書|か}かない), thể た ({書|か}いた) và quá khứ của thể ない ({書|か}かなかった). Thể nguyên dạng chỉ là một trong bốn dạng đó. Trong các bảng dưới đây, thể thường là cột Thân mật. Cột Lịch sự là các dạng ます tương ứng, không phải thể thường, chỉ đặt cạnh để so sánh. Thể thường đứng cuối câu khi nói thân mật. Kể cả trong câu lịch sự, nó cũng đứng trước と{思|おも}います, とき, ので, ...',
      en: 'The plain form ({普|ふ}{通|つう}{形|けい}) is the shared name of four forms: the dictionary form ({書|か}く), the ない form ({書|か}かない), the た form ({書|か}いた) and the past of the ない form ({書|か}かなかった). The dictionary form is only one of the four. In the tables below, the plain form is the Plain column. The Polite column shows the matching ます forms, which are not plain forms, only for comparison. In casual speech, sentences end in the plain form. Even in polite sentences, it comes before と{思|おも}います, とき, ので and so on.'
    },
    tables: [
      {
        title: {
          vi: 'Động từ',
          en: 'Verbs'
        },
        summary: {
          vi: 'Khẳng định dùng thể nguyên dạng, phủ định dùng thể ない, quá khứ dùng thể た. Quá khứ phủ định thì đổi ない thành なかった. Riêng あります có phủ định là ない, không nói あらない.',
          en: 'Affirmative: the dictionary form. Negative: the ない form. Past: the た form. Past negative: change ない to なかった. One exception: the negative of あります is ない, not あらない.'
        },
        rows: [
          {
            label: {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            polite: { ja: '{書|か}きます' },
            plain: { ja: '{書|か}く' }
          },
          {
            label: {
              vi: 'Phủ định',
              en: 'Negative'
            },
            polite: { ja: '{書|か}きません' },
            plain: { ja: '{書|か}かない' }
          },
          {
            label: {
              vi: 'Quá khứ',
              en: 'Past'
            },
            polite: { ja: '{書|か}きました' },
            plain: { ja: '{書|か}いた' }
          },
          {
            label: {
              vi: 'Quá khứ phủ định',
              en: 'Past negative'
            },
            polite: { ja: '{書|か}きませんでした' },
            plain: { ja: '{書|か}かなかった' }
          }
        ]
      },
      {
        title: {
          vi: 'Tính từ い',
          en: 'い-adjectives'
        },
        summary: {
          vi: 'Bỏ です. Phủ định thì đổi い cuối thành くない, quá khứ thành かった, quá khứ phủ định thành くなかった. Riêng いい đổi thành よくない, よかった, よくなかった. 〜たい và {欲|ほ}しい cũng đổi như vậy.',
          en: 'Drop です. Change the final い to くない for the negative, to かった for the past, and to くなかった for the past negative. The exception is いい, which becomes よくない, よかった, よくなかった. 〜たい and {欲|ほ}しい change like other い-adjectives.'
        },
        rows: [
          {
            label: {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            polite: { ja: '{高|たか}いです' },
            plain: { ja: '{高|たか}い' }
          },
          {
            label: {
              vi: 'Phủ định',
              en: 'Negative'
            },
            polite: { ja: '{高|たか}くないです' },
            plain: { ja: '{高|たか}くない' }
          },
          {
            label: {
              vi: 'Quá khứ',
              en: 'Past'
            },
            polite: { ja: '{高|たか}かったです' },
            plain: { ja: '{高|たか}かった' }
          },
          {
            label: {
              vi: 'Quá khứ phủ định',
              en: 'Past negative'
            },
            polite: { ja: '{高|たか}くなかったです' },
            plain: { ja: '{高|たか}くなかった' }
          }
        ]
      },
      {
        title: {
          vi: 'Tính từ な',
          en: 'な-adjectives'
        },
        summary: {
          vi: 'Đổi です thành だ, じゃありません thành じゃない, でした thành だった, じゃありませんでした thành じゃなかった.',
          en: 'Change です to だ, じゃありません to じゃない, でした to だった, and じゃありませんでした to じゃなかった.'
        },
        rows: [
          {
            label: {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            polite: { ja: '{暇|ひま}です' },
            plain: { ja: '{暇|ひま}だ' }
          },
          {
            label: {
              vi: 'Phủ định',
              en: 'Negative'
            },
            polite: { ja: '{暇|ひま}じゃありません' },
            plain: { ja: '{暇|ひま}じゃない' }
          },
          {
            label: {
              vi: 'Quá khứ',
              en: 'Past'
            },
            polite: { ja: '{暇|ひま}でした' },
            plain: { ja: '{暇|ひま}だった' }
          },
          {
            label: {
              vi: 'Quá khứ phủ định',
              en: 'Past negative'
            },
            polite: { ja: '{暇|ひま}じゃありませんでした' },
            plain: { ja: '{暇|ひま}じゃなかった' }
          }
        ]
      },
      {
        title: {
          vi: 'Danh từ',
          en: 'Nouns'
        },
        summary: {
          vi: 'Đổi giống tính từ な.',
          en: 'They change the same way as な-adjectives.'
        },
        rows: [
          {
            label: {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            polite: {
              ja: '{学|がく}{生|せい}です'
            },
            plain: {
              ja: '{学|がく}{生|せい}だ'
            }
          },
          {
            label: {
              vi: 'Phủ định',
              en: 'Negative'
            },
            polite: {
              ja: '{学|がく}{生|せい}じゃありません'
            },
            plain: {
              ja: '{学|がく}{生|せい}じゃない'
            }
          },
          {
            label: {
              vi: 'Quá khứ',
              en: 'Past'
            },
            polite: {
              ja: '{学|がく}{生|せい}でした'
            },
            plain: {
              ja: '{学|がく}{生|せい}だった'
            }
          },
          {
            label: {
              vi: 'Quá khứ phủ định',
              en: 'Past negative'
            },
            polite: {
              ja: '{学|がく}{生|せい}じゃありませんでした'
            },
            plain: {
              ja: '{学|がく}{生|せい}じゃなかった'
            }
          }
        ]
      }
    ]
  },
  forms: [
    {
      id: 'masu',
      name: {
        vi: 'Thể ます',
        en: 'ます form'
      },
      short: {
        vi: 'ます',
        en: 'ます'
      },
      gloss: {
        vi: 'lịch sự',
        en: 'polite'
      },
      ja: 'ます{形|けい}',
      lesson: 4,
      use: {
        vi: 'Thể lịch sự, dùng với người không thân hoặc người trên.',
        en: 'The polite form, used with people you are not close to and people senior to you.'
      },
      forms: {
        group1: '{書|か}きます',
        group2: '{食|た}べます',
        group3: 'します',
        kuru: '{来|き}ます'
      },
      example: {
        lesson: 4,
        pattern: 'V ます',
        ja: '毎朝６時に起きます。'
      },
      formulas: {
        all: {
          vi: 'Trang này lấy thể ます làm điểm bắt đầu để chia các thể khác. Bỏ ます thì còn phần gốc ({書|か}き, {食|た}べ). Các mẫu 〜たい, 〜に {行|い}きます, 〜ながら, 〜なさい, 〜そうです, 〜やすい, 〜にくい gắn thẳng vào phần gốc, không giữ ます ({書|か}きたい, {書|か}きなさい, {書|か}きやすい).',
          en: 'This page takes the ます form as the starting point for the other forms. Drop ます and you have the stem ({書|か}き, {食|た}べ). The patterns 〜たい, 〜に {行|い}きます, 〜ながら, 〜なさい, 〜そうです, 〜やすい and 〜にくい attach directly to the stem, without ます ({書|か}きたい, {書|か}きなさい, {書|か}きやすい).'
        }
      },
      patterns: [
        {
          lesson: 4,
          pattern: 'V ます',
          meaning: {
            vi: 'nói lịch sự: làm, không làm, đã làm, đã không làm ({書|か}きます, {書|か}きません, {書|か}きました, {書|か}きませんでした)',
            en: 'polite speech: do, do not, did, did not ({書|か}きます, {書|か}きません, {書|か}きました, {書|か}きませんでした)'
          }
        },
        {
          lesson: 6,
          pattern: 'V ませんか',
          meaning: {
            vi: 'rủ hoặc mời ai cùng làm ({書|か}きませんか)',
            en: 'inviting someone to do something together ({書|か}きませんか)'
          }
        },
        {
          lesson: 6,
          pattern: 'V ましょう',
          meaning: {
            vi: 'rủ cùng làm, hoặc nhận lời rủ ({書|か}きましょう)',
            en: 'suggesting that you do something together, or accepting an invitation ({書|か}きましょう)'
          }
        },
        {
          lesson: 13,
          pattern: 'V-stem + たい',
          meaning: {
            vi: 'muốn làm ({書|か}きたいです)',
            en: 'wanting to do something ({書|か}きたいです)'
          }
        },
        {
          lesson: 13,
          pattern: 'Place へ V / N に {行|い}きます',
          meaning: {
            vi: 'đi đâu để làm gì ({食|た}べに {行|い}きます)',
            en: 'going somewhere to do something ({食|た}べに {行|い}きます)'
          }
        },
        {
          lesson: 28,
          pattern: 'V-ながら V',
          meaning: {
            vi: 'vừa làm việc này vừa làm việc kia ({食|た}べながら {書|か}きます)',
            en: 'doing two things at the same time ({食|た}べながら {書|か}きます)'
          }
        },
        {
          lesson: 33,
          pattern: 'V-ます なさい',
          meaning: {
            vi: 'ra lệnh, nhẹ hơn thể mệnh lệnh: bố mẹ nói với con, thầy cô nói với học sinh ({書|か}きなさい)',
            en: 'an order, softer than the imperative: parents to children, teachers to students ({書|か}きなさい)'
          }
        },
        {
          lesson: 43,
          pattern: 'V-ます そうです / Adj そうです',
          meaning: {
            vi: 'có vẻ sắp xảy ra ({雨|あめ}が {降|ふ}りそうです), hoặc trông có vẻ thế nào ({辛|から}そうです: có vẻ cay)',
            en: 'seeming about to happen ({雨|あめ}が {降|ふ}りそうです), or looking a certain way ({辛|から}そうです: it looks spicy)'
          }
        },
        {
          lesson: 44,
          pattern: 'V-ます ＋ やすい / にくい',
          meaning: {
            vi: 'dễ làm, khó làm ({書|か}きやすい, {書|か}きにくい)',
            en: 'easy or hard to do ({書|か}きやすい, {書|か}きにくい)'
          }
        }
      ]
    },
    {
      id: 'te',
      name: {
        vi: 'Thể て',
        en: 'て form'
      },
      short: {
        vi: 'て',
        en: 'て'
      },
      gloss: {
        vi: 'nối câu',
        en: 'linking'
      },
      ja: 'て{形|けい}',
      lesson: 14,
      use: {
        vi: 'Nối các hành động với nhau, và dùng trong rất nhiều mẫu câu: nhờ vả, xin phép, cấm, nói việc đang làm, ...',
        en: 'Links actions together, and is used in a great many patterns: requests, permission, prohibition, actions in progress, ...'
      },
      forms: {
        group1: '{書|か}いて',
        group2: '{食|た}べて',
        group3: 'して',
        kuru: '{来|き}て'
      },
      example: {
        lesson: 14,
        pattern: 'V-て ください',
        ja: 'ボールペンで名前を書いてください。'
      },
      practice: 'te',
      patterns: [
        {
          lesson: 14,
          pattern: 'V-て ください',
          meaning: {
            vi: 'nhờ hoặc bảo ai làm gì ({書|か}いて ください)',
            en: 'asking or telling someone to do something ({書|か}いて ください)'
          }
        },
        {
          lesson: 14,
          pattern: 'V-て います',
          meaning: {
            vi: 'việc đang làm ({書|か}いて います), các bài sau còn dùng cho trạng thái và thói quen',
            en: 'an action in progress ({書|か}いて います), and in later lessons also a state or a habit'
          }
        },
        {
          lesson: 15,
          pattern: 'V-ても いいですか / V-ても いいです',
          meaning: {
            vi: 'xin phép, cho phép ({書|か}いても いいですか)',
            en: 'asking for and giving permission ({書|か}いても いいですか)'
          }
        },
        {
          lesson: 15,
          pattern: 'V-ては いけません',
          meaning: {
            vi: 'không được làm ({書|か}いては いけません)',
            en: 'saying something is not allowed ({書|か}いては いけません)'
          }
        },
        {
          lesson: 16,
          pattern: 'V1-て、V2-て、V3',
          meaning: {
            vi: 'kể các việc làm nối tiếp nhau ({書|か}いて、{食|た}べて、{寝|ね}ます)',
            en: 'actions one after another ({書|か}いて、{食|た}べて、{寝|ね}ます)'
          }
        },
        {
          lesson: 16,
          pattern: 'V1-てから、V2',
          meaning: {
            vi: 'làm xong việc này rồi mới làm việc kia ({食|た}べてから {書|か}きます)',
            en: 'doing one thing after finishing another ({食|た}べてから {書|か}きます)'
          }
        },
        {
          lesson: 29,
          pattern: 'V-て しまいました / しまいます',
          meaning: {
            vi: 'làm xong hẳn, hoặc tiếc vì việc lỡ xảy ra ({食|た}べて しまいました)',
            en: 'finishing completely, or regret over something that happened ({食|た}べて しまいました)'
          }
        },
        {
          lesson: 30,
          pattern: 'V-て おきます',
          meaning: {
            vi: 'làm sẵn, làm trước ({書|か}いて おきます)',
            en: 'doing something in advance ({書|か}いて おきます)'
          }
        },
        {
          lesson: 40,
          pattern: 'V-て みます',
          meaning: {
            vi: 'làm thử ({食|た}べて みます)',
            en: 'trying something out ({食|た}べて みます)'
          }
        }
      ]
    },
    {
      id: 'nai',
      name: {
        vi: 'Thể ない',
        en: 'ない form'
      },
      short: {
        vi: 'ない',
        en: 'ない'
      },
      gloss: {
        vi: 'không làm',
        en: 'not'
      },
      ja: 'ない{形|けい}',
      lesson: 17,
      use: {
        vi: 'Nói phủ định một cách thân mật, và dùng trong các mẫu câu "xin đừng", "phải", "không cần".',
        en: 'The casual negative, also used in the patterns for "please don\'t", "must" and "don\'t have to".'
      },
      forms: {
        group1: '{書|か}かない',
        group2: '{食|た}べない',
        group3: 'しない',
        kuru: '{来|こ}ない'
      },
      example: {
        lesson: 17,
        pattern: 'V-ないで ください',
        ja: 'ここでたばこを吸わないでください。'
      },
      practice: 'nai',
      notes: [
        {
          vi: 'Ở các mẫu 〜なければ なりません và 〜なくても いいです, ない đổi đuôi như một tính từ い: bỏ い rồi thêm ければ hoặc くても ({書|か}かない → {書|か}かなければ, {書|か}かなくても).',
          en: 'In 〜なければ なりません and 〜なくても いいです, ない changes its ending like an い-adjective: drop い, then add ければ or くても ({書|か}かない → {書|か}かなければ, {書|か}かなくても).'
        }
      ],
      patterns: [
        {
          lesson: 17,
          pattern: 'V-ないで ください',
          meaning: {
            vi: 'xin đừng làm ({書|か}かないで ください)',
            en: 'asking someone not to do something ({書|か}かないで ください)'
          }
        },
        {
          lesson: 17,
          pattern: 'V-なければ なりません',
          meaning: {
            vi: 'phải làm ({書|か}かなければ なりません)',
            en: 'having to do something ({書|か}かなければ なりません)'
          }
        },
        {
          lesson: 17,
          pattern: 'V-なくても いいです',
          meaning: {
            vi: 'không cần làm ({書|か}かなくても いいです)',
            en: 'not having to do something ({書|か}かなくても いいです)'
          }
        },
        {
          lesson: 32,
          pattern: 'V-た / V-ない ＋ ほうが いいです',
          meaning: {
            vi: 'với V-ない: khuyên không nên làm ({書|か}かない ほうが いいです)',
            en: 'with V-ない: advice not to do something ({書|か}かない ほうが いいです)'
          }
        },
        {
          lesson: 34,
          pattern: 'V-ないで ＋ V',
          meaning: {
            vi: 'làm việc đứng sau ないで mà không làm việc đứng trước (しょうゆを つけないで {食|た}べます: ăn mà không chấm xì dầu)',
            en: 'doing what comes after ないで without doing what comes before it (しょうゆを つけないで {食|た}べます: eating something without dipping it in soy sauce)'
          }
        }
      ]
    },
    {
      id: 'dictionary',
      name: {
        vi: 'Thể nguyên dạng',
        en: 'Dictionary form'
      },
      short: {
        vi: 'Nguyên dạng',
        en: 'Dictionary'
      },
      gloss: {
        vi: 'dạng trong từ điển',
        en: 'as in dictionaries'
      },
      ja: '{辞|じ}{書|しょ}{形|けい}',
      lesson: 18,
      use: {
        vi: 'Dạng ghi trong từ điển, còn gọi là thể từ điển. Khi nói thân mật, thể này thay cho 〜ます để nói thói quen hoặc việc sẽ làm.',
        en: 'The form listed in dictionaries. In casual speech it takes the place of 〜ます, for habits and for things you will do.'
      },
      forms: {
        group1: '{書|か}く',
        group2: '{食|た}べる',
        group3: 'する',
        kuru: '{来|く}る'
      },
      example: {
        lesson: 18,
        pattern: 'V (dictionary form)',
        ja: '毎朝、新聞を読む。'
      },
      practice: 'dictionary',
      patterns: [
        {
          lesson: 18,
          pattern: 'N が できます / V-ことが できます',
          meaning: {
            vi: 'có thể làm ({書|か}く ことが できます)',
            en: 'being able to do something ({書|か}く ことが できます)'
          }
        },
        {
          lesson: 18,
          pattern: 'V / N の / time {前|まえ}に',
          meaning: {
            vi: 'với động từ: trước khi làm ({書|か}く {前|まえ}に, không thêm の)',
            en: 'with a verb: before doing something ({書|か}く {前|まえ}に, without の)'
          }
        },
        {
          lesson: 23,
          pattern: 'V (dictionary form) ＋ と',
          meaning: {
            vi: 'hễ có việc này thì việc kia luôn xảy ra ({春|はる}に なると、{暖|あたた}かく なります)',
            en: 'whenever one thing happens, another always follows ({春|はる}に なると、{暖|あたた}かく なります)'
          }
        },
        {
          lesson: 31,
          pattern: 'V-dictionary / V-ない ＋ つもりです',
          meaning: {
            vi: 'định làm, định không làm ({書|か}く つもりです, {書|か}かない つもりです)',
            en: 'intending to do or not to do something ({書|か}く つもりです, {書|か}かない つもりです)'
          }
        },
        {
          lesson: 36,
          pattern: 'V-dict / V-ない ＋ ように、V',
          meaning: {
            vi: 'mục đích là một khả năng hay kết quả ({書|か}けるように: để viết được), hoặc để tránh việc gì ({忘|わす}れないように: để không quên)',
            en: 'the purpose is an ability or a result ({書|か}けるように: so that you can write), or avoiding something ({忘|わす}れないように: so as not to forget)'
          }
        },
        {
          lesson: 38,
          pattern: 'V-dictionary ＋ のが Adj です',
          meaning: {
            vi: 'thích làm gì, làm gì giỏi, làm gì nhanh, ... ({書|か}くのが {好|す}きです)',
            en: 'liking to do something, doing it well, doing it fast, ... ({書|か}くのが {好|す}きです)'
          }
        },
        {
          lesson: 42,
          pattern: 'V-dict / N の ＋ ために、〜',
          meaning: {
            vi: 'mục đích là việc mình chủ ý làm ({書|か}くために: để viết)',
            en: 'the purpose is something you choose to do ({書|か}くために: in order to write)'
          }
        }
      ]
    },
    {
      id: 'ta',
      name: {
        vi: 'Thể た',
        en: 'た form'
      },
      short: {
        vi: 'た',
        en: 'た'
      },
      gloss: {
        vi: 'đã làm',
        en: 'did'
      },
      ja: 'た{形|けい}',
      lesson: 19,
      from: 'te',
      use: {
        vi: 'Nói quá khứ một cách thân mật, và dùng trong các mẫu câu về kinh nghiệm, lời khuyên, điều kiện.',
        en: 'The casual past, also used in patterns for experience, advice and conditions.'
      },
      forms: {
        group1: '{書|か}いた',
        group2: '{食|た}べた',
        group3: 'した',
        kuru: '{来|き}た'
      },
      example: {
        lesson: 19,
        pattern: 'V-た ことが あります',
        ja: '馬に乗ったことがあります。'
      },
      formulas: {
        all: {
          vi: 'Nhóm nào cũng vậy: lấy thể て (xem cách chia ở thẻ Thể て), đổi て thành た và で thành だ ({読|よ}んで → {読|よ}んだ, {行|い}って → {行|い}った).',
          en: 'The same for every group: take the て form (see the て form card for how to make it) and change て to た and で to だ ({読|よ}んで → {読|よ}んだ, {行|い}って → {行|い}った).'
        }
      },
      patterns: [
        {
          lesson: 19,
          pattern: 'V-た ことが あります',
          meaning: {
            vi: 'đã từng làm ({書|か}いた ことが あります)',
            en: 'having done something before ({書|か}いた ことが あります)'
          }
        },
        {
          lesson: 19,
          pattern: 'V-たり、V-たり します',
          meaning: {
            vi: 'nêu vài việc làm tiêu biểu ({書|か}いたり、{食|た}べたり します)',
            en: 'listing a few typical actions ({書|か}いたり、{食|た}べたり します)'
          }
        },
        {
          lesson: 25,
          pattern: 'V-たら',
          meaning: {
            vi: 'nếu, hoặc sau khi ({書|か}いたら)',
            en: '"if", or "after" something happens ({書|か}いたら)'
          }
        },
        {
          lesson: 32,
          pattern: 'V-た / V-ない ＋ ほうが いいです',
          meaning: {
            vi: 'với V-た: khuyên nên làm ({書|か}いた ほうが いいです)',
            en: 'with V-た: advice to do something ({書|か}いた ほうが いいです)'
          }
        },
        {
          lesson: 34,
          pattern: 'N の／V-た あとで、V',
          meaning: {
            vi: 'sau khi làm ({食|た}べた あとで、{書|か}きます)',
            en: 'after doing something ({食|た}べた あとで、{書|か}きます)'
          }
        },
        {
          lesson: 46,
          pattern: 'V-た ばかり',
          meaning: {
            vi: 'vừa mới làm ({食|た}べた ばかりです)',
            en: 'having just done something ({食|た}べた ばかりです)'
          }
        }
      ]
    },
    {
      id: 'potential',
      name: {
        vi: 'Thể khả năng',
        en: 'Potential form'
      },
      short: {
        vi: 'Khả năng',
        en: 'Potential'
      },
      gloss: {
        vi: 'làm được',
        en: 'can'
      },
      ja: '{可|か}{能|のう}{形|けい}',
      lesson: 27,
      use: {
        vi: 'Nói rằng làm được việc gì, do có khả năng hoặc do hoàn cảnh cho phép.',
        en: 'Says that you can do something, because you have the ability or because the situation allows it.'
      },
      forms: {
        group1: '{書|か}ける',
        group2: '{食|た}べられる',
        group3: 'できる',
        kuru: '{来|こ}られる'
      },
      example: {
        lesson: 27,
        pattern: 'V-potential',
        ja: '私は日本語が話せます。'
      },
      formulas: {
        group1: {
          vi: 'đổi âm trước ます sang hàng え, ます thành る',
          en: 'move the sound before ます to the え row, change ます to る'
        },
        group2: {
          vi: 'bỏ ます, thêm られる',
          en: 'drop ます, add られる'
        }
      },
      notes: [
        {
          vi: 'Cùng nghĩa với thể nguyên dạng + ことが できます (bài 18), nhưng gọn hơn và hay dùng hơn khi nói chuyện.',
          en: 'It means the same as the dictionary form + ことが できます (Lesson 18), but it is shorter and more common in conversation.'
        },
        {
          vi: 'Trợ từ を đổi thành が ({漢|かん}{字|じ}を{書|か}きます → {漢|かん}{字|じ}が{書|か}けます), riêng を dùng cho nơi đi qua thì giữ nguyên ({空|そら}を{飛|と}べます). Các trợ từ khác cũng giữ nguyên.',
          en: 'The particle を becomes が ({漢|かん}{字|じ}を{書|か}きます → {漢|かん}{字|じ}が{書|か}けます), except the を that marks a place you pass through, which stays ({空|そら}を{飛|と}べます). Other particles stay the same too.'
        },
        {
          vi: 'わかります tự nó đã có nghĩa "hiểu được", nên không có thể khả năng.',
          en: 'わかります already means "can understand", so it has no potential form.'
        },
        {
          vi: 'Chia xong thì thành động từ nhóm 2: {書|か}ける → {書|か}けます, {書|か}けません.',
          en: 'The result is a Group 2 verb: {書|か}ける → {書|か}けます, {書|か}けません.'
        }
      ],
      patterns: [
        {
          lesson: 36,
          pattern: 'V-dict ＋ ように なります',
          meaning: {
            vi: 'trước đây không làm được, giờ làm được ({書|か}けるように なります)',
            en: 'becoming able to do something you could not do before ({書|か}けるように なります)'
          }
        }
      ]
    },
    {
      id: 'volitional',
      name: {
        vi: 'Thể ý định',
        en: 'Volitional form'
      },
      short: {
        vi: 'Ý định',
        en: 'Volitional'
      },
      gloss: {
        vi: 'cùng làm nào',
        en: "let's"
      },
      ja: '{意|い}{向|こう}{形|けい}',
      lesson: 31,
      use: {
        vi: 'Dạng thân mật của 〜ましょう, dùng để rủ ai cùng làm. Ghép với と {思|おも}っています thì nói điều mình đang định làm.',
        en: 'The casual version of 〜ましょう, used to suggest doing something together. With と {思|おも}っています it says what you are planning to do.'
      },
      forms: {
        group1: '{書|か}こう',
        group2: '{食|た}べよう',
        group3: 'しよう',
        kuru: '{来|こ}よう'
      },
      example: {
        lesson: 31,
        pattern: 'V-volitional',
        ja: 'もう遅いから、帰ろう。'
      },
      formulas: {
        group1: {
          vi: 'đổi âm trước ます sang hàng お, ます thành う',
          en: 'move the sound before ます to the お row, change ます to う'
        },
        group2: {
          vi: 'bỏ ます, thêm よう',
          en: 'drop ます, add よう'
        }
      },
      patterns: [
        {
          lesson: 31,
          pattern: 'V-volitional と {思|おも}っています',
          meaning: {
            vi: 'đang định làm ({書|か}こうと {思|おも}って います)',
            en: 'planning to do something ({書|か}こうと {思|おも}って います)'
          }
        }
      ]
    },
    {
      id: 'imperative',
      name: {
        vi: 'Thể mệnh lệnh',
        en: 'Imperative form'
      },
      short: {
        vi: 'Mệnh lệnh',
        en: 'Imperative'
      },
      gloss: {
        vi: 'làm đi!',
        en: 'do it!'
      },
      ja: '{命|めい}{令|れい}{形|けい}',
      lesson: 33,
      use: {
        vi: 'Ra lệnh. Nghe rất gắt, chủ yếu nam giới dùng với người dưới, con cái hoặc bạn thân. Còn gặp trên biển báo, khi cổ vũ, lúc khẩn cấp, ...',
        en: 'Gives an order. It sounds very harsh, and is mostly used by men with people below them, their children or close friends. You also see it on signs and hear it in cheers, emergencies and so on.'
      },
      forms: {
        group1: '{書|か}け',
        group2: '{食|た}べろ',
        group3: 'しろ',
        kuru: '{来|こ}い'
      },
      example: {
        lesson: 33,
        pattern: 'Imperative / Prohibitive',
        ja: '逃げろ！'
      },
      formulas: {
        group1: {
          vi: 'đổi âm trước ます sang hàng え, bỏ ます',
          en: 'move the sound before ます to the え row, drop ます'
        },
        group2: {
          vi: 'bỏ ます, thêm ろ',
          en: 'drop ます, add ろ'
        }
      },
      notes: [
        {
          vi: 'くれます là ngoại lệ: thể mệnh lệnh của nó là くれ, không phải くれろ.',
          en: 'くれます is an exception: its imperative is くれ, not くれろ.'
        },
        {
          vi: 'Động từ chỉ trạng thái như あります, できます, わかります không chia sang thể mệnh lệnh.',
          en: 'Verbs that describe a state, such as あります, できます and わかります, have no imperative form.'
        },
        {
          vi: 'Muốn nói nhẹ hơn thì bỏ ます, thêm なさい ({書|か}きなさい). Bố mẹ hay dùng với con, thầy cô hay dùng với học sinh.',
          en: 'For a softer order, drop ます and add なさい ({書|か}きなさい). Parents use it with children and teachers with students.'
        }
      ],
      patterns: [
        {
          lesson: 33,
          pattern: 'X は Y という {意|い}{味|み}です',
          meaning: {
            vi: 'giải thích nghĩa của biển báo, ký hiệu, ... ({止|と}まれという {意|い}{味|み}です: nghĩa là "dừng lại")',
            en: 'explaining what something means, such as a sign or a symbol ({止|と}まれという {意|い}{味|み}です: it means "stop")'
          }
        }
      ]
    },
    {
      id: 'prohibitive',
      name: {
        vi: 'Thể cấm chỉ',
        en: 'Prohibitive form'
      },
      short: {
        vi: 'Cấm chỉ',
        en: 'Prohibitive'
      },
      gloss: {
        vi: 'đừng làm!',
        en: "don't!"
      },
      ja: '{禁|きん}{止|し}{形|けい}',
      lesson: 33,
      from: 'dictionary',
      use: {
        vi: 'Cấm ai làm gì, tức là "đừng ...". Cũng gắt như thể mệnh lệnh và dùng trong những trường hợp tương tự.',
        en: 'Forbids an action: "don\'t ...". It is as harsh as the imperative and used in similar situations.'
      },
      forms: {
        group1: '{書|か}くな',
        group2: '{食|た}べるな',
        group3: 'するな',
        kuru: '{来|く}るな'
      },
      example: {
        lesson: 33,
        pattern: 'Imperative / Prohibitive',
        ja: 'エレベーターを使うな。'
      },
      formulas: {
        all: {
          vi: 'Nhóm nào cũng vậy: thể nguyên dạng thêm な.',
          en: 'The same for every group: the dictionary form plus な.'
        }
      },
      patterns: [
        {
          lesson: 33,
          pattern: 'X は Y という {意|い}{味|み}です',
          meaning: {
            vi: 'giải thích nghĩa của biển báo, ký hiệu, ... ({入|はい}るなという {意|い}{味|み}です: nghĩa là "cấm vào")',
            en: 'explaining what something means, such as a sign or a symbol ({入|はい}るなという {意|い}{味|み}です: it means "do not enter")'
          }
        }
      ]
    },
    {
      id: 'conditional',
      name: {
        vi: 'Thể điều kiện',
        en: 'Conditional form'
      },
      short: {
        vi: 'Điều kiện',
        en: 'Conditional'
      },
      gloss: {
        vi: 'nếu làm',
        en: 'if'
      },
      ja: '{条|じょう}{件|けん}{形|けい}',
      lesson: 35,
      use: {
        vi: 'Nói "nếu A thì B": A là điều kiện cần có để B xảy ra.',
        en: 'Says "if A, then B": A is the condition that must be met for B to happen.'
      },
      forms: {
        group1: '{書|か}けば',
        group2: '{食|た}べれば',
        group3: 'すれば',
        kuru: '{来|く}れば'
      },
      example: {
        lesson: 35,
        pattern: 'V-ば',
        ja: 'ボタンを押せば、窓が開きます。'
      },
      formulas: {
        group1: {
          vi: 'đổi âm trước ます sang hàng え, ます thành ば',
          en: 'move the sound before ます to the え row, change ます to ば'
        },
        group2: {
          vi: 'bỏ ます, thêm れば',
          en: 'drop ます, add れば'
        }
      },
      tables: [
        {
          title: {
            vi: 'Tính từ い',
            en: 'い-adjectives'
          },
          summary: {
            vi: 'Bỏ い, thêm ければ. Phủ định: đổi い thành くなければ. Riêng いい thành よければ, よくなければ.',
            en: 'Drop い and add ければ. Negative: change い to くなければ. Only いい becomes よければ, よくなければ.'
          },
          columns: [
            {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            {
              vi: 'Phủ định',
              en: 'Negative'
            }
          ],
          rows: [
            {
              label: {
                vi: 'たかい',
                en: 'たかい'
              },
              polite: { ja: '{高|たか}ければ' },
              plain: { ja: '{高|たか}くなければ' }
            },
            {
              label: {
                vi: 'いい',
                en: 'いい'
              },
              polite: { ja: 'よければ' },
              plain: { ja: 'よくなければ' }
            }
          ]
        },
        {
          title: {
            vi: 'Tính từ な',
            en: 'な-adjectives'
          },
          summary: {
            vi: 'Bỏ な, thêm なら. Phủ định: thêm じゃなければ.',
            en: 'Drop な and add なら. Negative: add じゃなければ.'
          },
          columns: [
            {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            {
              vi: 'Phủ định',
              en: 'Negative'
            }
          ],
          rows: [
            {
              label: {
                vi: 'ひま [な]',
                en: 'ひま [な]'
              },
              polite: { ja: '{暇|ひま}なら' },
              plain: { ja: '{暇|ひま}じゃなければ' }
            }
          ]
        },
        {
          title: {
            vi: 'Danh từ',
            en: 'Nouns'
          },
          summary: {
            vi: 'Thêm なら. Phủ định: thêm じゃなければ.',
            en: 'Add なら. Negative: add じゃなければ.'
          },
          columns: [
            {
              vi: 'Khẳng định',
              en: 'Affirmative'
            },
            {
              vi: 'Phủ định',
              en: 'Negative'
            }
          ],
          rows: [
            {
              label: {
                vi: 'あめ',
                en: 'あめ'
              },
              polite: { ja: '{雨|あめ}なら' },
              plain: { ja: '{雨|あめ}じゃなければ' }
            }
          ]
        }
      ],
      notes: [
        {
          vi: 'Phủ định: lấy thể ない, bỏ い, thêm ければ ({書|か}かない → {書|か}かなければ). Mẫu 〜なければ なりません của bài 17 chính là dạng này.',
          en: 'Negative: take the ない form, drop い and add ければ ({書|か}かない → {書|か}かなければ). The pattern 〜なければ なりません from Lesson 17 uses exactly this form.'
        },
        {
          vi: 'Vế sau của 〜ば thường không nói ý định, mong muốn hay lời nhờ. Muốn nói những điều đó thì dùng 〜たら ({東|とう}{京|きょう}へ {来|き}たら、{連|れん}{絡|らく}して ください, không nói {来|く}れば). Cũng có trường hợp vẫn dùng được 〜ば, xem ở bài 35.',
          en: 'The clause after 〜ば does not usually express an intention, a wish or a request. For those, use 〜たら ({東|とう}{京|きょう}へ {来|き}たら、{連|れん}{絡|らく}して ください, not {来|く}れば). In some cases 〜ば is still possible, see Lesson 35.'
        }
      ],
      patterns: [
        {
          lesson: 35,
          pattern: '{疑|ぎ}{問|もん}{詞|し} ＋ V-ば いいですか',
          meaning: {
            vi: 'xin lời khuyên: nên làm gì, làm thế nào, ... (どう すれば いいですか)',
            en: 'asking for advice: what to do, how to do it, ... (どう すれば いいですか)'
          }
        },
        {
          lesson: 35,
          pattern: '〜ば 〜ほど',
          meaning: {
            vi: 'càng ... càng ..., ngay trước ほど là thể nguyên dạng ({書|か}けば {書|か}くほど)',
            en: '"the more ..., the more ...", with the dictionary form right before ほど ({書|か}けば {書|か}くほど)'
          }
        }
      ]
    },
    {
      id: 'passive',
      name: {
        vi: 'Thể bị động',
        en: 'Passive form'
      },
      short: {
        vi: 'Bị động',
        en: 'Passive'
      },
      gloss: {
        vi: 'bị (được) ai làm gì',
        en: 'is done'
      },
      ja: '{受|うけ}{身|み}{形|けい}',
      lesson: 37,
      use: {
        vi: 'Kể một việc theo góc nhìn của người bị (hoặc được) người khác làm gì. Cũng dùng để kể một việc mà không cần nói ai làm.',
        en: 'Describes an event from the point of view of the person it is done to. It can also describe an event without saying who did it.'
      },
      forms: {
        group1: '{書|か}かれる',
        group2: '{食|た}べられる',
        group3: 'される',
        kuru: '{来|こ}られる'
      },
      example: {
        lesson: 37,
        pattern: 'N1 は N2 に V-passive',
        ja: '犬にかまれました。'
      },
      formulas: {
        group1: {
          vi: 'đổi âm trước ます sang hàng あ, ます thành れる (riêng い thành わ)',
          en: 'move the sound before ます to the あ row, change ます to れる (but い becomes わ)'
        },
        group2: {
          vi: 'bỏ ます, thêm られる',
          en: 'drop ます, add られる'
        }
      },
      notes: [
        {
          vi: 'Ở nhóm 2 và {来|き}ます, thể bị động giống hệt thể khả năng. Nhìn trợ từ và ngữ cảnh để phân biệt.',
          en: 'For Group 2 verbs and {来|き}ます, the passive looks exactly like the potential form. Tell them apart by the particles and the context.'
        },
        {
          vi: 'Chia xong thì thành động từ nhóm 2: {書|か}かれる → {書|か}かれます, {書|か}かれました.',
          en: 'The result is a Group 2 verb: {書|か}かれる → {書|か}かれます, {書|か}かれました.'
        }
      ],
      patterns: [
        {
          lesson: 37,
          pattern: 'N1 は N2 に V-passive',
          meaning: {
            vi: 'bị hoặc được ai làm gì ({部|ぶ}{長|ちょう}に {呼|よ}ばれました)',
            en: 'having something done to you by someone ({部|ぶ}{長|ちょう}に {呼|よ}ばれました)'
          }
        },
        {
          lesson: 37,
          pattern: 'N1 は N2 に N3 を V-passive',
          meaning: {
            vi: 'bị ai làm gì với đồ vật hay bộ phận cơ thể của mình ({犬|いぬ}に {手|て}を かまれました)',
            en: 'being affected when someone does something to your belongings or a part of your body ({犬|いぬ}に {手|て}を かまれました)'
          }
        },
        {
          lesson: 37,
          pattern: 'N が / は V-passive (event)',
          meaning: {
            vi: 'kể một việc mà không cần nói ai làm (この {本|ほん}は {世|せ}{界|かい}{中|じゅう}で {読|よ}まれて います)',
            en: 'describing an event without saying who did it (この {本|ほん}は {世|せ}{界|かい}{中|じゅう}で {読|よ}まれて います)'
          }
        },
        {
          lesson: 49,
          pattern: 'V-られます (sonkeigo)',
          meaning: {
            vi: 'dùng chính thể bị động làm kính ngữ, nói về việc làm của người trên ({書|か}かれます, {来|こ}られます)',
            en: 'the passive form itself used as an honorific, for what someone senior does ({書|か}かれます, {来|こ}られます)'
          }
        }
      ]
    },
    {
      id: 'causative',
      name: {
        vi: 'Thể sai khiến',
        en: 'Causative form'
      },
      short: {
        vi: 'Sai khiến',
        en: 'Causative'
      },
      gloss: {
        vi: 'bắt làm, cho phép làm',
        en: 'make, let'
      },
      ja: '{使|し}{役|えき}{形|けい}',
      lesson: 48,
      use: {
        vi: 'Người trên bắt hoặc cho phép người dưới làm gì. Dựa vào ngữ cảnh để biết là bắt hay cho phép.',
        en: 'Someone senior makes or lets someone junior do something. The context tells you which.'
      },
      forms: {
        group1: '{書|か}かせる',
        group2: '{食|た}べさせる',
        group3: 'させる',
        kuru: '{来|こ}させる'
      },
      example: {
        lesson: 48,
        pattern: 'V-させる',
        ja: '私は娘を自由に遊ばせました。'
      },
      formulas: {
        group1: {
          vi: 'đổi âm trước ます sang hàng あ, ます thành せる (riêng い thành わ)',
          en: 'move the sound before ます to the あ row, change ます to せる (but い becomes わ)'
        },
        group2: {
          vi: 'bỏ ます, thêm させる',
          en: 'drop ます, add させる'
        }
      },
      notes: [
        {
          vi: 'Đừng nhầm với thể bị động: {食|た}べられる là bị ăn, còn {食|た}べさせる là bắt ăn hoặc cho ăn.',
          en: 'Do not mix it up with the passive: {食|た}べられる is "to be eaten", while {食|た}べさせる is "to make or let someone eat".'
        },
        {
          vi: 'Chia xong thì thành động từ nhóm 2: {書|か}かせる → {書|か}かせます, {書|か}かせました.',
          en: 'The result is a Group 2 verb: {書|か}かせる → {書|か}かせます, {書|か}かせました.'
        }
      ],
      patterns: [
        {
          lesson: 48,
          pattern: 'N を / N に (causee)',
          meaning: {
            vi: 'dùng を cho người bị bắt làm hoặc được cho phép làm ({娘|むすめ}を {遊|あそ}ばせます), nếu câu đã có を khác thì dùng に ({生|せい}{徒|と}に {意|い}{見|けん}を {言|い}わせます)',
            en: 'the person made or allowed to act takes を ({娘|むすめ}を {遊|あそ}ばせます), but に when the sentence already has another を ({生|せい}{徒|と}に {意|い}{見|けん}を {言|い}わせます)'
          }
        },
        {
          lesson: 48,
          pattern: 'V-させて いただけませんか',
          meaning: {
            vi: 'xin phép được làm, rất lịch sự ({書|か}かせて いただけませんか, {食|た}べさせて いただけませんか)',
            en: 'asking very politely to be allowed to do something ({書|か}かせて いただけませんか, {食|た}べさせて いただけませんか)'
          }
        }
      ]
    }
  ]
};

/** The verb forms guide in the language of the page. */
export function getVerbFormsGuide(locale: Locale): VerbFormsGuide {
  return inLocale(verbFormsGuide, locale);
}
