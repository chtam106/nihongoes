import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson24SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N1 に N2 を くれます',
      items: [
        {
          prompt: { en: 'My sister gave me sweets.', vi: 'Em gái cho tôi bánh kẹo.' },
          jp: '妹が 私に お菓子を くれました。',
          ruby: [
            { base: '妹', reading: 'いもうと' },
            { base: '私', reading: 'わたし' },
            { base: '菓', reading: 'か' },
            { base: '子', reading: 'し' }
          ]
        },
        {
          prompt: { en: 'Mother gave me a boxed lunch.', vi: 'Mẹ cho tôi cơm hộp.' },
          jp: '母が 私に 弁当を くれました。',
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '私', reading: 'わたし' },
            { base: '弁', reading: 'べん' },
            { base: '当', reading: 'とう' }
          ]
        },
        {
          prompt: { en: 'Grandfather gave me a book.', vi: 'Ông cho tôi một cuốn sách.' },
          jp: 'おじいさんが 私に 本を くれました。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '本', reading: 'ほん' }
          ]
        },
        {
          prompt: { en: 'Grandmother gave me tea.', vi: 'Bà cho tôi trà.' },
          jp: 'おばあさんが 私に お茶を くれました。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '茶', reading: 'ちゃ' }
          ]
        },
        {
          prompt: {
            en: 'A friend gave me flowers for my birthday.',
            vi: 'Bạn tôi tặng hoa nhân dịp sinh nhật.'
          },
          jp: '友達が 誕生日に 花を くれました。',
          ruby: [
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '誕', reading: 'たん' },
            { base: '生', reading: 'じょう' },
            { base: '日', reading: 'び' },
            { base: '花', reading: 'はな' }
          ]
        }
      ]
    },
    {
      pattern: 'V-て あげます',
      items: [
        {
          prompt: {
            en: 'I showed Yuki around the university.',
            vi: 'Tôi hướng dẫn Yuki tham quan đại học.'
          },
          jp: '私は ゆきさんに 大学を 案内して あげました。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '大', reading: 'だい' },
            { base: '学', reading: 'がく' },
            { base: '案', reading: 'あん' },
            { base: '内', reading: 'ない' }
          ]
        },
        {
          prompt: {
            en: 'I will introduce Maria to Alex.',
            vi: 'Tôi sẽ giới thiệu Maria với Alex.'
          },
          jp: '私は アレックスさんに マリアさんを 紹介して あげます。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '紹', reading: 'しょう' },
            { base: '介', reading: 'かい' }
          ]
        },
        {
          prompt: {
            en: 'I will see Yuki off to the station.',
            vi: 'Tôi sẽ tiễn Yuki đến ga.'
          },
          jp: '私は ゆきさんを 駅まで 送って あげます。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '駅', reading: 'えき' },
            { base: '送', reading: 'おく' }
          ]
        },
        {
          prompt: {
            en: 'I will make coffee for Grandpa.',
            vi: 'Tôi sẽ pha cà phê cho ông.'
          },
          jp: '私は おじいちゃんに コーヒーを 入れて あげます。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '入', reading: 'い' }
          ]
        },
        {
          prompt: {
            en: 'I helped my younger brother with his homework.',
            vi: 'Tôi đã giảng bài tập cho em trai.'
          },
          jp: '私は 弟に 宿題を 教えて あげました。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '弟', reading: 'おとうと' },
            { base: '宿', reading: 'しゅく' },
            { base: '題', reading: 'だい' },
            { base: '教', reading: 'おし' }
          ]
        }
      ]
    },
    {
      pattern: 'V-て もらいます',
      items: [
        {
          prompt: {
            en: 'Tanaka introduced Maria to me.',
            vi: 'Tanaka giới thiệu Maria cho tôi.'
          },
          jp: '私は 田中さんに マリアさんを 紹介して もらいました。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '紹', reading: 'しょう' },
            { base: '介', reading: 'かい' }
          ]
        },
        {
          prompt: {
            en: 'I had the meaning explained to me.',
            vi: 'Tôi được giải thích nghĩa.'
          },
          jp: '私は 先生に 意味を 説明して もらいました。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '意', reading: 'い' },
            { base: '味', reading: 'み' },
            { base: '説', reading: 'せつ' },
            { base: '明', reading: 'めい' }
          ]
        },
        {
          prompt: { en: 'My friends helped me move.', vi: 'Tôi được bạn bè giúp chuyển nhà.' },
          jp: '友達に 引っ越しを 手伝って もらいました。',
          ruby: [
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '引', reading: 'ひ' },
            { base: '越', reading: 'こ' },
            { base: '手', reading: 'て' },
            { base: '伝', reading: 'つだ' }
          ]
        },
        {
          prompt: {
            en: 'I borrowed a station wagon.',
            vi: 'Tôi mượn xe wagon.'
          },
          jp: '私は 田中さんに ワゴン車を 貸して もらいました。',
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '車', reading: 'しゃ' },
            { base: '貸', reading: 'か' }
          ]
        },
        {
          prompt: {
            en: 'I could not do it by myself, so I got help.',
            vi: 'Tôi không làm được một mình nên được giúp.'
          },
          jp: '自分で できませんから、手伝って もらいました。',
          ruby: [
            { base: '自', reading: 'じ' },
            { base: '分', reading: 'ぶん' },
            { base: '手', reading: 'て' },
            { base: '伝', reading: 'つだ' }
          ]
        }
      ]
    },
    {
      pattern: 'V-て くれます',
      items: [
        {
          prompt: { en: 'Grandma buys sweets for us.', vi: 'Bà mua bánh kẹo cho chúng ta.' },
          jp: 'おばあちゃんが お菓子を 買って くれます。',
          ruby: [
            { base: '菓', reading: 'か' },
            { base: '子', reading: 'し' },
            { base: '買', reading: 'か' }
          ]
        },
        {
          prompt: {
            en: 'Father took the children along for us.',
            vi: 'Bố dẫn bọn trẻ đi giúp chúng tôi.'
          },
          jp: '父が 子供を 連れて 行って くれました。',
          ruby: [
            { base: '父', reading: 'ちち' },
            { base: '子', reading: 'こ' },
            { base: '供', reading: 'ども' },
            { base: '連', reading: 'つ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          prompt: {
            en: 'Yuki brought a friend along for us.',
            vi: 'Yuki dẫn bạn của mình đến giúp chúng tôi.'
          },
          jp: 'ゆきさんが 友達を 連れて 来て くれました。',
          ruby: [
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '連', reading: 'つ' },
            { base: '来', reading: 'き' }
          ]
        },
        {
          prompt: {
            en: 'Grandpa made coffee for us.',
            vi: 'Ông pha cà phê cho chúng tôi.'
          },
          jp: 'おじいちゃんが コーヒーを 入れて くれました。',
          ruby: [{ base: '入', reading: 'い' }]
        },
        {
          prompt: {
            en: 'Ms. Sato drove me to the station.',
            vi: 'Chị Sato đã chở tôi ra ga bằng ô tô.'
          },
          jp: '佐藤さんが 駅まで 車で 送って くれました。',
          ruby: [
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '駅', reading: 'えき' },
            { base: '車', reading: 'くるま' },
            { base: '送', reading: 'おく' }
          ]
        }
      ]
    },
    {
      pattern: 'N1 は N2 が V',
      items: [
        {
          prompt: { en: 'My mother made this cake.', vi: 'Chiếc bánh này là mẹ tôi làm.' },
          jp: 'この ケーキは 母が 作りました。',
          ruby: [
            { base: '母', reading: 'はは' },
            { base: '作', reading: 'つく' }
          ]
        },
        {
          prompt: { en: 'My father gave me this watch.', vi: 'Chiếc đồng hồ này là bố tôi tặng.' },
          jp: 'この 時計は 父が くれました。',
          ruby: [
            { base: '時', reading: 'と' },
            { base: '計', reading: 'けい' },
            { base: '父', reading: 'ちち' }
          ]
        },
        {
          prompt: {
            en: 'My older brother took this photo.',
            vi: 'Bức ảnh này là anh trai tôi chụp.'
          },
          jp: 'この 写真は 兄が 撮りました。',
          ruby: [
            { base: '写', reading: 'しゃ' },
            { base: '真', reading: 'しん' },
            { base: '兄', reading: 'あに' },
            { base: '撮', reading: 'と' }
          ]
        },
        {
          prompt: {
            en: 'Mr. Sato explained this word to me.',
            vi: 'Từ này là anh Sato giải thích cho tôi.'
          },
          jp: 'この 言葉は 佐藤さんが 説明して くれました。',
          ruby: [
            { base: '言', reading: 'こと' },
            { base: '葉', reading: 'ば' },
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '説', reading: 'せつ' },
            { base: '明', reading: 'めい' }
          ]
        },
        {
          prompt: {
            en: 'Mr. Tanaka fixed this bicycle for me.',
            vi: 'Chiếc xe đạp này là anh Tanaka sửa cho tôi.'
          },
          jp: 'この 自転車は 田中さんが 直して くれました。',
          ruby: [
            { base: '自', reading: 'じ' },
            { base: '転', reading: 'てん' },
            { base: '車', reading: 'しゃ' },
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '直', reading: 'なお' }
          ]
        },
        {
          prompt: { en: 'My grandmother made these sweets.', vi: 'Bánh kẹo này là bà tôi làm.' },
          jp: 'この お菓子は おばあちゃんが 作りました。',
          ruby: [
            { base: '菓', reading: 'か' },
            { base: '子', reading: 'し' },
            { base: '作', reading: 'つく' }
          ]
        }
      ]
    }
  ],
  phrases: []
};
