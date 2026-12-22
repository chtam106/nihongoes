import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 20 (plain/casual forms, けど). */
export const n5Lesson20: Lesson = {
  id: 'lesson-20',
  number: 20,
  title: {
    en: 'Want to grab coffee tomorrow?',
    vi: 'Mai đi uống cà phê không?'
  },
  focus: {
    en: 'Use plain (casual) verb and adjective forms with close friends and family, drop particles when clear, and link with けど.',
    vi: 'Dùng thể thân mật với bạn thân và gia đình, lược trợ từ khi rõ nghĩa, và nối câu với けど.'
  },
  vocab: [
    {
      word: '{要|い}ります',
      partOfSpeech: 'verb',
      meaning: {
        en: 'to need, to require (ビザが～: need a visa)',
        vi: 'cần (ビザが～: cần visa)'
      }
    },
    {
      word: '{調|しら}べます',
      partOfSpeech: 'verb',
      meaning: { en: 'to look into, to check, to investigate', vi: 'tìm hiểu, kiểm tra, điều tra' }
    },
    {
      word: '{直|なお}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to repair, to fix', vi: 'sửa chữa, tu sửa' }
    },
    {
      word: '{修|しゅう}{理|り}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to repair', vi: 'sửa chữa' }
    },
    {
      word: '{電|でん}{話|わ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to telephone, to call', vi: 'gọi điện' }
    },
    {
      word: '{僕|ぼく}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'I (informal, used by men)', vi: 'tôi (thân mật, nam giới)' }
    },
    {
      word: '{君|きみ}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'you (informal, often used by men)', vi: 'cậu/bạn (thân mật)' }
    },
    {
      word: '～{君|くん}',
      partOfSpeech: 'suffix',
      meaning: { en: 'Mr. (informal suffix for boys/men)', vi: 'anh (hậu tố thân mật cho nam)' }
    },
    {
      word: 'うん',
      partOfSpeech: 'interjection',
      meaning: { en: 'yes (informal)', vi: 'ừ, vâng (thân mật)' }
    },
    {
      word: 'ううん',
      partOfSpeech: 'interjection',
      meaning: { en: 'no (informal)', vi: 'không (thân mật)' }
    },
    {
      word: 'サラリーマン',
      partOfSpeech: 'noun',
      meaning: {
        en: 'salaried worker, company employee',
        vi: 'salaryman - người làm công ăn lương (thường ở công ty)'
      }
    },
    {
      word: '{言|こと}{葉|ば}',
      partOfSpeech: 'noun',
      meaning: { en: 'word, language', vi: 'từ ngữ, ngôn ngữ' }
    },
    {
      word: '{物|ぶっ}{価|か}',
      partOfSpeech: 'noun',
      meaning: { en: 'prices, cost of living', vi: 'giá cả, mức giá' }
    },
    {
      word: '{着|き}{物|もの}',
      partOfSpeech: 'noun',
      meaning: { en: 'kimono', vi: 'kimono' }
    },
    {
      word: 'ビザ',
      partOfSpeech: 'noun',
      meaning: { en: 'visa', vi: 'visa' }
    },
    {
      word: '{初|はじ}め',
      partOfSpeech: 'noun',
      meaning: { en: 'the beginning', vi: 'phần đầu, lúc đầu' }
    },
    {
      word: '{終|お}わり',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { en: 'the end', vi: 'kết thúc, phần cuối' }
    },
    {
      word: 'こっち',
      partOfSpeech: 'pronoun',
      meaning: { en: 'this way, here (informal)', vi: 'phía này, đằng này (thân mật)' }
    },
    {
      word: 'そっち',
      partOfSpeech: 'pronoun',
      meaning: { en: 'that way, there (informal)', vi: 'phía đó, đằng đó (thân mật)' }
    },
    {
      word: 'あっち',
      partOfSpeech: 'pronoun',
      meaning: { en: 'that way over there (informal)', vi: 'phía kia, đằng kia (thân mật)' }
    },
    {
      word: 'どっち',
      partOfSpeech: 'pronoun',
      meaning: { en: 'which way, which one (informal)', vi: 'phía nào, cái nào (thân mật)' }
    },
    {
      word: 'この{間|あいだ}',
      partOfSpeech: 'noun',
      meaning: { en: 'the other day', vi: 'hôm nọ, hôm trước' }
    },
    {
      word: 'みんなで',
      partOfSpeech: 'adverb',
      meaning: { en: 'all together', vi: 'cùng nhau, tất cả cùng' }
    },
    {
      word: '～けど',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      meaning: {
        en: 'but, though (informal, joins contrasting clauses)',
        vi: 'nhưng mà (cách nói thân mật, nối hai ý trái ngược)'
      }
    }
  ],
  phrases: [
    {
      word: '{国|くに}へ {帰|かえ}るの？',
      partOfSpeech: 'expression',
      meaning: { en: 'Are you going back to your country?', vi: 'Về nước à?' }
    },
    {
      word: 'どうするの？',
      partOfSpeech: 'expression',
      meaning: { en: 'What will you do?', vi: 'Làm sao đây? / Sao?' }
    },
    {
      word: 'どうしようかな。',
      partOfSpeech: 'expression',
      meaning: { en: 'What shall I do?', vi: 'Làm gì bây giờ nhỉ?' }
    },
    {
      word: 'よかったら',
      partOfSpeech: 'expression',
      meaning: { en: 'if you like', vi: 'nếu anh/chị thích thì' }
    },
    {
      word: 'いろいろ',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { en: 'various, various things', vi: 'nhiều thứ, đủ thứ' }
    },
    {
      word: 'お{腹|なか}が いっぱい です。',
      partOfSpeech: 'expression',
      meaning: { en: 'I am full.', vi: 'No bụng rồi.' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson20-visa',
      title: { en: 'Do you need a visa?', vi: 'Có cần visa không?' },
      speakers: [
        { id: 'tanaka', name: '田中', gender: 'male' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'tanaka',
          ja: 'ミラーくん、{国|くに} {帰|かえ}るの？',
          meaning: { en: 'Miller, are you going back home?', vi: 'Miller, về nước à?' }
        },
        {
          speakerId: 'miller',
          ja: 'うん。{来|らい}{月|げつ} {帰|かえ}る。',
          meaning: { en: 'Yeah. I am going back next month.', vi: 'Ừ. Tháng sau về.' }
        },
        {
          speakerId: 'tanaka',
          ja: 'ビザ {要|い}る？',
          meaning: { en: 'Do you need a visa?', vi: 'Cần visa không?' }
        },
        {
          speakerId: 'miller',
          ja: 'ううん、{要|い}らない。パスポート あれば いい。',
          meaning: {
            en: 'No, I do not need one. A passport is enough.',
            vi: 'Không, không cần. Có hộ chiếu là được.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson20-lunch',
      title: { en: 'A bit spicy but good', vi: 'Hơi cay nhưng ngon' },
      speakers: [
        { id: 'kim', name: 'キム', gender: 'female' },
        { id: 'sato', name: '佐藤', gender: 'female' }
      ],
      lines: [
        {
          speakerId: 'kim',
          ja: 'この ラーメン、ちょっと {辛|から}いけど、おいしいね。',
          meaning: {
            en: 'This ramen is a bit spicy, but it is delicious.',
            vi: 'Mì ramen này hơi cay nhưng ngon nhỉ.'
          }
        },
        {
          speakerId: 'sato',
          ja: 'うん。{物|ぶっ}{価|か} {高|たか}いけど、{食|た}べ{物|もの}は おいしいよ。',
          meaning: {
            en: 'Yeah. Prices are high, but the food is good.',
            vi: 'Ừ. Giá cả cao nhưng đồ ăn ngon.'
          }
        },
        {
          speakerId: 'kim',
          ja: 'もう お{腹|なか} いっぱい。どうしようかな。',
          meaning: {
            en: 'I am already full. What shall I do?',
            vi: 'No bụng rồi. Làm sao bây giờ nhỉ.'
          }
        },
        {
          speakerId: 'sato',
          ja: 'よかったら、デザート {食|た}べない？',
          meaning: { en: 'If you like, want some dessert?', vi: 'Nếu muốn, ăn tráng miệng không?' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain forms (V / Adj / N だ)',
      flashcardSentences: [
        {
          ja: 'あした {暇|ひま}？',
          meaning: {
            en: 'Are you free tomorrow? (casual)',
            vi: 'Mai rảnh không? (nói thân mật)'
          }
        },
        {
          ja: 'あした {来|く}る？',
          meaning: {
            en: 'Are you coming tomorrow? (casual)',
            vi: 'Mai cậu có đến không? (nói thân mật)'
          }
        },
        {
          ja: 'その {本|ほん}、おもしろい？',
          meaning: {
            en: 'Is that book interesting? (casual)',
            vi: 'Cuốn sách đó hay không? (nói thân mật)'
          }
        },
        {
          ja: 'うん、{暇|ひま}だよ。',
          meaning: {
            en: 'Yeah, I\'m free. (answer to "Are you free tomorrow?", casual)',
            vi: 'Ừ, rảnh. (trả lời câu "Mai rảnh không?", nói thân mật)'
          }
        },
        {
          ja: 'うん、{行|い}く。',
          meaning: {
            en: 'Yeah, I\'ll go. (answer to "Are you coming tomorrow?", casual)',
            vi: 'Ừ, tớ sẽ đi. (trả lời câu "Mai cậu có đến không?", nói thân mật)'
          }
        },
        {
          ja: 'ううん、あまり おもしろくない。',
          meaning: {
            en: 'No, not very. (answer to "Is that book interesting?", casual)',
            vi: 'Không, không hay lắm. (trả lời câu "Cuốn sách đó hay không?", nói thân mật)'
          }
        },
        {
          ja: 'きのう どこか {行|い}った？',
          meaning: {
            en: 'Did you go anywhere yesterday? (casual)',
            vi: 'Hôm qua cậu có đi đâu không? (nói thân mật)'
          }
        },
        {
          ja: 'ううん、どこも {行|い}かなかった。',
          meaning: {
            en: 'No, I didn\'t go anywhere. (answer to "Did you go anywhere yesterday?", casual)',
            vi: 'Không, tớ không đi đâu cả. (trả lời câu "Hôm qua cậu có đi đâu không?", nói thân mật)'
          }
        }
      ],
      clozes: [
        {
          before: '{僕|ぼく}は サラリーマン',
          answer: 'だ',
          after: '。',
          distractors: ['です', 'な', 'だった'],
          meaning: {
            en: 'I am a salaryman. (casual)',
            vi: 'Tôi là nhân viên công ty. (nói thân mật)'
          }
        },
        {
          before: '「{今|こん}{晩|ばん} {暇|ひま}？」「うん、',
          answer: '{暇|ひま}だ',
          after: 'よ。」',
          distractors: ['{暇|ひま}い', '{暇|ひま}な', '{暇|ひま}だった'],
          meaning: {
            en: 'Free tonight? - Yeah, I am. (casual)',
            vi: 'Tối nay rảnh không? - Ừ, rảnh. (nói thân mật)'
          }
        },
        {
          before: '「その {本|ほん}、おもしろい？」「ううん、あまり ',
          answer: 'おもしろくない',
          after: '。」',
          distractors: ['おもしろくないだ', 'おもしろいじゃない', 'おもしろくなかった'],
          meaning: {
            en: 'Is that book interesting? - No, not really. (casual)',
            vi: 'Cuốn sách đó hay không? - Không, không hay lắm. (nói thân mật)'
          }
        }
      ],
      highlights: ['plain'],
      title: { en: 'Plain (casual) forms', vi: 'Thể thân mật' },

      formTables: [
        {
          title: { en: 'Verbs', vi: 'Động từ' },
          summary: {
            en: 'Affirmative: the dictionary form. Negative: the ない form. Past: the た form. Past negative: change ない to なかった.',
            vi: 'Khẳng định dùng thể nguyên dạng, phủ định dùng thể ない, quá khứ dùng thể た. Quá khứ phủ định thì đổi ない thành なかった.'
          },
          rows: [
            {
              label: { en: 'Affirmative', vi: 'Khẳng định' },
              polite: { ja: '{書|か}きます' },
              plain: { ja: '{書|か}く' }
            },
            {
              label: { en: 'Negative', vi: 'Phủ định' },
              polite: { ja: '{書|か}きません' },
              plain: { ja: '{書|か}かない' }
            },
            {
              label: { en: 'Past', vi: 'Quá khứ' },
              polite: { ja: '{書|か}きました' },
              plain: { ja: '{書|か}いた' }
            },
            {
              label: { en: 'Past negative', vi: 'Quá khứ phủ định' },
              polite: { ja: '{書|か}きませんでした' },
              plain: { ja: '{書|か}かなかった' }
            }
          ]
        },
        {
          title: { en: 'い-adjectives', vi: 'Tính từ い' },
          summary: {
            en: 'Drop です. For the negative change the final い to くない, for the past to かった, for the past negative to くなかった.',
            vi: 'Bỏ です. Phủ định thì đổi い cuối thành くない, quá khứ thành かった, quá khứ phủ định thành くなかった.'
          },
          rows: [
            {
              label: { en: 'Affirmative', vi: 'Khẳng định' },
              polite: { ja: '{高|たか}いです' },
              plain: { ja: '{高|たか}い' }
            },
            {
              label: { en: 'Negative', vi: 'Phủ định' },
              polite: { ja: '{高|たか}くないです' },
              plain: { ja: '{高|たか}くない' }
            },
            {
              label: { en: 'Past', vi: 'Quá khứ' },
              polite: { ja: '{高|たか}かったです' },
              plain: { ja: '{高|たか}かった' }
            },
            {
              label: { en: 'Past negative', vi: 'Quá khứ phủ định' },
              polite: { ja: '{高|たか}くなかったです' },
              plain: { ja: '{高|たか}くなかった' }
            }
          ]
        },
        {
          title: { en: 'な-adjectives', vi: 'Tính từ な' },
          summary: {
            en: 'Change です to だ, じゃありません to じゃない, でした to だった, じゃありませんでした to じゃなかった.',
            vi: 'Đổi です thành だ, じゃありません thành じゃない, でした thành だった, じゃありませんでした thành じゃなかった.'
          },
          rows: [
            {
              label: { en: 'Affirmative', vi: 'Khẳng định' },
              polite: { ja: '{暇|ひま}です' },
              plain: { ja: '{暇|ひま}だ' }
            },
            {
              label: { en: 'Negative', vi: 'Phủ định' },
              polite: { ja: '{暇|ひま}じゃありません' },
              plain: { ja: '{暇|ひま}じゃない' }
            },
            {
              label: { en: 'Past', vi: 'Quá khứ' },
              polite: { ja: '{暇|ひま}でした' },
              plain: { ja: '{暇|ひま}だった' }
            },
            {
              label: { en: 'Past negative', vi: 'Quá khứ phủ định' },
              polite: { ja: '{暇|ひま}じゃありませんでした' },
              plain: { ja: '{暇|ひま}じゃなかった' }
            }
          ]
        },
        {
          title: { en: 'Nouns', vi: 'Danh từ' },
          summary: {
            en: 'The same as な-adjectives.',
            vi: 'Đổi giống tính từ な.'
          },
          rows: [
            {
              label: { en: 'Affirmative', vi: 'Khẳng định' },
              polite: {
                ja: '{学|がく}{生|せい}です'
              },
              plain: {
                ja: '{学|がく}{生|せい}だ'
              }
            },
            {
              label: { en: 'Negative', vi: 'Phủ định' },
              polite: {
                ja: '{学|がく}{生|せい}じゃありません'
              },
              plain: {
                ja: '{学|がく}{生|せい}じゃない'
              }
            },
            {
              label: { en: 'Past', vi: 'Quá khứ' },
              polite: {
                ja: '{学|がく}{生|せい}でした'
              },
              plain: {
                ja: '{学|がく}{生|せい}だった'
              }
            },
            {
              label: { en: 'Past negative', vi: 'Quá khứ phủ định' },
              polite: {
                ja: '{学|がく}{生|せい}じゃありませんでした'
              },
              plain: {
                ja: '{学|がく}{生|せい}じゃなかった'
              }
            }
          ]
        }
      ],
      explanation: {
        en: 'Use plain forms with family, close friends and close coworkers. With people you have just met, older people or people you are not close to, use polite forms: plain forms with them sound rude. In writing, letters usually use polite forms, while essays, reports and diaries use plain forms.',
        vi: 'Thể thân mật dùng với gia đình, bạn thân, đồng nghiệp thân. Với người mới gặp, người lớn tuổi hơn hay người chưa thân thì dùng thể lịch sự, vì dùng thể thân mật với họ là thất lễ. Khi viết, thư từ thường dùng thể lịch sự, còn bài luận, báo cáo, nhật ký dùng thể thường.'
      },
      examples: [
        {
          ja: 'この りんご おいしいね。',
          meaning: { en: 'This apple is delicious.', vi: 'Táo này ngon nhỉ.' }
        },
        {
          ja: '{僕|ぼく}は サラリーマンだ。',
          meaning: { en: "I'm a salaried worker.", vi: 'Tôi là người làm công ăn lương.' }
        }
      ],
      answers: {
        explanation: {
          en: 'A casual question has no か: just raise your voice at the end. With nouns and な-adjectives, drop だ as well ({暇|ひま}？). Casual answers use うん (yes) and ううん (no) with the plain form. With nouns and な-adjectives a bare だ sounds blunt, so drop it or add よ (うん、{暇|ひま}だよ). To ask about something you have just seen or heard, or to ask for an explanation, end the plain form with の and raise your voice ({国|くに}へ {帰|かえ}るの？, どうするの？). With nouns and な-adjectives, add な before の ({暇|ひま}なの？, {学|がく}{生|せい}なの？). It is the casual form of ～んですか (lesson 26).',
          vi: 'Câu hỏi thân mật không thêm か, chỉ lên giọng ở cuối câu. Với danh từ và tính từ な thì bỏ luôn だ ({暇|ひま}？). Trả lời thân mật dùng うん (ừ) và ううん (không) kèm thể thường. Với danh từ và tính từ な, nói だ trơn nghe nặng, nên thường bỏ だ hoặc thêm よ (うん、{暇|ひま}だよ). Khi hỏi về điều mình vừa thấy hay vừa nghe, hoặc muốn người kia giải thích, thêm の sau thể thường và lên giọng ở cuối câu ({国|くに}へ {帰|かえ}るの？, どうするの？). Với danh từ và tính từ な thì thêm な trước の ({暇|ひま}なの？, {学|がく}{生|せい}なの？). Đây là cách nói thân mật của ～んですか (bài 26).'
        },

        examples: [
          {
            ja: '{今|こん}{晩|ばん} {暇|ひま}？',
            meaning: { en: 'Are you free tonight?', vi: 'Tối nay rảnh không?' },

            dialogueGroup: 'qa-20-1-1'
          },
          {
            ja: 'うん、{暇|ひま}だよ。',
            meaning: { en: "Yeah, I'm free.", vi: 'Ừ, rảnh.' },

            dialogueGroup: 'qa-20-1-1'
          },
          {
            ja: 'その {本|ほん}、おもしろい？',
            meaning: { en: 'Is that book interesting?', vi: 'Cuốn sách đó hay không?' },

            dialogueGroup: 'qa-20-1-2'
          },
          {
            ja: 'ううん、あまり おもしろくない。',
            meaning: { en: 'No, not very.', vi: 'Không, không hay lắm.' },
            dialogueGroup: 'qa-20-1-2'
          }
        ]
      }
    },
    {
      pattern: 'Particle omission',
      flashcardSentences: [
        {
          ja: 'お{茶|ちゃ} {飲|の}む？',
          meaning: { en: 'Want some tea? (casual)', vi: 'Uống trà không? (nói thân mật)' }
        },
        {
          ja: 'そこに はさみ ある？',
          meaning: {
            en: 'Are there any scissors there? (casual)',
            vi: 'Ở đó có cái kéo không? (nói thân mật)'
          }
        }
      ],
      clozes: [
        {
          before: 'お{茶|ちゃ} ',
          answer: '{飲|の}む',
          after: '？',
          distractors: ['{飲|の}みる', '{飲|の}みます', '{飲|の}んだ'],
          meaning: { en: 'Want some tea? (casual)', vi: 'Uống trà không? (nói thân mật)' }
        },
        {
          before: 'あした {京|きょう}{都|と} ',
          answer: '{行|い}かない',
          after: '？',
          distractors: ['{行|い}きない', '{行|い}かなかった', '{行|い}きません'],
          meaning: {
            en: 'Want to go to Kyoto tomorrow? (an invitation, casual)',
            vi: 'Mai đi đến Kyoto không? (rủ, nói thân mật)'
          }
        },
        {
          before: 'そこに はさみ ',
          answer: 'ある',
          after: '？',
          distractors: ['いる', 'あった', 'あります'],
          meaning: {
            en: 'Are there scissors there? (casual)',
            vi: 'Ở đó có cái kéo không? (nói thân mật)'
          }
        }
      ],
      highlights: ['omit'],
      title: { en: 'Dropping particles', vi: 'Lược trợ từ' },
      explanation: {
        en: 'In casual speech, は、が、を and へ are often dropped when the meaning is clear. Keep で、に、から、まで and と: without them the sentence is unclear.',
        vi: 'Khi nói thân mật, các trợ từ は、が、を、へ thường được bỏ nếu nghĩa vẫn rõ. Các trợ từ で、に、から、まで、と thì giữ lại, vì bỏ đi câu sẽ không rõ nghĩa.'
      },
      examples: [
        {
          ja: 'お{茶|ちゃ} {飲|の}む？',
          display: 'お{茶|ちゃ}〔を〕 {飲|の}む？',
          meaning: { en: 'Want some tea?', vi: 'Uống trà không?' }
        },
        {
          ja: 'どっち {行|い}く？',
          display: 'どっち〔へ〕 {行|い}く？',
          meaning: { en: 'Which way are we going?', vi: 'Đi phía nào?' }
        },
        {
          ja: 'あした {京|きょう}{都|と} {行|い}かない？',
          display: 'あした {京|きょう}{都|と}〔へ〕 {行|い}かない？',
          meaning: {
            en: 'Do you want to go to Kyoto tomorrow?',
            vi: 'Mai đi đến Kyoto với tớ không?'
          }
        },
        {
          ja: 'そこに はさみ ある？',
          display: 'そこ《に》 はさみ〔が〕 ある？',
          meaning: {
            en: 'Are there any scissors there?',
            vi: 'Ở đó có cái kéo không?'
          }
        },
        {
          ja: 'この {間|あいだ}、{田|た}{中|なか}さんに {電|でん}{話|わ}した？',
          display: 'この {間|あいだ}、{田|た}{中|なか}さん《に》 {電|でん}{話|わ}した？',
          meaning: {
            en: 'Did you call Mr. Tanaka the other day?',
            vi: 'Hôm trước cậu gọi cho anh Tanaka chưa?'
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      flashcardSentences: [
        {
          ja: 'この {部|へ}{屋|や}は {狭|せま}いけど、{明|あか}るい。',
          meaning: {
            en: 'This room is small, but bright. (casual)',
            vi: 'Phòng này chật nhưng sáng sủa. (nói thân mật)'
          }
        }
      ],
      clozes: [
        {
          before: 'ちょっと {辛|から}い',
          answer: 'けど',
          after: '、おいしい。',
          distractors: ['から', 'だけど', 'と'],
          meaning: {
            en: "It's a bit spicy, but good. (casual)",
            vi: 'Hơi cay nhưng ngon. (nói thân mật)'
          }
        },
        {
          before: '{忙|いそが}しい',
          answer: 'けど',
          after: '、{楽|たの}しい。',
          distractors: ['から', 'だけど', 'と'],
          meaning: { en: "I'm busy, but it's fun. (casual)", vi: 'Bận nhưng vui. (nói thân mật)' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}',
          answer: 'だけど',
          after: '、{仕|し}{事|ごと}が ある。',
          distractors: ['けど', 'なけど', 'から'],
          meaning: {
            en: "It's Sunday, but I have work. (casual)",
            vi: 'Chủ nhật nhưng tôi vẫn có việc phải làm. (nói thân mật)'
          }
        }
      ],
      highlights: ['けど'],
      title: { en: 'But in casual speech (けど)', vi: 'Nhưng thân mật (けど)' },
      explanation: {
        en: 'けど links two clauses with contrast, like が in polite speech. Attach it to the plain form.',
        vi: 'けど nối hai vế với nghĩa tương phản, giống が khi nói lịch sự. Gắn với thể thân mật.'
      },

      examples: [
        {
          ja: 'ちょっと {辛|から}いけど、おいしい。',
          meaning: {
            en: 'It is a bit spicy, but it is good.',
            vi: 'Hơi cay nhưng ngon.'
          }
        },
        {
          ja: '{忙|いそが}しいけど、{楽|たの}しい。',
          meaning: { en: 'I am busy, but it is fun.', vi: 'Bận nhưng vui.' }
        }
      ]
    },
    {
      pattern: 'V-て(い)る',
      flashcardSentences: [
        {
          ja: '{辞|じ}{書|しょ}、{持|も}ってる？',
          meaning: {
            en: 'Do you have a dictionary? (casual)',
            vi: 'Cậu có từ điển không? (nói thân mật)'
          }
        },
        {
          ja: 'うん、{持|も}ってる。',
          meaning: {
            en: 'Yeah, I do. (answer to "Do you have a dictionary?", casual)',
            vi: 'Ừ, có. (trả lời câu "Cậu có từ điển không?", nói thân mật)'
          }
        },
        {
          ja: 'ううん、{持|も}ってない。',
          meaning: {
            en: 'No, I don\'t. (answer to "Do you have a dictionary?", casual)',
            vi: 'Không, tớ không có. (trả lời câu "Cậu có từ điển không?", nói thân mật)'
          }
        },
        {
          ja: '{今|いま} {何|なに} してる？',
          meaning: {
            en: 'What are you doing now? (casual)',
            vi: 'Giờ cậu đang làm gì đấy? (nói thân mật)'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{辞|じ}{書|しょ}、{持|も}ってる？',
            meaning: { en: 'Do you have a dictionary?', vi: 'Cậu có từ điển không?' },

            dialogueGroup: 'jisho'
          },
          {
            ja: 'ううん、{持|も}ってない。',
            meaning: { en: "No, I don't.", vi: 'Không, tớ không có.' },

            dialogueGroup: 'jisho'
          },
          {
            ja: '{今|いま} {何|なに} してる？',
            meaning: { en: 'What are you doing now?', vi: 'Giờ cậu đang làm gì đấy?' },

            dialogueGroup: 'now'
          },
          {
            ja: 'テレビ {見|み}てる。',
            meaning: { en: "I'm watching TV.", vi: 'Tớ đang xem tivi.' },

            dialogueGroup: 'now'
          }
        ],
        highlights: ['てる', 'てない']
      },
      clozes: [
        {
          before: '{雨|あめ}、',
          answer: '{降|ふ}ってる',
          after: '。',
          distractors: ['{降|ふ}りてる', '{降|ふ}ってない', '{降|ふ}る'],
          meaning: { en: "It's raining. (casual)", vi: 'Trời đang mưa. (nói thân mật)' }
        },
        {
          before: '「{辞|じ}{書|しょ}、{持|も}ってる？」「ううん、',
          answer: '{持|も}ってない',
          after: '。」',
          distractors: ['{持|も}ってる', '{持|も}ちてない', '{持|も}ってないる'],
          meaning: {
            en: "Got a dictionary? - No, I don't. (casual)",
            vi: 'Có mang từ điển không? - Không, không có. (nói thân mật)'
          }
        },
        {
          before: '「{今|いま} {何|なに} してる？」「テレビ ',
          answer: '{見|み}てる',
          after: '。」',
          distractors: ['{見|み}る', '{見|み}ってる', '{見|み}てない'],
          meaning: {
            en: 'What are you doing now? - Watching TV. (casual)',
            vi: 'Đang làm gì đó? - Đang xem tivi. (nói thân mật)'
          }
        }
      ],
      highlights: ['てる', 'てない'],
      title: { en: 'Dropping い in V-ている', vi: 'Lược い trong V-ている' },
      explanation: {
        en: 'In casual speech the い in V-ている is often dropped: {持|も}っている → {持|も}ってる, {持|も}っていない → {持|も}ってない.',
        vi: 'Khi nói thân mật, い trong V-ている thường được lược: {持|も}っている → {持|も}ってる, {持|も}っていない → {持|も}ってない.'
      },

      examples: [
        {
          ja: '{雨|あめ}、{降|ふ}ってる。',
          meaning: { en: "It's raining.", vi: 'Trời đang mưa.' }
        },
        {
          ja: 'ミラーさんは {東|とう}{京|きょう}に {住|す}んでる。',
          meaning: { en: 'Mr. Miller lives in Tokyo.', vi: 'Anh Miller sống ở Tokyo.' }
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-lesson20-casual',
      title: { en: 'Talking with a friend', vi: 'Nói chuyện với bạn' },
      titleJa: '{友|とも}{達|だち}と {話|はな}す',

      lines: [
        {
          ja: '{田|た}{中|なか}くんは ミラーくんに 「{国|くに} {帰|かえ}るの？」 と {聞|き}きました。',
          meaning: {
            en: 'Tanaka asked Miller, "Are you going home?"',
            vi: 'Tanaka hỏi Miller: "Về nước à?"'
          }
        },
        {
          ja: 'ミラーさんは 「うん、{来|らい}{月|げつ} {帰|かえ}る。ビザ {要|い}らないよ」 と {答|こた}えました。',
          meaning: {
            en: 'Miller answered, "Yeah, I go back next month. I do not need a visa."',
            vi: 'Miller trả lời: "Ừ, tháng sau về. Không cần visa đâu."'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'When will Miller go home?', vi: 'Miller về khi nào?' },
          ja: 'ミラーさんは いつ {国|くに}へ {帰|かえ}りますか。',

          choices: [
            {
              id: 'a',
              label: { en: 'Next month', vi: 'Tháng sau' },
              ja: '{来|らい}{月|げつ}'
            },
            {
              id: 'b',
              label: { en: 'This week', vi: 'Tuần này' },
              ja: '{今|こん}{週|しゅう}'
            },
            {
              id: 'c',
              label: { en: 'Next year', vi: 'Năm sau' },
              ja: '{来|らい}{年|ねん}'
            },
            {
              id: 'd',
              label: { en: 'He is not going', vi: 'Không về' },
              ja: '{帰|かえ}りません'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'Does he need a visa?', vi: 'Anh ấy cần visa không?' },
          ja: 'ビザは {要|い}りますか。',

          choices: [
            { id: 'a', label: { en: 'No', vi: 'Không' }, ja: 'いいえ' },
            { id: 'b', label: { en: 'Yes', vi: 'Có' }, ja: 'はい' },
            {
              id: 'c',
              label: { en: 'Not said', vi: 'Không nói' },
              ja: '{書|か}いて ありません'
            },
            { id: 'd', label: { en: 'Maybe', vi: 'Có thể' }, ja: 'たぶん' }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Forms of address', vi: 'Cách xưng hô' },
      intro: {
        en: 'In a family, everyone calls each other the way the youngest member would, so parents also call their eldest children "big brother" and "big sister". In front of the children, a couple call each other "mom" and "dad", though first names are more and more common. At work and in shops, people call each other by title or role.',
        vi: 'Trong gia đình, mọi người gọi nhau theo cách xưng hô của người nhỏ tuổi nhất, nên bố mẹ cũng gọi con lớn là "anh", "chị". Trước mặt con, vợ chồng gọi nhau là "mẹ", "bố", nhưng ngày nay gọi bằng tên ngày càng phổ biến. Ở công ty và cửa hàng, người ta gọi nhau theo chức danh hoặc vai trò.'
      },
      includeInQuiz: false,
      items: [
        {
          word: 'お{兄|にい}ちゃん',
          partOfSpeech: 'noun',
          meaning: {
            en: 'big brother (what the whole family, parents too, calls the eldest son)',
            vi: 'anh (cả nhà, kể cả bố mẹ, gọi con trai lớn như vậy)'
          }
        },
        {
          word: 'お{姉|ねえ}ちゃん',
          partOfSpeech: 'noun',
          meaning: {
            en: 'big sister (what the whole family, parents too, calls the eldest daughter)',
            vi: 'chị (cả nhà, kể cả bố mẹ, gọi con gái lớn như vậy)'
          }
        },
        {
          word: 'お{母|かあ}さん',
          partOfSpeech: 'noun',
          meaning: {
            en: 'mom (how a husband calls his wife in front of the children)',
            vi: 'mẹ (chồng gọi vợ như vậy trước mặt con)'
          }
        },
        {
          word: 'ママ',
          partOfSpeech: 'noun',
          meaning: {
            en: 'mama (how a husband calls his wife in front of the children)',
            vi: 'mẹ, mama (chồng gọi vợ như vậy trước mặt con)'
          }
        },
        {
          word: 'お{父|とう}さん',
          partOfSpeech: 'noun',
          meaning: {
            en: 'dad (how a wife calls her husband in front of the children)',
            vi: 'bố (vợ gọi chồng như vậy trước mặt con)'
          }
        },
        {
          word: 'パパ',
          partOfSpeech: 'noun',
          meaning: {
            en: 'papa (how a wife calls her husband in front of the children)',
            vi: 'bố, papa (vợ gọi chồng như vậy trước mặt con)'
          }
        },
        {
          word: '{部|ぶ}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'department head (staff call their boss by title)',
            vi: 'trưởng phòng (cấp dưới gọi cấp trên bằng chức danh)'
          }
        },
        {
          word: 'お{客|きゃく}{様|さま}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'dear customer (how shop staff address a customer)',
            vi: 'quý khách (nhân viên bán hàng gọi khách)'
          }
        },
        {
          word: '{先|せん}{生|せい}',
          partOfSpeech: 'noun',
          meaning: {
            en: 'doctor (how a patient addresses a doctor)',
            vi: 'bác sĩ (bệnh nhân gọi bác sĩ như vậy)'
          }
        }
      ]
    }
  ]
};
