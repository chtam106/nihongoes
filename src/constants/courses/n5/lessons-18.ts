import type { Bilingual } from '@/i18n/bilingual.ts';
import { routes } from '@/constants/routes.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 18 (dictionary form, できる, hobbies, 前に). */
export const n5Lesson18: Lesson<Bilingual> = {
  id: 'lesson-18',
  number: 18,
  title: {
    vi: 'Bạn có biết bơi không?',
    en: 'Can you swim?'
  },
  focus: {
    vi: 'Dùng thể nguyên dạng, nói khả năng với 〜ことができます, nói về sở thích, và nói "trước khi".',
    en: 'Use the dictionary form, say what you can do with 〜ことができます, talk about hobbies, and say "before".'
  },
  vocab: [
    {
      word: 'できます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'có thể, biết (làm gì) (日本語が〜: biết tiếng Nhật)',
        en: 'can, to be able to (日本語が〜: can speak Japanese)'
      }
    },
    {
      word: '{洗|あら}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'rửa, giặt (手を〜: rửa tay)',
        en: "to wash (手を〜: wash one's hands)"
      }
    },
    {
      word: '{弾|ひ}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chơi, đánh (đàn) (ピアノを〜: chơi đàn piano)',
        en: 'to play (a piano, a guitar, ...) (ピアノを〜: play the piano)'
      }
    },
    {
      word: '{歌|うた}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'hát (歌を〜: hát một bài hát)',
        en: 'to sing (歌を〜: sing a song)'
      }
    },
    {
      word: '{集|あつ}めます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sưu tầm, thu thập (切手を〜: sưu tầm tem)',
        en: 'to collect, to gather (切手を〜: collect stamps)'
      }
    },
    {
      word: '{捨|す}てます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'vứt, bỏ (rác, đồ cũ, ...)',
        en: 'to throw away (trash, old things, ...)'
      }
    },
    {
      word: '{換|か}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đổi (tiền) (円に〜: đổi sang yên)',
        en: 'to exchange (money) (円に〜: change into yen)'
      }
    },
    {
      word: '{運|うん}{転|てん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'lái (xe)',
        en: 'to drive'
      }
    },
    {
      word: '{予|よ}{約|やく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đặt trước (ホテルを〜: đặt khách sạn)',
        en: 'to reserve, to book (ホテルを〜: book a hotel)'
      }
    },
    {
      word: 'ピアノ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đàn piano',
        en: 'piano'
      }
    },
    {
      word: '〜メートル',
      partOfSpeech: 'suffix',
      meaning: {
        vi: '~ mét (１００メートル: 100 mét)',
        en: '~ meters (１００メートル: 100 meters)'
      }
    },
    {
      word: '{現|げん}{金|きん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tiền mặt',
        en: 'cash'
      }
    },
    {
      word: '{趣|しゅ}{味|み}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sở thích, thú vui',
        en: 'hobby'
      }
    },
    {
      word: '{日|にっ}{記|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhật ký',
        en: 'diary'
      }
    },
    {
      word: 'お{祈|いの}り',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc cầu nguyện (〜を します: cầu nguyện)',
        en: 'prayer (〜を します: to pray)'
      }
    },
    {
      word: '{課|か}{長|ちょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tổ trưởng',
        en: 'section chief'
      }
    },
    {
      word: '{部|ぶ}{長|ちょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trưởng phòng',
        en: 'department manager'
      }
    },
    {
      word: '{社|しゃ}{長|ちょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giám đốc công ty',
        en: 'company president'
      }
    },
    {
      word: '{動|どう}{物|ぶつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'động vật',
        en: 'animal'
      }
    },
    {
      word: '{馬|うま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngựa',
        en: 'horse'
      }
    },
    {
      word: 'インターネット',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'Internet',
        en: 'Internet'
      }
    },
    {
      word: '{特|とく}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'đặc biệt là',
        en: 'especially'
      }
    },
    {
      word: 'なかなか',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'khó mà, mãi mà không (đi với động từ phủ định)',
        en: 'not easily, not for a long time (used with a negative verb)'
      }
    },
    {
      word: 'ぜひ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'nhất định (dùng khi muốn, nhờ hoặc mời)',
        en: 'by all means, definitely (used with a wish, a request or an invitation)'
      }
    }
  ],
  phrases: [
    {
      word: 'へえ',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'Thế á! (biểu thị sự ngạc nhiên)',
        en: 'Oh, wow! (shows surprise)'
      }
    },
    {
      word: 'それは{面|おも}{白|しろ}いですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Chuyện đó thú vị thật nhỉ.',
        en: "That's interesting, isn't it?"
      }
    },
    {
      word: '{本|ほん}{当|とう}ですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Thật không ạ?',
        en: 'Really?'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson18-hobby',
      title: {
        vi: 'Sưu tầm tem',
        en: 'Collecting stamps'
      },
      summary: {
        vi: 'Anh Alex kể với anh Yamada về sở thích sưu tầm tem của mình.',
        en: 'Alex tells Mr. Yamada about his hobby of collecting stamps.'
      },
      speakers: [
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        },
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: 'アレックスさん、{週|しゅう}{末|まつ}はいつも{何|なに}をしますか？',
          meaning: {
            vi: 'Anh Alex, cuối tuần anh thường làm gì?',
            en: 'Alex, what do you usually do on weekends?'
          }
        },
        {
          speakerId: 'alex',
          ja: '{家|うち}で{切|きっ}{手|て}を{見|み}ます。{私|わたし}の{趣|しゅ}{味|み}は{切|きっ}{手|て}を{集|あつ}めることです。',
          meaning: {
            vi: 'Tôi ở nhà xem tem. Sở thích của tôi là sưu tầm tem.',
            en: 'I look at my stamps at home. My hobby is collecting stamps.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'へえ、それは{面|おも}{白|しろ}いですね。どんな{切|きっ}{手|て}がありますか？',
          meaning: {
            vi: 'Thế á! Thú vị thật nhỉ. Anh có những con tem nào?',
            en: "Oh, wow! That's interesting. What kind of stamps do you have?"
          }
        },
        {
          speakerId: 'alex',
          ja: '{動|どう}{物|ぶつ}の{切|きっ}{手|て}がたくさんあります。{特|とく}に{猫|ねこ}の{切|きっ}{手|て}が{好|す}きです。{３|さん}{年|ねん}{前|まえ}に、{友|とも}{達|だち}にもらいました。',
          meaning: {
            vi: 'Tôi có nhiều tem động vật. Tôi đặc biệt thích con tem hình mèo. Một người bạn tặng tôi cách đây 3 năm.',
            en: 'I have a lot of animal stamps. I especially like the cat stamp. A friend gave it to me three years ago.'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{古|ふる}い{切|きっ}{手|て}もありますか？',
          meaning: {
            vi: 'Anh có cả tem cổ không?',
            en: 'Do you have old stamps too?'
          }
        },
        {
          speakerId: 'alex',
          ja: 'いいえ。{古|ふる}い{切|きっ}{手|て}はなかなか{買|か}うことができません。',
          meaning: {
            vi: 'Không. Tem cổ thì khó mà mua được.',
            en: 'No. Old stamps are hard to buy.'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{駅|えき}の{近|ちか}くに{古|ふる}い{切|きっ}{手|て}の{店|みせ}がありますよ。カードで{払|はら}うことができませんから、{現|げん}{金|きん}を{持|も}って{行|い}ってください。',
          meaning: {
            vi: 'Gần ga có cửa hàng bán tem cổ đấy. Ở đó không trả bằng thẻ được nên anh mang tiền mặt đi nhé.',
            en: "There's a shop near the station that sells old stamps. You can't pay by card there, so please take cash with you."
          }
        },
        {
          speakerId: 'alex',
          ja: '{本|ほん}{当|とう}ですか？じゃ、{週|しゅう}{末|まつ}にぜひ{行|い}きたいです。',
          meaning: {
            vi: 'Thật không ạ? Vậy cuối tuần tôi rất muốn đến đó.',
            en: "Really? Then I'd love to go there this weekend."
          }
        }
      ]
    },
    {
      id: 'conv-lesson18-ability',
      title: {
        vi: 'Anh biết lái xe không?',
        en: 'Can you drive?'
      },
      summary: {
        vi: 'Lin và anh Miller nói chuyện về việc lái xe ở Nhật.',
        en: 'Lin and Mr. Miller talk about driving in Japan.'
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'ミラーさんは{運|うん}{転|てん}ができますか？',
          meaning: {
            vi: 'Anh Miller biết lái xe không?',
            en: 'Can you drive, Mr. Miller?'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい、できます。アメリカでよく{運|うん}{転|てん}しました。でも、{日|に}{本|ほん}では{運|うん}{転|てん}しません。{車|くるま}がありませんから。',
          meaning: {
            vi: 'Có, tôi biết lái. Ở Mỹ tôi hay lái. Nhưng ở Nhật tôi không lái, vì tôi không có xe.',
            en: "Yes, I can. I often drove in the US. But I don't drive in Japan, because I don't have a car."
          }
        },
        {
          speakerId: 'lin',
          ja: '{車|くるま}を{借|か}りることができますよ。',
          meaning: {
            vi: 'Anh có thể thuê xe đấy.',
            en: 'You can rent a car, you know.'
          }
        },
        {
          speakerId: 'miller',
          ja: '{本|ほん}{当|とう}ですか？じゃ、{週|しゅう}{末|まつ}に{車|くるま}を{借|か}りて、{海|うみ}へ{行|い}きたいです。',
          meaning: {
            vi: 'Thật không ạ? Vậy cuối tuần tôi muốn thuê xe đi biển.',
            en: 'Really? Then I want to rent a car this weekend and go to the sea.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson18-diary',
      title: {
        vi: 'Trước khi đi ngủ',
        en: 'Before going to bed'
      },
      summary: {
        vi: 'Chị Kim hỏi chị Sato về sở thích và thói quen buổi tối.',
        en: 'Ms. Kim asks Ms. Sato about her hobby and her evening routine.'
      },
      speakers: [
        {
          id: 'kim',
          name: 'キム',
          gender: 'female'
        },
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'kim',
          ja: '{佐|さ}{藤|とう}さんの{趣|しゅ}{味|み}は{何|なん}ですか？',
          meaning: {
            vi: 'Chị Sato, sở thích của chị là gì?',
            en: 'Ms. Sato, what is your hobby?'
          }
        },
        {
          speakerId: 'sato',
          ja: '{音|おん}{楽|がく}です。ピアノを{少|すこ}し{弾|ひ}くことができます。',
          meaning: {
            vi: 'Là âm nhạc. Tôi chơi được piano một chút.',
            en: 'Music. I can play the piano a little.'
          }
        },
        {
          speakerId: 'kim',
          ja: 'すごいですね。{毎|まい}{日|にち}、{弾|ひ}きますか？',
          meaning: {
            vi: 'Giỏi thật. Ngày nào chị cũng chơi à?',
            en: "That's great. Do you play every day?"
          }
        },
        {
          speakerId: 'sato',
          ja: 'はい、{晩|ばん}ごはんの{前|まえ}に、{３０分|さんじゅっぷん}ぐらい{弾|ひ}きます。',
          meaning: {
            vi: 'Vâng, trước bữa tối tôi chơi khoảng 30 phút.',
            en: 'Yes, I play for about 30 minutes before dinner.'
          }
        },
        {
          speakerId: 'kim',
          ja: 'じゃ、{寝|ね}る{前|まえ}に{何|なに}をしますか？',
          meaning: {
            vi: 'Thế trước khi ngủ chị làm gì?',
            en: 'Then what do you do before going to bed?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'いつも{日|にっ}{記|き}を{書|か}きます。{日|にっ}{記|き}を{書|か}いてから、{寝|ね}ます。',
          meaning: {
            vi: 'Tôi luôn viết nhật ký. Viết nhật ký xong tôi mới ngủ.',
            en: 'I always write in my diary. I go to bed after writing in it.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V (dictionary form)',
      flashcardSentences: [
        {
          ja: '{毎|まい}{晩|ばん}、{日|にっ}{記|き}を{書|か}く。',
          meaning: {
            vi: 'Mỗi tối tôi viết nhật ký. (nói thân mật)',
            en: 'I write in my diary every night. (casual)'
          }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を',
          answer: '{読|よ}む',
          after: '。',
          distractors: ['{読|よ}みる', '{読|よ}る', '{読|よ}ぬ'],
          meaning: {
            vi: 'Mỗi sáng tôi đọc báo. (nói thân mật)',
            en: 'I read the newspaper every morning. (casual)'
          }
        },
        {
          before: 'あした{京|きょう}{都|と}へ',
          answer: '{行|い}く',
          after: '。',
          distractors: ['{行|い}きる', '{行|い}る', '{行|い}つ'],
          meaning: {
            vi: 'Ngày mai tôi đi Kyoto. (nói thân mật)',
            en: "I'm going to Kyoto tomorrow. (casual)"
          }
        },
        {
          before: '{毎|まい}{晩|ばん}{１１|じゅういち}{時|じ}に',
          answer: '{寝|ね}る',
          after: '。',
          distractors: ['{寝|ね}む', '{寝|ね}く', '{寝|ね}ます'],
          meaning: {
            vi: 'Mỗi tối tôi đi ngủ lúc 11 giờ. (nói thân mật)',
            en: 'I go to bed at 11 every night. (casual)'
          }
        }
      ],
      explanation: {
        vi: 'Thể nguyên dạng là dạng gốc của động từ, không có ます, cũng là dạng dùng để tra từ điển ({読|よ}みます → {読|よ}む). Bài này dùng nó vào hai việc.\n- Nói thân mật với bạn bè, người nhà: dùng thể này thay cho ます. Nghĩa của câu không đổi, chỉ bớt trang trọng.\n- Ghép vào các mẫu của bài này: [ことが できます](n5-18: N が できます / V-ことが できます), [{趣|しゅ}{味|み}は 〜ことです](n5-18: {私|わたし}の {趣|しゅ}{味|み}は N / V-こと です) và [{前|まえ}に](n5-18: V / N の / time {前|まえ}に).',
        en: 'The dictionary form is the basic form of a verb, without ます, and also the form you look up in a dictionary ({読|よ}みます → {読|よ}む). This lesson uses it in two ways.\n- Casual speech with friends and family: use this form instead of ます. The meaning stays the same. It just sounds less formal.\n- Building the patterns of this lesson: [ことが できます](n5-18: N が できます / V-ことが できます), [{趣|しゅ}{味|み}は 〜ことです](n5-18: {私|わたし}の {趣|しゅ}{味|み}は N / V-こと です) and [{前|まえ}に](n5-18: V / N の / time {前|まえ}に).'
      },

      link: {
        href: `${routes.guides.verbForms}#dictionary`,
        label: {
          vi: 'Xem cách đổi từ thể ます sang thể nguyên dạng',
          en: 'See how to change the ます form to the dictionary form'
        }
      },
      examples: [
        {
          ja: '{私|わたし}は{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}みます。',
          meaning: {
            vi: 'Mỗi sáng tôi đọc báo.',
            en: 'I read the newspaper every morning.'
          }
        },
        {
          ja: '{毎|まい}{朝|あさ}、{新|しん}{聞|ぶん}を{読|よ}む。',
          meaning: {
            vi: 'Mỗi sáng tôi đọc báo. (nói thân mật)',
            en: 'I read the newspaper every morning. (casual)'
          }
        }
      ]
    },
    {
      pattern: 'N が できます / V-ことが できます',
      flashcardSentences: [
        {
          ja: '{私|わたし}はピアノを{弾|ひ}くことができます。',
          meaning: {
            vi: 'Tôi biết chơi piano.',
            en: 'I can play the piano.'
          }
        },
        {
          ja: 'ミラーさんは{日|に}{本|ほん}{語|ご}ができます。',
          meaning: {
            vi: 'Anh Miller biết tiếng Nhật.',
            en: 'Mr. Miller can speak Japanese.'
          }
        }
      ],

      clozes: [
        {
          before: 'ミラーさんは{漢|かん}{字|じ}を{読|よ}む',
          answer: 'こと',
          after: 'ができます。',
          distractors: ['の', 'もの', 'が'],
          meaning: {
            vi: 'Anh Miller đọc được chữ Hán.',
            en: 'Mr. Miller can read kanji.'
          }
        },
        {
          before: 'カードで',
          answer: '{払|はら}う',
          after: 'ことができますか？',
          distractors: ['{払|はら}い', '{払|はら}って', '{払|はら}わ'],
          meaning: {
            vi: 'Tôi trả bằng thẻ được không?',
            en: 'Can I pay by card?'
          }
        },
        {
          before: '{運|うん}{転|てん}',
          answer: 'が',
          after: 'できますか？',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Anh/Chị có biết lái xe không?',
            en: 'Can you drive?'
          }
        }
      ],
      title: {
        vi: 'Nói khả năng',
        en: 'Saying what you can do'
      },
      explanation: {
        vi: 'できます nghĩa là biết làm, hoặc làm được vì hoàn cảnh cho phép.\n- Danh từ (ngôn ngữ, môn thể thao, kỹ năng): N が できます. Động từ dạng danh từ + します thì bỏ します là ra danh từ: {運|うん}{転|てん}します → {運|うん}{転|てん}が できます.\n- Động từ: thể nguyên dạng + ことが できます. こと nghĩa là "việc", đặt sau động từ để biến nó thành danh từ ({読|よ}む こと: việc đọc), vì が phải đứng sau danh từ. Tân ngữ của động từ vẫn giữ を ({漢|かん}{字|じ}を {読|よ}む ことが できます).',
        en: 'できます means that you know how to do something, or that you can do it because the situation allows it.\n- Noun (a language, a sport, a skill): N が できます. For verbs made of a noun + します, drop します to get the noun: {運|うん}{転|てん}します → {運|うん}{転|てん}が できます.\n- Verb: dictionary form + ことが できます. こと goes after a verb to turn it into a noun, like "-ing" in English ({読|よ}む こと: reading), because が must follow a noun. The object of the verb keeps を ({漢|かん}{字|じ}を {読|よ}む ことが できます).'
      },

      examples: [
        {
          ja: 'ミラーさんは{漢|かん}{字|じ}を{読|よ}むことができます。',
          meaning: {
            vi: 'Anh Miller đọc được chữ Hán.',
            en: 'Mr. Miller can read kanji.'
          }
        },
        {
          ja: '{雪|ゆき}がたくさん{降|ふ}りましたから、{今年|ことし}はスキーができます。',
          meaning: {
            vi: 'Tuyết rơi nhiều nên năm nay trượt tuyết được.',
            en: 'It snowed a lot, so we can ski this year.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời ngắn: はい、できます (có, được) hoặc いいえ、できません (không, không được). Nhân viên từ chối khách thì xin lỗi rồi gợi ý cách khác.',
          en: "Short answers: はい、できます (yes, I can / yes, you can) or いいえ、できません (no, I can't / no, you can't). When staff have to say no to a customer, they apologize and then suggest another way."
        },
        examples: [
          {
            ja: '{泳|およ}ぐことができますか？',
            meaning: {
              vi: 'Bạn có biết bơi không?',
              en: 'Can you swim?'
            },

            dialogueGroup: 'qa-18-2-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'はい、{１００|ひゃく}メートルぐらい{泳|およ}ぐことができます。',
            meaning: {
              vi: 'Có, tôi bơi được khoảng 100 mét.',
              en: 'Yes, I can swim about 100 meters.'
            },
            dialogueGroup: 'qa-18-2-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          },
          {
            ja: 'カードで{払|はら}うことができますか？',
            meaning: {
              vi: 'Tôi trả bằng thẻ được không?',
              en: 'Can I pay by card?'
            },

            dialogueGroup: 'qa-18-2-2',
            speaker: {
              name: 'ワット',
              gender: 'male'
            }
          },
          {
            ja: 'すみません。{現|げん}{金|きん}で{払|はら}ってください。',
            meaning: {
              vi: 'Xin lỗi, anh vui lòng trả bằng tiền mặt.',
              en: "I'm sorry. Please pay in cash."
            },

            dialogueGroup: 'qa-18-2-2',
            speaker: {
              name: '店員',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: '{私|わたし}の {趣|しゅ}{味|み}は N / V-こと です',
      flashcardSentences: [
        {
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{写|しゃ}{真|しん}を{撮|と}ることです。',
          meaning: {
            vi: 'Sở thích của tôi là chụp ảnh.',
            en: 'My hobby is taking photos.'
          }
        },
        {
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}です。',
          meaning: {
            vi: 'Sở thích của tôi là âm nhạc.',
            en: 'My hobby is music.'
          }
        }
      ],

      clozes: [
        {
          before: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}を{聞|き}く',
          answer: 'こと',
          after: 'です。',
          distractors: ['もの', 'が', 'を'],
          meaning: {
            vi: 'Sở thích của tôi là nghe nhạc.',
            en: 'My hobby is listening to music.'
          }
        },
        {
          before: '{趣|しゅ}{味|み}は{古|ふる}い{時計|とけい}を',
          answer: '{集|あつ}める',
          after: 'ことです。',
          distractors: ['{集|あつ}めます', '{集|あつ}めて', '{集|あつ}めり'],
          meaning: {
            vi: 'Sở thích của tôi là sưu tầm đồng hồ cổ.',
            en: 'My hobby is collecting old clocks.'
          }
        },
        {
          before: '{私|わたし}の{趣|しゅ}{味|み}はピアノを',
          answer: '{弾|ひ}くことです',
          after: '。',
          distractors: ['{弾|ひ}くです', '{弾|ひ}きます', '{弾|ひ}くことができます'],
          meaning: {
            vi: 'Sở thích của tôi là chơi piano.',
            en: 'My hobby is playing the piano.'
          }
        }
      ],
      title: {
        vi: 'Nói về sở thích',
        en: 'Talking about hobbies'
      },
      explanation: {
        vi: '{私|わたし}の {趣|しゅ}{味|み}は N です nói sở thích bằng danh từ ({音|おん}{楽|がく}). Nói cụ thể hơn thì dùng thể nguyên dạng + こと ({音|おん}{楽|がく}を {聞|き}く こと: việc nghe nhạc), vì động từ không đứng ngay trước です được, phải thêm こと để thành danh từ.',
        en: '{私|わたし}の {趣|しゅ}{味|み}は N です states a hobby with a noun ({音|おん}{楽|がく}). To be more specific, use the dictionary form + こと ({音|おん}{楽|がく}を {聞|き}く こと: listening to music). A verb cannot come right before です, so こと is needed to turn it into a noun.'
      },

      examples: [
        {
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}です。',
          meaning: {
            vi: 'Sở thích của tôi là âm nhạc.',
            en: 'My hobby is music.'
          }
        },
        {
          ja: '{私|わたし}の{趣|しゅ}{味|み}は{音|おん}{楽|がく}を{聞|き}くことです。',
          meaning: {
            vi: 'Sở thích của tôi là nghe nhạc.',
            en: 'My hobby is listening to music.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{趣|しゅ}{味|み}は{何|なん}ですか？',
            meaning: {
              vi: 'Sở thích của anh là gì?',
              en: 'What is your hobby?'
            },

            dialogueGroup: 'qa-18-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{古|ふる}い{時計|とけい}を{集|あつ}めることです。',
            meaning: {
              vi: 'Là sưu tầm đồng hồ cổ.',
              en: 'Collecting old clocks.'
            },

            dialogueGroup: 'qa-18-3-1',
            speaker: {
              name: '小川',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V / N の / time {前|まえ}に',
      flashcardSentences: [
        {
          ja: 'テレビを{見|み}る{前|まえ}に、{宿|しゅく}{題|だい}をします。',
          meaning: {
            vi: 'Tôi làm bài tập trước khi xem tivi.',
            en: 'I do my homework before watching TV.'
          }
        },
        {
          ja: '{旅|りょ}{行|こう}の{前|まえ}に、カメラを{買|か}いました。',
          meaning: {
            vi: 'Trước chuyến du lịch, tôi đã mua máy ảnh.',
            en: 'I bought a camera before the trip.'
          }
        },
        {
          ja: '{３|さん}{年|ねん}{前|まえ}に{日|に}{本|ほん}へ{来|き}ました。',
          meaning: {
            vi: 'Tôi đến Nhật cách đây 3 năm.',
            en: 'I came to Japan three years ago.'
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}へ',
          answer: '{来|く}る',
          after: '{前|まえ}に、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しました。',
          distractors: ['{来|き}ます', '{来|き}て', '{来|こ}ない'],
          meaning: {
            vi: 'Trước khi đến Nhật, tôi đã học tiếng Nhật.',
            en: 'Before coming to Japan, I studied Japanese.'
          }
        },
        {
          before: '{田|た}{中|なか}さんは{１|いち}{時|じ}{間|かん}',
          answer: '{前|まえ}に',
          after: '{出|で}かけました。',
          distractors: ['の{前|まえ}に', '{前|まえ}の', 'までに'],
          meaning: {
            vi: 'Anh Tanaka ra ngoài cách đây 1 tiếng.',
            en: 'Mr. Tanaka went out an hour ago.'
          }
        },
        {
          before: '{食|しょく}{事|じ}',
          answer: 'の',
          after: '{前|まえ}に、{手|て}を{洗|あら}います。',
          distractors: ['が', 'を', 'に'],
          meaning: {
            vi: 'Trước bữa ăn, tôi rửa tay.',
            en: 'Before a meal, I wash my hands.'
          }
        }
      ],
      title: {
        vi: 'Trước khi, cách đây',
        en: 'Before, ago'
      },
      explanation: {
        vi: 'Dùng khi nói làm việc này trước một việc khác, giống "trước khi". A {前|まえ}に、B: B làm trước, A làm sau. Chuyện đã qua hay chưa thì nhìn động từ cuối câu.\nPhần đứng trước {前|まえ}に:\n- Động từ: thể nguyên dạng, kể cả khi nói chuyện đã qua.\n- Danh từ chỉ việc làm hoặc sự việc: thêm の ({食|しょく}{事|じ}の {前|まえ}に).\n- Khoảng thời gian: không thêm の, nghĩa là "cách đây" ({１|いち}{時|じ}{間|かん} {前|まえ}に).',
        en: 'Use this to say that you do one thing before another, like "before". A {前|まえ}に、B: B happens first, and A happens after it. To tell whether it has already happened, look at the verb at the end of the sentence.\nWhat comes before {前|まえ}に:\n- Verb: the dictionary form, even when you talk about the past.\n- Noun for an activity or event: add の ({食|しょく}{事|じ}の {前|まえ}に).\n- Length of time: no の, and it means "ago" ({１|いち}{時|じ}{間|かん} {前|まえ}に).'
      },

      examples: [
        {
          ja: '{日|に}{本|ほん}へ{来|く}る{前|まえ}に、{日|に}{本|ほん}{語|ご}を{勉|べん}{強|きょう}しました。',
          meaning: {
            vi: 'Trước khi đến Nhật, tôi đã học tiếng Nhật.',
            en: 'Before coming to Japan, I studied Japanese.'
          }
        },
        {
          ja: '{寝|ね}る{前|まえ}に、{本|ほん}を{読|よ}みます。',
          meaning: {
            vi: 'Trước khi đi ngủ, tôi đọc sách.',
            en: 'Before going to bed, I read a book.'
          }
        },
        {
          ja: '{食|しょく}{事|じ}の{前|まえ}に、{手|て}を{洗|あら}います。',
          meaning: {
            vi: 'Trước bữa ăn, tôi rửa tay.',
            en: 'Before a meal, I wash my hands.'
          }
        },
        {
          ja: '{田|た}{中|なか}さんは{１|いち}{時|じ}{間|かん}{前|まえ}に{出|で}かけました。',
          meaning: {
            vi: 'Anh Tanaka ra ngoài cách đây 1 tiếng.',
            en: 'Mr. Tanaka went out an hour ago.'
          }
        }
      ]
    },
    {
      pattern: 'なかなか + negative',
      flashcardSentences: [
        {
          ja: 'バスがなかなか{来|き}ません。',
          meaning: {
            vi: 'Xe buýt mãi mà không đến.',
            en: "The bus just won't come."
          }
        }
      ],
      clozes: [
        {
          before: '{日|に}{本|ほん}では',
          answer: 'なかなか',
          after: '{馬|うま}を{見|み}ることができません。',
          distractors: ['ぜひ', 'よく', 'たくさん'],
          meaning: {
            vi: 'Ở Nhật khó mà thấy được ngựa.',
            en: "In Japan, it's hard to get to see horses."
          }
        },
        {
          before: '{忙|いそが}しいですから、なかなか{日|にっ}{記|き}を{書|か}くことが',
          answer: 'できません',
          after: '。',
          distractors: ['できます', 'できました', 'あります'],
          meaning: {
            vi: 'Tôi bận nên khó mà viết nhật ký được.',
            en: "I'm busy, so it's hard to find time to write in my diary."
          }
        },
        {
          before: 'バスがなかなか',
          answer: '{来|き}ません',
          after: '。',
          distractors: ['{来|き}ます', '{来|き}ました', '{来|き}てください'],
          meaning: {
            vi: 'Xe buýt mãi mà không đến.',
            en: "The bus just won't come."
          }
        }
      ],
      title: {
        vi: 'Mãi mà không ~',
        en: "Just can't ~"
      },
      explanation: {
        vi: 'Dùng khi một việc khó làm được, hoặc chờ mãi mà không xảy ra. Ở cả hai nghĩa này, なかなか đi với động từ phủ định. Đi với câu khẳng định thì なかなか lại nghĩa là "khá" (なかなか おいしいです).\nLưu ý: {日|に}{本|ほん}では trong câu ví dụ không thuộc mẫu なかなか. Đó là {日|に}{本|ほん}で thêm は để lấy nơi chốn làm chủ đề của câu.',
        en: 'Use this when something is hard to do, or when you wait and wait and it does not happen. In both meanings, なかなか goes with a negative verb. In an affirmative sentence, なかなか means "quite" instead (なかなか おいしいです).\nNote: {日|に}{本|ほん}では in the example is not part of the なかなか pattern. It is {日|に}{本|ほん}で plus は, which makes the place the topic of the sentence.'
      },
      examples: [
        {
          ja: '{日|に}{本|ほん}ではなかなか{馬|うま}を{見|み}ることができません。',
          meaning: {
            vi: 'Ở Nhật khó mà thấy được ngựa.',
            en: "In Japan, it's hard to get to see horses."
          }
        },
        {
          ja: 'バスがなかなか{来|き}ません。',
          meaning: {
            vi: 'Xe buýt mãi mà không đến.',
            en: "The bus just won't come."
          }
        }
      ]
    },
    {
      pattern: 'ぜひ',
      flashcardSentences: [
        {
          ja: 'ぜひ{日|に}{本|ほん}へ{来|き}てください。',
          meaning: {
            vi: 'Nhất định anh/chị phải đến Nhật nhé.',
            en: 'Please do come to Japan.'
          }
        }
      ],
      clozes: [
        {
          before: 'ぜひ{北|ほっ}{海|かい}{道|どう}へ',
          answer: '{行|い}きたいです',
          after: '。',
          distractors: ['{行|い}きたくないです', '{行|い}きません', '{行|い}きました'],
          meaning: {
            vi: 'Tôi rất muốn đi Hokkaido.',
            en: "I'd really love to go to Hokkaido."
          }
        },
        {
          before: '',
          answer: 'ぜひ',
          after: '{遊|あそ}びに{来|き}てください。',
          distractors: ['なかなか', 'あまり', 'もう'],
          meaning: {
            vi: 'Nhất định anh/chị phải đến chơi nhé.',
            en: 'Please do come and visit.'
          }
        },
        {
          before: 'ぜひ{私|わたし}の{家|うち}へ{遊|あそ}びに',
          answer: '{来|き}てください',
          after: '。',
          distractors: ['{来|こ}ないでください', '{来|き}ません', '{来|こ}なくてもいいです'],
          meaning: {
            vi: 'Nhất định anh/chị phải đến nhà tôi chơi nhé.',
            en: 'Please do come and visit me at my house.'
          }
        }
      ],
      title: {
        vi: 'Nhấn mạnh mong muốn, lời nhờ, lời mời',
        en: 'Stressing a wish, request or invitation'
      },
      explanation: {
        vi: 'ぜひ làm mạnh thêm điều mình muốn (〜たいです), lời nhờ hoặc lời mời (〜て ください). Không dùng ぜひ trong câu phủ định.',
        en: 'ぜひ makes a wish (〜たいです), a request or an invitation (〜て ください) stronger. Do not use ぜひ in a negative sentence.'
      },
      examples: [
        {
          ja: 'ぜひ{北|ほっ}{海|かい}{道|どう}へ{行|い}きたいです。',
          meaning: {
            vi: 'Tôi rất muốn đi Hokkaido.',
            en: "I'd really love to go to Hokkaido."
          }
        },
        {
          ja: 'ぜひ{遊|あそ}びに{来|き}てください。',
          meaning: {
            vi: 'Nhất định anh/chị phải đến chơi nhé.',
            en: 'Please do come and visit.'
          }
        }
      ]
    }
  ]
};
