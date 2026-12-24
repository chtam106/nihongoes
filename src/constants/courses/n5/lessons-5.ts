import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 5 (going / coming / dates). */
export const n5Lesson5: Lesson = {
  id: 'lesson-5',
  number: 5,
  title: {
    en: 'Where are you going?',
    vi: 'Bạn đi đâu?'
  },
  focus: {
    en: 'Talk about going and coming, means of transport, companions, and dates.',
    vi: 'Nói về đi/đến/về, phương tiện, người đi cùng và ngày tháng.'
  },
  vocab: [
    {
      word: '{行|い}きます',
      partOfSpeech: 'verb',
      meaning: { en: 'to go', vi: 'đi' }
    },
    {
      word: '{来|き}ます',
      partOfSpeech: 'verb',
      meaning: { en: 'to come (to where the speaker is)', vi: 'đến, tới (nơi người nói đang ở)' }
    },
    {
      word: '{帰|かえ}ります',
      partOfSpeech: 'verb',
      meaning: { en: 'to return, go home', vi: 'về (nhà, nước)' }
    },
    {
      word: '{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'school', vi: 'trường học' }
    },
    {
      word: 'スーパー',
      partOfSpeech: 'noun',
      meaning: { en: 'supermarket', vi: 'supermarket - siêu thị' }
    },
    {
      word: '{駅|えき}',
      partOfSpeech: 'noun',
      meaning: { en: 'station', vi: 'ga, nhà ga' }
    },
    {
      word: '{飛|ひ}{行|こう}{機|き}',
      partOfSpeech: 'noun',
      meaning: { en: 'airplane', vi: 'máy bay' }
    },
    {
      word: '{船|ふね}',
      partOfSpeech: 'noun',
      meaning: { en: 'ship, boat', vi: 'thuyền, tàu thủy' }
    },
    {
      word: '{電|でん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'train (electric)', vi: 'tàu điện' }
    },
    {
      word: '{地|ち}{下|か}{鉄|てつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'subway, underground', vi: 'tàu điện ngầm' }
    },
    {
      word: '{新|しん}{幹|かん}{線|せん}',
      partOfSpeech: 'noun',
      meaning: { en: 'Shinkansen (bullet train)', vi: 'tàu Shinkansen (tàu cao tốc Nhật)' }
    },
    {
      word: 'バス',
      partOfSpeech: 'noun',
      meaning: { en: 'bus', vi: 'bus - xe buýt' }
    },
    {
      word: 'タクシー',
      partOfSpeech: 'noun',
      meaning: { en: 'taxi', vi: 'taxi - tắc-xi' }
    },
    {
      word: '{自|じ}{転|てん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: { en: 'bicycle', vi: 'xe đạp' }
    },
    {
      word: '{歩|ある}いて',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { en: 'adverb' },
      meaning: { en: 'on foot', vi: 'bằng cách đi bộ' }
    },
    {
      word: '{人|ひと}',
      partOfSpeech: 'noun',
      meaning: { en: 'person, people', vi: 'người' }
    },
    {
      word: '{友|とも}{達|だち}',
      partOfSpeech: 'noun',
      meaning: { en: 'friend', vi: 'bạn, bạn bè' }
    },
    {
      word: '{彼|かれ}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'he, boyfriend', vi: 'anh ấy, bạn trai' }
    },
    {
      word: '{彼|かの}{女|じょ}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'she, girlfriend', vi: 'chị ấy, bạn gái' }
    },
    {
      word: '{家|か}{族|ぞく}',
      partOfSpeech: 'noun',
      meaning: { en: 'family', vi: 'gia đình' }
    },
    {
      word: '{一|ひと}{人|り}で',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'alone, by oneself', vi: 'một mình' }
    },
    {
      word: '{先|せん}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'last week', vi: 'tuần trước' }
    },
    {
      word: '{今|こん}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'this week', vi: 'tuần này' }
    },
    {
      word: '{来|らい}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'next week', vi: 'tuần sau' }
    },
    {
      word: '{先|せん}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'last month', vi: 'tháng trước' }
    },
    {
      word: '{今|こん}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'this month', vi: 'tháng này' }
    },
    {
      word: '{来|らい}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'next month', vi: 'tháng sau' }
    },
    {
      word: '{去|きょ}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: { en: 'last year', vi: 'năm ngoái' }
    },
    {
      word: '{今|こ}{年|とし}',
      partOfSpeech: 'noun',
      meaning: { en: 'this year', vi: 'năm nay' }
    },
    {
      word: '{来|らい}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: { en: 'next year', vi: 'sang năm' }
    },
    {
      word: '〜{年|ねん}',
      partOfSpeech: 'suffix',
      speech: 'ねん',
      meaning: { en: 'the year ~, ~ year(s)', vi: 'năm ~, ~ năm' }
    },
    {
      word: '{何|なん}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: { en: 'what year, how many years', vi: 'mấy năm, năm bao nhiêu' }
    },
    {
      word: '〜{月|がつ}',
      partOfSpeech: 'suffix',
      speech: 'がつ',
      meaning: { en: '~ month (name of a month)', vi: 'tháng ~' }
    },
    {
      word: '{何|なん}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: { en: 'what month', vi: 'tháng mấy' }
    },
    {
      word: '{一|つい}{日|たち}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'the 1st of the month (one day is いちにち)',
        vi: 'ngày mồng 1 (1 ngày thì đọc là いちにち)'
      }
    },
    {
      word: '{二|ふつ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 2nd; 2 days', vi: 'ngày mồng 2, 2 ngày' }
    },
    {
      word: '{三|みっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 3rd; 3 days', vi: 'ngày mồng 3, 3 ngày' }
    },
    {
      word: '{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 4th; 4 days', vi: 'ngày mồng 4, 4 ngày' }
    },
    {
      word: '{五|いつ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 5th; 5 days', vi: 'ngày mồng 5, 5 ngày' }
    },
    {
      word: '{六|むい}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 6th; 6 days', vi: 'ngày mồng 6, 6 ngày' }
    },
    {
      word: '{七|なの}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 7th; 7 days', vi: 'ngày mồng 7, 7 ngày' }
    },
    {
      word: '{八|よう}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 8th; 8 days', vi: 'ngày mồng 8, 8 ngày' }
    },
    {
      word: '{九|ここの}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 9th; 9 days', vi: 'ngày mồng 9, 9 ngày' }
    },
    {
      word: '{十|とお}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 10th; 10 days', vi: 'ngày mồng 10, 10 ngày' }
    },
    {
      word: '{十|じゅう}{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 14th; 14 days', vi: 'ngày 14, 14 ngày' }
    },
    {
      word: '{二|は}{十|つ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 20th; 20 days', vi: 'ngày 20, 20 ngày' }
    },
    {
      word: '{二|に}{十|じゅう}{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'the 24th; 24 days', vi: 'ngày 24, 24 ngày' }
    },
    {
      word: '〜{日|にち}',
      partOfSpeech: 'suffix',
      speech: 'にち',
      meaning: { en: 'the ~th day; ~ days', vi: 'ngày ~, ~ ngày' }
    },
    {
      word: '{何|なん}{日|にち}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'what day of the month; how many days',
        vi: 'ngày mấy, ngày bao nhiêu, mấy ngày'
      }
    },
    {
      word: 'いつ',
      partOfSpeech: 'adverb',
      meaning: { en: 'when', vi: 'bao giờ, khi nào' }
    },
    {
      word: '{誕|たん}{生|じょう}{日|び}',
      partOfSpeech: 'noun',
      meaning: { en: 'birthday', vi: 'sinh nhật' }
    },
    {
      word: '〜{番|ばん}{線|せん}',
      partOfSpeech: 'suffix',
      speech: 'ばんせん',
      meaning: { en: 'platform ~', vi: 'sân ga số ~' }
    },
    {
      word: '{次|つぎ}の',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: { en: 'adjective', vi: 'adjective' },
      meaning: {
        en: 'next, the following (before a noun)',
        vi: 'tiếp theo, kế tiếp (đứng trước danh từ)'
      }
    },
    {
      word: '{普|ふ}{通|つう}',
      partOfSpeech: 'noun',
      meaning: {
        en: 'local train (stops at every station)',
        vi: 'tàu thường (dừng ở tất cả các ga)'
      }
    },
    {
      word: '{急|きゅう}{行|こう}',
      partOfSpeech: 'noun',
      meaning: { en: 'express train', vi: 'tàu tốc hành' }
    },
    {
      word: '{特|とっ}{急|きゅう}',
      partOfSpeech: 'noun',
      meaning: { en: 'limited express', vi: 'tàu tốc hành đặc biệt' }
    }
  ],
  phrases: [
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: {
        en: "That's right. / Yes, that's true. (agreement)",
        vi: 'Ừ, nhỉ. (đồng ý, đồng cảm)'
      }
    },
    {
      word: 'ありがとうございました。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'Thank you very much. (for something already done; often with どうも)',
        vi: 'Xin cảm ơn anh/chị rất nhiều. (khi việc đã xong, thường kèm どうも)'
      }
    },
    {
      word: 'どういたしまして。',
      partOfSpeech: 'expression',
      meaning: { en: "You're welcome.", vi: 'Không có gì đâu (đừng bận tâm).' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson5-weekend-plans',
      title: { en: 'Weekend plans', vi: 'Kế hoạch cuối tuần' },
      speakers: [
        { id: 'mai', name: 'マイ', gender: 'female' },
        { id: 'ken', name: 'ケン', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'ケンさん、{日|にち}{曜|よう}{日|び} どこへ {行|い}きますか。',
          meaning: {
            en: 'Ken, where are you going on Sunday?',
            vi: 'Ken, chủ nhật bạn đi đâu?'
          }
        },
        {
          speakerId: 'ken',
          ja: '{京|きょう}{都|と}へ {行|い}きます。{友|とも}{達|だち}と {行|い}きます。',
          meaning: {
            en: "I'm going to Kyoto. I'm going with a friend.",
            vi: 'Tôi đi đến Kyoto. Đi với bạn bè.'
          }
        },
        {
          speakerId: 'mai',
          ja: '{何|なん}で {行|い}きますか。',
          meaning: { en: 'How are you going?', vi: 'Đi bằng gì?' }
        },
        {
          speakerId: 'ken',
          ja: '{新|しん}{幹|かん}{線|せん}で {行|い}きます。',
          meaning: { en: "I'm going by Shinkansen.", vi: 'Đi bằng Shinkansen.' }
        },
        {
          speakerId: 'mai',
          ja: 'そうですか。',
          meaning: { en: 'I see.', vi: 'Thế à.' }
        }
      ]
    },
    {
      id: 'conv-lesson5-birthday',
      title: { en: 'Asking about a birthday', vi: 'Hỏi sinh nhật' },
      speakers: [
        { id: 'yuki', name: 'ユキ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'アレックスさん、{誕|たん}{生|じょう}{日|び}は いつですか。',
          meaning: { en: 'Alex, when is your birthday?', vi: 'Alex, sinh nhật bạn khi nào?' }
        },
        {
          speakerId: 'alex',
          ja: '9{月|がつ}{1日|ついたち}です。',
          meaning: { en: 'September 1st.', vi: 'Ngày mồng 1 tháng 9.' }
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。{来|らい}{週|しゅう}ですね。',
          meaning: { en: 'I see. That is next week.', vi: 'Thế à. Là tuần sau nhỉ.' }
        },
        {
          speakerId: 'alex',
          ja: 'あ、そうですね。',
          meaning: { en: 'Oh, that is right.', vi: 'À, ừ nhỉ.' }
        }
      ]
    },
    {
      id: 'conv-lesson5-at-the-station',
      title: { en: 'At the station', vi: 'Ở nhà ga' },
      speakers: [
        { id: 'lin', name: 'リン', gender: 'female' },
        { id: 'staff', name: 'えきいん', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。{奈|な}{良|ら}まで いくらですか。',
          meaning: {
            en: 'Excuse me. How much is it to Nara?',
            vi: 'Xin lỗi. Đi đến Nara hết bao nhiêu tiền?'
          }
        },
        {
          speakerId: 'staff',
          ja: '680{円|えん}です。',
          meaning: { en: '680 yen.', vi: '680 yên.' }
        },
        {
          speakerId: 'lin',
          ja: '{何|なん}{番|ばん}{線|せん}ですか。',
          meaning: {
            en: 'Which platform is it?',
            vi: 'Ở sân ga số mấy?'
          }
        },
        {
          speakerId: 'staff',
          ja: '5{番|ばん}{線|せん}です。',
          meaning: { en: 'Platform 5.', vi: 'Sân ga số 5.' }
        },
        {
          speakerId: 'lin',
          ja: 'この {電|でん}{車|しゃ}は {奈|な}{良|ら}へ {行|い}きますか。',
          meaning: {
            en: 'Does this train go to Nara?',
            vi: 'Tàu này có chạy đến Nara không?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'はい、{行|い}きます。「{急|きゅう}{行|こう}」ですよ。',
          meaning: {
            en: 'Yes, it does. It is an express, you know.',
            vi: 'Có, có đi. Tàu tốc hành đấy.'
          }
        },
        {
          speakerId: 'lin',
          ja: 'そうですか。どうも ありがとう ございました。',
          meaning: { en: 'I see. Thank you very much.', vi: 'Thế à. Cảm ơn rất nhiều.' }
        },
        {
          speakerId: 'staff',
          ja: 'どういたしまして。',
          meaning: { en: "You're welcome.", vi: 'Không có gì.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N へ {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: 'あした {大|おお}{阪|さか}へ {行|い}きます。',
          meaning: {
            en: "I'm going to Osaka tomorrow. (stress the direction)",
            vi: 'Ngày mai tôi đi đến Osaka. (nhấn vào hướng đi)'
          }
        },
        {
          ja: 'スーパーへ {行|い}きます。',
          meaning: {
            en: 'I\'m going to the supermarket. (answer to "Where are you going on Sunday?")',
            vi: 'Tôi đi siêu thị. (trả lời câu "Chủ nhật bạn đi đâu?")'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び} どこへ {行|い}きますか。',
          meaning: { en: 'Where are you going on Sunday?', vi: 'Chủ nhật bạn đi đâu?' }
        }
      ],

      highlights: ['へ', ['行きます', '来ます', '帰ります']],
      clozes: [
        {
          before: '{京|きょう}{都|と}',
          answer: 'へ',
          after: ' {行|い}きます。',
          distractors: ['で', 'と', 'を'],
          meaning: { en: 'I go to Kyoto.', vi: 'Tôi đi đến Kyoto.' }
        },
        {
          before: 'うち',
          answer: 'へ',
          after: ' {帰|かえ}ります。',
          distractors: ['で', 'と', 'を'],
          meaning: { en: 'I go home.', vi: 'Tôi về nhà.' }
        },
        {
          before: '{日|に}{本|ほん}',
          answer: 'へ',
          after: ' {来|き}ました。',
          distractors: ['で', 'と', 'を'],
          meaning: { en: 'I came to Japan.', vi: 'Tôi đã đến Nhật Bản.' }
        }
      ],
      title: { en: 'Destination with へ', vi: 'Điểm đến với へ' },
      explanation: {
        en: 'With movement verbs, へ marks the direction. It is pronounced "e", not "he". Common verbs: {行|い}きます (go), {来|き}ます (come), {帰|かえ}ります (return / go home). Use {行|い}きます to go to another place and {来|き}ます to come to where you are now: {日|に}{本|ほん}へ {来|き}ました is said by someone who is in Japan. きました in アメリカから きました (lesson 1) is the past of this verb.',
        vi: 'Với động từ di chuyển, へ chỉ hướng đi. Đọc là "e", không phải "he". Các động từ thường gặp: {行|い}きます (đi), {来|き}ます (đến), {帰|かえ}ります (về). Đi tới một nơi khác thì dùng {行|い}きます, đến nơi mình đang ở thì dùng {来|き}ます. {日|に}{本|ほん}へ {来|き}ました là câu của người đang ở Nhật. きました trong アメリカから きました (bài 1) là quá khứ của động từ này.'
      },

      examples: [
        {
          ja: '{京|きょう}{都|と}へ {行|い}きます。',
          meaning: { en: 'I go to Kyoto.', vi: 'Tôi đi đến Kyoto.' }
        },
        {
          ja: '{日|に}{本|ほん}へ {来|き}ました。',
          meaning: { en: 'I came to Japan.', vi: 'Tôi đã đến Nhật Bản.' }
        },
        {
          ja: 'うちへ {帰|かえ}ります。',
          meaning: { en: 'I go home.', vi: 'Tôi về nhà.' }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask the destination with どこへ. Answer with a place + へ + the movement verb, or use total negation (next point).',
          vi: 'Hỏi điểm đến bằng どこへ. Trả lời bằng địa điểm + へ + động từ di chuyển, hoặc phủ định hoàn toàn (xem mục sau).'
        },
        highlights: ['どこ', 'へ', 'か'],
        examples: [
          {
            ja: 'あした どこへ {行|い}きますか。',
            meaning: { en: 'Where are you going tomorrow?', vi: 'Ngày mai bạn đi đâu?' },
            dialogueGroup: 'where-go'
          },
          {
            ja: '{奈|な}{良|ら}へ {行|い}きます。',
            meaning: { en: 'I am going to Nara.', vi: 'Tôi đi đến Nara.' },
            dialogueGroup: 'where-go'
          }
        ]
      }
    },
    {
      pattern: 'どこ [へ] も {行|い}きません',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}は どこへも {行|い}きませんでした。',
          meaning: {
            en: "I didn't go anywhere on Sunday. (stress the direction)",
            vi: 'Chủ nhật tôi đã không đi đâu cả. (nhấn vào hướng đi)'
          }
        }
      ],

      highlights: ['どこ', 'へ', 'も', ['行きません', '行きませんでした']],
      clozes: [
        {
          before: 'どこも ',
          answer: '{行|い}きません',
          after: '。',
          distractors: ['{行|い}きます', '{行|い}きました', '{行|い}きますか'],
          meaning: { en: 'I am not going anywhere.', vi: 'Tôi không đi đâu cả.' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び} どこへも ',
          answer: '{行|い}きませんでした',
          after: '。',
          distractors: ['{行|い}きました', '{行|い}きます', '{行|い}きません'],
          meaning: {
            en: 'I did not go anywhere on Sunday.',
            vi: 'Chủ nhật tôi đã không đi đâu cả.'
          }
        },
        {
          before: 'だれ',
          answer: 'も',
          after: ' {来|き}ませんでした。',
          distractors: ['は', 'と', 'で'],
          meaning: { en: 'No one came.', vi: 'Không có ai đến cả.' }
        }
      ],
      title: { en: 'Total negation (どこも)', vi: 'Phủ định toàn bộ (どこも)' },
      explanation: {
        en: 'To negate a question word completely, add も after it (どこも nowhere, なにも nothing, だれも no one) and use the negative verb. へ after どこ is optional: どこへも / どこも.',
        vi: 'Muốn phủ định hoàn toàn thì thêm も sau từ để hỏi (どこも không đâu cả, なにも không gì cả, だれも không ai cả) và dùng động từ phủ định. へ sau どこ có thể lược: どこへも / どこも.'
      },
      examples: [
        {
          ja: 'どこも {行|い}きません。',
          meaning: { en: 'I am not going anywhere.', vi: 'Tôi không đi đâu cả.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び} どこへも {行|い}きませんでした。',
          meaning: {
            en: 'I did not go anywhere on Sunday.',
            vi: 'Chủ nhật tôi đã không đi đâu cả.'
          }
        },
        {
          ja: '{何|なに}も {勉|べん}{強|きょう}しませんでした。',
          meaning: { en: 'I did not study anything.', vi: 'Tôi đã không học gì cả.' }
        },
        {
          ja: 'だれも {来|き}ませんでした。',
          meaning: { en: 'No one came.', vi: 'Không có ai đến cả.' }
        }
      ]
    },
    {
      pattern: 'N で {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: '{私|わたし}は バスで {会|かい}{社|しゃ}へ {行|い}きます。',
          meaning: { en: 'I go to the office by bus.', vi: 'Tôi đi làm bằng xe buýt.' }
        },
        {
          ja: '{飛|ひ}{行|こう}{機|き}で {行|い}きます。',
          meaning: {
            en: 'I go by plane.',
            vi: 'Tôi đi bằng máy bay.'
          }
        },
        {
          ja: '{東|とう}{京|きょう}へ {何|なん}で {行|い}きますか。',
          meaning: { en: 'How do you go to Tokyo?', vi: 'Bạn đi đến Tokyo bằng gì?' }
        },
        {
          ja: '{駅|えき}まで {歩|ある}いて {行|い}きます。',
          meaning: { en: 'I walk to the station.', vi: 'Tôi đi bộ đến nhà ga.' }
        }
      ],

      highlights: ['で', ['行きます', '来ます', '帰ります']],
      clozes: [
        {
          before: '{電|でん}{車|しゃ}',
          answer: 'で',
          after: ' {行|い}きます。',
          distractors: ['へ', 'と', 'に'],
          meaning: { en: 'I go by train.', vi: 'Tôi đi bằng tàu điện.' }
        },
        {
          before: 'タクシー',
          answer: 'で',
          after: ' {来|き}ました。',
          distractors: ['へ', 'と', 'に'],
          meaning: { en: 'I came by taxi.', vi: 'Tôi đã đến bằng tắc-xi.' }
        },
        {
          before: '{自|じ}{転|てん}{車|しゃ}',
          answer: 'で',
          after: ' {学|がっ}{校|こう}へ {行|い}きます。',
          distractors: ['へ', 'と', 'に'],
          meaning: { en: 'I go to school by bicycle.', vi: 'Tôi đi học bằng xe đạp.' }
        }
      ],
      title: { en: 'Means of transport (で)', vi: 'Phương tiện (で)' },
      explanation: {
        en: 'で after a transport noun marks the means. For walking, use {歩|ある}いて without で.',
        vi: 'で sau danh từ phương tiện chỉ cách thức. Đi bộ dùng {歩|ある}いて, không thêm で.'
      },

      examples: [
        {
          ja: '{電|でん}{車|しゃ}で {行|い}きます。',
          meaning: { en: 'I go by train.', vi: 'Tôi đi bằng tàu điện.' }
        },
        {
          ja: 'タクシーで {来|き}ました。',
          meaning: { en: 'I came by taxi.', vi: 'Tôi đã đến bằng tắc-xi.' }
        },
        {
          ja: '{駅|えき}から {歩|ある}いて {帰|かえ}りました。',
          meaning: {
            en: 'I walked home from the station.',
            vi: 'Tôi đã đi bộ từ ga về nhà.'
          }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask the means with {何|なん}で. Answer with transport + で, or {歩|ある}いて.',
          vi: 'Hỏi phương tiện bằng {何|なん}で. Trả lời bằng phương tiện + で, hoặc {歩|ある}いて.'
        },

        highlights: ['何', 'で', 'か'],
        examples: [
          {
            ja: '{何|なん}で {東|とう}{京|きょう}へ {行|い}きますか。',
            meaning: { en: 'How are you going to Tokyo?', vi: 'Bạn đi đến Tokyo bằng gì?' },
            dialogueGroup: 'how-go'
          },
          {
            ja: '{新|しん}{幹|かん}{線|せん}で {行|い}きます。',
            meaning: { en: 'I am going by Shinkansen.', vi: 'Tôi đi bằng Shinkansen.' },
            dialogueGroup: 'how-go'
          }
        ]
      }
    },
    {
      pattern: 'N と V',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}と デパートへ {行|い}きました。',
          meaning: {
            en: 'I went to the department store with a friend.',
            vi: 'Tôi đã đi đến cửa hàng bách hóa với bạn bè.'
          }
        },
        {
          ja: '{家|か}{族|ぞく}と {行|い}きます。',
          meaning: {
            en: "I'm going with my family.",
            vi: 'Tôi đi với gia đình.'
          }
        },
        {
          ja: 'だれと {行|い}きますか。',
          meaning: { en: 'Who are you going with?', vi: 'Bạn đi với ai?' }
        },
        {
          ja: '{一|ひと}{人|り}で {行|い}きます。',
          meaning: { en: 'I am going alone.', vi: 'Tôi đi một mình.' }
        }
      ],
      highlights: ['と'],
      clozes: [
        {
          before: '{家|か}{族|ぞく}',
          answer: 'と',
          after: ' {日|に}{本|ほん}へ {来|き}ました。',
          distractors: ['で', 'へ', 'の'],
          meaning: {
            en: 'I came to Japan with my family.',
            vi: 'Tôi đã đến Nhật Bản cùng gia đình.'
          }
        },
        {
          before: '{友|とも}{達|だち}',
          answer: 'と',
          after: ' {京|きょう}{都|と}へ {行|い}きます。',
          distractors: ['で', 'へ', 'の'],
          meaning: { en: 'I go to Kyoto with friends.', vi: 'Tôi đi đến Kyoto với bạn bè.' }
        },
        {
          before: 'だれ',
          answer: 'と',
          after: ' {東|とう}{京|きょう}へ {行|い}きますか。',
          distractors: ['で', 'へ', 'の'],
          meaning: { en: 'Who are you going to Tokyo with?', vi: 'Bạn đi đến Tokyo với ai?' }
        }
      ],
      title: { en: 'Companion with と', vi: 'Người đi cùng với と' },
      explanation: {
        en: 'と after a person (or animal) marks who you do the action with. In lesson 4, と joined two nouns ("and"); here it means "with". To say you act alone, use {一|ひと}{人|り}で - do not use と.',
        vi: 'と sau người (hoặc động vật) chỉ người cùng thực hiện hành động. Ở bài 4, と nối hai danh từ, nghĩa là "và", còn ở đây nghĩa là "với". Nếu làm một mình, dùng {一|ひと}{人|り}で - không dùng と.'
      },

      examples: [
        {
          ja: '{家|か}{族|ぞく}と {日|に}{本|ほん}へ {来|き}ました。',
          meaning: {
            en: 'I came to Japan with my family.',
            vi: 'Tôi đã đến Nhật Bản cùng gia đình.'
          }
        },
        {
          ja: '{一|ひと}{人|り}で {東|とう}{京|きょう}へ {行|い}きます。',
          meaning: { en: 'I am going to Tokyo alone.', vi: 'Tôi đi đến Tokyo một mình.' }
        }
      ],
      answers: {
        explanation: {
          en: 'Ask who someone goes with using だれと. Answer with person + と + the movement verb.',
          vi: 'Hỏi ai đi cùng bằng だれと. Trả lời bằng người + と + động từ di chuyển.'
        },
        highlights: ['だれ', 'と', 'か'],
        examples: [
          {
            ja: 'だれと {東|とう}{京|きょう}へ {行|い}きますか。',
            meaning: {
              en: 'Who are you going to Tokyo with?',
              vi: 'Bạn đi đến Tokyo với ai?'
            },
            dialogueGroup: 'who-with'
          },
          {
            ja: '{山|やま}{田|だ}さんと {行|い}きます。',
            meaning: { en: 'I am going with Yamada-san.', vi: 'Tôi đi với anh/chị Yamada.' },
            dialogueGroup: 'who-with'
          }
        ]
      }
    },
    {
      pattern: 'いつ',
      flashcardSentences: [
        {
          ja: 'いつ {国|くに}へ {帰|かえ}りますか。',
          meaning: { en: 'When are you going back to your country?', vi: 'Khi nào bạn về nước?' }
        },
        {
          ja: '5{月|がつ}{3日|みっか}です。',
          meaning: {
            en: 'It\'s May 3. (answer to "When is your birthday?")',
            vi: 'Ngày 3 tháng 5. (trả lời câu "Sinh nhật bạn là khi nào?")'
          }
        },
        {
          ja: '{誕|たん}{生|じょう}{日|び}は いつですか。',
          meaning: { en: 'When is your birthday?', vi: 'Sinh nhật bạn là khi nào?' }
        }
      ],
      highlights: ['いつ'],
      clozes: [
        {
          before: '',
          answer: 'いつ',
          after: ' {日|に}{本|ほん}へ {来|き}ましたか。',
          distractors: ['どこ', 'だれ', '{何|なん}'],
          meaning: { en: 'When did you come to Japan?', vi: 'Bạn đến Nhật Bản khi nào?' }
        },
        {
          before: '{誕|たん}{生|じょう}{日|び}は ',
          answer: 'いつ',
          after: 'ですか。',
          distractors: ['どこ', 'だれ', '{何|なん}'],
          meaning: { en: 'When is your birthday?', vi: 'Sinh nhật của bạn là khi nào?' }
        },
        {
          before: '',
          answer: 'いつ',
          after: ' {京|きょう}{都|と}へ {行|い}きますか。',
          distractors: ['どこ', 'だれ', '{何|なん}'],
          meaning: { en: 'When are you going to Kyoto?', vi: 'Khi nào bạn đi đến Kyoto?' }
        }
      ],
      title: { en: 'Asking when (いつ)', vi: 'Hỏi khi nào (いつ)' },
      explanation: {
        en: 'いつ asks about time in a broad way (alongside {何|なん}{時|じ}, {何|なん}{曜|よう}{日|び}, {何|なん}{月|がつ}{何|なん}{日|にち}). Do not put に after いつ or after words like {来|らい}{週|しゅう} (next week), {先|せん}{月|げつ} (last month), {今|こ}{年|とし} (this year). To join two time words, put the bigger one first with の: {去|きょ}{年|ねん}の 4{月|がつ} (April last year), {来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び} (Friday next week). Special readings: 4{月|がつ} しがつ, 7{月|がつ} しちがつ, 9{月|がつ} くがつ, 4{年|ねん} よねん. The 1st to the 10th, the 14th, 20th and 24th are read as in the word list, other days are the number + にち: 17 じゅうしちにち, 19 じゅうくにち, 27 にじゅうしちにち, 29 にじゅうくにち.',
        vi: 'いつ hỏi thời điểm nói chung. Muốn hỏi cụ thể thì dùng {何|なん}{時|じ}, {何|なん}{曜|よう}{日|び}, {何|なん}{月|がつ}{何|なん}{日|にち}. Không thêm に sau いつ và sau các từ như {来|らい}{週|しゅう} (tuần sau), {先|せん}{月|げつ} (tháng trước), {今|こ}{年|とし} (năm nay). Ghép hai mốc thời gian thì mốc lớn đứng trước, nối bằng の: {去|きょ}{年|ねん}の 4{月|がつ} (tháng 4 năm ngoái), {来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び} (thứ sáu tuần sau). Cách đọc đặc biệt: 4{月|がつ} しがつ, 7{月|がつ} しちがつ, 9{月|がつ} くがつ, 4{年|ねん} よねん. Ngày 1 đến 10, ngày 14, 20 và 24 đọc như trong phần từ vựng, các ngày khác đọc số + にち: 17 じゅうしちにち, 19 じゅうくにち, 27 にじゅうしちにち, 29 にじゅうくにち.'
      },

      examples: [],
      answers: {
        explanation: {
          en: 'Specific dates in the answer often take に (3{月|がつ}25{日|にち}に).',
          vi: 'Ngày cụ thể trong câu trả lời thường có に (3{月|がつ}25{日|にち}に).'
        },

        examples: [
          {
            ja: 'いつ {日|に}{本|ほん}へ {来|き}ましたか。',
            meaning: { en: 'When did you come to Japan?', vi: 'Bạn đến Nhật bao giờ?' },

            dialogueGroup: 'qa-5-5-1'
          },
          {
            ja: '3{月|がつ}25{日|にち}に {来|き}ました。',
            meaning: { en: 'I came on March 25th.', vi: 'Tôi đến ngày 25 tháng 3.' },

            dialogueGroup: 'qa-5-5-1'
          },
          {
            ja: '{誕|たん}{生|じょう}{日|び}は いつですか。',
            meaning: { en: 'When is your birthday?', vi: 'Sinh nhật bạn khi nào?' },

            dialogueGroup: 'qa-5-5-2'
          },
          {
            ja: '6{月|がつ}13{日|にち}です。',
            meaning: { en: 'It is June 13th.', vi: 'Ngày 13 tháng 6.' },

            dialogueGroup: 'qa-5-5-2'
          }
        ],
        highlights: ['いつ', 'は', 'です', 'か']
      }
    },
    {
      pattern: '～ よ',
      flashcardSentences: [
        {
          ja: 'この バスは {駅|えき}へ {行|い}きますよ。',
          meaning: {
            en: 'This bus goes to the station, you know.',
            vi: 'Xe buýt này đi đến nhà ga đấy.'
          }
        }
      ],
      highlights: ['よ'],
      clozes: [
        {
          before: 'いいえ、{行|い}きません。{次|つぎ}の「{普|ふ}{通|つう}」です',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: {
            en: 'No, it does not. The next local train does. (telling the listener something new)',
            vi: 'Không, tàu này không đi. Chuyến tàu thường tiếp theo mới đi đấy. (cho biết điều người nghe chưa biết)'
          }
        },
        {
          before: 'あの バスは {駅|えき}へ {行|い}きます',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: {
            en: 'That bus goes to the station, you know. (telling the listener something new)',
            vi: 'Xe buýt kia có đi đến ga đấy. (cho biết điều người nghe chưa biết)'
          }
        },
        {
          before: 'あしたは {休|やす}みです',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: {
            en: 'Tomorrow is a day off, you know. (telling the listener something new)',
            vi: 'Ngày mai là ngày nghỉ đấy. (cho biết điều người nghe chưa biết)'
          }
        }
      ],
      title: { en: 'Sentence-ending よ', vi: 'Trợ từ cuối câu よ' },
      explanation: {
        en: "よ at the end of a sentence emphasizes information the listener may not know, or softens the speaker's judgment / advice.",
        vi: 'よ ở cuối câu nhấn mạnh thông tin người nghe có thể chưa biết, hoặc truyền đạt phán đoán / ý kiến của người nói.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'この {電|でん}{車|しゃ}は {広|ひろ}{島|しま}へ {行|い}きますか。',
            meaning: {
              en: 'Does this train go to Hiroshima?',
              vi: 'Tàu điện này có chạy đến Hiroshima không?'
            },

            dialogueGroup: 'qa-5-6-1'
          },
          {
            ja: 'いいえ、{行|い}きません。{次|つぎ}の「{特|とっ}{急|きゅう}」ですよ。',
            meaning: {
              en: 'No, it does not. The next limited express does, you know.',
              vi: 'Không, không đi. Chuyến tàu tốc hành đặc biệt tiếp theo mới đi cơ.'
            },

            dialogueGroup: 'qa-5-6-1'
          }
        ]
      }
    },
    {
      pattern: 'そうですね',
      flashcardSentences: [
        {
          ja: 'あしたは {休|やす}みですね。……そうですね。',
          meaning: {
            en: "Tomorrow is a day off, isn't it? ...Yes, it is.",
            vi: 'Ngày mai là ngày nghỉ nhỉ. ...Ừ nhỉ.'
          }
        }
      ],
      highlights: ['そうですね'],
      clozes: [
        {
          before: '「あしたは {日|にち}{曜|よう}{日|び}ですね。」「あ、',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: {
            en: "Tomorrow is Sunday, isn't it? - Oh, that's right. (agreeing)",
            vi: 'Ngày mai là chủ nhật nhỉ. - À, ừ nhỉ. (đồng ý với người nói)'
          }
        },
        {
          before: '「きょうは {休|やす}みですね。」「',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: {
            en: "Today is a day off, isn't it? - Yes, it is. (agreeing)",
            vi: 'Hôm nay là ngày nghỉ nhỉ. - Ừ nhỉ. (đồng ý với người nói)'
          }
        },
        {
          before: '「{次|つぎ}の {電|でん}{車|しゃ}は 9{時|じ}ですね。」「はい、',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: {
            en: "The next train is at 9, isn't it? - Yes, that's right. (agreeing)",
            vi: 'Chuyến tàu tiếp theo lúc 9 giờ nhỉ. - Vâng, đúng thế nhỉ. (đồng ý với người nói)'
          }
        }
      ],
      title: { en: 'そうですね (agreement)', vi: 'そうですね (đồng ý)' },
      explanation: {
        en: 'そうですね shows agreement or shared feeling with what the other person said. It differs from そうですか (Lesson 2), which marks new information you did not know.',
        vi: 'そうですね thể hiện đồng ý hoặc đồng cảm với điều đối phương nói. Khác với そうですか (Bài 2), vốn đánh dấu thông tin mới mà bạn chưa biết.'
      },
      examples: [
        {
          ja: 'あしたは {日|にち}{曜|よう}{日|び}ですね。',
          meaning: { en: "Tomorrow is Sunday, isn't it?", vi: 'Ngày mai là chủ nhật nhỉ?' },
          dialogueGroup: 'sou-desu-ne'
        },
        {
          ja: 'あ、そうですね。',
          meaning: { en: "Oh, that's right.", vi: 'À, ừ nhỉ.' },
          dialogueGroup: 'sou-desu-ne'
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson5-trip',
      title: { en: 'A trip to Hiroshima', vi: 'Chuyến đi Hiroshima' },
      titleJa: '{広|ひろ}{島|しま}へ',

      lines: [
        {
          ja: '{来|らい}{週|しゅう} {私|わたし}は {広|ひろ}{島|しま}へ {行|い}きます。',
          meaning: { en: 'Next week I am going to Hiroshima.', vi: 'Tuần sau tôi đi Hiroshima.' }
        },
        {
          ja: '{家|か}{族|ぞく}と {飛|ひ}{行|こう}{機|き}で {行|い}きます。',
          meaning: {
            en: 'I will go with my family by plane.',
            vi: 'Tôi đi với gia đình bằng máy bay.'
          }
        },
        {
          ja: 'きのうは どこも {行|い}きませんでした。',
          meaning: {
            en: 'Yesterday I did not go anywhere.',
            vi: 'Hôm qua tôi đã không đi đâu cả.'
          }
        },
        {
          ja: '{勉|べん}{強|きょう}しました。',
          meaning: { en: 'I studied.', vi: 'Tôi đã học.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Where is the speaker going next week?',
            vi: 'Tuần sau người nói đi đâu?'
          },
          ja: '{来|らい}{週|しゅう} どこへ {行|い}きますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Hiroshima', vi: 'Hiroshima' },
              ja: '{広|ひろ}{島|しま}'
            },
            {
              id: 'b',
              label: { en: 'Tokyo', vi: 'Tokyo' },
              ja: '{東|とう}{京|きょう}'
            },
            {
              id: 'c',
              label: { en: 'Osaka', vi: 'Osaka' },
              ja: '{大|おお}{阪|さか}'
            },
            { id: 'd', label: { en: 'Home', vi: 'Nhà' }, ja: 'うち' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'How will they go?', vi: 'Họ đi bằng gì?' },
          ja: '{何|なん}で {行|い}きますか。',

          choices: [
            { id: 'a', label: { en: 'By bus', vi: 'Xe buýt' }, ja: 'バスで' },
            {
              id: 'b',
              label: { en: 'By plane', vi: 'Máy bay' },
              ja: '{飛|ひ}{行|こう}{機|き}で'
            },
            {
              id: 'c',
              label: { en: 'By bicycle', vi: 'Xe đạp' },
              ja: '{自|じ}{転|てん}{車|しゃ}で'
            },
            {
              id: 'd',
              label: { en: 'On foot', vi: 'Đi bộ' },
              ja: '{歩|ある}いて'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q3',
          question: { en: 'Where did the speaker go yesterday?', vi: 'Hôm qua người nói đi đâu?' },
          ja: 'きのう どこへ {行|い}きましたか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Went to Hiroshima', vi: 'Đi Hiroshima' },
              ja: '{広|ひろ}{島|しま}へ {行|い}きました'
            },
            {
              id: 'b',
              label: { en: 'Did not go anywhere', vi: 'Không đi đâu cả' },
              ja: 'どこも {行|い}きませんでした'
            },
            {
              id: 'c',
              label: { en: 'Went to school', vi: 'Đi học' },
              ja: '{学|がっ}{校|こう}へ {行|い}きました'
            },
            {
              id: 'd',
              label: { en: 'Went to the station', vi: 'Đi đến nhà ga' },
              ja: '{駅|えき}へ {行|い}きました'
            }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-lesson5-birthday',
      title: { en: 'Birthdays', vi: 'Sinh nhật' },
      titleJa: '{誕|たん}{生|じょう}{日|び}',

      lines: [
        {
          ja: '{私|わたし}の {誕|たん}{生|じょう}{日|び}は 5{月|がつ}{5日|いつか}です。',
          meaning: {
            en: 'My birthday is May 5th.',
            vi: 'Sinh nhật tôi là ngày mồng 5 tháng 5.'
          }
        },
        {
          ja: '{子|こ}どもの{日|ひ}です。',
          meaning: { en: "It is Children's Day.", vi: 'Đó là Ngày Trẻ em.' }
        },
        {
          ja: '{彼|かの}{女|じょ}の {誕|たん}{生|じょう}{日|び}は 11{月|がつ}{3日|みっか}です。',
          meaning: {
            en: 'Her birthday is November 3rd.',
            vi: 'Sinh nhật cô ấy là ngày mồng 3 tháng 11.'
          }
        },
        {
          ja: '{文|ぶん}{化|か}の{日|ひ}ですよ。',
          meaning: { en: 'It is Culture Day, you know.', vi: 'Đó là Ngày Văn hóa đấy.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: "When is the speaker's birthday?",
            vi: 'Sinh nhật người nói là khi nào?'
          },
          ja: '{私|わたし}の {誕|たん}{生|じょう}{日|び}は いつですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'May 5th', vi: '5 tháng 5' },
              ja: '5{月|がつ}{5日|いつか}'
            },
            {
              id: 'b',
              label: { en: 'November 3rd', vi: '3 tháng 11' },
              ja: '11{月|がつ}{3日|みっか}'
            },
            {
              id: 'c',
              label: { en: 'January 1st', vi: '1 tháng 1' },
              ja: '1{月|がつ}{1日|ついたち}'
            },
            {
              id: 'd',
              label: { en: 'Next week', vi: 'Tuần sau' },
              ja: '{来|らい}{週|しゅう}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'When is her birthday?',
            vi: 'Sinh nhật cô ấy là khi nào?'
          },
          ja: '{彼|かの}{女|じょ}の {誕|たん}{生|じょう}{日|び}は いつですか。',

          choices: [
            {
              id: 'a',
              label: { en: 'May 5th', vi: '5 tháng 5' },
              ja: '5{月|がつ}{5日|いつか}'
            },
            {
              id: 'b',
              label: { en: 'November 3rd', vi: '3 tháng 11' },
              ja: '11{月|がつ}{3日|みっか}'
            },
            {
              id: 'c',
              label: { en: 'December 23rd', vi: '23 tháng 12' },
              ja: '12{月|がつ}23{日|にち}'
            },
            {
              id: 'd',
              label: { en: 'April 29th', vi: '29 tháng 4' },
              ja: '4{月|がつ}29{日|にち}'
            }
          ],
          correctId: 'b'
        }
      ]
    },
    {
      id: 'reading-lesson5-commute',
      title: { en: 'How I go to school', vi: 'Tôi đi học thế nào' },
      titleJa: '{学|がっ}{校|こう}へ',

      lines: [
        {
          ja: '{私|わたし}は {毎|まい}{朝|あさ} {学|がっ}{校|こう}へ {行|い}きます。',
          meaning: {
            en: 'I go to school every morning.',
            vi: 'Tôi đi học hàng sáng.'
          }
        },
        {
          ja: '{駅|えき}から {歩|ある}いて {行|い}きます。',
          meaning: {
            en: 'I walk from the station.',
            vi: 'Tôi đi bộ từ ga.'
          }
        },
        {
          ja: '{彼|かれ}は {自|じ}{転|てん}{車|しゃ}で {行|い}きます。',
          meaning: { en: 'He goes by bicycle.', vi: 'Anh ấy đi bằng xe đạp.' }
        },
        {
          ja: '{私|わたし}は {一|ひと}{人|り}で {帰|かえ}ります。',
          meaning: { en: 'I go home alone.', vi: 'Tôi về một mình.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'How does the speaker go from the station?',
            vi: 'Người nói đi từ ga bằng cách nào?'
          },
          ja: '{駅|えき}から {何|なん}で {行|い}きますか。',

          choices: [
            { id: 'a', label: { en: 'By bus', vi: 'Xe buýt' }, ja: 'バスで' },
            {
              id: 'b',
              label: { en: 'On foot', vi: 'Đi bộ' },
              ja: '{歩|ある}いて'
            },
            { id: 'c', label: { en: 'By taxi', vi: 'Tắc-xi' }, ja: 'タクシーで' },
            {
              id: 'd',
              label: { en: 'By subway', vi: 'Tàu điện ngầm' },
              ja: '{地|ち}{下|か}{鉄|てつ}で'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: { en: 'How does he go?', vi: 'Anh ấy đi bằng gì?' },
          ja: '{彼|かれ}は {何|なん}で {行|い}きますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'By bicycle', vi: 'Xe đạp' },
              ja: '{自|じ}{転|てん}{車|しゃ}で'
            },
            {
              id: 'b',
              label: { en: 'On foot', vi: 'Đi bộ' },
              ja: '{歩|ある}いて'
            },
            {
              id: 'c',
              label: { en: 'By train', vi: 'Tàu điện' },
              ja: '{電|でん}{車|しゃ}で'
            },
            {
              id: 'd',
              label: { en: 'Alone by taxi', vi: 'Một mình bằng tắc-xi' },
              ja: '{一|ひと}{人|り}で タクシーで'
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
      title: { en: 'National holidays', vi: 'Ngày nghỉ quốc gia' },
      intro: {
        en: "Japan's national holidays. * date shifts by year; ** second Monday of the month; *** third Monday of the month. In a date, {第|だい} + number marks the order: {第|だい}2 is the second. ～の{日|ひ} at the end of a name means day.",
        vi: 'Các ngày nghỉ quốc gia của Nhật. * đổi theo năm, ** ngày thứ hai lần thứ 2 trong tháng, *** ngày thứ hai lần thứ 3 trong tháng. Trong ngày tháng, {第|だい} + số nghĩa là "lần thứ mấy": {第|だい}2 là lần thứ 2. ～の{日|ひ} ở cuối tên nghĩa là "Ngày ...".'
      },
      introTerm: {
        ja: '{祝|しゅく}{祭|さい}{日|じつ}'
      },
      layout: 'stacked-2col',
      rows: [
        {
          number: '1{月|がつ}{1日|ついたち}',

          ja: '{元|がん}{日|じつ}',

          meaning: { en: "New Year's Day", vi: 'Ngày mồng 1 Tết Dương lịch' }
        },
        {
          number: '1{月|がつ}{第|だい}2{月|げつ}{曜|よう}{日|び} **',

          ja: '{成|せい}{人|じん}の{日|ひ}',

          meaning: { en: 'Coming of Age Day', vi: 'Ngày Trưởng thành, Lễ thành nhân' }
        },
        {
          number: '2{月|がつ}11{日|にち}',

          ja: '{建|けん}{国|こく}{記|き}{念|ねん}の{日|ひ}',

          meaning: {
            en: 'National Foundation Day',
            vi: 'Ngày Quốc khánh (kỷ niệm kiến quốc)'
          }
        },
        {
          number: '2{月|がつ}23{日|にち}',

          ja: '{天|てん}{皇|のう}{誕|たん}{生|じょう}{日|び}',

          meaning: { en: "Emperor's Birthday", vi: 'Sinh nhật Thiên hoàng' }
        },
        {
          number: '3{月|がつ}{20日|はつか} *',

          ja: '{春|しゅん}{分|ぶん}の{日|ひ}',

          meaning: { en: 'Vernal Equinox Day', vi: 'Ngày Xuân phân' }
        },
        {
          number: '4{月|がつ}29{日|にち}',

          ja: '{昭|しょう}{和|わ}の{日|ひ}',

          meaning: { en: 'Showa Day', vi: 'Ngày Showa (nhìn lại thời Showa)' }
        },
        {
          number: '5{月|がつ}{3日|みっか}',

          ja: '{憲|けん}{法|ぽう}{記|き}{念|ねん}{日|び}',

          meaning: { en: 'Constitution Memorial Day', vi: 'Ngày Kỷ niệm Hiến pháp' }
        },
        {
          number: '5{月|がつ}{4日|よっか}',

          ja: 'みどりの{日|ひ}',

          meaning: { en: 'Greenery Day', vi: 'Ngày Cây xanh' }
        },
        {
          number: '5{月|がつ}{5日|いつか}',

          ja: '{子|こ}どもの{日|ひ}',

          meaning: { en: "Children's Day", vi: 'Ngày Trẻ em' }
        },
        {
          number: '7{月|がつ}{第|だい}3{月|げつ}{曜|よう}{日|び} ***',

          ja: '{海|うみ}の{日|ひ}',

          meaning: { en: 'Marine Day', vi: 'Ngày Biển' }
        },
        {
          number: '8{月|がつ}11{日|にち}',

          ja: '{山|やま}の{日|ひ}',

          meaning: { en: 'Mountain Day', vi: 'Ngày Núi' }
        },
        {
          number: '9{月|がつ}{第|だい}3{月|げつ}{曜|よう}{日|び} ***',

          ja: '{敬|けい}{老|ろう}の{日|ひ}',

          meaning: { en: 'Respect for the Aged Day', vi: 'Ngày Kính lão' }
        },
        {
          number: '9{月|がつ}23{日|にち} *',

          ja: '{秋|しゅう}{分|ぶん}の{日|ひ}',

          meaning: { en: 'Autumnal Equinox Day', vi: 'Ngày Thu phân' }
        },
        {
          number: '10{月|がつ}{第|だい}2{月|げつ}{曜|よう}{日|び} **',

          ja: 'スポーツの{日|ひ}',

          meaning: { en: 'Sports Day', vi: 'Ngày Thể thao' }
        },
        {
          number: '11{月|がつ}{3日|みっか}',

          ja: '{文|ぶん}{化|か}の{日|ひ}',

          meaning: { en: 'Culture Day', vi: 'Ngày Văn hóa' }
        },
        {
          number: '11{月|がつ}23{日|にち}',

          ja: '{勤|きん}{労|ろう}{感|かん}{謝|しゃ}の{日|ひ}',

          meaning: { en: 'Labor Thanksgiving Day', vi: 'Ngày Cảm tạ lao động' }
        }
      ],
      notes: [
        {
          en: 'If a national holiday falls on Sunday, the next day that is not a holiday (usually Monday) is a day off instead.',
          vi: 'Nếu ngày nghỉ quốc gia rơi vào chủ nhật thì được nghỉ bù vào ngày đầu tiên sau đó không phải ngày lễ (thường là thứ hai).'
        },
        {
          en: 'The stretch from April 29 to May 5 is called Golden Week (ゴールデンウィーク). Some companies give the whole week off.',
          vi: 'Khoảng thời gian có nhiều ngày nghỉ từ 29/4 đến 5/5 gọi là ゴールデンウィーク (Tuần lễ vàng). Một số công ty cho nghỉ cả tuần.'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Place names', vi: 'Địa danh' },
      includeInQuiz: false,
      items: [
        {
          word: '{甲|こう}{子|し}{園|えん}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'Koshien (area near Osaka)',
            vi: 'Koshien (khu phố gần Osaka)'
          }
        },
        {
          word: '{大|おお}{阪|さか}{城|じょう}',
          partOfSpeech: 'noun',
          meaning: { en: 'Osaka Castle', vi: 'Lâu đài Osaka' }
        }
      ]
    }
  ]
};
