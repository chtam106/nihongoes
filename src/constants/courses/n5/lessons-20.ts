import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 20 (plain/casual forms, けど). */
export const n5Lesson20: Lesson<Bilingual> = {
  id: 'lesson-20',
  number: 20,
  title: {
    vi: 'Mai đi uống cà phê không?',
    en: 'Want to get coffee tomorrow?'
  },
  focus: {
    vi: 'Dùng thể thường khi nói thân mật với bạn thân và gia đình, bỏ trợ từ khi rõ nghĩa, và nối câu với けど.',
    en: 'Use the plain form to talk casually with close friends and family, drop particles when the meaning is clear, and join sentences with けど.'
  },
  vocab: [
    {
      word: '{要|い}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'cần (ビザが〜: cần visa)',
        en: 'to need (ビザが〜: need a visa)'
      }
    },
    {
      word: '{調|しら}べます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tra cứu, tìm hiểu, điều tra',
        en: 'to look up, to find out about, to investigate'
      }
    },
    {
      word: '{修|しゅう}{理|り}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sửa chữa (máy móc, xe, nhà, ...)',
        en: 'to repair (a machine, a car, a house, ...)'
      }
    },
    {
      word: '{僕|ぼく}',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'tôi, tớ (thân mật, nam giới)',
        en: 'I, me (casual, used by men)'
      }
    },
    {
      word: '{君|きみ}',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'cậu, em (thân mật, nam giới hay dùng với bạn hoặc người dưới)',
        en: 'you (casual, often used by men to friends or people below them)'
      }
    },
    {
      word: '〜{君|くん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'cậu ~, anh ~ (gắn sau tên nam giới ngang hàng hoặc nhỏ tuổi hơn, thân mật hơn 〜さん)',
        en: '(suffix added after the name of a boy or man your age or younger, more casual than 〜さん)'
      }
    },
    {
      word: 'うん',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'ừ (với bạn thân, người nhà, thân mật hơn ええ)',
        en: 'yeah, yes (with close friends and family, more casual than ええ)'
      }
    },
    {
      word: 'ううん',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'không (thân mật)',
        en: 'no (casual)'
      }
    },
    {
      word: 'サラリーマン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'salaryman - người làm công ăn lương (thường ở công ty)',
        en: 'salaried worker (usually at a company)'
      }
    },
    {
      word: '{言|こと}{葉|ば}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'từ ngữ, ngôn ngữ',
        en: 'word, language'
      }
    },
    {
      word: '{着|き}{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kimono',
        en: 'kimono'
      }
    },
    {
      word: 'ビザ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'visa',
        en: 'visa'
      }
    },
    {
      word: '{初|はじ}め',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phần đầu, lúc đầu (来月の〜: đầu tháng sau)',
        en: 'the beginning (来月の〜: the beginning of next month)'
      }
    },
    {
      word: '{終|お}わり',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phần cuối, lúc kết thúc (来月の〜: cuối tháng sau)',
        en: 'the end (来月の〜: the end of next month)'
      }
    },
    {
      word: 'こっち',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'phía này, đằng này (thân mật)',
        en: 'this way, over here (casual)'
      }
    },
    {
      word: 'そっち',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'phía đó, đằng đó (thân mật)',
        en: 'that way (toward you; casual)'
      }
    },
    {
      word: 'あっち',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'phía kia, đằng kia (thân mật)',
        en: 'over that way (away from both of us; casual)'
      }
    },
    {
      word: 'どっち',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'phía nào, cái nào trong hai cái (thân mật)',
        en: 'which way, which one of the two (casual)'
      }
    },
    {
      word: 'この{間|あいだ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hôm nọ, hôm trước',
        en: 'the other day'
      }
    },
    {
      word: 'みんなで',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'mọi người cùng nhau',
        en: 'all together'
      }
    },
    {
      word: '〜けど',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: {
        vi: 'nhưng mà (cách nói thân mật, nối hai ý trái ngược, hoặc để mở đầu câu rủ, câu hỏi)',
        en: 'but (casual; joins two contrasting ideas, or leads into an invitation or a question)'
      }
    },
    {
      word: 'いろいろ',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'noun',
      meaning: {
        vi: 'nhiều thứ, nhiều chuyện (đi với động từ, không thêm な)',
        en: 'many things, all sorts of things (used with a verb, without な)'
      }
    }
  ],
  phrases: [
    {
      word: '{国|くに}へ{帰|かえ}るの？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cậu về nước à?',
        en: 'Are you going back to your country?'
      }
    },
    {
      word: 'どうするの？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Cậu tính sao? / Cậu sẽ làm gì?',
        en: 'What are you going to do?'
      }
    },
    {
      word: 'どうしようかな。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Làm sao đây nhỉ? (tự hỏi khi đang phân vân)',
        en: 'What should I do...? (wondering to yourself)'
      }
    },
    {
      word: 'よかったら',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'nếu bạn thích thì (nói khi mời, rủ, cứ học cả cụm)',
        en: 'if you like (said when inviting someone; learn it as a set phrase)'
      }
    },
    {
      word: 'お{腹|なか}がいっぱいです。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi no rồi. (いっぱい ở đây là "đầy", nghĩa đen: bụng đầy)',
        en: 'I\'m full. (いっぱい here means "full"; literally: my stomach is full)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson20-trip',
      title: {
        vi: 'Cậu đang tra gì đấy?',
        en: 'What are you looking up?'
      },
      summary: {
        vi: 'Anh Tanaka hỏi anh Miller về chuyến đi nước ngoài sắp tới.',
        en: 'Mr. Tanaka asks Mr. Miller about his upcoming trip abroad.'
      },
      speakers: [
        {
          id: 'tanaka',
          name: '田中',
          gender: 'male'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'tanaka',
          ja: 'ミラー{君|くん}、{何|なに}{調|しら}べてるの？',
          meaning: {
            vi: 'Miller, cậu đang tra gì đấy?',
            en: 'Miller, what are you looking up?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{飛|ひ}{行|こう}{機|き}の{時|じ}{間|かん}。',
          meaning: {
            vi: 'Giờ bay.',
            en: 'Flight times.'
          }
        },
        {
          speakerId: 'tanaka',
          ja: '{国|くに}へ{帰|かえ}るの？',
          meaning: {
            vi: 'Cậu về nước à?',
            en: 'Are you going back to your country?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ううん、{帰|かえ}らない。{来|らい}{月|げつ}の{初|はじ}めに、{友|とも}{達|だち}と{韓|かん}{国|こく}へ{行|い}く。',
          meaning: {
            vi: 'Không, tớ không về. Đầu tháng sau tớ đi Hàn Quốc với bạn bè.',
            en: "No, I'm not. I'm going to South Korea with friends at the beginning of next month."
          }
        },
        {
          speakerId: 'tanaka',
          ja: 'いいね。ビザ{要|い}る？',
          meaning: {
            vi: 'Thích nhỉ. Có cần visa không?',
            en: 'Nice. Do you need a visa?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'ううん、{要|い}らない。',
          meaning: {
            vi: 'Không, không cần.',
            en: "No, I don't."
          }
        },
        {
          speakerId: 'tanaka',
          ja: '{言|こと}{葉|ば}は{大|だい}{丈|じょう}{夫|ぶ}？',
          meaning: {
            vi: 'Ngôn ngữ thì ổn chứ?',
            en: 'Will you be OK with the language?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{大|だい}{丈|じょう}{夫|ぶ}じゃないけど、{電|でん}{子|し}{辞|じ}{書|しょ}を{持|も}ってる。',
          meaning: {
            vi: 'Không ổn đâu, nhưng tớ có từ điển điện tử.',
            en: 'Not really, but I have an electronic dictionary.'
          }
        },
        {
          speakerId: 'tanaka',
          ja: '{僕|ぼく}もこの{間|あいだ}、{行|い}った。{韓|かん}{国|こく}の{本|ほん}{持|も}ってるけど、{読|よ}む？',
          meaning: {
            vi: 'Hôm nọ tớ cũng đi. Tớ có sách về Hàn Quốc, cậu đọc không?',
            en: 'I went there the other day too. I have a book about South Korea. Do you want to read it?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'うん、{読|よ}む。ありがとう。',
          meaning: {
            vi: 'Ừ, tớ đọc. Cảm ơn cậu.',
            en: 'Yeah, I do. Thanks.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson20-sukiyaki',
      title: {
        vi: 'Thứ bảy rảnh không?',
        en: 'Are you free on Saturday?'
      },
      summary: {
        vi: 'Chị Sato rủ chị Kim đến nhà ăn sukiyaki cùng mọi người.',
        en: 'Ms. Sato invites Ms. Kim over to eat sukiyaki with everyone.'
      },
      speakers: [
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        },
        {
          id: 'kim',
          name: 'キム',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'キムさん、{土|ど}{曜|よう}{日|び}、{暇|ひま}？',
          meaning: {
            vi: 'Kim, thứ bảy rảnh không?',
            en: 'Kim, are you free on Saturday?'
          }
        },
        {
          speakerId: 'kim',
          ja: '{土|ど}{曜|よう}{日|び}？うん、{暇|ひま}だよ。',
          meaning: {
            vi: 'Thứ bảy à? Ừ, rảnh.',
            en: "Saturday? Yeah, I'm free."
          }
        },
        {
          speakerId: 'sato',
          ja: '{家|うち}でみんなですき{焼|や}き{食|た}べるけど、よかったら、{来|こ}ない？',
          meaning: {
            vi: 'Mọi người sẽ cùng ăn sukiyaki ở nhà tớ, nếu thích thì cậu đến nhé?',
            en: "We're all having sukiyaki at my house. If you like, why don't you come?"
          }
        },
        {
          speakerId: 'kim',
          ja: 'いいね。{行|い}く。{何|なに}か{要|い}る？',
          meaning: {
            vi: 'Hay quá. Tớ đi. Có cần gì không?',
            en: "Sounds good. I'll come. Do you need anything?"
          }
        },
        {
          speakerId: 'sato',
          ja: '{肉|にく}と{野|や}{菜|さい}はあるけど、{飲|の}み{物|もの}がない。',
          meaning: {
            vi: 'Thịt với rau thì có, nhưng không có đồ uống.',
            en: "We have meat and vegetables, but there's nothing to drink."
          }
        },
        {
          speakerId: 'kim',
          ja: '{飲|の}み{物|もの}？どうしようかな。……じゃ、ワイン{持|も}って{行|い}くよ。',
          meaning: {
            vi: 'Đồ uống à? Làm sao đây nhỉ. ... Vậy tớ mang rượu vang đến nhé.',
            en: "Drinks? What should I do... OK, I'll bring some wine."
          }
        },
        {
          speakerId: 'sato',
          ja: 'ありがとう。',
          meaning: {
            vi: 'Cảm ơn cậu.',
            en: 'Thanks.'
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
          ja: 'あした{友|とも}{達|だち}に{会|あ}う。',
          meaning: {
            vi: 'Ngày mai tớ gặp một người bạn. (nói thân mật)',
            en: "I'm meeting a friend tomorrow. (casual)"
          }
        }
      ],
      clozes: [
        {
          before: '{僕|ぼく}はサラリーマン',
          answer: 'だ',
          after: '。',
          distractors: ['です', 'な', 'だった'],
          meaning: {
            vi: 'Tôi là người làm công ăn lương. (nói thân mật)',
            en: "I'm a salaried worker. (casual)"
          }
        },
        {
          before: '「その{本|ほん}、おもしろい？」「ううん、あまり',
          answer: 'おもしろくない',
          after: '。」',
          distractors: ['おもしろくないだ', 'おもしろいじゃない', 'おもしろい'],
          meaning: {
            vi: 'Quyển sách đó có hay không? - Không, không hay lắm. (nói thân mật)',
            en: "Is that book interesting? - No, it's not very interesting. (casual)"
          }
        }
      ],
      title: {
        vi: 'Thể thường: khi nào dùng, cách đổi',
        en: 'The plain form: when to use it, how to make it'
      },
      explanation: {
        vi: 'Dùng khi nói chuyện thân mật với gia đình, bạn thân, đồng nghiệp thân. Với người mới gặp, người lớn tuổi hơn hay người chưa thân thì vẫn dùng thể lịch sự (です, ます), vì nói thân mật với họ là thất lễ.\nNói thân mật là kết thúc câu bằng thể thường, tức dạng không có です, ます. Nghĩa của câu không đổi. [Xem cách chia từng loại từ sang thể thường ở đây](/guides/verb-forms#plain).\nCác mẫu đã học thì chỉ đổi phần cuối câu:\n- 〜ても いいです → 〜ても いい\n- 〜ては いけません → 〜ては いけない\n- 〜なければ なりません → 〜なければ ならない\n- 〜ことが できます → 〜ことが できる\n- 〜たことが ありません → 〜たことが ない\nLưu ý: khi viết, thư từ thường dùng thể lịch sự, còn bài luận, báo cáo, nhật ký dùng thể thường.',
        en: "Use this for casual talk with family, close friends and coworkers you are close to. With people you have just met, people older than you or people you don't know well, keep using the polite form (です, ます), because casual speech would be rude to them.\nCasual speech means ending your sentences in the plain form, the form without です or ます. The meaning stays the same. [See how each word class changes to the plain form here](/guides/verb-forms#plain).\nPatterns you have already learned only change the end of the sentence:\n- 〜ても いいです → 〜ても いい\n- 〜ては いけません → 〜ては いけない\n- 〜なければ なりません → 〜なければ ならない\n- 〜ことが できます → 〜ことが できる\n- 〜たことが ありません → 〜たことが ない\nNote: in writing, letters usually use the polite form, while essays, reports and diaries use the plain form."
      },
      examples: [
        {
          ja: 'あした{友|とも}{達|だち}に{会|あ}う。',
          meaning: {
            vi: 'Ngày mai tôi gặp một người bạn.',
            en: "I'm meeting a friend tomorrow."
          }
        },
        {
          ja: 'きのうの{映|えい}{画|が}はおもしろかった。',
          meaning: {
            vi: 'Bộ phim hôm qua hay.',
            en: "Yesterday's movie was interesting."
          }
        },
        {
          ja: '{僕|ぼく}はサラリーマンだ。',
          meaning: {
            vi: 'Tôi là người làm công ăn lương.',
            en: "I'm a salaried worker."
          }
        }
      ],
      parts: [
        {
          pattern: 'Plain form ＋ ？ (casual question)',
          flashcardSentences: [
            {
              ja: 'あした{暇|ひま}？',
              meaning: {
                vi: 'Mai rảnh không? (nói thân mật)',
                en: 'Are you free tomorrow? (casual)'
              }
            },
            {
              ja: 'あした{来|く}る？',
              meaning: {
                vi: 'Mai cậu có đến không? (nói thân mật)',
                en: 'Are you coming tomorrow? (casual)'
              }
            },
            {
              ja: 'その{本|ほん}、おもしろい？',
              meaning: {
                vi: 'Quyển sách đó có hay không? (nói thân mật)',
                en: 'Is that book interesting? (casual)'
              }
            },
            {
              ja: 'うん、{暇|ひま}だよ。',
              meaning: {
                vi: 'Ừ, rảnh. (trả lời câu "Mai rảnh không?", nói thân mật)',
                en: 'Yeah, I\'m free. (answer to "Are you free tomorrow?", casual)'
              }
            },
            {
              ja: 'うん、{行|い}く。',
              meaning: {
                vi: 'Ừ, tớ sẽ đến. (trả lời câu "Mai cậu có đến không?", nói thân mật)',
                en: 'Yeah, I\'ll be there. (answer to "Are you coming tomorrow?", casual)'
              }
            },
            {
              ja: 'ううん、あまりおもしろくない。',
              meaning: {
                vi: 'Không, không hay lắm. (trả lời câu "Quyển sách đó có hay không?", nói thân mật)',
                en: 'No, it\'s not very interesting. (answer to "Is that book interesting?", casual)'
              }
            },
            {
              ja: 'きのうどこか{行|い}った？',
              meaning: {
                vi: 'Hôm qua cậu có đi đâu không? (nói thân mật)',
                en: 'Did you go anywhere yesterday? (casual)'
              }
            },
            {
              ja: 'ううん、どこも{行|い}かなかった。',
              meaning: {
                vi: 'Không, tớ không đi đâu cả. (trả lời câu "Hôm qua cậu có đi đâu không?", nói thân mật)',
                en: 'No, I didn\'t go anywhere. (answer to "Did you go anywhere yesterday?", casual)'
              }
            }
          ],
          clozes: [
            {
              before: '「{今|こん}{晩|ばん}、{暇|ひま}？」「うん、',
              answer: '{暇|ひま}だ',
              after: 'よ。」',
              distractors: ['{暇|ひま}い', '{暇|ひま}な', '{暇|ひま}だった'],
              meaning: {
                vi: 'Tối nay rảnh không? - Ừ, rảnh. (nói thân mật)',
                en: "Are you free tonight? - Yeah, I'm free. (casual)"
              }
            }
          ],
          title: {
            vi: 'Hỏi và trả lời',
            en: 'Asking and answering'
          },
          explanation: {
            vi: 'Cách hỏi và trả lời khi nói thân mật.\n- Hỏi: nói bằng thể thường, không thêm か, chỉ lên giọng ở cuối câu.\n- Trả lời: うん (ừ) hoặc ううん (không), rồi nói bằng thể thường.\nVới danh từ và tính từ な, だ ở cuối câu giữ hay bỏ tùy loại câu:\n- Câu hỏi: bỏ だ. Nói {暇|ひま}？, không nói {暇|ひま}だ？\n- Câu kể, không phải để đáp câu hỏi: giữ だ, như サラリーマンだ.\n- Câu đáp ngắn: không dừng ở だ, vì nghe cứng. Thêm よ sau だ (うん、{暇|ひま}だよ) hoặc bỏ だ (うん、{暇|ひま}).',
            en: 'How to ask and answer in casual speech.\n- Asking: use the plain form with no か, and just let your voice rise at the end.\n- Answering: うん (yeah) or ううん (no), then the plain form.\nWith nouns and な-adjectives, whether the だ at the end stays or goes depends on the kind of sentence:\n- A question: drop だ. Say {暇|ひま}？, not {暇|ひま}だ？\n- A statement that is not answering a question: keep だ, as in サラリーマンだ.\n- A short answer: do not stop at だ, which sounds stiff. Add よ after だ (うん、{暇|ひま}だよ) or drop だ (うん、{暇|ひま}).'
          },
          examples: [],
          answers: {
            examples: [
              {
                ja: '{今|こん}{晩|ばん}、{暇|ひま}？',
                meaning: {
                  vi: 'Tối nay rảnh không?',
                  en: 'Are you free tonight?'
                },

                dialogueGroup: 'qa-20-1-1',
                speaker: {
                  name: 'ケン',
                  gender: 'male'
                }
              },
              {
                ja: 'うん、{暇|ひま}だよ。',
                meaning: {
                  vi: 'Ừ, rảnh.',
                  en: "Yeah, I'm free."
                },

                dialogueGroup: 'qa-20-1-1',
                speaker: {
                  name: 'ユキ',
                  gender: 'female'
                }
              },
              {
                ja: 'その{本|ほん}、おもしろい？',
                meaning: {
                  vi: 'Quyển sách đó có hay không?',
                  en: 'Is that book interesting?'
                },

                dialogueGroup: 'qa-20-1-2',
                speaker: {
                  name: 'マイ',
                  gender: 'female'
                }
              },
              {
                ja: 'ううん、あまりおもしろくない。',
                meaning: {
                  vi: 'Không, không hay lắm.',
                  en: "No, it's not very interesting."
                },
                dialogueGroup: 'qa-20-1-2',
                speaker: {
                  name: 'ケン',
                  gender: 'male'
                }
              }
            ]
          }
        },
        {
          pattern: 'V-ない？ / Plain form ＋ の？ / V-て (casual)',
          reference: true,
          flashcardSentences: [
            {
              ja: 'いっしょに{帰|かえ}らない？',
              meaning: {
                vi: 'Mình cùng về không? (rủ, nói thân mật)',
                en: 'Want to go home together? (casual invitation)'
              }
            }
          ],
          title: {
            vi: 'Rủ, hỏi có の, nhờ',
            en: 'Inviting, の questions, asking a favor'
          },
          explanation: {
            vi: 'Ba cách nói hay dùng khi nói thân mật.\n- Rủ cùng làm: động từ thể ない, lên giọng ở cuối câu. Đây là [〜ませんか](n5-6: V ませんか) nói thân mật: {食|た}べませんか → {食|た}べない？\nChỉ khi là việc người nói và người nghe có thể làm cùng nhau, như いっしょに {帰|かえ}らない？ (mình cùng về không?), câu mới là lời rủ. Nói về việc của riêng người nghe, hay một cảm giác, thì chỉ là câu hỏi: この {漢|かん}{字|じ}、わからない？ (chữ Hán này cậu không hiểu à?), {寒|さむ}くない？ (không lạnh à?).\n- Hỏi kết thúc bằng の: thêm の sau thể thường và lên giọng, giống "... à?". Dùng khi vừa thấy hay vừa nghe điều gì đó và muốn người kia nói rõ. Câu không có の chỉ là hỏi bình thường để biết câu trả lời.\nVí dụ: muốn biết kế hoạch của bạn mình thì hỏi {国|くに}へ {帰|かえ}る？ (cậu có về nước không?). Thấy bạn mình đang xếp hành lý thì hỏi {国|くに}へ {帰|かえ}るの？\nVới danh từ và tính từ な thì thêm な trước の: {暇|ひま}なの？, {学|がく}{生|せい}なの？\n- Nhờ: lấy [〜て ください](n5-14: V-て ください) rồi bỏ ください, chỉ còn thể て: ちょっと {手|て}{伝|つだ}って (giúp tớ một chút).\nLưu ý: dạng lịch sự của câu hỏi có の là [〜んですか](n4-26: Plain form ＋ んです), sẽ học sau.',
            en: "Three things often said in casual speech.\n- Inviting: a verb in the ない form, with a rising intonation at the end. It is the casual version of [〜ませんか](n5-6: V ませんか): {食|た}べませんか → {食|た}べない？\nIt is only an invitation when it is something the speaker and the listener can do together, as in いっしょに {帰|かえ}らない？ (want to go home together?). When it is about something only the listener does, or about a feeling, it is just a question: この {漢|かん}{字|じ}、わからない？ (don't you understand this kanji?), {寒|さむ}くない？ (aren't you cold?).\n- Questions ending in の: add の after the plain form and let your voice rise at the end, like \"So you're ...?\". Use it when you have just seen or heard something and want the other person to explain. Without の, it is an ordinary question that only asks for the answer.\nExample: to find out a friend's plans, ask {国|くに}へ {帰|かえ}る？ (are you going back to your country?). When you see your friend packing, ask {国|くに}へ {帰|かえ}るの？\nWith nouns and な-adjectives, add な before の: {暇|ひま}なの？, {学|がく}{生|せい}なの？\n- Asking a favor: take [〜て ください](n5-14: V-て ください), drop ください and keep just the て form: ちょっと {手|て}{伝|つだ}って (give me a hand).\nNote: the polite version of the question with の is [〜んですか](n4-26: Plain form ＋ んです), which comes later."
          },
          examples: [],
          answers: {
            examples: [
              {
                ja: 'いっしょに{帰|かえ}らない？',
                meaning: {
                  vi: 'Mình cùng về không?',
                  en: 'Want to go home together?'
                },
                dialogueGroup: 'qa-20-1-3',
                speaker: {
                  name: 'ケン',
                  gender: 'male'
                }
              },
              {
                ja: 'うん、いいよ。',
                meaning: {
                  vi: 'Ừ, được.',
                  en: 'Sure.'
                },
                dialogueGroup: 'qa-20-1-3',
                speaker: {
                  name: 'ユキ',
                  gender: 'female'
                }
              },
              {
                ja: '{国|くに}へ{帰|かえ}るの？',
                meaning: {
                  vi: 'Cậu về nước à? (hỏi khi thấy bạn mình đang xếp hành lý)',
                  en: "So you're going back to your country? (seeing a friend packing)"
                },
                dialogueGroup: 'qa-20-1-4',
                speaker: {
                  name: 'トム',
                  gender: 'male'
                }
              },
              {
                ja: 'うん、あした{帰|かえ}る。',
                meaning: {
                  vi: 'Ừ, mai tớ về.',
                  en: "Yeah, I'm going tomorrow."
                },
                dialogueGroup: 'qa-20-1-4',
                speaker: {
                  name: 'リン',
                  gender: 'female'
                }
              }
            ]
          }
        }
      ]
    },
    {
      pattern: 'Particle omission',
      flashcardSentences: [
        {
          ja: 'お{茶|ちゃ}{飲|の}む？',
          meaning: {
            vi: 'Uống trà không? (nói thân mật)',
            en: 'Want some tea? (casual)'
          }
        },
        {
          ja: '{近|ちか}くにコンビニある？',
          meaning: {
            vi: 'Gần đây có cửa hàng tiện lợi không? (nói thân mật)',
            en: 'Is there a convenience store near here? (casual)'
          }
        }
      ],
      clozes: [
        {
          before: 'この{間|あいだ}、{田|た}{中|なか}さん',
          answer: 'に',
          after: '{電|でん}{話|わ}した？',
          distractors: ['を', 'が', 'で'],
          meaning: {
            vi: 'Hôm nọ cậu có gọi điện cho anh Tanaka không? (nói thân mật)',
            en: 'Did you call Mr. Tanaka the other day? (casual)'
          }
        },
        {
          before: '{昼|ひる}ごはん、どこ',
          answer: 'で',
          after: '{食|た}べる？',
          distractors: ['に', 'を', 'へ'],
          meaning: {
            vi: 'Bữa trưa ăn ở đâu? (nói thân mật)',
            en: 'Where are you going to eat lunch? (casual)'
          }
        },
        {
          before: '{銀|ぎん}{行|こう}、{何|なん}{時|じ}',
          answer: 'まで',
          after: '？',
          distractors: ['から', 'に', 'を'],
          meaning: {
            vi: 'Ngân hàng mở đến mấy giờ? (nói thân mật)',
            en: 'What time is the bank open until? (casual)'
          }
        }
      ],
      explanation: {
        vi: 'Khi nói thân mật với bạn bè, người nhà, người Nhật hay bỏ bớt trợ từ cho câu gọn.\n- Thường bỏ khi nghĩa vẫn rõ: は, が, を, へ.\n- Phải giữ, vì bỏ đi câu sẽ không rõ nghĩa: で, に (trừ に chỉ nơi đến, bỏ được như へ), から, まで, と.\nLưu ý: trong các câu ví dụ bên dưới, trợ từ bị gạch đỏ là trợ từ được bỏ, trợ từ màu xanh lá là trợ từ phải giữ.',
        en: 'In casual speech with friends and family, Japanese speakers often drop some particles to keep sentences short.\n- Often dropped when the meaning is still clear: は, が, を, へ.\n- Must stay, because the sentence is unclear without them: で, に (except に for a destination, which can be dropped like へ), から, まで, と.\nNote: in the examples below, a particle crossed out in red is dropped, and a green particle must stay.'
      },
      examples: [
        {
          ja: 'お{茶|ちゃ}{飲|の}む？',
          display: 'お{茶|ちゃ}〔を〕{飲|の}む？',
          meaning: {
            vi: 'Uống trà không?',
            en: 'Want some tea?'
          }
        },
        {
          ja: 'どっち{行|い}く？',
          display: 'どっち〔へ〕{行|い}く？',
          meaning: {
            vi: 'Đi phía nào?',
            en: 'Which way are you going?'
          }
        },
        {
          ja: 'あした{京|きょう}{都|と}{行|い}かない？',
          display: 'あした{京|きょう}{都|と}〔へ〕{行|い}かない？',
          meaning: {
            vi: 'Mai đi Kyoto không?',
            en: 'Want to go to Kyoto tomorrow?'
          }
        },
        {
          ja: '{近|ちか}くにコンビニある？',
          display: '{近|ちか}く《に》コンビニ〔が〕ある？',
          meaning: {
            vi: 'Gần đây có cửa hàng tiện lợi không?',
            en: 'Is there a convenience store near here?'
          }
        },
        {
          ja: 'このりんご、おいしいね。',
          display: 'このりんご〔は〕、おいしいね。',
          meaning: {
            vi: 'Táo này ngon nhỉ.',
            en: "This apple is good, isn't it?"
          }
        },
        {
          ja: 'この{間|あいだ}、{田|た}{中|なか}さんに{電|でん}{話|わ}した？',
          display: 'この{間|あいだ}、{田|た}{中|なか}さん《に》{電|でん}{話|わ}した？',
          meaning: {
            vi: 'Hôm nọ cậu có gọi điện cho anh Tanaka không?',
            en: 'Did you call Mr. Tanaka the other day?'
          }
        }
      ]
    },
    {
      pattern: 'Plain form ＋ けど',
      flashcardSentences: [
        {
          ja: 'この{部屋|へや}は{狭|せま}いけど、{明|あか}るい。',
          meaning: {
            vi: 'Phòng này chật nhưng sáng sủa. (nói thân mật)',
            en: "This room is small, but it's bright. (casual)"
          }
        }
      ],
      clozes: [
        {
          before: 'ちょっと{辛|から}い',
          answer: 'けど',
          after: '、おいしい。',
          distractors: ['から', 'だけど', 'と'],
          meaning: {
            vi: 'Hơi cay nhưng ngon. (nói thân mật)',
            en: "It's a little spicy, but it's good. (casual)"
          }
        },
        {
          before: '{時|じ}{間|かん}は',
          answer: 'ない',
          after: 'けど、{行|い}きたい。',
          distractors: ['ないだ', 'あらない', 'ありない'],
          meaning: {
            vi: 'Không có thời gian nhưng tôi muốn đi. (nói thân mật)',
            en: "I don't have time, but I want to go. (casual)"
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}',
          answer: 'だけど',
          after: '、{仕|し}{事|ごと}がある。',
          distractors: ['けど', 'なけど', 'から'],
          meaning: {
            vi: 'Chủ nhật mà tôi vẫn có việc phải làm. (nói thân mật)',
            en: "It's Sunday, but I have work. (casual)"
          }
        }
      ],
      title: {
        vi: 'Nhưng (thân mật)',
        en: 'But (casual)'
      },
      explanation: {
        vi: 'けど nối hai ý trái nhau, giống [が](n5-8: A が、 B) trong 〜ですが khi nói lịch sự. Đặt sau thể thường.\n- Động từ, tính từ い: thêm けど ({高|たか}いけど).\n- Tính từ な, danh từ: giữ だ ({便|べん}{利|り}だけど, {日|にち}{曜|よう}{日|び}だけど).\nけど còn dùng để nói trước một điều rồi mới rủ, hỏi hay nhờ. Lúc đó không dịch là "nhưng", giống が trong [すみませんが](n5-14: すみませんが).\n[から](n5-9: 〜から、〜) (vì) khi nói thân mật cũng đặt sau thể thường như vậy: {忙|いそが}しいから, {暇|ひま}だから.',
        en: 'けど joins two contrasting ideas, like [が](n5-8: A が、 B) in 〜ですが in polite speech. It goes after the plain form.\n- Verbs and い-adjectives: add けど ({高|たか}いけど).\n- な-adjectives and nouns: keep だ ({便|べん}{利|り}だけど, {日|にち}{曜|よう}{日|び}だけど).\nけど is also used to say something first before you invite, ask a question or ask a favor. In that case it does not mean "but", just like が in [すみませんが](n5-14: すみませんが).\nIn casual speech, [から](n5-9: 〜から、〜) (because) also goes after the plain form in the same way: {忙|いそが}しいから, {暇|ひま}だから.'
      },

      examples: [
        {
          ja: 'ちょっと{辛|から}いけど、おいしい。',
          meaning: {
            vi: 'Hơi cay nhưng ngon.',
            en: "It's a little spicy, but it's good."
          }
        },
        {
          ja: '{忙|いそが}しいけど、{楽|たの}しい。',
          meaning: {
            vi: 'Bận nhưng vui.',
            en: "I'm busy, but it's fun."
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}だけど、{仕|し}{事|ごと}がある。',
          meaning: {
            vi: 'Chủ nhật mà tôi vẫn có việc phải làm.',
            en: "It's Sunday, but I have work."
          }
        },
        {
          ja: '{映|えい}{画|が}のチケットあるけど、いっしょに{行|い}かない？',
          display: '{映|えい}{画|が}のチケット〔が〕あるけど、いっしょに{行|い}かない？',
          meaning: {
            vi: 'Tớ có vé xem phim, đi cùng không?',
            en: 'I have movie tickets. Want to go together?'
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
            vi: 'Cậu có từ điển không? (nói thân mật)',
            en: 'Do you have a dictionary? (casual)'
          }
        },
        {
          ja: 'うん、{持|も}ってる。',
          meaning: {
            vi: 'Ừ, có. (trả lời câu "Cậu có từ điển không?", nói thân mật)',
            en: 'Yeah, I do. (answer to "Do you have a dictionary?", casual)'
          }
        },
        {
          ja: 'ううん、{持|も}ってない。',
          meaning: {
            vi: 'Không, tớ không có. (trả lời câu "Cậu có từ điển không?", nói thân mật)',
            en: 'No, I don\'t. (answer to "Do you have a dictionary?", casual)'
          }
        },
        {
          ja: '{今|いま}、{何|なに}してる？',
          meaning: {
            vi: 'Giờ cậu đang làm gì đấy? (nói thân mật)',
            en: 'What are you doing now? (casual)'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{辞|じ}{書|しょ}、{持|も}ってる？',
            meaning: {
              vi: 'Cậu có từ điển không?',
              en: 'Do you have a dictionary?'
            },

            dialogueGroup: 'jisho',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: 'ううん、{持|も}ってない。',
            meaning: {
              vi: 'Không, tớ không có.',
              en: "No, I don't."
            },

            dialogueGroup: 'jisho',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: '{今|いま}、{何|なに}してる？',
            meaning: {
              vi: 'Giờ cậu đang làm gì đấy?',
              en: 'What are you doing now?'
            },

            dialogueGroup: 'now',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'テレビ{見|み}てる。',
            meaning: {
              vi: 'Tớ đang xem tivi.',
              en: "I'm watching TV."
            },

            dialogueGroup: 'now',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      },
      clozes: [
        {
          before: '{雨|あめ}、',
          answer: '{降|ふ}ってる',
          after: '。',
          distractors: ['{降|ふ}りてる', '{降|ふ}ってない', '{降|ふ}る'],
          meaning: {
            vi: 'Trời đang mưa. (nói thân mật)',
            en: "It's raining. (casual)"
          }
        },
        {
          before: '「{辞|じ}{書|しょ}、{持|も}ってる？」「ううん、',
          answer: '{持|も}ってない',
          after: '。」',
          distractors: ['{持|も}ってる', '{持|も}ちてない', '{持|も}ってないる'],
          meaning: {
            vi: 'Cậu có từ điển không? - Không, tớ không có. (nói thân mật)',
            en: "Do you have a dictionary? - No, I don't. (casual)"
          }
        },
        {
          before: '「{今|いま}、{何|なに}してる？」「テレビ',
          answer: '{見|み}てる',
          after: '。」',
          distractors: ['{見|み}る', '{見|み}ってる', '{見|み}てない'],
          meaning: {
            vi: 'Giờ cậu đang làm gì đấy? - Tớ đang xem tivi. (nói thân mật)',
            en: "What are you doing now? - I'm watching TV. (casual)"
          }
        }
      ],
      title: {
        vi: 'Bỏ い trong V-ている',
        en: 'Dropping い in V-ている'
      },
      explanation: {
        vi: 'V-ている là thể thường của [V-て います](n5-14: V-て います) (đang làm gì, hoặc đang ở trạng thái nào). Khi nói thân mật, い thường được bỏ, nghĩa không đổi ({持|も}っている → {持|も}ってる, {持|も}っていない → {持|も}ってない, {持|も}っていた → {持|も}ってた).',
        en: 'V-ている is the plain form of [V-て います](n5-14: V-て います) (doing something now, or being in some state). In casual speech, い is usually dropped, and the meaning stays the same ({持|も}っている → {持|も}ってる, {持|も}っていない → {持|も}ってない, {持|も}っていた → {持|も}ってた).'
      },

      examples: [
        {
          ja: '{雨|あめ}、{降|ふ}ってる。',
          meaning: {
            vi: 'Trời đang mưa.',
            en: "It's raining."
          }
        },
        {
          ja: 'ミラーさんは{東|とう}{京|きょう}に{住|す}んでる。',
          meaning: {
            vi: 'Anh Miller sống ở Tokyo.',
            en: 'Mr. Miller lives in Tokyo.'
          }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: {
        vi: 'Cách xưng hô',
        en: 'How people address each other'
      },
      intro: {
        vi: 'Trong gia đình, mọi người gọi nhau theo cách xưng hô của người nhỏ tuổi nhất, nên bố mẹ cũng gọi con lớn là "anh", "chị". Trước mặt con, vợ chồng gọi nhau là "mẹ", "bố", nhưng ngày nay gọi bằng tên ngày càng phổ biến. Ở công ty và cửa hàng, người ta gọi nhau theo chức danh hoặc vai trò.',
        en: 'In a Japanese family, people call each other what the youngest member would call them, so parents also call their older children "big brother" or "big sister". In front of the children, a husband and wife call each other "mom" and "dad", though using first names is becoming more and more common. At work and in shops, people address each other by job title or role.'
      },
      includeInQuiz: false,
      items: [
        {
          word: 'お{兄|にい}ちゃん',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'anh (cả nhà, kể cả bố mẹ, gọi con trai lớn như vậy)',
            en: 'big brother (what the whole family, even the parents, calls the older son)'
          }
        },
        {
          word: 'お{姉|ねえ}ちゃん',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'chị (cả nhà, kể cả bố mẹ, gọi con gái lớn như vậy)',
            en: 'big sister (what the whole family, even the parents, calls the older daughter)'
          }
        },
        {
          word: 'お{母|かあ}さん',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'mẹ (chồng gọi vợ như vậy trước mặt con)',
            en: 'mom (what a husband calls his wife in front of the children)'
          }
        },
        {
          word: 'ママ',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'mẹ, mama (chồng gọi vợ như vậy trước mặt con)',
            en: 'mama (what a husband calls his wife in front of the children)'
          }
        },
        {
          word: 'お{父|とう}さん',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'bố (vợ gọi chồng như vậy trước mặt con)',
            en: 'dad (what a wife calls her husband in front of the children)'
          }
        },
        {
          word: 'パパ',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'bố, papa (vợ gọi chồng như vậy trước mặt con)',
            en: 'papa (what a wife calls her husband in front of the children)'
          }
        },
        {
          word: '{部|ぶ}{長|ちょう}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'trưởng phòng (cấp dưới gọi cấp trên bằng chức danh)',
            en: 'department manager (staff call their boss by job title)'
          }
        },
        {
          word: 'お{客|きゃく}{様|さま}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'quý khách (nhân viên bán hàng gọi khách)',
            en: "sir, ma'am (what shop staff call a customer)"
          }
        },
        {
          word: '{先|せん}{生|せい}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'bác sĩ (bệnh nhân gọi bác sĩ như vậy)',
            en: 'doctor (what a patient calls a doctor)'
          }
        }
      ]
    }
  ]
};
