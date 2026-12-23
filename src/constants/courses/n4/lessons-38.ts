import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 38 (の nominalization, 知っていますか, 時, ～のに). */
export const n4Lesson38: Lesson = {
  id: 'lesson-38',
  number: 38,
  title: {
    en: 'I forgot to turn off the light',
    vi: 'Tôi quên tắt đèn mất rồi'
  },
  focus: {
    en: 'Turn actions into topics with の, ask whether someone knows with 知っていますか, state when with 時, and express contrast with ～のに.',
    vi: 'Biến hành động thành chủ đề với の, hỏi biết hay không với 知っていますか, nói thời điểm với 時, và đối lập với ～のに.'
  },
  vocab: [
    {
      word: '{参|さん}{加|か}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to participate [旅行に～: in a trip]', vi: 'tham gia [~ đi du lịch]' }
    },
    {
      word: '{育|そだ}てます',
      partOfSpeech: 'verb',
      meaning: { en: 'to raise, to bring up', vi: 'chăm sóc, nuôi dưỡng' }
    },
    {
      word: '{運|はこ}びます',
      partOfSpeech: 'verb',
      meaning: { en: 'to carry, to transport', vi: 'vận chuyển' }
    },
    {
      word: '{入|にゅう}{院|いん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to be hospitalized', vi: 'nhập viện' }
    },
    {
      word: '{退|たい}{院|いん}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to leave the hospital', vi: 'ra viện' }
    },
    {
      word: '{入|い}れます',
      partOfSpeech: 'verb',
      meaning: { en: 'to turn on [電源を～: power]', vi: 'bật [điện nguồn]' }
    },
    {
      word: '{切|き}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to turn off [電源を～: power]', vi: 'tắt [điện nguồn]' }
    },
    {
      word: '{掛|か}けます',
      partOfSpeech: 'verb',
      meaning: { en: 'to lock [かぎを～: a key]', vi: 'khóa [ổ khóa]' }
    },
    {
      word: 'つきます',
      partOfSpeech: 'verb',
      meaning: { en: 'to lie [うそを～: a lie]', vi: 'nói [うそを～: dối]' }
    },
    {
      word: '{気|き}{持|も}ちがいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'noun' },
      meaning: { en: 'to feel good, pleasant', vi: 'tâm trạng sảng khoái, tốt' }
    },
    {
      word: '{気|き}{持|も}ちが{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'noun' },
      meaning: { en: 'to feel bad, unpleasant', vi: 'tâm trạng không tốt' }
    },
    {
      word: '{大|おお}きな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
      meaning: { en: 'big, large (attributive)', vi: '~ lớn, ~ to' }
    },
    {
      word: '{小|ちい}さな',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
      meaning: { en: 'small, little (attributive)', vi: '~ bé, ~ nhỏ' }
    },
    {
      word: '{赤|あか}ちゃん',
      partOfSpeech: 'noun',
      meaning: { en: 'baby', vi: 'em bé' }
    },
    {
      word: '{小|しょう}{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'elementary school', vi: 'trường tiểu học' }
    },
    {
      word: '{中|ちゅう}{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'junior high school', vi: 'trường trung học cơ sở' }
    },
    {
      word: '{駅|えき}{前|まえ}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'in front of the station', vi: 'trước ga' }
    },
    {
      word: '{海|かい}{岸|がん}',
      partOfSpeech: 'noun',
      meaning: { en: 'coast, seashore', vi: 'bờ biển' }
    },
    {
      word: '{工|こう}{場|じょう}',
      partOfSpeech: 'noun',
      meaning: { en: 'factory', vi: 'nhà máy' }
    },
    {
      word: '{村|むら}',
      partOfSpeech: 'noun',
      meaning: { en: 'village', vi: 'làng' }
    },
    {
      word: 'かな',
      partOfSpeech: 'noun',
      meaning: { en: 'kana script', vi: 'chữ kana' }
    },
    {
      word: '{指|ゆび}{輪|わ}',
      partOfSpeech: 'noun',
      meaning: { en: 'ring (jewelry)', vi: 'chiếc nhẫn' }
    },
    {
      word: '{電|でん}{源|げん}',
      partOfSpeech: 'noun',
      meaning: { en: 'power source, power switch', vi: 'điện nguồn' }
    },
    {
      word: '{習|しゅう}{慣|かん}',
      partOfSpeech: 'noun',
      meaning: { en: 'habit, custom', vi: 'thói quen, tập quán' }
    },
    {
      word: '{健|けん}{康|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'health', vi: 'sức khỏe' }
    },
    {
      word: '～{製|せい}',
      partOfSpeech: 'suffix',
      meaning: { en: 'made in ~', vi: 'hàng ~' }
    },
    {
      word: 'おととし',
      partOfSpeech: 'noun',
      meaning: { en: 'the year before last', vi: 'năm kia' }
    },
    {
      word: 'いけない',
      partOfSpeech: 'interjection',
      meaning: {
        en: 'Oh no (when making a mistake)',
        vi: '[A,] không được rồi (khi làm nhầm)'
      }
    },
    {
      word: 'お{先|さき}に',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: { vi: 'expression' },
      meaning: { en: 'before you (I am leaving first)', vi: 'Tôi (xin phép) về trước' }
    },
    {
      word: '{回|かい}{覧|らん}',
      partOfSpeech: 'noun',
      meaning: { en: 'office circular, notice sheet', vi: 'tài liệu thông báo' }
    },
    {
      word: '{研|けん}{究|きゅう}{室|しつ}',
      partOfSpeech: 'noun',
      meaning: { en: "research office, professor's office", vi: 'phòng nghiên cứu' }
    },
    {
      word: 'きちんと',
      partOfSpeech: 'adverb',
      meaning: { en: 'neatly, properly', vi: 'ngay ngắn' }
    },
    {
      word: '{整|せい}{理|り}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to organize, to tidy up', vi: 'sắp xếp' }
    },
    {
      word: '{方|ほう}{法|ほう}',
      partOfSpeech: 'noun',
      meaning: { en: 'method, way', vi: 'phương pháp' }
    },
    {
      word: '～という',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
      meaning: { en: 'called ~, named ~', vi: 'có tên gọi là ~' }
    },
    {
      word: '{判|はん}{子|こ}',
      partOfSpeech: 'noun',
      meaning: { en: 'personal seal, stamp', vi: 'con dấu' }
    },
    {
      word: '{押|お}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to press, to stamp [判子を～]', vi: 'đóng [dấu]' }
    },
    {
      word: '{双|ふた}{子|ご}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'twins', vi: 'sinh đôi' }
    },
    {
      word: '{姉|しま}{妹|い}',
      partOfSpeech: 'noun',
      meaning: { en: 'sisters', vi: 'chị em' }
    },
    {
      word: '{似|に}ています',
      partOfSpeech: 'verb',
      meaning: { en: 'to resemble, to look like', vi: 'giống nhau, trông giống' }
    },
    {
      word: '{性|せい}{格|かく}',
      partOfSpeech: 'noun',
      meaning: { en: 'personality, character', vi: 'tính cách' }
    },
    {
      word: 'おとなしい',
      partOfSpeech: 'adjective',
      meaning: { en: 'quiet, gentle', vi: 'ngoan ngoãn' }
    },
    {
      word: '{優|やさ}しい',
      partOfSpeech: 'adjective',
      meaning: { en: 'kind, gentle', vi: 'hiền lành' }
    },
    {
      word: '{時|じ}{間|かん}がたちます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'expression', vi: 'expression' },
      meaning: { en: 'time passes', vi: 'thời gian trôi' }
    },
    {
      word: '{気|き}が{強|つよ}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'adjective', vi: 'noun' },
      meaning: { en: 'strong-willed', vi: 'tính cách mạnh mẽ' }
    },
    {
      word: 'けんかします',
      partOfSpeech: 'verb',
      meaning: { en: 'to quarrel', vi: 'cãi nhau' }
    },
    {
      word: '{不|ふ}{思|し}{議|ぎ} [な]',
      partOfSpeech: 'adjective',
      meaning: { en: 'strange, mysterious', vi: 'kỳ lạ' }
    },
    {
      word: '{年|ねん}{齢|れい}',
      partOfSpeech: 'noun',
      meaning: { en: 'age', vi: 'tuổi tác' }
    },
    {
      word: '{仕|し}{方|かた}',
      partOfSpeech: 'noun',
      meaning: { en: 'way of doing, method', vi: 'cách làm' }
    }
  ],
  phrases: [
    {
      word: '{整|せい}{理|り} する のが {好|す}き なんです。',
      partOfSpeech: 'expression',
      meaning: { en: 'I like tidying up.', vi: 'Tôi thích dọn dẹp.' }
    },
    {
      word: 'お{先|さき}に {失|しつ}{礼|れい}します。',
      partOfSpeech: 'expression',
      meaning: { en: 'Excuse me for leaving before you.', vi: 'Tôi xin phép về trước.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson38-watt',
      title: { en: 'A tidy professor', vi: 'Giáo sư gọn gàng' },
      speakers: [
        { id: 'staff', name: '大学職員', gender: 'female' },
        { id: 'watt', name: 'ワット', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: 'ワット{先|せん}{生|せい}、こちら {回|かい}{覧|らん}です。',
          meaning: {
            en: 'Professor Watt, here is the office circular.',
            vi: 'Thầy Watt, đây là tập thông báo.'
          }
        },
        {
          speakerId: 'watt',
          ja: 'あ、どうも。{判|はん}{子|こ}を {押|お}す のを {手|て}{伝|つだ}って ください。',
          meaning: {
            en: 'Oh, thank you. Please help me stamp my seal.',
            vi: 'Ờ, cảm ơn chị. Chi giúp tôi đóng dấu nhé.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{研|けん}{究|きゅう}{室|しつ}は いつも きれいですね。{整|せい}{理|り}する のが お{上|じょう}{手|ず}ですね。',
          meaning: {
            en: 'Your office is always neat. You are good at organizing.',
            vi: 'Phòng nghiên cứu lúc nào cũng ngăn nắp. Thầy khéo sắp xếp nhỉ.'
          }
        },
        {
          speakerId: 'watt',
          ja: '{整|せい}{理|り}する のが {好|す}き なんです。{本|ほん}も きちんと {並|なら}べて います。',
          meaning: {
            en: 'I like tidying up. I line up the books neatly too.',
            vi: 'Tôi thích dọn dẹp. Sách cũng được xếp ngay ngắn.'
          }
        },
        {
          speakerId: 'staff',
          ja: '「{上|じょう}{手|ず}な {整|せい}{理|り}の {方|ほう}{法|ほう}」という {本|ほん}を {書|か}いた そうですね。',
          meaning: {
            en: 'I heard you wrote a book called "Skillful Organizing Methods."',
            vi: 'Nghe nói thầy đã viết cuốn "Phương pháp sắp xếp khéo léo".'
          }
        },
        {
          speakerId: 'watt',
          ja: 'ええ。よかったら {一|いっ}{冊|さつ} {差|さ}し{上|あ}げますよ。',
          meaning: {
            en: 'Yes. If you like, I will give you a copy.',
            vi: 'Vâng. Nếu chị thích tôi tặng chị một quyển nhé.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-plain の は / が ～',
      flashcardSentences: [
        {
          ja: '{朝|あさ} {早|はや}く {起|お}きる のは {大|たい}{変|へん}です。',
          meaning: {
            en: 'Getting up early is hard. (the common conversational way)',
            vi: 'Dậy sớm thật là vất vả. (cách nói thông dụng khi trò chuyện)'
          }
        },
        {
          ja: '{隣|となり}の {部|へ}{屋|や}で だれかが {歌|うた}って いる のが {聞|き}こえます。',
          meaning: {
            en: 'I can hear someone singing in the next room.',
            vi: 'Tôi nghe thấy có ai đó đang hát ở phòng bên cạnh.'
          }
        }
      ],
      clozes: [
        {
          before: '{星|ほし}を {見|み}る',
          answer: 'の',
          after: 'が {好|す}きです。',
          distractors: ['もの', 'ところ', 'ため'],
          meaning: { en: 'I like looking at the stars.', vi: 'Tôi thích ngắm sao.' }
        },
        {
          before: '{財|さい}{布|ふ}を {持|も}つ の',
          answer: 'を',
          after: ' {忘|わす}れました。',
          distractors: ['が', 'は', 'に'],
          meaning: { en: 'I forgot to bring my wallet.', vi: 'Tôi quên mang ví.' }
        },
        {
          before: '{一|ひと}{人|り}で {山|やま}に {登|のぼ}る の',
          answer: 'は',
          after: ' {危|あぶ}ないです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            en: 'Climbing a mountain alone is dangerous.',
            vi: 'Leo núi một mình thì nguy hiểm.'
          }
        }
      ],
      highlights: ['の'],
      title: { en: 'Nominalizing verbs with の', vi: 'Danh từ hóa động từ với の' },
      explanation: {
        en: 'Plain form + の turns an action into a noun phrase. It is more specific than a bare verb as the topic.',
        vi: 'Thể nguyên dạng + の biến hành động thành danh từ, để nó đứng được ở chỗ của danh từ trong câu.'
      },
      examples: [
        {
          ja: '{星|ほし}を {見|み}る のが {好|す}きです。',
          meaning: { en: 'I like looking at stars.', vi: 'Tôi thích ngắm sao.' }
        },
        {
          ja: '{財|さい}{布|ふ}を {持|も}つ のを {忘|わす}れました。',
          meaning: { en: 'I forgot to bring my wallet.', vi: 'Tôi quên mang ví.' }
        }
      ]
    },
    {
      pattern: 'V-plain の が {好|す}き / {上|じょう}{手|ず} / {下|へ}{手|た}',
      flashcardSentences: [
        {
          ja: '{妹|いもうと}は {絵|え}を {描|か}く のが {上|じょう}{手|ず}です。',
          meaning: { en: 'My little sister is good at drawing.', vi: 'Em gái tôi vẽ giỏi.' }
        },
        {
          ja: '{私|わたし}は {本|ほん}を {読|よ}む のが {好|す}きです。',
          meaning: { en: 'I like reading books.', vi: 'Tôi thích đọc sách.' }
        }
      ],

      clozes: [
        {
          before: '{東|とう}{京|きょう}の {人|ひと}は {歩|ある}く の',
          answer: 'が',
          after: ' {速|はや}いです。',
          distractors: ['を', 'は', 'に'],
          meaning: { en: 'People in Tokyo walk fast.', vi: 'Người Tokyo đi bộ nhanh.' }
        },
        {
          before: '{私|わたし}たちは {花|はな}を {育|そだ}てる ',
          answer: 'の',
          after: 'が {得|とく}{意|い}です。',
          distractors: ['な', 'もの', 'を'],
          meaning: { en: 'We are good at growing flowers.', vi: 'Chúng tôi giỏi trồng hoa.' }
        },
        {
          before: '{妹|いもうと}は {絵|え}を ',
          answer: '{描|か}く',
          after: ' のが {上|じょう}{手|ず}です。',
          distractors: ['{描|か}きます', '{描|か}いて', '{描|か}き'],
          meaning: { en: 'My younger sister is good at drawing.', vi: 'Em gái tôi vẽ tranh giỏi.' }
        }
      ],
      highlights: ['の', 'が'],
      title: { en: 'の with skill/like adjectives', vi: 'の với tính từ thích/giỏi/dở' },
      explanation: {
        en: 'Use の when the adjective describes an activity. Adjectives include {好|す}き, {嫌|きら}い, {上|じょう}{手|ず}, {下|へ}{手|た}, {得|とく}{意|い}, {苦|にが}{手|て}.',
        vi: 'Thêm の sau động từ khi tính từ nói về một hoạt động: {好|す}き, {嫌|きら}い, {上|じょう}{手|ず}, {下|へ}{手|た}, {得|とく}{意|い}, {苦|にが}{手|て}.'
      },

      examples: [
        {
          ja: '{東|とう}{京|きょう}の {人|ひと}は {歩|ある}く のが {速|はや}いです。',
          meaning: { en: 'People in Tokyo walk fast.', vi: 'Người Tokyo đi bộ nhanh.' }
        },
        {
          ja: '{私|わたし}たちは {花|はな}を {育|そだ}てる のが {得|とく}{意|い}です。',
          meaning: { en: 'We are good at growing flowers.', vi: 'Chúng tôi rất giỏi trồng hoa.' }
        }
      ]
    },
    {
      pattern: 'V-plain の に なれます / {忘|わす}れます',
      flashcardSentences: [
        {
          ja: '{宿|しゅく}{題|だい}を {持|も}って {来|く}る のを {忘|わす}れました。',
          meaning: { en: 'I forgot to bring my homework.', vi: 'Tôi quên mang bài tập đến.' }
        },
        {
          ja: 'はしで {食|た}べる のに {慣|な}れました。',
          meaning: {
            en: "I've got used to eating with chopsticks.",
            vi: 'Tôi đã quen với việc ăn bằng đũa.'
          }
        }
      ],

      clozes: [
        {
          before: '{車|くるま}の {窓|まど}を {閉|し}める のを ',
          answer: '{忘|わす}れました',
          after: '。',
          distractors: ['{忘|わす}れられました', '{覚|おぼ}えました', '{忘|わす}れません'],
          meaning: { en: 'I forgot to close the car window.', vi: 'Tôi quên đóng cửa sổ xe ô tô.' }
        },
        {
          before: '{電|でん}{気|き}を ',
          answer: '{消|け}す',
          after: ' のを {忘|わす}れました。',
          distractors: ['{消|け}します', '{消|き}えて', '{消|き}えた'],
          meaning: { en: 'I forgot to turn off the light.', vi: 'Tôi quên tắt đèn.' }
        },
        {
          before: '{宿|しゅく}{題|だい}を {出|だ}す',
          answer: 'の',
          after: 'を {忘|わす}れて しまいました。',
          distractors: ['もの', 'ところ', 'ため'],
          meaning: {
            en: 'I forgot to hand in my homework.',
            vi: 'Tôi lỡ quên nộp bài tập mất rồi.'
          }
        }
      ],
      highlights: ['の', 'に'],
      title: {
        en: 'Habit with の (なれます, 忘れます)',
        vi: 'Thói quen với の (なれます, 忘れます)'
      },
      explanation: {
        en: 'の turns a verb into a noun before {慣|な}れます (get used to, with に) and {忘|わす}れます (forget, with を).',
        vi: 'の biến động từ thành danh từ trước {慣|な}れます (quen với, dùng に) và {忘|わす}れます (quên, dùng を).'
      },

      examples: [
        {
          ja: '{車|くるま}の {窓|まど}を {閉|し}める のを {忘|わす}れました。',
          meaning: { en: 'I forgot to close the car window.', vi: 'Tôi quên đóng cửa sổ ô tô.' }
        }
      ]
    },
    {
      pattern: '～{知|し}っていますか',
      flashcardSentences: [
        {
          ja: '{田|た}{中|なか}さんが {会|かい}{社|しゃ}を やめた のを {知|し}って いますか。',
          meaning: {
            en: 'Did you know that Mr. Tanaka quit his job?',
            vi: 'Bạn có biết anh Tanaka đã nghỉ việc ở công ty không?'
          }
        },
        {
          ja: 'はい、{知|し}って います。',
          meaning: {
            en: 'Yes, I know. (answer to "Do you know that Mr. Tanaka quit the company?")',
            vi: 'Có, tôi biết. (trả lời câu "Bạn có biết anh Tanaka đã nghỉ việc ở công ty không?")'
          }
        },
        {
          ja: 'いいえ、{知|し}りません。',
          meaning: {
            en: 'No, I don\'t. (answer to "Do you know that Mr. Tanaka quit the company?")',
            vi: 'Không, tôi không biết. (trả lời câu "Bạn có biết anh Tanaka đã nghỉ việc ở công ty không?")'
          }
        }
      ],

      clozes: [
        {
          before: '{宮|みや}{崎|ざき}さんが {赤|あか}ちゃんを {生|う}んだ ',
          answer: 'の',
          after: 'を {知|し}っていますか。',
          distractors: ['もの', 'ところ', 'な'],
          meaning: {
            en: 'Do you know that Ms. Miyazaki had a baby?',
            vi: 'Bạn có biết chị Miyazaki đã sinh em bé không?'
          }
        },
        {
          before: '{駅|えき}の {前|まえ}に {新|あたら}しい {店|みせ}が できた のを ',
          answer: '{知|し}っていますか',
          after: '。',
          distractors: ['{知|し}りますか', '{知|し}らせますか', '{分|わ}かりますか'],
          meaning: {
            en: 'Do you know a new shop opened in front of the station?',
            vi: 'Bạn có biết trước ga mới mở một cửa hàng không?'
          }
        },
        {
          before:
            '「{田|た}{中|なか}さんが {結|けっ}{婚|こん}した のを {知|し}っていますか。」「いいえ、',
          answer: '{知|し}りません',
          after: '。」',
          distractors: ['{知|し}っていません', '{知|し}っています', '{知|し}りませんか'],
          meaning: {
            en: "Do you know Mr. Tanaka got married? - No, I didn't.",
            vi: 'Bạn có biết anh Tanaka đã kết hôn không? - Không, tôi không biết.'
          }
        }
      ],
      highlights: ['知', 'て', 'い', 'ます', 'か'],
      title: { en: 'Do you know...? (知っていますか)', vi: 'Anh/chị có biết...? (知っていますか)' },
      explanation: {
        en: 'Plain form + の を {知|し}っていますか asks whether the listener knows a fact.',
        vi: 'Thể thường + の を {知|し}っていますか hỏi người nghe có biết một sự việc không.'
      },

      examples: [],
      answers: {
        explanation: {
          en: 'Answer with はい、{知|し}っています or いいえ、{知|し}りませんでした.',
          vi: 'Trả lời: はい、{知|し}っています hoặc いいえ、{知|し}りませんでした.'
        },

        examples: [
          {
            ja: '{宮|みや}{崎|ざき}さんが {赤|あか}ちゃんを {生|う}んだ ことを {知|し}っていますか。',
            meaning: {
              en: 'Do you know that Ms. Miyazaki had a baby?',
              vi: 'Anh/chị có biết chị Miyazaki đã sinh em bé không?'
            },

            dialogueGroup: 'qa-38-4-1'
          },
          {
            ja: '……いいえ、{知|し}りません。いつですか。',
            meaning: {
              en: '...No, I did not know. When was it?',
              vi: '...Không, tôi không biết. Bao giờ cơ?'
            },

            dialogueGroup: 'qa-38-4-1'
          }
        ]
      }
    },
    {
      pattern: 'N / V-plain {時|じ}',
      flashcardSentences: [
        {
          ja: '{子|こ}{供|ども}の {時|とき}、よく {川|かわ}で {泳|およ}ぎました。',
          meaning: {
            en: 'When I was a child, I often swam in the river.',
            vi: 'Hồi nhỏ tôi hay bơi ở sông.'
          }
        },
        {
          ja: '{日|に}{本|ほん}へ {来|き}た {時|とき}、{日|に}{本|ほん}{語|ご}が {全|ぜん}{然|ぜん} わかりませんでした。',
          meaning: {
            en: "When I came to Japan, I didn't understand Japanese at all.",
            vi: 'Khi mới đến Nhật, tôi hoàn toàn không hiểu tiếng Nhật.'
          }
        }
      ],

      clozes: [
        {
          before: '{初|はじ}めて {日|に}{本|ほん}に ',
          answer: '{来|き}た',
          after: ' {時|とき}は、{何|なに}も わかりませんでした。',
          distractors: ['{来|く}る', '{来|き}て', '{来|き}ます'],
          meaning: {
            en: "When I first came to Japan, I didn't understand anything.",
            vi: 'Lần đầu sang Nhật, tôi chẳng hiểu gì cả.'
          }
        },
        {
          before: '{暇|ひま}',
          answer: 'な',
          after: ' {時|とき}、よく {本|ほん}を {読|よ}みます。',
          distractors: ['の', 'だ', 'に'],
          meaning: {
            en: 'When I have free time, I often read books.',
            vi: 'Lúc rảnh tôi hay đọc sách.'
          }
        },
        {
          before: '{子|こ}ども',
          answer: 'の',
          after: ' {時|とき}、よく {海|うみ}で {泳|およ}ぎました。',
          distractors: ['な', 'だ', 'に'],
          meaning: {
            en: 'When I was a child, I often swam in the sea.',
            vi: 'Hồi nhỏ tôi hay bơi ở biển.'
          }
        }
      ],
      highlights: ['時'],
      title: { en: 'When (時)', vi: 'Khi (時)' },
      explanation: {
        en: '{時|とき} ("when") follows the plain form or N の. The tense before {時|とき} tells whether that action is already done. For example: {日|に}{本|ほん}に {来|く}る {時|とき} (on the way, before arriving), {日|に}{本|ほん}に {来|き}た {時|とき} (after arriving in Japan). A noun takes の: {小|しょう}{学|がっ}{校|こう}の {時|とき} (when I was in elementary school).',
        vi: '{時|とき} ("khi") đứng sau thể thường hoặc N の. Thì của động từ trước {時|とき} cho biết việc đó đã xong chưa. Ví dụ: {日|に}{本|ほん}に {来|く}る {時|とき} (lúc đang trên đường sang, chưa đến), {日|に}{本|ほん}に {来|き}た {時|とき} (lúc đã đến Nhật). Danh từ thì thêm の. Ví dụ: {小|しょう}{学|がっ}{校|こう}の {時|とき} (hồi học tiểu học).'
      },

      examples: [
        {
          ja: '{初|はじ}めて {日|に}{本|ほん}に {来|き}た {時|とき}は、{何|なに}も わかりませんでした。',
          meaning: {
            en: 'When I first came to Japan, I did not understand anything.',
            vi: 'Lần đầu sang Nhật tôi chẳng hiểu gì cả.'
          }
        }
      ]
    },
    {
      pattern: '～のに',
      flashcardSentences: [
        {
          ja: 'たくさん {勉|べん}{強|きょう}した のに、{試|し}{験|けん}に {落|お}ちました。',
          meaning: {
            en: 'I studied a lot, but I failed the exam.',
            vi: 'Tôi đã học rất nhiều vậy mà vẫn trượt kỳ thi.'
          }
        }
      ],
      clozes: [
        {
          before: '{日|にっ}{記|き}を {書|か}き{始|はじ}めた ',
          answer: 'のに',
          after: '、3{日|か}で やめました。',
          distractors: ['ので', 'から', 'ために'],
          meaning: {
            en: 'I started keeping a diary, but I gave up after three days.',
            vi: 'Đã bắt đầu viết nhật ký vậy mà được 3 ngày tôi đã bỏ.'
          }
        },
        {
          before: '{約|やく}{束|そく}した のに、{彼|かれ}は ',
          answer: '{来|こ}なかった',
          after: '。',
          distractors: ['{来|き}た', '{来|こ}ない', '{来|く}る'],
          meaning: {
            en: "We had an appointment, but he didn't come. (casual)",
            vi: 'Đã hẹn rồi vậy mà anh ấy không đến. (nói thân mật)'
          }
        },
        {
          before: 'きょうは {日|にち}{曜|よう}{日|び}',
          answer: 'な',
          after: 'のに、{会|かい}{社|しゃ}へ {行|い}かなければ なりません。',
          distractors: ['だ', 'の', 'で'],
          meaning: {
            en: 'Today is Sunday, but I have to go to work.',
            vi: 'Hôm nay là chủ nhật vậy mà tôi vẫn phải đi làm.'
          }
        }
      ],
      highlights: ['の', 'に'],
      title: { en: 'Contrast with のに', vi: 'Đối lập với のに' },
      explanation: {
        en: 'のに joins two clauses when the outcome goes against expectations, often with regret or frustration.',
        vi: 'のに nối hai vế khi kết quả trái với mong đợi, thường kèm cảm giác tiếc nuối hay bất mãn.'
      },
      examples: [
        {
          ja: '{日|にっ}{記|き}を {書|か}き{始|はじ}めた のに、3{日|か}で やめました。',
          meaning: {
            en: 'I started a diary, but I quit after only three days.',
            vi: 'Tôi bắt đầu viết nhật ký, nhưng chỉ ba ngày là bỏ.'
          }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson38-twins',
      title: { en: 'My twin sister', vi: 'Chị gái sinh đôi của tôi' },
      titleJa: '{双|ふた}{子|ご}の {姉|あね}',

      lines: [
        {
          ja: '{私|わたし}には {双|ふた}{子|ご}の {姉|あね}が います。',
          meaning: { en: 'I have a twin older sister.', vi: 'Tôi có một người chị sinh đôi.' }
        },
        {
          ja: '{顔|かお}は よく {似|に}ている のに、{性|せい}{格|かく}は ぜんぜん {違|ちが}います。',
          meaning: {
            en: 'Our faces look very alike, yet our personalities are completely different.',
            vi: 'Mặt mũi rất giống nhau vậy mà tính cách lại khác hẳn.'
          }
        },
        {
          ja: '{姉|あね}は {本|ほん}を {読|よ}む のが {好|す}きで、{私|わたし}は {外|そと}で {遊|あそ}ぶ のが {好|す}きです。',
          meaning: {
            en: 'My sister likes reading, and I like playing outside.',
            vi: 'Chị tôi thích đọc sách, còn tôi thích chơi ngoài trời.'
          }
        },
        {
          ja: '{子|こ}どもの {時|とき}は よく けんかしました。',
          meaning: {
            en: 'When we were children, we often fought.',
            vi: 'Hồi nhỏ chúng tôi hay cãi nhau.'
          }
        },
        {
          ja: 'でも {大人|おとな}に なってから、{困|こま}った {時|とき}は いつも {助|たす}け{合|あ}っています。',
          meaning: {
            en: 'But since growing up, we always help each other when we are in trouble.',
            vi: 'Nhưng từ khi lớn lên, lúc khó khăn chúng tôi luôn giúp đỡ nhau.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What does the older sister like to do?', vi: 'Người chị thích làm gì?' },
          ja: '{姉|あね}は {何|なに}を する のが {好|す}きですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Reading books', vi: 'Đọc sách' },
              ja: '{本|ほん}を {読|よ}む こと'
            },
            {
              id: 'b',
              label: { en: 'Playing outside', vi: 'Chơi ngoài trời' },
              ja: '{外|そと}で {遊|あそ}ぶ こと'
            },
            {
              id: 'c',
              label: { en: 'Cooking', vi: 'Nấu ăn' },
              ja: '{料|りょう}{理|り}を {作|つく}る こと'
            },
            {
              id: 'd',
              label: { en: 'Singing', vi: 'Hát' },
              ja: '{歌|うた}を {歌|うた}う こと'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What is different between the two of them?',
            vi: 'Hai người khác nhau ở điểm nào?'
          },
          ja: '{二|ふた}{人|り}は {何|なに}が {違|ちが}いますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Their personalities', vi: 'Tính cách' },
              ja: '{性|せい}{格|かく}'
            },
            {
              id: 'b',
              label: { en: 'Their faces', vi: 'Khuôn mặt' },
              ja: '{顔|かお}'
            },
            {
              id: 'c',
              label: { en: 'Their ages', vi: 'Tuổi' },
              ja: '{年|ねん}{齢|れい}'
            },
            {
              id: 'd',
              label: { en: 'Their families', vi: 'Gia đình' },
              ja: '{家|か}{族|ぞく}'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { en: 'Position words', vi: 'Vị trí' },
      introTerm: {
        ja: '{位|い}{置|ち}'
      },
      layout: 'stacked',
      rows: [
        {
          ja: '{上|うえ}から2{段|だん}{目|め}',

          meaning: { en: '2nd shelf from the top', vi: 'Ngăn thứ 2 từ trên xuống' }
        },
        {
          ja: '{奥|おく}',

          meaning: { en: 'back, inner part', vi: 'Phía trong, trong cùng' }
        },
        {
          ja: '{手|て}{前|まえ}',

          meaning: { en: 'this side, near side', vi: 'Phía trước' }
        },
        {
          ja: '{真|ま}ん{中|なか}',

          meaning: { en: 'center, middle', vi: 'Giữa' }
        },
        {
          ja: '{周|まわ}り',

          meaning: { en: 'around', vi: 'Xung quanh' }
        }
      ]
    }
  ]
};
