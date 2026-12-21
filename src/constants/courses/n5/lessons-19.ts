import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 19 (た形, たことがある, たりたり, なる). */
export const n5Lesson19: Lesson = {
  id: 'lesson-19',
  number: 19,
  title: {
    en: 'Have you ever climbed Mt. Fuji?',
    vi: 'Bạn đã từng leo núi Phú Sĩ chưa?'
  },
  focus: {
    en: 'Talk about past experiences with 〜たことがあります, list activities with 〜たり〜たり, and describe change with 〜く/〜に なります.',
    vi: 'Nói kinh nghiệm đã từng với 〜たことがあります, liệt kê hoạt động với 〜たり〜たり, và miêu tả sự thay đổi với 〜く/〜に なります.'
  },
  vocab: [
    {
      kana: 'のぼります',
      partOfSpeech: 'verb',
      kanji: '登ります',
      romaji: 'noborimasu',
      meaning: {
        en: 'to climb, to go up (山に～: climb a mountain)',
        vi: 'leo, lên (山に～: leo núi)'
      },
      ruby: [{ base: '登', reading: 'のぼ' }]
    },
    {
      kana: 'とまります',
      partOfSpeech: 'verb',
      kanji: '泊まります',
      romaji: 'tomarimasu',
      meaning: {
        en: 'to stay (ホテルに～: stay at a hotel)',
        vi: 'trọ, ở lại (ホテルに～: ở khách sạn)'
      },
      ruby: [{ base: '泊', reading: 'と' }]
    },
    {
      kana: 'そうじします',
      partOfSpeech: 'verb',
      kanji: '掃除します',
      romaji: 'sōji shimasu',
      meaning: { en: 'to clean (a room)', vi: 'dọn vệ sinh (căn phòng)' },
      ruby: [
        { base: '掃', reading: 'そう' },
        { base: '除', reading: 'じ' }
      ]
    },
    {
      kana: 'せんたくします',
      partOfSpeech: 'verb',
      kanji: '洗濯します',
      romaji: 'sentaku shimasu',
      meaning: { en: 'to do laundry', vi: 'giặt (áo quần)' },
      ruby: [
        { base: '洗', reading: 'せん' },
        { base: '濯', reading: 'たく' }
      ]
    },
    {
      kana: 'なります',
      partOfSpeech: 'verb',
      romaji: 'narimasu',
      meaning: { en: 'to become', vi: 'trở thành, trở nên' }
    },
    {
      kana: 'ねむい',
      partOfSpeech: 'adjective',
      kanji: '眠い',
      romaji: 'nemui',
      meaning: { en: 'sleepy', vi: 'buồn ngủ' },
      ruby: [{ base: '眠', reading: 'ねむ' }]
    },
    {
      kana: 'つよい',
      partOfSpeech: 'adjective',
      kanji: '強い',
      romaji: 'tsuyoi',
      meaning: { en: 'strong', vi: 'mạnh' },
      ruby: [{ base: '強', reading: 'つよ' }]
    },
    {
      kana: 'よわい',
      partOfSpeech: 'adjective',
      kanji: '弱い',
      romaji: 'yowai',
      meaning: { en: 'weak', vi: 'yếu' },
      ruby: [{ base: '弱', reading: 'よわ' }]
    },
    {
      kana: 'れんしゅう',
      partOfSpeech: 'noun',
      kanji: '練習',
      romaji: 'renshū',
      meaning: {
        en: 'practice (～を します: practice)',
        vi: 'sự luyện tập (～を します: luyện tập)'
      },
      ruby: [
        { base: '練', reading: 'れん' },
        { base: '習', reading: 'しゅう' }
      ]
    },
    {
      kana: 'ゴルフ',
      partOfSpeech: 'noun',
      romaji: 'gorufu',
      meaning: { en: 'golf (～を します: play golf)', vi: 'golf - gôn (～を します: chơi gôn)' }
    },
    {
      kana: 'すもう',
      partOfSpeech: 'noun',
      kanji: '相撲',
      romaji: 'sumō',
      meaning: {
        en: 'sumo wrestling (～を します: do sumo)',
        vi: 'vật Sumo (～を します: đấu vật Sumo)'
      },
      ruby: [
        { base: '相', reading: 'す' },
        { base: '撲', reading: 'もう' }
      ]
    },
    {
      kana: 'おちゃ',
      partOfSpeech: 'noun',
      kanji: 'お茶',
      romaji: 'ocha',
      meaning: { en: 'tea ceremony', vi: 'trà đạo, trà' },
      ruby: [{ base: '茶', reading: 'ちゃ' }]
    },
    {
      kana: 'ひ',
      partOfSpeech: 'noun',
      kanji: '日',
      romaji: 'hi',
      meaning: { en: 'day, date', vi: 'ngày, ngày tháng' },
      ruby: [{ base: '日', reading: 'ひ' }]
    },
    {
      kana: 'ちょうし',
      partOfSpeech: 'noun',
      kanji: '調子',
      romaji: 'chōshi',
      meaning: { en: 'condition, state', vi: 'tình trạng, trạng thái' },
      ruby: [
        { base: '調', reading: 'ちょう' },
        { base: '子', reading: 'し' }
      ]
    },
    {
      kana: 'いちど',
      partOfSpeech: 'adverb',
      kanji: '一度',
      romaji: 'ichido',
      meaning: { en: 'once', vi: 'một lần' },
      ruby: [
        { base: '一', reading: 'いち' },
        { base: '度', reading: 'ど' }
      ]
    },
    {
      kana: 'いちども',
      partOfSpeech: 'adverb',
      kanji: '一度も',
      romaji: 'ichido mo',
      meaning: {
        en: 'not once, never (with negative)',
        vi: 'chưa lần nào, chưa bao giờ (dùng với phủ định)'
      },
      ruby: [
        { base: '一', reading: 'いち' },
        { base: '度', reading: 'ど' }
      ]
    },
    {
      kana: 'だんだん',
      partOfSpeech: 'adverb',
      romaji: 'dan dan',
      meaning: { en: 'gradually', vi: 'dần dần' }
    },
    {
      kana: 'もうすぐ',
      partOfSpeech: 'adverb',
      romaji: 'mō sugu',
      meaning: { en: 'soon', vi: 'sắp, sắp sửa' }
    },
    {
      kana: 'おかげさまで',
      partOfSpeech: 'expression',
      romaji: 'o-kage sama de',
      meaning: {
        en: 'thanks to you (express gratitude for help received)',
        vi: 'cảm ơn anh/chị, nhờ anh/chị mà ~'
      }
    },
    {
      kana: 'でも',
      partOfSpeech: 'conjunction',
      romaji: 'demo',
      meaning: {
        en: 'but, however (often starts a sentence to introduce a contrast)',
        vi: 'nhưng, tuy nhiên (thường đứng đầu câu để nêu ý trái ngược)'
      }
    }
  ],
  phrases: [
    {
      kana: 'かんぱい',
      partOfSpeech: 'interjection',
      kanji: '乾杯',
      romaji: 'Kanpai.',
      meaning: { en: 'Cheers!', vi: 'Cạn chén! / Nâng cốc!' },
      ruby: [
        { base: '乾', reading: 'かん' },
        { base: '杯', reading: 'ぱい' }
      ]
    },
    {
      kana: 'ダイエット',
      partOfSpeech: 'noun',
      romaji: 'daietto',
      meaning: {
        en: 'diet (～を します: go on a diet)',
        vi: 'diet - việc ăn kiêng, chế độ giảm cân (～を します: ăn kiêng)'
      }
    },
    {
      kana: 'むり [な]',
      partOfSpeech: 'adjective',
      kanji: '無理 [な]',
      romaji: 'muri [na]',
      meaning: { en: 'excessive, impossible', vi: 'không thể, quá sức' },
      ruby: [
        { base: '無', reading: 'む' },
        { base: '理', reading: 'り' }
      ]
    },
    {
      kana: 'からだに いい',
      partOfSpeech: 'adjective',
      kanji: '体に いい',
      romaji: 'Karada ni ii.',
      meaning: { en: "good for one's health", vi: 'tốt cho sức khỏe' },
      ruby: [{ base: '体', reading: 'からだ' }]
    },
    {
      kana: 'そうですね。',
      partOfSpeech: 'expression',
      romaji: 'Sō desu ne.',
      meaning: {
        en: 'Yes, that is right. / I agree.',
        vi: 'Đúng thế ạ. / Vâng, phải.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson19-diet',
      title: { en: 'Starting a diet tomorrow', vi: 'Bắt đầu ăn kiêng từ ngày mai' },
      speakers: [
        { id: 'group', name: 'みんな', gender: 'male' },
        { id: 'matsumoto', name: '松本', gender: 'female' },
        { id: 'maria', name: 'マリア', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'group',
          jp: '乾杯！',
          romaji: 'Kanpai!',
          meaning: { en: 'Cheers!', vi: 'Cạn chén!' },
          ruby: [
            { base: '乾', reading: 'かん' },
            { base: '杯', reading: 'ぱい' }
          ]
        },
        {
          speakerId: 'matsumoto',
          jp: 'マリアさん、あまり 食べませんね。',
          romaji: 'Maria-san, amari tabemasen ne.',
          meaning: {
            en: 'Ms. Maria, you are not eating much.',
            vi: 'Chị Maria không ăn mấy nhỉ.'
          },
          ruby: [{ base: '食', reading: 'た' }]
        },
        {
          speakerId: 'maria',
          jp: 'はい。きのうから ダイエットを しています。',
          romaji: 'Hai. Kinō kara daietto o shite imasu.',
          meaning: {
            en: 'Yes. I have been on a diet since yesterday.',
            vi: 'Vâng. Từ hôm qua tôi bắt đầu chế độ ăn kiêng.'
          }
        },
        {
          speakerId: 'matsumoto',
          jp: 'そうですか。私も ダイエットを した ことが あります。',
          romaji: 'Sō desu ka. Watashi mo daietto o shita koto ga arimasu.',
          meaning: {
            en: 'I see. I have also been on a diet before.',
            vi: 'Thế à. Tôi cũng đã từng thực hiện chế độ ăn kiêng.'
          },
          ruby: [{ base: '私', reading: 'わたし' }]
        },
        {
          speakerId: 'maria',
          jp: 'どんな ダイエットでしたか。',
          romaji: 'Donna daietto deshita ka.',
          meaning: { en: 'What kind of diet was it?', vi: 'Chế độ ăn kiêng của chị như thế nào ạ?' }
        },
        {
          speakerId: 'matsumoto',
          jp: '毎日 りんごだけ 食べて、水を たくさん 飲みました。でも 無理な ダイエットは 体に よくないですね。',
          romaji:
            'Mainichi ringo dake tabete, mizu o takusan nomimashita. Demo muri na daietto wa karada ni yokunai desu ne.',
          meaning: {
            en: 'I ate only apples every day and drank lots of water. But an extreme diet is not good for your health, is it?',
            vi: 'Chẳng hạn mỗi ngày chỉ ăn táo, uống nhiều nước. Nhưng chế độ ăn kiêng quá thì không tốt cho cơ thể đâu nhỉ.'
          },
          ruby: [
            { base: '毎', reading: 'まい' },
            { base: '日', reading: 'にち' },
            { base: '食', reading: 'た' },
            { base: '水', reading: 'みず' },
            { base: '飲', reading: 'の' },
            { base: '無', reading: 'む' },
            { base: '理', reading: 'り' },
            { base: '体', reading: 'からだ' }
          ]
        },
        {
          speakerId: 'maria',
          jp: 'そうですね。',
          romaji: 'Sō desu ne.',
          meaning: { en: 'That is right.', vi: 'Đúng thế ạ.' }
        },
        {
          speakerId: 'matsumoto',
          jp: 'マリアさん、この ケーキ おいしいですよ。',
          romaji: 'Maria-san, kono kēki oishii desu yo.',
          meaning: { en: 'Ms. Maria, this cake is delicious.', vi: 'Chị Maria, kem này ngon đấy.' }
        },
        {
          speakerId: 'maria',
          jp: 'そうですか。…じゃ、明日から ダイエットを 始めます。',
          romaji: 'Sō desu ka. ... Ja, ashita kara daietto o hajimemasu.',
          meaning: {
            en: 'Is that so? ... Then I will start my diet from tomorrow.',
            vi: 'Thế ạ. ... Thế thì tôi sẽ bắt đầu chế độ ăn kiêng từ ngày mai vậy.'
          },
          ruby: [
            { base: '明', reading: 'あ' },
            { base: '日', reading: 'した' },
            { base: '始', reading: 'はじ' }
          ]
        }
      ]
    },
    {
      id: 'conv-lesson19-sumou',
      title: { en: 'Have you seen sumo?', vi: 'Anh đã xem vật Sumo chưa?' },
      speakers: [
        { id: 'kim', name: 'キム', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'kim',
          jp: 'ミラーさんは 相撲を 見た ことが ありますか。',
          romaji: 'Mirā-san wa sumō o mita koto ga arimasu ka.',
          meaning: {
            en: 'Mr. Miller, have you ever seen sumo?',
            vi: 'Anh Miller đã từng xem vật Sumo chưa?'
          },
          ruby: [
            { base: '相', reading: 'す' },
            { base: '撲', reading: 'もう' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'はい、一度 あります。2年前に 友達と 一緒に 行きました。',
          romaji: 'Hai, ichido arimasu. Ni-nen mae ni tomodachi to issho ni ikimashita.',
          meaning: {
            en: 'Yes, once. I went with a friend two years ago.',
            vi: 'Rồi, tôi đã đi một lần. Hai năm trước tôi đi cùng với bạn bè.'
          },
          ruby: [
            { base: '一', reading: 'いち' },
            { base: '度', reading: 'ど' },
            { base: '年', reading: 'ねん' },
            { base: '前', reading: 'まえ' },
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '一', reading: 'いっ' },
            { base: '緒', reading: 'しょ' },
            { base: '行', reading: 'い' }
          ]
        },
        {
          speakerId: 'kim',
          jp: '馬に 乗った ことは ありますか。',
          romaji: 'Uma ni notta koto wa arimasu ka.',
          meaning: { en: 'Have you ever ridden a horse?', vi: 'Anh đã từng cưỡi ngựa chưa?' },
          ruby: [
            { base: '馬', reading: 'うま' },
            { base: '乗', reading: 'の' }
          ]
        },
        {
          speakerId: 'miller',
          jp: 'いいえ、一度も ありません。ぜひ 乗って みたいです。',
          romaji: 'Iie, ichido mo arimasen. Zehi notte mitai desu.',
          meaning: {
            en: 'No, never. I really want to try riding one.',
            vi: 'Chưa, tôi chưa cưỡi ngựa lần nào cả. Tôi rất muốn cưỡi thử.'
          },
          ruby: [
            { base: '一', reading: 'いち' },
            { base: '度', reading: 'ど' },
            { base: '乗', reading: 'の' }
          ]
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-た',
      flashcardSentences: [
        {
          jp: 'きのう 友達に 会った。',
          romaji: 'Kinō tomodachi ni atta.',
          meaning: {
            en: 'I met a friend yesterday. (casual)',
            vi: 'Hôm qua tôi đã gặp một người bạn. (nói thân mật)'
          },
          ruby: [
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' },
            { base: '会', reading: 'あ' }
          ]
        }
      ],
      highlights: ['た'],
      title: { en: 'Past plain form (V-た形)', vi: 'Thể た (quá khứ thân mật)' },
      explanation: {
        en: 'The た-form is the plain past tense. Form it like the て-form but replace て/で with た/だ: 書いて→書いた, 飲んで→飲んだ, 食べて→食べた, 来て→来た, して→した.',
        vi: 'Thể た là quá khứ thân mật. Làm giống thể て nhưng thay て/で bằng た/だ: 書いて→書いた, 飲んで→飲んだ, 食べて→食べた, 来て→来た, して→した.'
      },
      explanationRuby: [
        { base: '書', reading: 'か' },
        { base: '書', reading: 'か' },
        { base: '飲', reading: 'の' },
        { base: '飲', reading: 'の' },
        { base: '食', reading: 'た' },
        { base: '食', reading: 'た' },
        { base: '来', reading: 'き' },
        { base: '来', reading: 'き' }
      ],
      link: {
        href: `${routes.practice.verbs.te}#guide`,
        label: {
          en: 'How to change the ます form to the て form',
          vi: 'Xem cách đổi từ thể ます sang thể て'
        }
      },
      examples: [
        {
          jp: '相撲を 見ました。',
          romaji: 'Sumō o mimashita.',
          meaning: { en: 'I watched sumo. (polite)', vi: 'Tôi đã xem vật Sumo. (lịch sự)' },
          ruby: [
            { base: '相', reading: 'す' },
            { base: '撲', reading: 'もう' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: '相撲を 見た。',
          romaji: 'Sumō o mita.',
          meaning: { en: 'I watched sumo. (plain)', vi: 'Tôi đã xem vật Sumo. (thân mật)' },
          ruby: [
            { base: '相', reading: 'す' },
            { base: '撲', reading: 'もう' },
            { base: '見', reading: 'み' }
          ]
        }
      ]
    },
    {
      pattern: 'V-た ことが あります',
      flashcardSentences: [
        {
          jp: '富士山に 登った ことが あります。',
          romaji: 'Fujisan ni nobotta koto ga arimasu.',
          meaning: { en: 'I have climbed Mt. Fuji.', vi: 'Tôi đã từng leo núi Phú Sĩ.' },
          ruby: [
            { base: '富', reading: 'ふ' },
            { base: '士', reading: 'じ' },
            { base: '山', reading: 'さん' },
            { base: '登', reading: 'のぼ' }
          ]
        },
        {
          jp: 'はい、2回 あります。',
          romaji: 'Hai, ni-kai arimasu.',
          meaning: {
            en: 'Yes, twice. (answer to "Have you ever climbed Mount Fuji?")',
            vi: 'Có, tôi đã từng 2 lần. (trả lời câu "Bạn đã từng leo núi Phú Sĩ chưa?")'
          },
          ruby: [{ base: '回', reading: 'かい' }]
        },
        {
          jp: 'いいえ、一度も ありません。',
          romaji: 'Iie, ichido mo arimasen.',
          meaning: {
            en: 'No, not even once. (answer to "Have you ever climbed Mount Fuji?")',
            vi: 'Chưa, chưa lần nào. (trả lời câu "Bạn đã từng leo núi Phú Sĩ chưa?")'
          },
          ruby: [
            { base: '一', reading: 'いち' },
            { base: '度', reading: 'ど' }
          ]
        },
        {
          jp: '富士山に 登った ことが ありますか。',
          romaji: 'Fujisan ni nobotta koto ga arimasu ka.',
          meaning: {
            en: 'Have you ever climbed Mount Fuji?',
            vi: 'Bạn đã từng leo núi Phú Sĩ chưa?'
          },
          ruby: [
            { base: '富', reading: 'ふ' },
            { base: '士', reading: 'じ' },
            { base: '山', reading: 'さん' },
            { base: '登', reading: 'のぼ' }
          ]
        }
      ],
      patternRuby: [{ base: 'こと', reading: 'こと' }],
      highlights: ['た', 'が', 'あります', 'か'],
      title: {
        en: 'Past experience (〜たことがあります)',
        vi: 'Kinh nghiệm đã từng (〜たことがあります)'
      },
      explanation: {
        en: 'V-た ことが あります means you have done something before. For a specific past event at a known time, use plain past instead (去年 行きました). 一度も + negative = never.',
        vi: 'V-た ことが あります nghĩa là đã từng làm gì. Với sự việc xác định ở thời điểm cụ thể, dùng quá khứ thường (去年 行きました). 一度も + phủ định = chưa bao giờ.'
      },
      explanationRuby: [
        { base: '去', reading: 'きょ' },
        { base: '年', reading: 'ねん' },
        { base: '行', reading: 'い' },
        { base: '一', reading: 'いち' },
        { base: '度', reading: 'ど' }
      ],
      examples: [
        {
          jp: '去年 北海道で 馬に 乗りました。',
          romaji: 'Kyonen Hokkaidō de uma ni norimashita.',
          meaning: {
            en: 'Last year I rode a horse in Hokkaido.',
            vi: 'Năm ngoái tôi cưỡi ngựa ở Hokkaido.'
          },
          ruby: [
            { base: '去', reading: 'きょ' },
            { base: '年', reading: 'ねん' },
            { base: '北', reading: 'ほっ' },
            { base: '海', reading: 'かい' },
            { base: '道', reading: 'どう' },
            { base: '馬', reading: 'うま' },
            { base: '乗', reading: 'の' }
          ]
        }
      ],
      answers: {
        explanation: {
          en: 'Ask with 〜た ことが ありますか.',
          vi: 'Hỏi bằng 〜た ことが ありますか.'
        },
        examples: [
          {
            jp: '北海道へ 行った ことが ありますか。',
            romaji: 'Hokkaidō e itta koto ga arimasu ka.',
            meaning: {
              en: 'Have you ever been to Hokkaido?',
              vi: 'Anh/Chị đã từng đi đến Hokkaido bao giờ chưa?'
            },
            ruby: [
              { base: '北', reading: 'ほっ' },
              { base: '海', reading: 'かい' },
              { base: '道', reading: 'どう' },
              { base: '行', reading: 'い' }
            ],
            dialogueGroup: 'qa-19-2-1'
          },
          {
            jp: 'はい、一度 あります。',
            romaji: 'Hai, ichido arimasu.',
            meaning: { en: 'Yes, once.', vi: 'Rồi, tôi đã đi một lần.' },
            ruby: [
              { base: '一', reading: 'いち' },
              { base: '度', reading: 'ど' }
            ],
            dialogueGroup: 'qa-19-2-1'
          },
          {
            jp: '馬に 乗った ことが ありますか。',
            romaji: 'Uma ni notta koto ga arimasu ka.',
            meaning: { en: 'Have you ever ridden a horse?', vi: 'Anh/Chị đã từng cưỡi ngựa chưa?' },
            ruby: [
              { base: '馬', reading: 'うま' },
              { base: '乗', reading: 'の' }
            ],
            dialogueGroup: 'qa-19-2-2'
          },
          {
            jp: 'いいえ、一度も ありません。',
            romaji: 'Iie, ichido mo arimasen.',
            meaning: { en: 'No, never.', vi: 'Chưa, tôi chưa cưỡi ngựa lần nào cả.' },
            ruby: [
              { base: '一', reading: 'いち' },
              { base: '度', reading: 'ど' }
            ],
            dialogueGroup: 'qa-19-2-2'
          }
        ]
      }
    },
    {
      pattern: 'V-たり、V-たり します',
      flashcardSentences: [
        {
          jp: '週末は 掃除を したり、洗濯を したり します。',
          romaji: 'Shūmatsu wa sōji o shitari, sentaku o shitari shimasu.',
          meaning: {
            en: 'On weekends I do things like cleaning and laundry. (list a few typical activities)',
            vi: 'Cuối tuần tôi dọn dẹp, giặt giũ, v.v. (liệt kê vài việc làm tiêu biểu)'
          },
          ruby: [
            { base: '週', reading: 'しゅう' },
            { base: '末', reading: 'まつ' },
            { base: '掃', reading: 'そう' },
            { base: '除', reading: 'じ' },
            { base: '洗', reading: 'せん' },
            { base: '濯', reading: 'たく' }
          ]
        }
      ],
      highlights: ['たり', 'します'],
      title: { en: 'Listing activities (〜たり〜たり)', vi: 'Liệt kê hoạt động (〜たり〜たり)' },
      explanation: {
        en: 'V-たり、V-たり します lists representative actions (not necessarily in order). Contrast with て-form chaining (L16), which shows sequence. Avoid たり for daily routines like waking up or sleeping.',
        vi: 'V-たり、V-たり します liệt kê vài hoạt động tiêu biểu (không nhất thiết theo thứ tự). Khác với nối thể て (L16) chỉ trình tự. Không dùng たり cho thói quen hàng ngày như thức dậy hay ngủ.'
      },
      examples: [
        {
          jp: '休みの 日は テニスを したり、散歩を したり します。',
          romaji: 'Yasumi no hi wa tenisu o shitari, sanpo o shitari shimasu.',
          meaning: {
            en: 'On days off I do things like play tennis and take walks.',
            vi: 'Ngày nghỉ thì tôi chơi quần vợt, đi dạo bộ, v.v.'
          },
          ruby: [
            { base: '休', reading: 'やす' },
            { base: '日', reading: 'ひ' },
            { base: '散', reading: 'さん' },
            { base: '歩', reading: 'ぽ' }
          ]
        },
        {
          jp: '日曜日は テニスを して、映画を 見ました。',
          romaji: 'Nichiyōbi wa tenisu o shite, eiga o mimashita.',
          meaning: {
            en: 'On Sunday I played tennis and then watched a movie.',
            vi: 'Chủ nhật tôi chơi quần vợt rồi xem phim.'
          },
          ruby: [
            { base: '日', reading: 'にち' },
            { base: '曜', reading: 'よう' },
            { base: '日', reading: 'び' },
            { base: '映', reading: 'えい' },
            { base: '画', reading: 'が' },
            { base: '見', reading: 'み' }
          ]
        },
        {
          jp: '冬休みは お寺を 見たり、友達と パーティーを したり しました。',
          romaji: 'Fuyuyasumi wa otera o mitari, tomodachi to pātī o shitari shimashita.',
          meaning: {
            en: 'During winter break I did things like visit temples and have parties with friends.',
            vi: 'Nghỉ đông tôi đi thăm chùa, liên hoan cùng bạn bè, v.v.'
          },
          ruby: [
            { base: '冬', reading: 'ふゆ' },
            { base: '休', reading: 'やす' },
            { base: '寺', reading: 'てら' },
            { base: '見', reading: 'み' },
            { base: '友', reading: 'とも' },
            { base: '達', reading: 'だち' }
          ]
        }
      ]
    },
    {
      pattern: 'Adj / N に なります',
      flashcardSentences: [
        {
          jp: '弟は 来年 医者に なります。',
          romaji: 'Otōto wa rainen isha ni narimasu.',
          meaning: {
            en: 'My younger brother will become a doctor next year.',
            vi: 'Năm sau em trai tôi sẽ trở thành bác sĩ.'
          },
          ruby: [
            { base: '弟', reading: 'おとうと' },
            { base: '来', reading: 'らい' },
            { base: '年', reading: 'ねん' },
            { base: '医', reading: 'い' },
            { base: '者', reading: 'しゃ' }
          ]
        },
        {
          jp: '寒く なりましたね。',
          romaji: 'Samuku narimashita ne.',
          meaning: { en: "It has gotten cold, hasn't it?", vi: 'Trời trở lạnh rồi nhỉ.' },
          ruby: [{ base: '寒', reading: 'さむ' }]
        },
        {
          jp: '部屋が きれいに なりました。',
          romaji: 'Heya ga kirei ni narimashita.',
          meaning: { en: 'The room has become clean.', vi: 'Căn phòng đã trở nên sạch sẽ.' },
          ruby: [
            { base: '部', reading: 'へ' },
            { base: '屋', reading: 'や' }
          ]
        }
      ],
      highlights: ['に', 'なります'],
      title: { en: 'Becoming (〜く/〜に なります)', vi: 'Trở nên (〜く/〜に なります)' },
      explanation: {
        en: 'なります expresses a change of state. i-adj: drop い, add く (寒い→寒く). na-adj/N: add に (元気→元気に, 25歳→25歳に). Use だんだん for gradual change.',
        vi: 'なります diễn tả sự thay đổi. Tính từ い: bỏ い, thêm く (寒い→寒く). Tính từ な/danh từ: thêm に (元気→元気に, 25歳→25歳に). Dùng だんだん cho thay đổi dần dần.'
      },
      explanationRuby: [
        { base: '寒', reading: 'さむ' },
        { base: '寒', reading: 'さむ' },
        { base: '元', reading: 'げん' },
        { base: '気', reading: 'き' },
        { base: '元', reading: 'げん' },
        { base: '気', reading: 'き' },
        { base: '歳', reading: 'さい' },
        { base: '歳', reading: 'さい' }
      ],
      examples: [
        {
          jp: 'だんだん 暖かく なります。',
          romaji: 'Dan dan atatakaku narimasu.',
          meaning: { en: 'It is gradually getting warmer.', vi: 'Trời sẽ ấm dần lên.' },
          ruby: [{ base: '暖', reading: 'あたた' }]
        },
        {
          jp: '調子が よく なりました。おかげさまで。',
          romaji: 'Chōshi ga yoku narimashita. O-kage sama de.',
          meaning: {
            en: 'I have gotten better. Thanks to you.',
            vi: 'Cảm ơn, tôi đã khỏe rồi.'
          },
          ruby: [
            { base: '調', reading: 'ちょう' },
            { base: '子', reading: 'し' }
          ]
        },
        {
          jp: '医者に なりたいです。',
          romaji: 'Isha ni naritai desu.',
          meaning: { en: 'I want to become a doctor.', vi: 'Em muốn trở thành bác sĩ.' },
          ruby: [
            { base: '医', reading: 'い' },
            { base: '者', reading: 'しゃ' }
          ]
        },
        {
          jp: '25歳に なります。',
          romaji: 'Nijū-go-sai ni narimasu.',
          meaning: { en: 'I am turning 25.', vi: 'Tôi sang tuổi 25.' },
          ruby: [{ base: '歳', reading: 'さい' }]
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson19-weekend',
      title: { en: 'Weekend activities', vi: 'Hoạt động cuối tuần' },
      titleJp: '休みの 日',
      titleRuby: [
        { base: '休', reading: 'やす' },
        { base: '日', reading: 'ひ' }
      ],
      lines: [
        {
          jp: '佐藤さんは 休みの 日、掃除を したり、洗濯を したり します。',
          romaji: 'Satō-san wa yasumi no hi, sōji o shitari, sentaku o shitari shimasu.',
          meaning: {
            en: 'On days off Ms. Sato does things like cleaning and laundry.',
            vi: 'Ngày nghỉ chị Sato dọn phòng, giặt giũ, v.v.'
          },
          ruby: [
            { base: '佐', reading: 'さ' },
            { base: '藤', reading: 'とう' },
            { base: '休', reading: 'やす' },
            { base: '日', reading: 'ひ' },
            { base: '掃', reading: 'そう' },
            { base: '除', reading: 'じ' },
            { base: '洗', reading: 'せん' },
            { base: '濯', reading: 'たく' }
          ]
        },
        {
          jp: 'ゴルフを した ことが ありますが、相撲は 一度も 見た ことが ありません。',
          romaji: 'Gorufu o shita koto ga arimasu ga, sumō wa ichido mo mita koto ga arimasen.',
          meaning: {
            en: 'She has played golf before, but she has never seen sumo.',
            vi: 'Chị ấy đã chơi gôn nhưng chưa bao giờ xem vật Sumo.'
          },
          ruby: [
            { base: '相', reading: 'す' },
            { base: '撲', reading: 'もう' },
            { base: '一', reading: 'いち' },
            { base: '度', reading: 'ど' },
            { base: '見', reading: 'み' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What does she do on days off?', vi: 'Ngày nghỉ chị ấy làm gì?' },
          jp: '休みの 日、何を しますか。',
          ruby: [
            { base: '休', reading: 'やす' },
            { base: '日', reading: 'ひ' },
            { base: '何', reading: 'なに' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Cleaning and laundry', vi: 'Dọn phòng và giặt' },
              jp: '掃除と 洗濯',
              ruby: [
                { base: '掃', reading: 'そう' },
                { base: '除', reading: 'じ' },
                { base: '洗', reading: 'せん' },
                { base: '濯', reading: 'たく' }
              ]
            },
            { id: 'b', label: { en: 'Only golf', vi: 'Chỉ chơi gôn' }, jp: 'ゴルフだけ' },
            {
              id: 'c',
              label: { en: 'Only sumo', vi: 'Chỉ xem Sumo' },
              jp: '相撲だけ',
              ruby: [
                { base: '相', reading: 'す' },
                { base: '撲', reading: 'もう' }
              ]
            },
            {
              id: 'd',
              label: { en: 'Nothing', vi: 'Không làm gì' },
              jp: '何も しません',
              ruby: [{ base: '何', reading: 'なに' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Has she seen sumo?', vi: 'Chị ấy đã xem Sumo chưa?' },
          jp: '相撲を 見た ことが ありますか。',
          ruby: [
            { base: '相', reading: 'す' },
            { base: '撲', reading: 'もう' },
            { base: '見', reading: 'み' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Never', vi: 'Chưa bao giờ' },
              jp: '一度も ありません',
              ruby: [
                { base: '一', reading: 'いち' },
                { base: '度', reading: 'ど' }
              ]
            },
            {
              id: 'b',
              label: { en: 'Many times', vi: 'Nhiều lần' },
              jp: '何回も あります',
              ruby: [
                { base: '何', reading: 'なん' },
                { base: '回', reading: 'かい' }
              ]
            },
            {
              id: 'c',
              label: { en: 'Once', vi: 'Một lần' },
              jp: '一度 あります',
              ruby: [
                { base: '一', reading: 'いち' },
                { base: '度', reading: 'ど' }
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
        }
      ]
    },
    {
      id: 'reading-lesson19-change',
      title: { en: 'Getting warmer', vi: 'Trời ấm dần' },
      titleJp: '暖かく なる',
      titleRuby: [{ base: '暖', reading: 'あたた' }],
      lines: [
        {
          jp: 'もうすぐ 春です。だんだん 暖かく なります。',
          romaji: 'Mō sugu haru desu. Dan dan atatakaku narimasu.',
          meaning: {
            en: 'Spring is coming soon. It is gradually getting warmer.',
            vi: 'Sắp đến mùa xuân. Trời ấm dần lên.'
          },
          ruby: [
            { base: '春', reading: 'はる' },
            { base: '暖', reading: 'あたた' }
          ]
        },
        {
          jp: 'ミラーさんの 日本語も だんだん 上手に なりましたね。',
          romaji: 'Mirā-san no nihongo mo dan dan jōzu ni narimashita ne.',
          meaning: {
            en: "Mr. Miller's Japanese has gradually improved too, has it not?",
            vi: 'Tiếng Nhật của anh Miller cũng khá lên nhỉ.'
          },
          ruby: [
            { base: '日', reading: 'に' },
            { base: '本', reading: 'ほん' },
            { base: '語', reading: 'ご' },
            { base: '上', reading: 'じょう' },
            { base: '手', reading: 'ず' }
          ]
        },
        {
          jp: 'でも まだ 練習が 必要です。',
          romaji: 'Demo mada renshū ga hitsuyō desu.',
          meaning: {
            en: 'But he still needs practice.',
            vi: 'Nhưng vẫn còn phải cố gắng nhiều.'
          },
          ruby: [
            { base: '練', reading: 'れん' },
            { base: '習', reading: 'しゅう' },
            { base: '必', reading: 'ひつ' },
            { base: '要', reading: 'よう' }
          ]
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'What season is coming?', vi: 'Mùa nào sắp đến?' },
          jp: 'もうすぐ 何の 季節ですか。',
          ruby: [
            { base: '何', reading: 'なん' },
            { base: '季', reading: 'き' },
            { base: '節', reading: 'せつ' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Spring', vi: 'Mùa xuân' },
              jp: '春',
              ruby: [{ base: '春', reading: 'はる' }]
            },
            {
              id: 'b',
              label: { en: 'Winter', vi: 'Mùa đông' },
              jp: '冬',
              ruby: [{ base: '冬', reading: 'ふゆ' }]
            },
            {
              id: 'c',
              label: { en: 'Summer', vi: 'Mùa hè' },
              jp: '夏',
              ruby: [{ base: '夏', reading: 'なつ' }]
            },
            {
              id: 'd',
              label: { en: 'Autumn', vi: 'Mùa thu' },
              jp: '秋',
              ruby: [{ base: '秋', reading: 'あき' }]
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What is happening to the weather?', vi: 'Thời tiết thay đổi thế nào?' },
          jp: '天気は どう なりますか。',
          ruby: [
            { base: '天', reading: 'てん' },
            { base: '気', reading: 'き' }
          ],
          choices: [
            {
              id: 'a',
              label: { en: 'Getting warmer', vi: 'Ấm dần' },
              jp: 'だんだん 暖かく なります',
              ruby: [{ base: '暖', reading: 'あたた' }]
            },
            {
              id: 'b',
              label: { en: 'Getting colder', vi: 'Lạnh dần' },
              jp: 'だんだん 寒く なります',
              ruby: [{ base: '寒', reading: 'さむ' }]
            },
            {
              id: 'c',
              label: { en: 'Staying the same', vi: 'Không đổi' },
              jp: '同じです',
              ruby: [{ base: '同', reading: 'おな' }]
            },
            {
              id: 'd',
              label: { en: 'Not said', vi: 'Không nói' },
              jp: '書いて ありません',
              ruby: [{ base: '書', reading: 'か' }]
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
      title: {
        en: 'Traditional culture and entertainment',
        vi: 'Văn hóa truyền thống và giải trí'
      },
      includeInQuiz: false,
      intro: {
        en: 'Classic Japanese arts, sports, and pastimes.',
        vi: 'Nghệ thuật, thể thao và giải trí truyền thống Nhật Bản.'
      },
      items: [
        {
          kana: 'さどう',
          partOfSpeech: 'noun',
          kanji: '茶道',
          romaji: 'sadō',
          meaning: { en: 'tea ceremony', vi: 'trà đạo' },
          ruby: [
            { base: '茶', reading: 'さ' },
            { base: '道', reading: 'どう' }
          ]
        },
        {
          kana: 'かどう',
          partOfSpeech: 'noun',
          kanji: '華道',
          romaji: 'kadō',
          meaning: { en: 'flower arrangement (ikebana)', vi: 'nghệ thuật cắm hoa' },
          ruby: [
            { base: '華', reading: 'か' },
            { base: '道', reading: 'どう' }
          ]
        },
        {
          kana: 'しょどう',
          partOfSpeech: 'noun',
          kanji: '書道',
          romaji: 'shodō',
          meaning: { en: 'calligraphy', vi: 'thư pháp' },
          ruby: [
            { base: '書', reading: 'しょ' },
            { base: '道', reading: 'どう' }
          ]
        },
        {
          kana: 'かぶき',
          partOfSpeech: 'noun',
          kanji: '歌舞伎',
          romaji: 'kabuki',
          meaning: { en: 'kabuki theater', vi: 'kịch Kabuki' },
          ruby: [
            { base: '歌', reading: 'か' },
            { base: '舞', reading: 'ぶ' },
            { base: '伎', reading: 'き' }
          ]
        },
        {
          kana: 'のう',
          partOfSpeech: 'noun',
          kanji: '能',
          romaji: 'nō',
          meaning: { en: 'Noh theater', vi: 'kịch Nō' },
          ruby: [{ base: '能', reading: 'のう' }]
        },
        {
          kana: 'ぶんらく',
          partOfSpeech: 'noun',
          kanji: '文楽',
          romaji: 'bunraku',
          meaning: { en: 'Bunraku puppet theater', vi: 'nghệ thuật Bunraku' },
          ruby: [
            { base: '文', reading: 'ぶん' },
            { base: '楽', reading: 'らく' }
          ]
        },
        {
          kana: 'じゅうどう',
          partOfSpeech: 'noun',
          kanji: '柔道',
          romaji: 'jūdō',
          meaning: { en: 'judo', vi: 'Judo' },
          ruby: [
            { base: '柔', reading: 'じゅう' },
            { base: '道', reading: 'どう' }
          ]
        },
        {
          kana: 'けんどう',
          partOfSpeech: 'noun',
          kanji: '剣道',
          romaji: 'kendō',
          meaning: { en: 'kendo', vi: 'Kiếm đạo' },
          ruby: [
            { base: '剣', reading: 'けん' },
            { base: '道', reading: 'どう' }
          ]
        },
        {
          kana: 'からて',
          partOfSpeech: 'noun',
          kanji: '空手',
          romaji: 'karate',
          meaning: { en: 'karate', vi: 'Karate' },
          ruby: [
            { base: '空', reading: 'から' },
            { base: '手', reading: 'て' }
          ]
        },
        {
          kana: 'いご',
          partOfSpeech: 'noun',
          kanji: '囲碁',
          romaji: 'igo',
          meaning: { en: 'go (board game)', vi: 'cờ vây' },
          ruby: [
            { base: '囲', reading: 'い' },
            { base: '碁', reading: 'ご' }
          ]
        },
        {
          kana: 'しょうぎ',
          partOfSpeech: 'noun',
          kanji: '将棋',
          romaji: 'shōgi',
          meaning: { en: 'shogi (Japanese chess)', vi: 'cờ tướng Nhật' },
          ruby: [
            { base: '将', reading: 'しょう' },
            { base: '棋', reading: 'ぎ' }
          ]
        },
        {
          kana: 'カラオケ',
          partOfSpeech: 'noun',
          romaji: 'karaoke',
          meaning: { en: 'karaoke', vi: 'Karaoke' }
        },
        {
          kana: 'ぼんおどり',
          partOfSpeech: 'noun',
          meaningPartOfSpeech: { vi: 'verb' },
          kanji: '盆踊り',
          romaji: 'bon odori',
          meaning: { en: 'Bon dance festival', vi: 'múa Bon' },
          ruby: [
            { base: '盆', reading: 'ぼん' },
            { base: '踊', reading: 'おど' }
          ]
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      items: [
        {
          kana: 'とうきょうスカイツリー',
          partOfSpeech: 'noun',
          kanji: '東京スカイツリー',
          romaji: 'Tōkyō Sukai Tsurī',
          meaning: {
            en: 'Tokyo Skytree (observation tower in Tokyo)',
            vi: 'Tokyo Skytree (tháp quan sát ở Tokyo)'
          },
          ruby: [
            { base: '東', reading: 'とう' },
            { base: '京', reading: 'きょう' }
          ]
        },
        {
          kana: 'かつしかほくさい',
          partOfSpeech: 'noun',
          kanji: '葛飾北斎',
          romaji: 'Katsushika Hokusai',
          meaning: {
            en: 'Katsushika Hokusai (Edo-period artist, 1760-1849)',
            vi: 'Katsushika Hokusai (họa sĩ thời Edo, 1760-1849)'
          },
          ruby: [
            { base: '葛', reading: 'かつ' },
            { base: '飾', reading: 'しか' },
            { base: '北', reading: 'ほく' },
            { base: '斎', reading: 'さい' }
          ]
        }
      ]
    }
  ]
};
