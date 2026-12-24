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
    en: 'Use plain verb and adjective forms with close friends and family, drop particles when clear, and link with けど.',
    vi: 'Dùng thể thường khi nói thân mật với bạn thân và gia đình, lược trợ từ khi rõ nghĩa, và nối câu với けど.'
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
      meaning: {
        en: 'to fix, to correct (something broken, a mistake)',
        vi: 'sửa (đồ hỏng, lỗi sai)'
      }
    },
    {
      word: '{修|しゅう}{理|り}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to repair (a machine, a car, a house)', vi: 'sửa chữa (máy móc, xe, nhà)' }
    },
    {
      word: '{電|でん}{話|わ}します',
      partOfSpeech: 'verb',
      meaning: { en: 'to telephone, to call', vi: 'gọi điện' }
    },
    {
      word: '{僕|ぼく}',
      partOfSpeech: 'pronoun',
      meaning: { en: 'I (informal, used by men)', vi: 'tôi, tớ (thân mật, nam giới)' }
    },
    {
      word: '{君|きみ}',
      partOfSpeech: 'pronoun',
      meaning: {
        en: 'you (informal, often used by men)',
        vi: 'cậu, em (thân mật, nam giới hay dùng với bạn hoặc người dưới)'
      }
    },
    {
      word: '～{君|くん}',
      partOfSpeech: 'suffix',
      meaning: {
        en: "(after a boy's or man's name, more casual than ～さん)",
        vi: 'cậu ~, anh ~ (gắn sau tên con trai, thân mật hơn ～さん)'
      }
    },
    {
      word: 'うん',
      partOfSpeech: 'interjection',
      meaning: { en: 'yes (informal)', vi: 'ừ (thân mật)' }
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
      meaning: { en: 'the end', vi: 'phần cuối, lúc cuối' }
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
      meaning: {
        en: 'which way, which one of the two (informal)',
        vi: 'phía nào, cái nào trong hai cái (thân mật)'
      }
    },
    {
      word: 'この{間|あいだ}',
      partOfSpeech: 'noun',
      meaning: { en: 'the other day', vi: 'hôm nọ, hôm trước' }
    },
    {
      word: 'みんなで',
      partOfSpeech: 'adverb',
      meaning: { en: 'all together', vi: 'mọi người cùng nhau' }
    },
    {
      word: '～けど',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      meaning: {
        en: 'but, though (informal, joins contrasting clauses)',
        vi: 'nhưng mà (cách nói thân mật, nối hai ý trái ngược)'
      }
    },
    {
      word: 'いろいろ',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: { vi: 'noun' },
      meaning: { en: 'various, various things', vi: 'nhiều thứ, đủ loại' }
    }
  ],
  phrases: [
    {
      word: '{国|くに}へ {帰|かえ}るの？',
      partOfSpeech: 'expression',
      meaning: { en: 'Are you going back to your country?', vi: 'Cậu về nước à?' }
    },
    {
      word: 'どうするの？',
      partOfSpeech: 'expression',
      meaning: { en: 'What will you do?', vi: 'Cậu tính sao? / Cậu sẽ làm gì?' }
    },
    {
      word: 'どうしようかな。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'What shall I do? (asking yourself while undecided)',
        vi: 'Làm sao nhỉ? (tự hỏi khi đang phân vân)'
      }
    },
    {
      word: 'よかったら',
      partOfSpeech: 'expression',
      meaning: { en: 'if you like', vi: 'nếu bạn thích thì (nói khi mời, rủ, cứ học cả cụm)' }
    },
    {
      word: 'お{腹|なか}が いっぱい です。',
      partOfSpeech: 'expression',
      meaning: {
        en: 'I am full.',
        vi: 'Tôi no rồi. (いっぱい ở đây là "đầy", nghĩa đen: bụng đầy)'
      }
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
          ja: 'ミラーくん、{夏|なつ}{休|やす}みは {国|くに}へ {帰|かえ}るの？',
          meaning: {
            en: 'Miller, are you going back home for the summer holidays?',
            vi: 'Miller, nghỉ hè cậu về nước à?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ううん、{帰|かえ}らない。{友|とも}{達|だち}と {韓|かん}{国|こく}へ {行|い}く。',
          meaning: {
            en: 'No, I am not. I am going to South Korea with a friend.',
            vi: 'Không, tớ không về. Tớ đi Hàn Quốc với bạn bè.'
          }
        },
        {
          speakerId: 'tanaka',
          ja: 'いいね。ビザ {要|い}る？',
          meaning: { en: 'Nice. Do you need a visa?', vi: 'Thích nhỉ. Có cần visa không?' }
        },
        {
          speakerId: 'miller',
          ja: 'ううん。ビザは {要|い}らないけど、パスポートは {要|い}る。',
          meaning: {
            en: 'No. I do not need a visa, but I need a passport.',
            vi: 'Không. Không cần visa nhưng cần hộ chiếu.'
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
          ja: 'うん。この {店|みせ}、{安|やす}いけど、いつも おいしいよ。',
          meaning: {
            en: 'Yeah. This place is cheap, but it is always good.',
            vi: 'Ừ. Quán này rẻ mà lúc nào cũng ngon.'
          }
        },
        {
          speakerId: 'kim',
          ja: 'ああ、もう お{腹|なか}が いっぱい。',
          meaning: { en: 'Ah, I am full now.', vi: 'A, tớ no rồi.' }
        },
        {
          speakerId: 'sato',
          ja: 'よかったら、アイスクリーム {食|た}べない？',
          meaning: {
            en: 'If you like, shall we have some ice cream?',
            vi: 'Nếu cậu thích thì mình ăn kem nhé?'
          }
        },
        {
          speakerId: 'kim',
          ja: 'アイスクリーム？どうしようかな。……うん、{食|た}べる。',
          meaning: {
            en: 'Ice cream? What shall I do? ... Yeah, I will have some.',
            vi: 'Kem à? Làm sao nhỉ. ... Ừ, tớ ăn.'
          }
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
      title: { en: 'Casual speech with plain forms', vi: 'Nói thân mật bằng thể thường' },

      formTables: [
        {
          title: { en: 'Verbs', vi: 'Động từ' },
          summary: {
            en: 'Affirmative: the dictionary form. Negative: the ない form. Past: the た form. Past negative: change ない to なかった. Watch あります: its negative is just ない, not あらない.',
            vi: 'Khẳng định dùng thể nguyên dạng, phủ định dùng thể ない, quá khứ dùng thể た. Quá khứ phủ định thì đổi ない thành なかった. Riêng あります có phủ định là ない, không nói あらない.'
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
            en: 'Drop です. For the negative change the final い to くない, for the past to かった, for the past negative to くなかった. いい becomes よくない, よかった, よくなかった. ～たい and {欲|ほ}しい change the same way.',
            vi: 'Bỏ です. Phủ định thì đổi い cuối thành くない, quá khứ thành かった, quá khứ phủ định thành くなかった. Riêng いい đổi thành よくない, よかった, よくなかった. ～たい và {欲|ほ}しい cũng đổi như vậy.'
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
        en: 'Plain forms are the forms with no です or ます. Speaking casually means ending sentences with them. Use them with family, close friends and close coworkers. With people you have just met, older people or people you are not close to, use polite forms: plain forms sound rude to them. In writing, letters usually use polite forms, while essays, reports and diaries use plain forms.',
        vi: 'Thể thường là dạng không có です, ます. Nói thân mật là kết thúc câu bằng thể thường. Dùng với gia đình, bạn thân, đồng nghiệp thân. Với người mới gặp, người lớn tuổi hơn hay người chưa thân thì dùng thể lịch sự (です, ます), vì nói thân mật với họ là thất lễ. Khi viết, thư từ thường dùng thể lịch sự, còn bài luận, báo cáo, nhật ký dùng thể thường.'
      },
      examples: [
        {
          ja: 'あした {友|とも}{達|だち}に {会|あ}う。',
          meaning: { en: 'I am meeting a friend tomorrow.', vi: 'Ngày mai tôi gặp một người bạn.' }
        },
        {
          ja: 'きのうの {映|えい}{画|が}は おもしろかった。',
          meaning: { en: 'The movie yesterday was interesting.', vi: 'Bộ phim hôm qua hay.' }
        },
        {
          ja: '{僕|ぼく}は サラリーマンだ。',
          meaning: { en: "I'm a salaried worker.", vi: 'Tôi là người làm công ăn lương.' }
        }
      ],
      answers: {
        explanation: {
          en: 'A casual question has no か: just raise your voice at the end. With nouns and な-adjectives, drop だ as well ({暇|ひま}？).\nAnswer with うん (yes) or ううん (no) and the plain form. With nouns and な-adjectives a bare だ sounds blunt, so drop it or add よ (うん、{暇|ひま}だよ).\nThe ない form of a verb with a rising voice is usually an invitation to do something together, like ～ませんか in polite speech ({食|た}べない？: want to eat?). Only things you can do together work as invitations. わからない？ (you do not understand?), いない？ (is he not there?) or an adjective like {寒|さむ}くない？ (are you not cold?) is just a question.\nTo ask about something you have just seen or heard, or to ask for an explanation, end the plain form with の and raise your voice ({国|くに}へ {帰|かえ}るの？, どうするの？). With nouns and な-adjectives, add な before の ({暇|ひま}なの？, {学|がく}{生|せい}なの？). It is the casual form of ～んですか, which comes in Lesson 26.',
          vi: 'Hỏi thân mật thì không thêm か, chỉ lên giọng ở cuối câu. Với danh từ và tính từ な thì bỏ luôn だ ({暇|ひま}？).\nTrả lời bằng うん (ừ) hoặc ううん (không) kèm thể thường. Với danh từ và tính từ な, nói だ trơn nghe cứng, nên thường bỏ だ hoặc thêm よ (うん、{暇|ひま}だよ).\nĐộng từ thể ない lên giọng ở cuối câu thường là lời rủ cùng làm ({食|た}べない？: ăn không?). Khi nói lịch sự thì dùng ～ませんか. Chỉ việc nào hai người có thể cùng làm thì câu mới là lời rủ. Còn わからない？ (không hiểu à?), いない？ (không có ở đó à?) hay tính từ như {寒|さむ}くない？ (không lạnh à?) thì chỉ là câu hỏi.\nKhi hỏi về điều mình vừa thấy hay vừa nghe, hoặc muốn người kia giải thích, thêm の sau thể thường và lên giọng ở cuối câu ({国|くに}へ {帰|かえ}るの？, どうするの？). Với danh từ và tính từ な thì thêm な trước の ({暇|ひま}なの？, {学|がく}{生|せい}なの？). Đây là cách nói thân mật của ～んですか, bài 26 sẽ học kỹ.'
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
            vi: 'Ở đó có kéo không? (nói thân mật)'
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
            vi: 'Mai đi Kyoto không? (rủ, nói thân mật)'
          }
        },
        {
          before: 'そこに はさみ ',
          answer: 'ある',
          after: '？',
          distractors: ['いる', 'あった', 'あります'],
          meaning: {
            en: 'Are there scissors there? (casual)',
            vi: 'Ở đó có kéo không? (nói thân mật)'
          }
        }
      ],
      highlights: ['omit'],
      title: { en: 'Dropping particles', vi: 'Lược trợ từ' },
      explanation: {
        en: 'In casual speech, は、が、を and へ are often dropped when the meaning is clear. Keep で、に、から、まで and と: without them the sentence is unclear. In the examples, a particle crossed out in red is dropped and a green one is kept.',
        vi: 'Khi nói thân mật, các trợ từ は、が、を、へ thường được bỏ nếu nghĩa vẫn rõ. Các trợ từ で、に、から、まで、と thì giữ lại, vì bỏ đi câu sẽ không rõ nghĩa. Trong các câu ví dụ, trợ từ bị gạch đỏ là trợ từ được bỏ, trợ từ màu xanh lá là trợ từ phải giữ.'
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
            vi: 'Mai đi Kyoto không?'
          }
        },
        {
          ja: 'そこに はさみ ある？',
          display: 'そこ《に》 はさみ〔が〕 ある？',
          meaning: {
            en: 'Are there any scissors there?',
            vi: 'Ở đó có kéo không?'
          }
        },
        {
          ja: 'この {間|あいだ}、{田|た}{中|なか}さんに {電|でん}{話|わ}した？',
          display: 'この {間|あいだ}、{田|た}{中|なか}さん《に》 {電|でん}{話|わ}した？',
          meaning: {
            en: 'Did you call Mr. Tanaka the other day?',
            vi: 'Hôm nọ cậu có gọi điện cho anh Tanaka không?'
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
      title: { en: '"But" in casual speech (けど)', vi: 'Nhưng, khi nói thân mật (けど)' },
      explanation: {
        en: 'けど joins two contrasting parts, like the が of ～ですが in polite speech (Lesson 8). Put it after the plain form.\n- Verbs and い-adjectives: add けど ({高|たか}いけど).\n- な-adjectives and nouns: keep だ ({便|べん}{利|り}だけど, {日|にち}{曜|よう}{日|び}だけど).',
        vi: 'けど nối hai ý trái nhau, giống が trong ～ですが khi nói lịch sự (bài 8). Đặt sau thể thường.\n- Động từ, tính từ い: thêm けど ({高|たか}いけど).\n- Tính từ な, danh từ: giữ だ ({便|べん}{利|り}だけど, {日|にち}{曜|よう}{日|び}だけど).'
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
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}だけど、{仕|し}{事|ごと}が ある。',
          meaning: {
            en: 'It is Sunday, but I have work.',
            vi: 'Chủ nhật nhưng tôi vẫn có việc phải làm.'
          }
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
        en: 'V-ている is the plain form of V-て います. In casual speech its い is often dropped: {持|も}っている → {持|も}ってる, {持|も}っていない → {持|も}ってない, {持|も}っていた → {持|も}ってた.',
        vi: 'V-ている là thể thường của V-て います. Khi nói thân mật, い thường được lược: {持|も}っている → {持|も}ってる, {持|も}っていない → {持|も}ってない, {持|も}っていた → {持|も}ってた.'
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
      title: { en: "Miller's diary", vi: 'Nhật ký của Miller' },
      titleJa: 'ミラーくんの {日|にっ}{記|き}',
      lines: [
        {
          ja: 'きのう {田|た}{中|なか}くんと ラーメンを {食|た}べた。',
          meaning: {
            en: 'Yesterday I ate ramen with Tanaka.',
            vi: 'Hôm qua tôi đã ăn mì ramen với Tanaka.'
          }
        },
        {
          ja: 'ちょっと {辛|から}かったけど、おいしかった。',
          meaning: { en: 'It was a bit spicy, but it was delicious.', vi: 'Hơi cay nhưng ngon.' }
        },
        {
          ja: '{田|た}{中|なか}くんは {来|らい}{月|げつ} アメリカへ {行|い}く。',
          meaning: { en: 'Tanaka is going to America next month.', vi: 'Tháng sau Tanaka đi Mỹ.' }
        },
        {
          ja: '{今|いま} アメリカの {物|ぶっ}{価|か}は {高|たか}い。お{金|かね}が たくさん {要|い}る。',
          meaning: {
            en: 'Prices are high in America now. He needs a lot of money.',
            vi: 'Bây giờ giá cả ở Mỹ cao. Cần nhiều tiền.'
          }
        },
        {
          ja: '{僕|ぼく}は {仕|し}{事|ごと}が {忙|いそが}しいから、どこも {行|い}かない。',
          meaning: {
            en: 'I am busy with work, so I am not going anywhere.',
            vi: 'Tôi bận việc nên không đi đâu cả.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { en: 'How was the ramen?', vi: 'Mì ramen thế nào?' },
          ja: 'ラーメンは どうでしたか。',
          choices: [
            {
              id: 'a',
              label: { en: 'It was a bit sweet, but delicious', vi: 'Hơi ngọt nhưng ngon' },
              ja: 'ちょっと {甘|あま}かったけど、おいしかった'
            },
            {
              id: 'b',
              label: { en: 'It was a bit spicy, but delicious', vi: 'Hơi cay nhưng ngon' },
              ja: 'ちょっと {辛|から}かったけど、おいしかった'
            },
            {
              id: 'c',
              label: { en: 'It was not spicy', vi: 'Không cay' },
              ja: '{辛|から}くなかった'
            },
            {
              id: 'd',
              label: { en: 'It was not delicious', vi: 'Không ngon' },
              ja: 'おいしくなかった'
            }
          ],
          correctId: 'b'
        },
        {
          id: 'q2',
          question: { en: 'Who is going to America?', vi: 'Ai đi Mỹ?' },
          ja: 'だれが アメリカへ {行|い}きますか。',
          choices: [
            { id: 'a', label: { en: 'Tanaka', vi: 'Tanaka' }, ja: '{田|た}{中|なか}くん' },
            { id: 'b', label: { en: 'Miller', vi: 'Miller' }, ja: 'ミラーくん' },
            {
              id: 'c',
              label: { en: 'Tanaka and Miller', vi: 'Tanaka và Miller' },
              ja: '{田|た}{中|なか}くんと ミラーくん'
            },
            { id: 'd', label: { en: 'Nobody', vi: 'Không ai cả' }, ja: 'だれも {行|い}きません' }
          ],
          correctId: 'a'
        },
        {
          id: 'q3',
          question: { en: 'Why is Miller not going anywhere?', vi: 'Vì sao Miller không đi đâu?' },
          ja: 'ミラーくんは どうして どこも {行|い}きませんか。',
          choices: [
            {
              id: 'a',
              label: { en: 'Because he has no money', vi: 'Vì không có tiền' },
              ja: 'お{金|かね}が ないから'
            },
            {
              id: 'b',
              label: { en: 'Because he does not have a visa', vi: 'Vì không có visa' },
              ja: 'ビザが ないから'
            },
            {
              id: 'c',
              label: { en: 'Because he is busy with work', vi: 'Vì bận việc' },
              ja: '{仕|し}{事|ごと}が {忙|いそが}しいから'
            },
            {
              id: 'd',
              label: { en: 'Because he is ill', vi: 'Vì bị ốm' },
              ja: '{病|びょう}{気|き}だから'
            }
          ],
          correctId: 'c'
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
