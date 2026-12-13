import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 17 (ない形, obligations, health). */
export const n5Lesson17: Lesson = {
  id: 'lesson-17',
  number: 17,
  title: {
    en: 'At the doctor',
    vi: 'Đi khám bác sĩ'
  },
  focus: {
    en: 'Describe symptoms, use the nai-form for negatives and obligations, and set deadlines with 〜までに.',
    vi: 'Mô tả triệu chứng, dùng thể ない cho phủ định và bắt buộc, và nêu hạn với 〜までに.'
  },
  vocab: [
    {
      kana: 'おぼえます',
      partOfSpeech: 'verb',
      kanji: '覚えます',
      romaji: 'oboemasu',
      meaning: { en: 'to memorize, to remember', vi: 'ghi nhớ, học thuộc' },
      ruby: [{ base: '覚', reading: 'おぼ' }]
    },
    {
      kana: 'わすれます',
      partOfSpeech: 'verb',
      kanji: '忘れます',
      romaji: 'wasuremasu',
      meaning: { en: 'to forget', vi: 'quên' },
      ruby: [{ base: '忘', reading: 'わす' }]
    },
    {
      kana: 'なくします',
      partOfSpeech: 'verb',
      kanji: '無くします',
      romaji: 'nakushimasu',
      meaning: { en: 'to lose (something)', vi: 'làm mất' },
      ruby: [{ base: '無', reading: 'な' }]
    },
    {
      kana: 'だします',
      partOfSpeech: 'verb',
      kanji: '出します',
      romaji: 'dashimasu',
      meaning: {
        en: 'to hand in, to submit (レポートを～: submit a report)',
        vi: 'nộp (レポートを～: nộp báo cáo)'
      },
      ruby: [{ base: '出', reading: 'だ' }]
    },
    {
      kana: 'はらいます',
      partOfSpeech: 'verb',
      kanji: '払います',
      romaji: 'haraimasu',
      meaning: { en: 'to pay', vi: 'trả tiền, thanh toán' },
      ruby: [{ base: '払', reading: 'はら' }]
    },
    {
      kana: 'かえします',
      partOfSpeech: 'verb',
      kanji: '返します',
      romaji: 'kaeshimasu',
      meaning: { en: 'to return (something)', vi: 'trả lại' },
      ruby: [{ base: '返', reading: 'かえ' }]
    },
    {
      kana: 'でかけます',
      partOfSpeech: 'verb',
      kanji: '出かけます',
      romaji: 'dekakemasu',
      meaning: { en: 'to go out', vi: 'ra ngoài, đi ra' },
      ruby: [{ base: '出', reading: 'で' }]
    },
    {
      kana: 'ぬぎます',
      partOfSpeech: 'verb',
      kanji: '脱ぎます',
      romaji: 'nugimasu',
      meaning: { en: 'to take off (clothes)', vi: 'cởi (quần áo)' },
      ruby: [{ base: '脱', reading: 'ぬ' }]
    },
    {
      kana: 'もっていきます',
      partOfSpeech: 'verb',
      kanji: '持っていきます',
      romaji: 'motte ikimasu',
      meaning: { en: 'to take (something along)', vi: 'mang theo, mang đi' },
      ruby: [{ base: '持', reading: 'も' }]
    },
    {
      kana: 'もってきます',
      partOfSpeech: 'verb',
      kanji: '持って来ます',
      romaji: 'motte kimasu',
      meaning: { en: 'to bring (something)', vi: 'mang đến, mang theo đến' },
      ruby: [
        { base: '持', reading: 'も' },
        { base: '来', reading: 'き' }
      ]
    },
    {
      kana: 'しんぱいします',
      partOfSpeech: 'verb',
      kanji: '心配します',
      romaji: 'shinpai shimasu',
      meaning: { en: 'to worry', vi: 'lo lắng' },
      ruby: [
        { base: '心', reading: 'しん' },
        { base: '配', reading: 'ぱい' }
      ]
    },
    {
      kana: 'ざんぎょうします',
      partOfSpeech: 'verb',
      kanji: '残業します',
      romaji: 'zangyō shimasu',
      meaning: { en: 'to work overtime', vi: 'làm thêm giờ' },
      ruby: [
        { base: '残', reading: 'ざん' },
        { base: '業', reading: 'ぎょう' }
      ]
    },
    {
      kana: 'しゅっちょうします',
      partOfSpeech: 'verb',
      kanji: '出張します',
      romaji: 'shutchō shimasu',
      meaning: { en: 'to go on a business trip', vi: 'đi công tác' },
      ruby: [
        { base: '出', reading: 'しゅっ' },
        { base: '張', reading: 'ちょう' }
      ]
    },
    {
      kana: 'のみます',
      partOfSpeech: 'verb',
      kanji: '飲みます',
      romaji: 'nomimasu',
      meaning: {
        en: 'to take (medicine) (薬を～: take medicine)',
        vi: 'uống (thuốc) (薬を～: uống thuốc)'
      },
      ruby: [{ base: '飲', reading: 'の' }]
    },
    {
      kana: 'はいります',
      partOfSpeech: 'verb',
      kanji: '入ります',
      romaji: 'hairimasu',
      meaning: {
        en: 'to enter, to go into (お風呂に～: take a bath)',
        vi: 'vào (お風呂に～: tắm bồn)'
      },
      ruby: [{ base: '入', reading: 'はい' }]
    },
    {
      kana: 'たいせつ [な]',
      partOfSpeech: 'adjective',
      kanji: '大切 [な]',
      romaji: 'taisetsu [na]',
      meaning: { en: 'important, precious', vi: 'quan trọng' },
      ruby: [
        { base: '大', reading: 'たい' },
        { base: '切', reading: 'せつ' }
      ]
    },
    {
      kana: 'だいじょうぶ [な]',
      partOfSpeech: 'adjective',
      kanji: '大丈夫 [な]',
      romaji: 'daijōbu [na]',
      meaning: { en: 'all right, fine', vi: 'ổn, không sao' },
      ruby: [
        { base: '大', reading: 'だい' },
        { base: '丈', reading: 'じょう' },
        { base: '夫', reading: 'ぶ' }
      ]
    },
    {
      kana: 'あぶない',
      partOfSpeech: 'adjective',
      kanji: '危ない',
      romaji: 'abunai',
      meaning: { en: 'dangerous', vi: 'nguy hiểm' },
      ruby: [{ base: '危', reading: 'あぶ' }]
    },
    {
      kana: 'もんだい',
      partOfSpeech: 'noun',
      kanji: '問題',
      romaji: 'mondai',
      meaning: { en: 'problem, question', vi: 'vấn đề, câu hỏi' },
      ruby: [
        { base: '問', reading: 'もん' },
        { base: '題', reading: 'だい' }
      ]
    },
    {
      kana: 'こたえ',
      partOfSpeech: 'noun',
      kanji: '答え',
      romaji: 'kotae',
      meaning: { en: 'answer', vi: 'câu trả lời' },
      ruby: [{ base: '答', reading: 'こた' }]
    },
    {
      kana: 'きんえん',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      kanji: '禁煙',
      romaji: "kin'en",
      meaning: { en: 'no smoking', vi: 'cấm hút thuốc' },
      ruby: [
        { base: '禁', reading: 'きん' },
        { base: '煙', reading: 'えん' }
      ]
    },
    {
      kana: 'けんこうほけんしょう',
      partOfSpeech: 'noun',
      kanji: '健康保険証',
      romaji: 'kenkō hoken shō',
      meaning: { en: 'health insurance card', vi: 'thẻ bảo hiểm y tế' },
      ruby: [
        { base: '健', reading: 'けん' },
        { base: '康', reading: 'こう' },
        { base: '保', reading: 'ほ' },
        { base: '険', reading: 'けん' },
        { base: '証', reading: 'しょう' }
      ]
    },
    {
      kana: 'かぜ',
      partOfSpeech: 'noun',
      kanji: '風邪',
      romaji: 'kaze',
      meaning: { en: 'cold (illness)', vi: 'cảm, cảm cúm' },
      ruby: [
        { base: '風', reading: 'か' },
        { base: '邪', reading: 'ぜ' }
      ]
    },
    {
      kana: 'ねつ',
      partOfSpeech: 'noun',
      kanji: '熱',
      romaji: 'netsu',
      meaning: { en: 'fever, heat', vi: 'sốt, nhiệt' },
      ruby: [{ base: '熱', reading: 'ねつ' }]
    },
    {
      kana: 'びょうき',
      partOfSpeech: 'noun',
      kanji: '病気',
      romaji: 'byōki',
      meaning: { en: 'illness, sickness', vi: 'bệnh, ốm' },
      ruby: [
        { base: '病', reading: 'びょう' },
        { base: '気', reading: 'き' }
      ]
    },
    {
      kana: 'くすり',
      partOfSpeech: 'noun',
      kanji: '薬',
      romaji: 'kusuri',
      meaning: { en: 'medicine', vi: 'thuốc (chữa bệnh)' },
      ruby: [{ base: '薬', reading: 'くすり' }]
    },
    {
      kana: 'おふろ',
      partOfSpeech: 'noun',
      kanji: 'お風呂',
      romaji: 'ofuro',
      meaning: { en: 'bath', vi: 'bồn tắm, tắm' },
      ruby: [
        { base: '風', reading: 'ふ' },
        { base: '呂', reading: 'ろ' }
      ]
    },
    {
      kana: 'うわぎ',
      partOfSpeech: 'noun',
      kanji: '上着',
      romaji: 'uwagi',
      meaning: { en: 'jacket, outerwear', vi: 'áo khoác, áo ngoài' },
      ruby: [
        { base: '上', reading: 'うわ' },
        { base: '着', reading: 'ぎ' }
      ]
    },
    {
      kana: 'したぎ',
      partOfSpeech: 'noun',
      kanji: '下着',
      romaji: 'shitagi',
      meaning: { en: 'underwear', vi: 'đồ lót' },
      ruby: [
        { base: '下', reading: 'した' },
        { base: '着', reading: 'ぎ' }
      ]
    },
    {
      kana: 'せんせい',
      partOfSpeech: 'noun',
      kanji: '先生',
      romaji: 'sensei',
      meaning: { en: 'doctor (at a clinic)', vi: 'bác sĩ' },
      ruby: [
        { base: '先', reading: 'せん' },
        { base: '生', reading: 'せい' }
      ]
    },
    {
      kana: '2、3にち',
      partOfSpeech: 'noun',
      kanji: '2、3日',
      romaji: 'ni, san-nichi',
      meaning: { en: 'two or three days', vi: 'hai, ba ngày' },
      ruby: [{ base: '日', reading: 'にち' }]
    },
    {
      kana: '2、3～',
      partOfSpeech: 'determiner',
      romaji: 'ni, san ~',
      meaning: { en: 'two or three ~', vi: 'hai, ba ~' }
    },
    {
      kana: '～までに',
      partOfSpeech: 'particle',
      romaji: '~made ni',
      meaning: { en: 'by (deadline)', vi: 'trước, trước khi (hạn)' }
    },
    {
      kana: 'ですから',
      partOfSpeech: 'conjunction',
      romaji: 'desu kara',
      meaning: { en: 'so, therefore', vi: 'vì vậy, cho nên' }
    }
  ],
  phrases: [
    {
      kana: 'どうしましたか。',
      partOfSpeech: 'expression',
      romaji: 'Dō shimashita ka.',
      meaning: { en: 'What is the matter?', vi: 'Anh/Chị bị sao ạ?' }
    },
    {
      kana: 'のど',
      partOfSpeech: 'noun',
      romaji: 'nodo',
      meaning: { en: 'throat', vi: 'họng' }
    },
    {
      kana: '～が いたいです。',
      partOfSpeech: 'expression',
      kanji: '～が 痛いです。',
      romaji: '~ ga itai desu.',
      meaning: { en: '~ hurts.', vi: 'Đau ~.' },
      ruby: [{ base: '痛', reading: 'いた' }]
    },
    {
      kana: 'おだいじに。',
      partOfSpeech: 'expression',
      kanji: 'お大事に。',
      romaji: 'O-daiji ni.',
      meaning: { en: 'Take care of yourself.', vi: 'Giữ gìn sức khỏe nhé.' },
      ruby: [
        { base: '大', reading: 'だい' },
        { base: '事', reading: 'じ' }
      ]
    }
  ],
  conversation: [
    {
      id: 'conv-lesson17-doctor',
      title: { en: 'At the clinic', vi: 'Ở phòng khám' },
      speakers: [
        { id: 'nurse', name: '看護師' },
        { id: 'miller', name: 'ミラー' },
        { id: 'doctor', name: '先生' }
      ],
      lines: [
        {
          speakerId: 'nurse',
          jp: 'どうしましたか。',
          romaji: 'Dō shimashita ka.',
          meaning: { en: 'What is the matter?', vi: 'Anh bị sao ạ?' }
        },
        {
          speakerId: 'miller',
          jp: 'のどが 痛いです。熱も あります。',
          romaji: 'Nodo ga itai desu. Netsu mo arimasu.',
          meaning: {
            en: 'My throat hurts. I also have a fever.',
            vi: 'Tôi đau họng. Tôi cũng bị sốt.'
          },
          ruby: [
            { base: '痛', reading: 'いた' },
            { base: '熱', reading: 'ねつ' }
          ]
        },
        {
          speakerId: 'nurse',
          jp: '健康保険証を 見せて ください。',
          romaji: 'Kenkō hoken shō o misete kudasai.',
          meaning: {
            en: 'Please show me your health insurance card.',
            vi: 'Anh cho xem thẻ bảo hiểm y tế.'
          },
          ruby: [
            { base: '健', reading: 'けん' },
            { base: '康', reading: 'こう' },
            { base: '保', reading: 'ほ' },
            { base: '険', reading: 'けん' },
            { base: '証', reading: 'しょう' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'はい、どうぞ。',
          romaji: 'Hai, dōzo.',
          meaning: { en: 'Yes, here you are.', vi: 'Vâng, mời xem.' }
        },
        {
          speakerId: 'doctor',
          jp: '風邪ですね。薬を 飲んで、2、3日 休んで ください。',
          romaji: 'Kaze desu ne. Kusuri o nonde, ni, san-nichi yasunde kudasai.',
          meaning: {
            en: 'It is a cold. Please take medicine and rest for two or three days.',
            vi: 'Anh bị cảm. Anh uống thuốc và nghỉ hai, ba ngày nhé.'
          },
          ruby: [
            { base: '風', reading: 'か' },
            { base: '邪', reading: 'ぜ' },
            { base: '薬', reading: 'くす' },
            { base: '飲', reading: 'の' },
            { base: '日', reading: 'にち' },
            { base: '休', reading: 'やす' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'お風呂に 入っても いいですか。',
          romaji: 'Ofuro ni haitte mo ii desu ka.',
          meaning: { en: 'May I take a bath?', vi: 'Tôi tắm bồn được không?' },
          ruby: [
            { base: '風', reading: 'ふ' },
            { base: '呂', reading: 'ろ' },
            { base: '入', reading: 'はい' }
          ]
        },
        {
          speakerId: 'doctor',
          jp: 'いいえ、今日は 入らないで ください。お大事に。',
          romaji: 'Iie, kyō wa hairanai de kudasai. O-daiji ni.',
          meaning: {
            en: 'No, please do not take a bath today. Take care.',
            vi: 'Không, hôm nay đừng tắm bồn. Giữ gìn sức khỏe nhé.'
          },
          ruby: [
            { base: '今', reading: 'きょ' },
            { base: '日', reading: 'う' },
            { base: '入', reading: 'はい' },
            { base: '大', reading: 'だい' },
            { base: '事', reading: 'じ' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson17-office',
      title: { en: 'Rules at work', vi: 'Quy định ở công ty' },
      speakers: [
        { id: 'boss', name: '課長' },
        { id: 'miller', name: 'ミラー' }
      ],
      lines: [
        {
          speakerId: 'boss',
          jp: 'レポートは 金曜日までに 出さなければ なりません。',
          romaji: "Repōto wa kin'yōbi made ni dasanakereba narimasen.",
          meaning: {
            en: 'You must submit the report by Friday.',
            vi: 'Báo cáo phải nộp trước thứ Sáu.'
          },
          ruby: [
            { base: '金', reading: 'きん' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '出', reading: 'だ' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'はい、わかりました。',
          romaji: 'Hai, wakarimashita.',
          meaning: { en: 'Yes, understood.', vi: 'Vâng, tôi hiểu rồi.' },
          ruby: [{ base: '分', reading: 'わ' }]
        },
        {
          speakerId: 'boss',
          jp: 'ここは 禁煙です。タバコを 吸わないで ください。',
          romaji: "Koko wa kin'en desu. Tabako o suwanai de kudasai.",
          meaning: {
            en: 'Smoking is not allowed here. Please do not smoke.',
            vi: 'Ở đây cấm hút thuốc. Anh đừng hút thuốc.'
          },
          ruby: [
            { base: '禁', reading: 'きん' },
            { base: '煙', reading: 'えん' },
            { base: '吸', reading: 'す' }
          ]
        },
        {
          speakerId: 'boss',
          jp: 'きょうは 残業しなくても いいです。早く 帰って ください。',
          romaji: 'Kyō wa zangyō shinakute mo ii desu. Hayaku kaette kudasai.',
          meaning: {
            en: 'You do not have to work overtime today. Please go home early.',
            vi: 'Hôm nay anh không cần làm thêm giờ. Anh về sớm đi.'
          },
          ruby: [
            { base: '残', reading: 'ざん' },
            { base: '業', reading: 'ぎょう' },
            { base: '早', reading: 'はや' },
            { base: '帰', reading: 'かえ' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson17-worry',
      title: { en: 'Do not worry', vi: 'Đừng lo' },
      speakers: [
        { id: 'yamada', name: '山田' },
        { id: 'lin', name: 'リン' }
      ],
      lines: [
        {
          speakerId: 'lin',
          jp: 'ミラーさんは 病気です。心配です。',
          romaji: 'Mirā-san wa byōki desu. Shinpai desu.',
          meaning: {
            en: 'Mr. Miller is sick. I am worried.',
            vi: 'Anh Miller bị ốm. Tôi lo lắm.'
          },
          ruby: [
            { base: '病', reading: 'びょう' },
            { base: '気', reading: 'き' },
            { base: '心', reading: 'しん' },
            { base: '配', reading: 'ぱい' }
          ]
        },
        {
          speakerId: 'yamada',
          jp: '心配しないで ください。2、3日 休めば 大丈夫です。',
          romaji: 'Shinpai shinaide kudasai. Ni, san-nichi yasumeba daijōbu desu.',
          meaning: {
            en: 'Please do not worry. If he rests two or three days, he will be fine.',
            vi: 'Đừng lo. Anh ấy nghỉ hai, ba ngày là ổn thôi.'
          },
          ruby: [
            { base: '心', reading: 'しん' },
            { base: '配', reading: 'ぱい' },
            { base: '日', reading: 'にち' },
            { base: '休', reading: 'やす' },
            { base: '大', reading: 'だい' },
            { base: '丈', reading: 'じょう' },
            { base: '夫', reading: 'ぶ' }
          ]
        },
        {
          speakerId: 'lin',
          jp: 'そうですか。じゃ、私は 薬を 持って 行きます。',
          romaji: 'Sō desu ka. Ja, watashi wa kusuri o motte ikimasu.',
          meaning: {
            en: 'I see. Then I will take medicine to him.',
            vi: 'Vậy à. Thế tôi mang thuốc đến cho anh ấy.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '薬', reading: 'くす' },
            { base: '持', reading: 'も' },
            { base: '行', reading: 'い' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-ない',
      flashcardSentences: [
        {
          jp: 'きょうは お酒を 飲まない。',
          romaji: 'Kyō wa osake o nomanai.',
          meaning: {
            en: "I'm not drinking today. (casual)",
            vi: 'Hôm nay tôi không uống rượu. (nói thân mật)'
          },
          ruby: [
            { base: '酒', reading: 'さけ' },
            { base: '飲', reading: 'の' }
          ]
        }
      ],
      highlights: ['ない'],
      title: { en: 'Negative form (V-ない形)', vi: 'Thể phủ định (V-ない形)' },
      explanation: {
        en: 'The ない form is the plain (casual) negative, used with friends and family: 書きます→書かない, 食べます→食べない, 来ます→来ない. Polite speech still uses ～ません; this lesson builds ないでください, なければなりません and なくてもいいです on the ない form.',
        vi: 'Thể ない là cách nói phủ định thân mật, dùng với bạn bè, người nhà: 書きます→書かない, 食べます→食べない, 来ます→来ない. Khi nói lịch sự vẫn dùng ～ません; thể ない còn là nền để ghép các mẫu ないでください, なければなりません, なくてもいいです trong bài này.'
      },
      explanationRuby: [
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' },
        { base: '食', reading: 'た' },
        { base: '食', reading: 'た' },
        { base: '来', reading: 'き' },
        { base: '来', reading: 'こ' }
      ],
      link: {
        href: `${routes.practice.verbs.nai}#guide`,
        label: {
          en: 'How to change the ます form to the ない form',
          vi: 'Xem cách đổi từ thể ます sang thể ない'
        }
      },
      examples: [
        {
          jp: '今日は 会社へ 行かない。',
          romaji: 'Kyō wa kaisha e ikanai.',
          meaning: {
            en: 'I am not going to the office today.',
            vi: 'Hôm nay tôi không đi làm.'
          },
          ruby: [
            { base: '今', reading: 'きょ' },
            { base: '日', reading: 'う' },
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '朝ごはんを 食べない。',
          romaji: 'Asagohan o tabenai.',
          meaning: { en: 'I do not eat breakfast.', vi: 'Tôi không ăn sáng.' },
          ruby: [
            { base: '朝', reading: 'あさ' },
            { base: '食', reading: 'た' }
          ]
        },
        {
          jp: '田中さんは パーティーに 来ない。',
          romaji: 'Tanaka-san wa pātī ni konai.',
          meaning: {
            en: 'Mr. Tanaka is not coming to the party.',
            vi: 'Anh Tanaka không đến bữa tiệc.'
          },
          ruby: [
            { base: '田', reading: 'た' },
            { base: '中', reading: 'なか' },
            { base: '来', reading: 'こ' }
          ]
        }
      ]
    },
    {
      pattern: 'V-ないで ください',
      flashcardSentences: [
        {
          jp: '心配しないで ください。',
          romaji: 'Shinpai shinaide kudasai.',
          meaning: { en: "Please don't worry.", vi: 'Bạn đừng lo.' },
          ruby: [
            { base: '心', reading: 'しん' },
            { base: '配', reading: 'ぱい' }
          ]
        }
      ],
      highlights: ['ない', 'で', 'ください'],
      title: { en: 'Please do not (V-ないでください)', vi: 'Xin đừng ~ (V-ないでください)' },
      explanation: {
        en: 'Take the ない form and add で ください to ask someone politely not to do something: 書かない -> 書かないで ください (please do not write). It is the negative of V-て ください.',
        vi: 'Lấy thể ない rồi thêm で ください để lịch sự nhờ ai đó đừng làm gì: 書かない -> 書かないで ください (xin đừng viết). Đây là dạng phủ định của V-て ください.'
      },
      explanationRuby: [
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' }
      ],
      examples: [
        {
          jp: 'ここで タバコを 吸わないで ください。',
          romaji: 'Koko de tabako o suwanai de kudasai.',
          meaning: { en: 'Please do not smoke here.', vi: 'Xin đừng hút thuốc ở đây.' },
          ruby: [{ base: '吸', reading: 'す' }]
        },
        {
          jp: '心配しないで ください。',
          romaji: 'Shinpai shinaide kudasai.',
          meaning: { en: 'Please do not worry.', vi: 'Xin đừng lo.' },
          ruby: [
            { base: '心', reading: 'しん' },
            { base: '配', reading: 'ぱい' }
          ]
        },
        {
          jp: '今日は お風呂に 入らないで ください。',
          romaji: 'Kyō wa ofuro ni hairanai de kudasai.',
          meaning: { en: 'Please do not take a bath today.', vi: 'Hôm nay xin đừng tắm bồn.' },
          ruby: [
            { base: '今', reading: 'きょ' },
            { base: '日', reading: 'う' },
            { base: '風', reading: 'ふ' },
            { base: '呂', reading: 'ろ' },
            { base: '入', reading: 'はい' }
          ]
        }
      ]
    },
    {
      pattern: 'V-なければ なりません',
      flashcardSentences: [
        {
          jp: '毎日 薬を 飲まなければ なりません。',
          romaji: 'Mainichi kusuri o nomanakereba narimasen.',
          meaning: {
            en: 'I have to take medicine every day. (obligation, formal)',
            vi: 'Tôi phải uống thuốc mỗi ngày. (nghĩa vụ, nói trang trọng)'
          },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '薬', reading: 'くすり' },
            { base: '飲', reading: 'の' }
          ]
        }
      ],
      highlights: ['なければ', 'なりません'],
      title: { en: 'Must (V-なければなりません)', vi: 'Phải ~ (V-なければなりません)' },
      explanation: {
        en: 'V-なければ なりません means you must do something. Take the ない form, drop the last い and add ければ なりません: 書かない -> 書かなければ なりません (I must write). Literally "if I do not do it, it will not do". Casual short form: V-なきゃ.',
        vi: 'V-なければ なりません nghĩa là phải làm gì. Lấy thể ない, bỏ い cuối rồi thêm ければ なりません: 書かない -> 書かなければ なりません (phải viết). Nghĩa đen là "nếu không làm thì không được". Dạng rút gọn thân mật: V-なきゃ.'
      },
      explanationRuby: [
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' }
      ],
      examples: [
        {
          jp: 'レポートは 金曜日までに 出さなければ なりません。',
          romaji: "Repōto wa kin'yōbi made ni dasanakereba narimasen.",
          meaning: {
            en: 'You must submit the report by Friday.',
            vi: 'Báo cáo phải nộp trước thứ Sáu.'
          },
          ruby: [
            { base: '金', reading: 'きん' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '出', reading: 'だ' }
          ]
        },
        {
          jp: '病気ですから、薬を 飲まなければ なりません。',
          romaji: 'Byōki desu kara, kusuri o nomanakereba narimasen.',
          meaning: {
            en: 'You are sick, so you must take medicine.',
            vi: 'Bị bệnh nên phải uống thuốc.'
          },
          ruby: [
            { base: '病', reading: 'びょう' },
            { base: '気', reading: 'き' },
            { base: '薬', reading: 'くす' },
            { base: '飲', reading: 'の' }
          ]
        },
        {
          jp: '健康保険証を 持って 来なければ なりませんか。',
          romaji: 'Kenkō hoken shō o motte konakereba narimasen ka.',
          meaning: {
            en: 'Must I bring my health insurance card?',
            vi: 'Tôi có phải mang thẻ bảo hiểm y tế không?'
          },
          dialogueGroup: 'card',
          ruby: [
            { base: '健', reading: 'けん' },
            { base: '康', reading: 'こう' },
            { base: '保', reading: 'ほ' },
            { base: '険', reading: 'けん' },
            { base: '証', reading: 'しょう' },
            { base: '持', reading: 'も' },
            { base: '来', reading: 'こ' }
          ]
        },
        {
          jp: 'はい、持って 来て ください。',
          romaji: 'Hai, motte kite kudasai.',
          meaning: { en: 'Yes, please bring it.', vi: 'Vâng, anh/chị mang theo nhé.' },
          dialogueGroup: 'card',
          ruby: [
            { base: '持', reading: 'も' },
            { base: '来', reading: 'き' }
          ]
        }
      ]
    },
    {
      pattern: 'V-なくても いいです',
      answers: {
        examples: [
          {
            jp: '明日 出張しなくても いいですか。',
            romaji: 'Ashita shutchō shinakute mo ii desu ka.',
            meaning: {
              en: 'Do I not have to go on a business trip tomorrow?',
              vi: 'Ngày mai tôi không cần đi công tác phải không?'
            },
            ruby: [
              { base: '明', reading: 'あ' },
              { base: '日', reading: 'した' },
              { base: '出', reading: 'しゅっ' },
              { base: '張', reading: 'ちょう' }
            ]
          },
          {
            jp: 'はい、出張しなくても いいです。',
            romaji: 'Hai, shutchō shinakute mo ii desu.',
            meaning: { en: "Yes, you don't have to go.", vi: 'Ừ, không đi công tác cũng được.' },
            ruby: [
              { base: '出', reading: 'しゅっ' },
              { base: '張', reading: 'ちょう' }
            ]
          },
          {
            jp: 'いいえ、出張しなければ なりません。',
            romaji: 'Iie, shutchō shinakereba narimasen.',
            meaning: { en: 'No, you have to go.', vi: 'Không, bạn phải đi công tác.' },
            ruby: [
              { base: '出', reading: 'しゅっ' },
              { base: '張', reading: 'ちょう' }
            ]
          }
        ]
      },
      flashcardSentences: [
        {
          jp: 'あしたは 来なくても いいです。',
          romaji: 'Ashita wa konakute mo ii desu.',
          meaning: { en: "You don't have to come tomorrow.", vi: 'Ngày mai bạn không cần đến.' },
          ruby: [{ base: '来', reading: 'こ' }]
        },
        {
          jp: 'あした 来なければ なりませんか。',
          romaji: 'Ashita konakereba narimasen ka.',
          meaning: { en: 'Do I have to come tomorrow?', vi: 'Ngày mai tôi có phải đến không?' },
          ruby: [{ base: '来', reading: 'こ' }]
        }
      ],
      highlights: ['なくても', 'いいです'],
      title: { en: 'Do not have to (V-なくてもいいです)', vi: 'Không cần ~ (V-なくてもいいです)' },
      explanation: {
        en: 'V-なくても いいです means you do not have to do something. Take the ない form, drop the last い and add くても いいです: 書かない -> 書かなくても いいです (you do not have to write). Literally "even if you do not do it, it is fine". It is the answer to "must I?" (〜なければ なりませんか) when the answer is no.',
        vi: 'V-なくても いいです nghĩa là không cần làm gì. Lấy thể ない, bỏ い cuối rồi thêm くても いいです: 書かない -> 書かなくても いいです (không cần viết). Nghĩa đen là "dù không làm cũng được". Khi được hỏi 〜なければ なりませんか (có phải làm không?) mà không cần làm, thì trả lời bằng mẫu này.'
      },
      explanationRuby: [
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' }
      ],
      examples: [
        {
          jp: 'きょうは 残業しなくても いいです。',
          romaji: 'Kyō wa zangyō shinakute mo ii desu.',
          meaning: {
            en: 'You do not have to work overtime today.',
            vi: 'Hôm nay anh/chị không cần làm thêm giờ.'
          },
          ruby: [
            { base: '残', reading: 'ざん' },
            { base: '業', reading: 'ぎょう' }
          ]
        },
        {
          jp: '問題の 答えは 覚えなくても いいです。',
          romaji: 'Mondai no kotae wa oboenakute mo ii desu.',
          meaning: {
            en: 'You do not have to memorize the answers to the questions.',
            vi: 'Không cần nhớ câu trả lời của các câu hỏi.'
          },
          ruby: [
            { base: '問', reading: 'もん' },
            { base: '題', reading: 'だい' },
            { base: '答', reading: 'こた' },
            { base: '覚', reading: 'おぼ' }
          ]
        },
        {
          jp: '明日 出張しなくても いいですか。',
          romaji: 'Ashita shutchō shinakute mo ii desu ka.',
          meaning: {
            en: 'Do I not have to go on a business trip tomorrow?',
            vi: 'Ngày mai tôi không cần đi công tác phải không?'
          },
          dialogueGroup: 'trip',
          ruby: [
            { base: '明', reading: 'あ' },
            { base: '日', reading: 'した' },
            { base: '出', reading: 'しゅっ' },
            { base: '張', reading: 'ちょう' }
          ]
        },
        {
          jp: 'はい、大丈夫です。',
          romaji: 'Hai, daijōbu desu.',
          meaning: { en: 'Yes, that is fine.', vi: 'Vâng, không sao.' },
          dialogueGroup: 'trip',
          ruby: [
            { base: '大', reading: 'だい' },
            { base: '丈', reading: 'じょう' },
            { base: '夫', reading: 'ぶ' }
          ]
        }
      ]
    },
    {
      pattern: 'Topic は (を→は)',
      flashcardSentences: [
        {
          jp: '肉は 食べますが、魚は 食べません。',
          romaji: 'Niku wa tabemasu ga, sakana wa tabemasen.',
          meaning: {
            en: "I eat meat, but I don't eat fish.",
            vi: 'Thịt thì tôi ăn, nhưng cá thì không.'
          },
          ruby: [
            { base: '肉', reading: 'にく' },
            { base: '食', reading: 'た' },
            { base: '魚', reading: 'さかな' },
            { base: '食', reading: 'た' }
          ]
        }
      ],
      highlights: ['は'],
      title: { en: 'Topic fronting (を→は)', vi: 'Đưa chủ đề lên (を→は)' },
      explanation: {
        en: 'Replace を with は to front the object as the topic - often for contrast or emphasis. 昼ごはんは うちで 食べます (As for lunch, I eat at home).',
        vi: 'Thay を bằng は để đưa tân ngữ lên làm chủ đề - thường để tương phản hoặc nhấn mạnh. 昼ごはんは うちで 食べます (Còn bữa trưa thì tôi ăn ở nhà).'
      },
      explanationRuby: [
        { base: '昼', reading: 'ひる' },
        { base: '食', reading: 'た' }
      ],
      examples: [
        {
          jp: '私は 毎日 コーヒーを 飲みます。お茶は 飲みません。',
          romaji: 'Watashi wa mainichi kōhī o nomimasu. Ocha wa nomimasen.',
          meaning: {
            en: 'I drink coffee every day. As for tea, I do not drink it.',
            vi: 'Tôi uống cà phê mỗi ngày. Còn trà thì không uống.'
          },
          ruby: [
            { base: '私', reading: 'わたし' },
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '飲', reading: 'の' },
            { base: '茶', reading: 'ちゃ' },
            { base: '飲', reading: 'の' }
          ]
        },
        {
          jp: '薬は もう 飲みました。水は まだ 飲んで いません。',
          romaji: 'Kusuri wa mō nomimashita. Mizu wa mada nonde imasen.',
          meaning: {
            en: 'I already took the medicine. As for water, I have not drunk any yet.',
            vi: 'Thuốc thì tôi uống rồi. Còn nước thì chưa uống.'
          },
          ruby: [
            { base: '薬', reading: 'くす' },
            { base: '飲', reading: 'の' },
            { base: '水', reading: 'みず' },
            { base: '飲', reading: 'の' }
          ]
        },
        {
          jp: '上着は 脱いで ください。下着は そのままで いいです。',
          romaji: 'Uwagi wa nuide kudasai. Shitagi wa sono mama de ii desu.',
          meaning: {
            en: 'Please take off your jacket. Your underwear can stay as is.',
            vi: 'Anh/chị cởi áo khoác. Đồ lót cứ để nguyên.'
          },
          ruby: [
            { base: '上', reading: 'うわ' },
            { base: '着', reading: 'ぎ' },
            { base: '脱', reading: 'ぬ' },
            { base: '下', reading: 'した' },
            { base: '着', reading: 'ぎ' }
          ]
        }
      ]
    },
    {
      pattern: 'N までに V',
      flashcardSentences: [
        {
          jp: '6時までに 帰らなければ なりません。',
          romaji: 'Rokuji made ni kaeranakereba narimasen.',
          meaning: {
            en: 'I have to be home by six. (obligation, formal)',
            vi: 'Tôi phải về nhà trước 6 giờ. (nghĩa vụ, nói trang trọng)'
          },
          ruby: [
            { base: '時', reading: 'じ' },
            { base: '帰', reading: 'かえ' }
          ]
        }
      ],
      highlights: ['までに'],
      title: { en: 'By a deadline (N までに V)', vi: 'Trước hạn (N までに V)' },
      explanation: {
        en: 'N までに V states that something must be done by a time or date. までに marks the deadline; まで alone marks an endpoint in time.',
        vi: 'N までに V nói việc phải hoàn thành trước một thời điểm hoặc ngày. までに đánh dấu hạn; まで một mình chỉ điểm kết thúc.'
      },
      explanationRuby: [{ base: 'まで', reading: 'まで' }],
      examples: [
        {
          jp: 'レポートは 来週の 月曜日までに 出してください。',
          romaji: 'Repōto wa raishū no getsuyōbi made ni dashite kudasai.',
          meaning: {
            en: 'Please submit the report by next Monday.',
            vi: 'Xin nộp báo cáo trước thứ Hai tuần sau.'
          },
          ruby: [
            { base: '来', reading: 'らい' },
            { base: '週', reading: 'しゅう' },
            { base: '月', reading: 'げつ' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '出', reading: 'だ' }
          ]
        },
        {
          jp: '薬は 食事の 前に 飲んで ください。',
          romaji: 'Kusuri wa shokuji no mae ni nonde kudasai.',
          meaning: {
            en: 'Please take the medicine before meals.',
            vi: 'Hãy uống thuốc trước bữa ăn.'
          },
          ruby: [
            { base: '薬', reading: 'くすり' },
            { base: '食', reading: 'しょく' },
            { base: '事', reading: 'じ' },
            { base: '前', reading: 'まえ' },
            { base: '飲', reading: 'の' }
          ]
        },
        {
          jp: '病院の 代金は いつ 払わなければ なりませんか。',
          romaji: 'Byōin no daikin wa itsu harawanakereba narimasen ka.',
          meaning: {
            en: 'By when must I pay the hospital bill?',
            vi: 'Tôi phải trả tiền viện phí trước khi nào?'
          },
          dialogueGroup: 'pay',
          ruby: [
            { base: '病', reading: 'びょう' },
            { base: '院', reading: 'いん' },
            { base: '代', reading: 'だい' },
            { base: '金', reading: 'きん' },
            { base: '払', reading: 'はら' }
          ]
        },
        {
          jp: '今日中に 払って ください。',
          romaji: 'Kyō-jū ni haratte kudasai.',
          meaning: { en: 'Please pay by the end of today.', vi: 'Xin trả trong hôm nay.' },
          dialogueGroup: 'pay',
          ruby: [
            { base: '今', reading: 'きょ' },
            { base: '日', reading: 'う' },
            { base: '中', reading: 'じゅ' },
            { base: '払', reading: 'はら' }
          ]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson17-sick',
      title: { en: 'Calling in sick', vi: 'Báo nghỉ vì ốm' },
      titleJp: '病気で 休む',
      titleRuby: [
        { base: '病', reading: 'びょう' },
        { base: '気', reading: 'き' },
        { base: '休', reading: 'やす' }
      ],
      lines: [
        {
          jp: 'ミラーさんは きのう 熱が ありました。',
          romaji: 'Mirā-san wa kinō netsu ga arimashita.',
          meaning: {
            en: 'Mr. Miller had a fever yesterday.',
            vi: 'Hôm qua anh Miller bị sốt.'
          },
          ruby: [{ base: '熱', reading: 'ねつ' }]
        },
        {
          jp: 'のども 痛かったですから、会社へ 行きませんでした。',
          romaji: 'Nodo mo itakatta desu kara, kaisha e ikimasen deshita.',
          meaning: {
            en: 'His throat hurt too, so he did not go to the office.',
            vi: 'Họng cũng đau nên anh ấy không đi làm.'
          },
          ruby: [
            { base: '痛', reading: 'いた' },
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          jp: '課長に 電話を しました。「きょうは 休みます。レポートは 金曜日までに 出します」',
          romaji:
            'Kachō ni denwa o shimashita. "Kyō wa yasumimasu. Repōto wa kin\'yōbi made ni dashimasu."',
          meaning: {
            en: 'He called his section chief: "I am taking today off. I will submit the report by Friday."',
            vi: 'Anh ấy gọi trưởng phòng: "Hôm nay tôi nghỉ. Báo cáo tôi nộp trước thứ Sáu."'
          },
          ruby: [
            { base: '課', reading: 'か' },
            { base: '長', reading: 'ちょう' },
            { base: '電', reading: 'でん' },
            { base: '話', reading: 'わ' },
            { base: '休', reading: 'やす' },
            { base: '金', reading: 'きん' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '出', reading: 'だ' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What was wrong with Mr. Miller?', vi: 'Anh Miller bị sao?' },
          jp: 'ミラーさんは どう しましたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Fever and sore throat', vi: 'Sốt và đau họng' },
              jp: '熱が あって、のどが 痛かったです',
              ruby: [
                { base: '熱', reading: 'ねつ' },
                { base: '痛', reading: 'いた' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Broken leg', vi: 'Gãy chân' },
              jp: '足を 折りました',
              ruby: [
                { base: '足', reading: 'あし' },
                { base: '折', reading: 'お' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Lost wallet', vi: 'Mất ví' },
              jp: '財布を なくしました',
              ruby: [
                { base: '財', reading: 'さい' },
                { base: '布', reading: 'ふ' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Business trip', vi: 'Đi công tác' },
              jp: '出張しました',
              ruby: [
                { base: '出', reading: 'しゅっ' },
                { base: '張', reading: 'ちょう' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Did he go to the office?', vi: 'Anh ấy có đi làm không?' },
          jp: '会社へ 行きましたか。',
          ruby: [
            { base: '会', reading: 'かい' },
            { base: '社', reading: 'しゃ' },
            { base: '行', reading: 'い' }
          ],
          choices: [
            { id: 'a', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            { id: 'b', label: { en: 'Yes', vi: 'Có' }, jp: 'はい' },
            {
              id: 'c',
              label: { en: 'Only in the afternoon', vi: 'Chỉ buổi chiều' },
              jp: '午後だけ',
              ruby: [
                { base: '午', reading: 'ご' },
                { base: '後', reading: 'ご' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: {
            en: 'When will he submit the report?',
            vi: 'Anh ấy nộp báo cáo khi nào?'
          },
          jp: 'レポートは いつ 出しますか。',
          ruby: [{ base: '出', reading: 'だ' }],
          choices: [
            {
              id: 'a',
              label: { en: 'By Friday', vi: 'Trước thứ Sáu' },
              jp: '金曜日までに',
              ruby: [
                { base: '金', reading: 'きん' },
                { base: '曜', reading: 'よう' },
                { base: '日', reading: 'び' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Today', vi: 'Hôm nay' },
              jp: '今日',
              ruby: [{ base: '今日', reading: 'きょう' }]
            },
            {
              id: 'c',
              label: { en: 'Next month', vi: 'Tháng sau' },
              jp: '来月',
              ruby: [
                { base: '来', reading: 'らい' },
                { base: '月', reading: 'げつ' }
              ]
            },
            {
              id: 'd',
              label: { en: 'He will not submit it', vi: 'Không nộp' },
              jp: '出しません',
              ruby: [{ base: '出', reading: 'だ' }]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson17-clinic',
      title: { en: 'After the checkup', vi: 'Sau khi khám' },
      titleJp: '診察の あと',
      titleRuby: [
        { base: '診', reading: 'しん' },
        { base: '察', reading: 'さつ' }
      ],
      lines: [
        {
          jp: '先生は 「風邪です。大事に してください」 と 言いました。',
          romaji: 'Sensei wa "Kaze desu. Daiji ni shite kudasai." to iimashita.',
          meaning: {
            en: 'The doctor said, "It is a cold. Please take care of yourself."',
            vi: 'Bác sĩ nói: "Anh bị cảm. Anh giữ gìn sức khỏe nhé."'
          },
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '風', reading: 'か' },
            { base: '邪', reading: 'ぜ' },
            { base: '大', reading: 'だい' },
            { base: '事', reading: 'じ' },
            { base: '言', reading: 'い' }
          ]
        },
        {
          jp: '薬は 1日 3回、食後に 飲みます。お風呂は 2、3日 入りません。',
          romaji:
            'Kusuri wa ichinichi san-kai, shokugo ni nomimasu. Ofuro wa ni, san-nichi hairimasen.',
          meaning: {
            en: 'Take medicine three times a day after meals. Do not bathe for two or three days.',
            vi: 'Uống thuốc ngày ba lần sau bữa ăn. Hai, ba ngày không tắm bồn.'
          },
          ruby: [
            { base: '薬', reading: 'くす' },
            { base: '日', reading: 'にち' },
            { base: '回', reading: 'かい' },
            { base: '食', reading: 'しょく' },
            { base: '後', reading: 'ご' },
            { base: '飲', reading: 'の' },
            { base: '風', reading: 'ふ' },
            { base: '呂', reading: 'ろ' },
            { base: '日', reading: 'にち' },
            { base: '入', reading: 'はい' }
          ]
        },
        {
          jp: '代金は 3,200円です。今日中に 払わなければ なりません。',
          romaji: 'Daikin wa san-zen nihyaku en desu. Kyō-jū ni harawanakereba narimasen.',
          meaning: {
            en: 'The bill is 3,200 yen. It must be paid by the end of today.',
            vi: 'Tiền viện phí 3.200 yen. Phải trả trong hôm nay.'
          },
          ruby: [
            { base: '代', reading: 'だい' },
            { base: '金', reading: 'きん' },
            { base: '円', reading: 'えん' },
            { base: '今', reading: 'きょ' },
            { base: '日', reading: 'う' },
            { base: '中', reading: 'じゅ' },
            { base: '払', reading: 'はら' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What illness did the doctor say it was?', vi: 'Bác sĩ nói bệnh gì?' },
          jp: '先生は 何の 病気だ と言いましたか。',
          ruby: [
            { base: '先', reading: 'せん' },
            { base: '生', reading: 'せい' },
            { base: '何', reading: 'なん' },
            { base: '病', reading: 'びょう' },
            { base: '気', reading: 'き' },
            { base: '言', reading: 'い' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'A cold', vi: 'Cảm' },
              jp: '風邪',
              ruby: [
                { base: '風', reading: 'か' },
                { base: '邪', reading: 'ぜ' }
              ]
            },
            { id: 'b', label: { en: 'The flu', vi: 'Cúm' }, jp: 'インフルエンザ' },
            {
              id: 'c',
              label: { en: 'Food poisoning', vi: 'Ngộ độc thức ăn' },
              jp: '食中毒',
              ruby: [
                { base: '食', reading: 'しょく' },
                { base: '中', reading: 'ちゅう' },
                { base: '毒', reading: 'どく' }
              ]
            },
            {
              id: 'd',
              label: { en: 'A broken bone', vi: 'Gãy xương' },
              jp: '骨を 折った',
              ruby: [
                { base: '骨', reading: 'ほね' },
                { base: '折', reading: 'お' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'When should he take the medicine?', vi: 'Uống thuốc khi nào?' },
          jp: '薬は いつ 飲みますか。',
          ruby: [
            { base: '薬', reading: 'くすり' },
            { base: '飲', reading: 'の' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'After meals, three times a day', vi: 'Sau bữa ăn, ngày ba lần' },
              jp: '食後に、1日 3回',
              ruby: [
                { base: '食', reading: 'しょく' },
                { base: '後', reading: 'ご' },
                { base: '日', reading: 'にち' },
                { base: '回', reading: 'かい' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Before breakfast only', vi: 'Chỉ trước sáng' },
              jp: '朝ごはんの 前だけ',
              ruby: [
                { base: '朝', reading: 'あさ' },
                { base: '前', reading: 'まえ' }
              ]
            },
            {
              id: 'c',
              label: { en: 'At bedtime only', vi: 'Chỉ trước khi ngủ' },
              jp: '寝る 前だけ',
              ruby: [
                { base: '寝', reading: 'ね' },
                { base: '前', reading: 'まえ' }
              ]
            },
            {
              id: 'd',
              label: { en: 'He should not take it', vi: 'Không uống' },
              jp: '飲みません',
              ruby: [{ base: '飲', reading: 'の' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'When must he pay?', vi: 'Phải trả tiền khi nào?' },
          jp: '代金は いつ 払いますか。',
          ruby: [
            { base: '代', reading: 'だい' },
            { base: '金', reading: 'きん' },
            { base: '払', reading: 'はら' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'By the end of today', vi: 'Trong hôm nay' },
              jp: '今日中',
              ruby: [
                { base: '今日', reading: 'きょう' },
                { base: '中', reading: 'じゅう' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Next week', vi: 'Tuần sau' },
              jp: '来週',
              ruby: [
                { base: '来', reading: 'らい' },
                { base: '週', reading: 'しゅう' }
              ]
            },
            {
              id: 'c',
              label: { en: 'In three days', vi: 'Sau ba ngày' },
              jp: '3日 あと',
              ruby: [{ base: '日', reading: 'か' }]
            },
            {
              id: 'd',
              label: { en: 'No payment needed', vi: 'Không cần trả' },
              jp: '払わなくて いいです',
              ruby: [{ base: '払', reading: 'はら' }]
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-lesson17-rules',
      title: { en: 'Hospital rules', vi: 'Quy định bệnh viện' },
      titleJp: '病院の 規則',
      titleRuby: [
        { base: '病', reading: 'びょう' },
        { base: '院', reading: 'いん' },
        { base: '規', reading: 'き' },
        { base: '則', reading: 'そく' }
      ],
      lines: [
        {
          jp: 'この 病院は 禁煙です。廊下で タバコを 吸わないで ください。',
          romaji: "Kono byōin wa kin'en desu. Rōka de tabako o suwanai de kudasai.",
          meaning: {
            en: 'This hospital is non-smoking. Please do not smoke in the hallway.',
            vi: 'Bệnh viện này cấm hút thuốc. Xin đừng hút thuốc ở hành lang.'
          },
          ruby: [
            { base: '病', reading: 'びょう' },
            { base: '院', reading: 'いん' },
            { base: '禁', reading: 'きん' },
            { base: '煙', reading: 'えん' },
            { base: '廊', reading: 'ろう' },
            { base: '下', reading: 'か' },
            { base: '吸', reading: 'す' }
          ]
        },
        {
          jp: '健康保険証を 忘れた 人は 全額 払わなければ なりません。',
          romaji: 'Kenkō hoken shō o wasureta hito wa zengaku harawanakereba narimasen.',
          meaning: {
            en: 'People who forgot their health insurance card must pay the full amount.',
            vi: 'Người quên thẻ bảo hiểm y tế phải trả toàn bộ.'
          },
          ruby: [
            { base: '健', reading: 'けん' },
            { base: '康', reading: 'こう' },
            { base: '保', reading: 'ほ' },
            { base: '険', reading: 'けん' },
            { base: '証', reading: 'しょう' },
            { base: '忘', reading: 'わす' },
            { base: '人', reading: 'ひと' },
            { base: '全', reading: 'ぜん' },
            { base: '額', reading: 'がく' },
            { base: '払', reading: 'はら' }
          ]
        },
        {
          jp: '危ないですから、走らないで ください。',
          romaji: 'Abunai desu kara, hashiranai de kudasai.',
          meaning: {
            en: 'It is dangerous, so please do not run.',
            vi: 'Nguy hiểm nên xin đừng chạy.'
          },
          ruby: [
            { base: '危', reading: 'あぶ' },
            { base: '走', reading: 'はし' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Is smoking allowed in the hospital?',
            vi: 'Bệnh viện có cho hút thuốc không?'
          },
          jp: '病院で タバコを 吸っても いいですか。',
          ruby: [
            { base: '病', reading: 'びょう' },
            { base: '院', reading: 'いん' },
            { base: '吸', reading: 'す' }
          ],
          choices: [
            { id: 'a', label: { en: 'No', vi: 'Không' }, jp: 'いいえ' },
            { id: 'b', label: { en: 'Yes, anywhere', vi: 'Có, mọi nơi' }, jp: 'はい、どこでも' },
            {
              id: 'c',
              label: { en: 'Only outside', vi: 'Chỉ ngoài trời' },
              jp: '外だけ',
              ruby: [{ base: '外', reading: 'そと' }]
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What happens if you forget your insurance card?',
            vi: 'Quên thẻ bảo hiểm thì sao?'
          },
          jp: '保険証を 忘れたら どう なりますか。',
          ruby: [
            { base: '保', reading: 'ほ' },
            { base: '険', reading: 'けん' },
            { base: '証', reading: 'しょう' },
            { base: '忘', reading: 'わす' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Pay the full amount', vi: 'Trả toàn bộ' },
              jp: '全額 払います',
              ruby: [
                { base: '全', reading: 'ぜん' },
                { base: '額', reading: 'がく' },
                { base: '払', reading: 'はら' }
              ]
            },
            { id: 'b', label: { en: 'Free treatment', vi: 'Miễn phí' }, jp: 'ただです' },
            {
              id: 'c',
              label: { en: 'Cannot enter', vi: 'Không vào được' },
              jp: '入れません',
              ruby: [{ base: '入', reading: 'はい' }]
            },
            {
              id: 'd',
              label: { en: 'No problem', vi: 'Không sao' },
              jp: '問題 ありません',
              ruby: [
                { base: '問', reading: 'もん' },
                { base: '題', reading: 'だい' }
              ]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Why should you not run?', vi: 'Vì sao không nên chạy?' },
          jp: 'どうして 走っては いけませんか。',
          ruby: [{ base: '走', reading: 'はし' }],
          choices: [
            {
              id: 'a',
              label: { en: 'It is dangerous', vi: 'Nguy hiểm' },
              jp: '危ないですから',
              ruby: [{ base: '危', reading: 'あぶ' }]
            },
            {
              id: 'b',
              label: { en: 'It is too cold', vi: 'Quá lạnh' },
              jp: '寒いですから',
              ruby: [{ base: '寒', reading: 'さむ' }]
            },
            {
              id: 'c',
              label: { en: 'Doctors forbid exercise', vi: 'Bác sĩ cấm vận động' },
              jp: '運動は だめですから',
              ruby: [
                { base: '運', reading: 'うん' },
                { base: '動', reading: 'どう' }
              ]
            },
            {
              id: 'd',
              label: { en: 'The floor is wet only', vi: 'Chỉ vì sàn ướt' },
              jp: '床が ぬれているからです',
              ruby: [{ base: '床', reading: 'ゆか' }]
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Body and illness', vi: 'Cơ thể và bệnh tật' },
      includeInQuiz: false,
      intro: {
        en: 'Common symptoms and illnesses for describing how you feel.',
        vi: 'Triệu chứng và bệnh thường gặp khi mô tả tình trạng sức khỏe.'
      },
      items: [
        {
          kana: 'あたまが いたい',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          kanji: '頭が 痛い',
          romaji: 'atama ga itai',
          meaning: { en: 'headache', vi: 'đau đầu' },
          ruby: [
            { base: '頭', reading: 'あたま' },
            { base: '痛', reading: 'いた' }
          ]
        },
        {
          kana: 'おなかが いたい',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          kanji: 'おなかが 痛い',
          romaji: 'onaka ga itai',
          meaning: { en: 'stomachache', vi: 'đau bụng' },
          ruby: [{ base: '痛', reading: 'いた' }]
        },
        {
          kana: 'はが いたい',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          kanji: '歯が 痛い',
          romaji: 'ha ga itai',
          meaning: { en: 'toothache', vi: 'đau răng' },
          ruby: [
            { base: '歯', reading: 'は' },
            { base: '痛', reading: 'いた' }
          ]
        },
        {
          kana: 'のどが いたい',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          kanji: 'のどが 痛い',
          romaji: 'nodo ga itai',
          meaning: { en: 'sore throat', vi: 'đau họng' },
          ruby: [{ base: '痛', reading: 'いた' }]
        },
        {
          kana: 'ねつが ある',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'verb', vi: 'verb' },
          kanji: '熱が ある',
          romaji: 'netsu ga aru',
          meaning: { en: 'to have a fever', vi: 'bị sốt' },
          ruby: [{ base: '熱', reading: 'ねつ' }]
        },
        {
          kana: 'せき',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          kanji: '咳',
          romaji: 'seki',
          meaning: { en: 'cough', vi: 'cơn ho' },
          ruby: [{ base: '咳', reading: 'せき' }]
        },
        {
          kana: 'はなみず',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          kanji: '鼻水',
          romaji: 'hanamizu',
          meaning: { en: 'runny nose', vi: 'sổ mũi' },
          ruby: [
            { base: '鼻', reading: 'はな' },
            { base: '水', reading: 'みず' }
          ]
        },
        {
          kana: 'かぜ',
          partOfSpeech: 'noun',
          kanji: '風邪',
          romaji: 'kaze',
          meaning: { en: 'cold (illness)', vi: 'bệnh cảm' },
          ruby: [
            { base: '風', reading: 'か' },
            { base: '邪', reading: 'ぜ' }
          ]
        },
        {
          kana: 'インフルエンザ',
          partOfSpeech: 'noun',
          romaji: 'infuruenza',
          meaning: { en: 'influenza, flu', vi: 'cúm' }
        },
        {
          kana: 'かふんしょう',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          kanji: '花粉症',
          romaji: 'kafun-shō',
          meaning: { en: 'hay fever, pollen allergy', vi: 'dị ứng phấn hoa' },
          ruby: [
            { base: '花', reading: 'か' },
            { base: '粉', reading: 'ふん' },
            { base: '症', reading: 'しょう' }
          ]
        },
        {
          kana: 'せなかが いたい',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          kanji: '背中が 痛い',
          romaji: 'senaka ga itai',
          meaning: { en: 'backache', vi: 'đau lưng' },
          ruby: [
            { base: '背', reading: 'せ' },
            { base: '中', reading: 'なか' },
            { base: '痛', reading: 'いた' }
          ]
        },
        {
          kana: 'めが いたい',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          kanji: '目が 痛い',
          romaji: 'me ga itai',
          meaning: { en: 'eye pain', vi: 'đau mắt' },
          ruby: [
            { base: '目', reading: 'め' },
            { base: '痛', reading: 'いた' }
          ]
        },
        {
          kana: 'みみが いたい',
          partOfSpeech: 'expression',
          meaningPartOfSpeech: { en: 'noun', vi: 'adjective' },
          kanji: '耳が 痛い',
          romaji: 'mimi ga itai',
          meaning: { en: 'earache', vi: 'đau tai' },
          ruby: [
            { base: '耳', reading: 'みみ' },
            { base: '痛', reading: 'いた' }
          ]
        },
        {
          kana: 'くすり',
          partOfSpeech: 'noun',
          kanji: '薬',
          romaji: 'kusuri',
          meaning: { en: 'medicine', vi: 'thuốc (chữa bệnh)' },
          ruby: [{ base: '薬', reading: 'くすり' }]
        }
      ]
    }
  ]
};
