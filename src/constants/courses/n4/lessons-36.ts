import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 36 (ように, ようになります, ようにします, 〜く / 〜に + verb). */
export const n4Lesson36: Lesson<Bilingual> = {
  id: 'lesson-36',
  number: 36,
  title: {
    vi: 'Tôi đã đọc được chữ Hán rồi',
    en: 'I can read kanji now'
  },
  focus: {
    vi: 'Nói mục đích với ように, nói sự thay đổi với ようになります, nói việc mình cố gắng giữ và nhờ nhẹ nhàng với ようにします, và dùng tính từ bổ nghĩa cho động từ (〜く / 〜に).',
    en: 'State a purpose with ように, describe a change with ようになります, say what you try to keep doing and make gentle requests with ようにします, and use adjectives to describe verbs (〜く / 〜に).'
  },
  vocab: [
    {
      word: 'あいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gặp (tai nạn, ...) [事故に〜: gặp tai nạn]',
        en: 'to meet with, to have (an accident, ...) [事故に〜: to have an accident]'
      }
    },
    {
      word: '{貯|ちょ}{金|きん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'tiết kiệm tiền',
        en: 'to save money'
      }
    },
    {
      word: '{過|す}ぎます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'quá (giờ, ...) [７時を〜: quá 7 giờ]',
        en: "to pass, to be past (a time, ...) [７時を〜: to be past 7 o'clock]"
      }
    },
    {
      word: '{慣|な}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'quen với [仕事に〜: quen với công việc]',
        en: 'to get used to [仕事に〜: to get used to work]'
      }
    },
    {
      word: '{腐|くさ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị hỏng, bị thiu [食べ物が〜: thức ăn bị thiu]',
        en: 'to go bad, to rot [食べ物が〜: food goes bad]'
      }
    },
    {
      word: '{剣|けん}{道|どう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kiếm đạo',
        en: 'kendo (Japanese fencing)'
      }
    },
    {
      word: '{柔|じゅう}{道|どう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'judo',
        en: 'judo'
      }
    },
    {
      word: '{曲|きょく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ca khúc, bản nhạc',
        en: 'song, piece of music'
      }
    },
    {
      word: '{毎|まい}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mỗi tuần',
        en: 'every week'
      }
    },
    {
      word: '{毎|まい}{月|つき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mỗi tháng',
        en: 'every month'
      }
    },
    {
      word: '{毎|まい}{年|とし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mỗi năm (cũng đọc là まいねん)',
        en: 'every year (also read まいねん)'
      }
    },
    {
      word: 'このごろ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dạo này (tình trạng kéo dài, không nói việc chỉ xảy ra một lần)',
        en: 'these days (an ongoing situation, not a one-time event)'
      }
    },
    {
      word: 'やっと',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'cuối cùng thì cũng',
        en: 'finally, at last'
      }
    },
    {
      word: 'かなり',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'khá (mức độ), tương đối',
        en: 'fairly, quite'
      }
    },
    {
      word: '{必|かなら}ず',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'nhất định, thế nào cũng phải (không có ngoại lệ)',
        en: 'without fail, always (no exceptions)'
      }
    },
    {
      word: '{絶|ぜっ}{対|たい}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'tuyệt đối',
        en: 'absolutely'
      }
    },
    {
      word: '{上手|じょうず}に',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'giỏi, khéo (đứng trước động từ: nói giỏi, vẽ khéo, ...)',
        en: 'well, skillfully (before a verb: speak well, draw well, ...)'
      }
    },
    {
      word: 'できるだけ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'hết mức có thể',
        en: 'as much as possible'
      }
    },
    {
      word: 'ほとんど',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'hầu hết, phần lớn (câu khẳng định); hầu như không (câu phủ định)',
        en: 'almost all, most (affirmative sentence); hardly, almost not at all (negative sentence)'
      }
    },
    {
      word: 'ショパン',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'Chopin (nhà soạn nhạc người Ba Lan)',
        en: 'Chopin (Polish composer)'
      }
    },
    {
      word: 'お{客|きゃく}{様|さま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quý khách (kính ngữ của お客さん)',
        en: 'guest, customer (respectful form of お客さん)'
      }
    },
    {
      word: '{特|とく}{別|べつ} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đặc biệt',
        en: 'special'
      }
    },
    {
      word: '{水|すい}{泳|えい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'bơi lội',
        en: 'swimming'
      }
    },
    {
      word: 'チャレンジします',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'thử sức, thử làm',
        en: 'to take on a challenge, to try'
      }
    },
    {
      word: '{乗|の}り{物|もの}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phương tiện đi lại',
        en: 'vehicle, means of transportation'
      }
    },
    {
      word: '〜{世|せい}{紀|き}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'thế kỷ ~',
        en: '~ century'
      }
    },
    {
      word: '{遠|とお}く',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nơi xa',
        en: 'faraway place'
      }
    },
    {
      word: '{珍|めずら}しい',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'hiếm',
        en: 'rare'
      }
    },
    {
      word: '{汽|き}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tàu lửa chạy bằng hơi nước',
        en: 'steam train'
      }
    },
    {
      word: '{汽|き}{船|せん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tàu thủy chạy bằng hơi nước',
        en: 'steamship'
      }
    },
    {
      word: '{大|おお}{勢|ぜい}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'nhiều (người)',
        en: 'many (people)'
      }
    },
    {
      word: '{運|はこ}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mang, khiêng, chở (đồ)',
        en: 'to transport, to carry'
      }
    },
    {
      word: '{利|り}{用|よう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sử dụng, tận dụng (dịch vụ, phương tiện, cơ hội, ...)',
        en: 'to use, to make use of (a service, transportation, a chance, ...)'
      }
    }
  ],
  phrases: [
    {
      word: '{何|なに}か{特|とく}{別|べつ}なことをしていらっしゃいますか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị có làm điều gì đặc biệt không ạ? (していらっしゃいます: kính ngữ của しています)',
        en: 'Do you do anything special? (していらっしゃいます: respectful form of しています)'
      }
    },
    {
      word: '{頭|あたま}と{体|からだ}をよく{使|つか}っていらっしゃるんですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị chịu khó vận động cả đầu óc lẫn cơ thể nhỉ. (使っていらっしゃる: kính ngữ của 使っている)',
        en: "You really keep both your mind and your body active, don't you? (使っていらっしゃる: respectful form of 使っている)"
      }
    },
    {
      word: '{毎|まい}{日|にち}{運|うん}{動|どう}するようにしています。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi cố gắng vận động mỗi ngày.',
        en: 'I make an effort to exercise every day.'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson36-radio',
      title: {
        vi: 'Vận động lúc 80 tuổi',
        en: 'Exercising at 80'
      },
      summary: {
        vi: 'Người dẫn chương trình hỏi bà Ogawa Yone về thói quen hằng ngày và dự định sắp tới.',
        en: 'A program host asks Ms. Yone Ogawa about her daily habits and her plans.'
      },
      speakers: [
        {
          id: 'host',
          name: '司会者',
          gender: 'female'
        },
        {
          id: 'yone',
          name: '小川米',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'host',
          ja: '{今日|きょう}のお{客|きゃく}{様|さま}は{小|お}{川|がわ}{米|よね}さん、{８０歳|はちじゅっさい}です。',
          meaning: {
            vi: 'Khách mời hôm nay là bà Ogawa Yone, 80 tuổi.',
            en: "Today's guest is Ms. Yone Ogawa, who is 80 years old."
          }
        },
        {
          speakerId: 'yone',
          ja: 'こんにちは。',
          meaning: {
            vi: 'Xin chào quý vị.',
            en: 'Hello, everyone.'
          }
        },
        {
          speakerId: 'host',
          ja: '{毎|まい}{日|にち}、{何|なに}か{特|とく}{別|べつ}なことをしていらっしゃいますか？',
          meaning: {
            vi: 'Hằng ngày bà có làm điều gì đặc biệt không ạ?',
            en: 'Do you do anything special every day?'
          }
        },
        {
          speakerId: 'yone',
          ja: '{毎|まい}{日|にち}{運|うん}{動|どう}するようにしています。{水|すい}{泳|えい}や{剣|けん}{道|どう}などです。{最|さい}{近|きん}、{５００|ごひゃく}メートル{泳|およ}げるようになりました。',
          meaning: {
            vi: 'Tôi cố gắng vận động mỗi ngày, chẳng hạn như bơi, tập kiếm đạo. Gần đây tôi đã bơi được 500 mét rồi.',
            en: 'I make an effort to exercise every day. I do swimming, kendo and so on. Recently I became able to swim 500 meters.'
          }
        },
        {
          speakerId: 'host',
          ja: 'すごいですね。{食|しょく}{事|じ}はどうですか？',
          meaning: {
            vi: 'Bà giỏi quá! Thế còn chuyện ăn uống thì sao ạ?',
            en: "That's amazing. And how about your meals?"
          }
        },
        {
          speakerId: 'yone',
          ja: '{食|しょく}{事|じ}も{大|たい}{切|せつ}にしています。{何|なん}でも{食|た}べますが、{特|とく}に{魚|さかな}が{好|す}きです。',
          meaning: {
            vi: 'Tôi cũng chú ý chuyện ăn uống. Món gì tôi cũng ăn, nhưng đặc biệt thích cá.',
            en: 'I take care over my meals too. I eat everything, but I especially like fish.'
          }
        },
        {
          speakerId: 'host',
          ja: 'いいですね。これから、チャレンジしたいことはありますか？',
          meaning: {
            vi: 'Hay quá. Sắp tới có điều gì bà muốn thử sức không ạ?',
            en: "That's great. Is there anything you want to take on next?"
          }
        },
        {
          speakerId: 'yone',
          ja: 'はい。{来|らい}{年|ねん}、フランスへ{行|い}こうと{思|おも}っています。フランス{語|ご}が{話|はな}せるように{勉|べん}{強|きょう}しています。「チャレンジする{気|き}{持|も}ち」が{大|たい}{切|せつ}です。',
          meaning: {
            vi: 'Có chứ. Sang năm tôi định đi Pháp. Tôi đang học để nói được tiếng Pháp. Tinh thần "cái gì cũng thử làm" rất quan trọng.',
            en: "Yes. I'm planning to go to France next year. I'm studying so that I can speak French. Being willing to try new things is important."
          }
        },
        {
          speakerId: 'host',
          ja: 'すばらしいですね。{今日|きょう}はどうもありがとうございました。',
          meaning: {
            vi: 'Tuyệt vời quá. Hôm nay xin cảm ơn bà rất nhiều ạ.',
            en: "That's wonderful. Thank you very much for joining us today."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-dict / V-ない ＋ ように、V',
      flashcardSentences: [
        {
          ja: 'よく{見|み}えるように、{前|まえ}に{座|すわ}ります。',
          meaning: {
            vi: 'Tôi ngồi phía trước để nhìn cho rõ. (mục đích là một trạng thái hay khả năng, không phải hành động chủ ý)',
            en: 'I sit at the front so that I can see well. (the purpose is a state or an ability, not a deliberate action)'
          }
        },
        {
          ja: '{忘|わす}れないように、メモします。',
          meaning: {
            vi: 'Tôi ghi chú lại để không quên.',
            en: "I take notes so that I don't forget."
          }
        }
      ],
      clozes: [
        {
          before: '{忘|わす}れない',
          answer: 'ように',
          after: '、メモします。',
          distractors: ['から', 'のに', 'ことに'],
          meaning: {
            vi: 'Tôi ghi chú lại để khỏi quên.',
            en: "I take notes so I won't forget."
          }
        },
        {
          before: '{速|はや}く',
          answer: '{泳|およ}げる',
          after: 'ように、{毎|まい}{日|にち}{練|れん}{習|しゅう}しています。',
          distractors: ['{泳|およ}ぐ', '{泳|およ}げた', '{泳|およ}ぎ'],
          meaning: {
            vi: 'Tôi luyện tập mỗi ngày để có thể bơi nhanh.',
            en: 'I practice every day so that I can swim fast.'
          }
        },
        {
          before: '{時|じ}{間|かん}に',
          answer: '{遅|おく}れない',
          after: 'ように、{早|はや}くうちを{出|で}ます。',
          distractors: ['{遅|おく}れなく', '{遅|おく}れないで', '{遅|おく}れなくて'],
          meaning: {
            vi: 'Tôi ra khỏi nhà sớm để không bị trễ giờ.',
            en: "I leave home early so that I won't be late."
          }
        }
      ],
      title: {
        vi: 'Để ~, để không ~',
        en: 'So that ~, so as not to ~'
      },
      explanation: {
        vi: 'Dùng khi làm một việc nhằm đạt được một kết quả mình mong, giống "để ...". Câu là V1 ように、V2: làm V2 để được như V1. V1 ở một trong hai dạng:\n- Thể nguyên dạng của [động từ khả năng](n4-27: V-potential) ({泳|およ}げる) hoặc của わかる, {見|み}える, {聞|き}こえる, なる, ... Đây là những việc mình không tự quyết định được bằng ý muốn, chỉ mong nó thành ra như vậy. Ví dụ: {字|じ}が よく {見|み}えるように、{前|まえ}に {座|すわ}ります (ngồi lên phía trước để nhìn rõ chữ).\n- Thể ない, khi muốn nói "để không ...". Với thể ない thì động từ nào cũng dùng được. Ví dụ: {遅|おく}れないように、{早|はや}く {家|いえ}を {出|で}ます (ra khỏi nhà sớm để không bị trễ).\nLưu ý: nếu V1 là việc mình chủ động làm (mua nhà, đi học) thì không dùng ように mà dùng [ために](n4-42: V-dict / N の ＋ ために、〜) (bạn sẽ học sau). Cũng khác với [V (bỏ ます) に {行|い}きます](n5-13: Place へ V / N に {行|い}きます), mẫu nói đi đâu để làm một việc.',
        en: 'Use this when you do something to get a result you hope for, like "so that ...". The sentence is V1 ように、V2: do V2 so that V1 comes true. V1 takes one of two forms:\n- The dictionary form of a [potential verb](n4-27: V-potential) ({泳|およ}げる) or of わかる, {見|み}える, {聞|き}こえる, なる, ... These are things you cannot make happen just by wanting them. You can only hope they turn out that way. For example: {字|じ}が よく {見|み}えるように、{前|まえ}に {座|すわ}ります (I sit at the front so that I can see the letters clearly).\n- The ない form, to say "so that ... not". With the ない form any verb can be used. For example: {遅|おく}れないように、{早|はや}く {家|いえ}を {出|で}ます (I leave home early so that I won\'t be late).\nNote: if V1 is something you do on purpose (buy a house, go to school), use [ために](n4-42: V-dict / N の ＋ ために、〜) instead of ように (you will learn it later). It also differs from [V (without ます) に {行|い}きます](n5-13: Place へ V / N に {行|い}きます), which says you go somewhere to do something.'
      },
      examples: [
        {
          ja: '{速|はや}く{泳|およ}げるように、{毎|まい}{日|にち}{練|れん}{習|しゅう}しています。',
          meaning: {
            vi: 'Tôi luyện tập mỗi ngày để có thể bơi nhanh.',
            en: 'I practice every day so that I can swim fast.'
          }
        },
        {
          ja: '{忘|わす}れないように、メモします。',
          meaning: {
            vi: 'Tôi ghi chú để không quên.',
            en: "I take notes so that I won't forget."
          }
        }
      ]
    },
    {
      pattern: 'V-dict ＋ ように なります',
      flashcardSentences: [
        {
          ja: '{日|に}{本|ほん}{語|ご}が{話|はな}せるようになりました。',
          meaning: {
            vi: 'Tôi đã nói được tiếng Nhật rồi.',
            en: 'I can speak Japanese now.'
          }
        },
        {
          ja: '{最|さい}{近|きん}、{朝|あさ}ごはんを{食|た}べなくなりました。',
          meaning: {
            vi: 'Dạo này tôi không còn ăn sáng nữa.',
            en: "Lately I've stopped eating breakfast."
          }
        }
      ],
      clozes: [
        {
          before: 'やっと{自|じ}{転|てん}{車|しゃ}に',
          answer: '{乗|の}れる',
          after: 'ようになりました。',
          distractors: ['{乗|の}る', '{乗|の}られる', '{乗|の}れた'],
          meaning: {
            vi: 'Cuối cùng tôi cũng đã đi được xe đạp.',
            en: 'I can finally ride a bicycle.'
          }
        },
        {
          before:
            '{日|に}{本|ほん}に{来|き}てから、{毎|まい}{朝|あさ}、{朝|あさ}ごはんを{食|た}べるように',
          answer: 'なりました',
          after: '。',
          distractors: ['いました', 'ありました', 'でした'],
          meaning: {
            vi: 'Từ khi sang Nhật, tôi bắt đầu ăn sáng mỗi ngày.',
            en: "Since coming to Japan, I've started eating breakfast every morning."
          }
        },
        {
          before: '{子|こ}どもは{野|や}{菜|さい}を',
          answer: '{食|た}べなく',
          after: 'なりました。',
          distractors: ['{食|た}べない', '{食|た}べないで', '{食|た}べなくて'],
          meaning: {
            vi: 'Con tôi không còn ăn rau nữa.',
            en: "My child doesn't eat vegetables any more."
          }
        }
      ],
      title: {
        vi: 'Trở nên làm được',
        en: 'Coming to be able to'
      },
      explanation: {
        vi: 'Thể nguyên dạng + ように なります nói về sự thay đổi:\n- Với động từ khả năng, わかります, {見|み}えます, ...: trước đây không làm được, nay làm được.\n- Với động từ khác: có một thói quen mới mà trước đây không có.\nMuốn nói "không còn ~ nữa" thì dùng 〜なく なりました ({食|た}べない → {食|た}べなく なりました).\nTính từ và danh từ thì dùng [〜く / 〜に なります](n5-19: い-adj-く / な-adj に / N に なります).',
        en: 'Dictionary form + ように なります talks about a change:\n- With potential verbs, わかります, {見|み}えます, ...: you could not do it before, and now you can.\n- With other verbs: there is a new habit that was not there before.\nTo say "not ~ any more", use 〜なく なりました ({食|た}べない → {食|た}べなく なりました).\nAdjectives and nouns take [〜く / 〜に なります](n5-19: い-adj-く / な-adj に / N に なります).'
      },
      examples: [
        {
          ja: 'やっと{自|じ}{転|てん}{車|しゃ}に{乗|の}れるようになりました。',
          meaning: {
            vi: 'Cuối cùng tôi cũng đi được xe đạp.',
            en: 'I can finally ride a bicycle.'
          }
        },
        {
          ja: '{毎|まい}{日|にち}{練|れん}{習|しゅう}すれば、{泳|およ}げるようになります。',
          meaning: {
            vi: 'Nếu luyện tập mỗi ngày thì sẽ bơi được.',
            en: 'If you practice every day, you will be able to swim.'
          }
        },
        {
          ja: '{日|に}{本|ほん}{人|じん}は{１００|ひゃく}{年|ねん}ぐらい{前|まえ}から{牛|ぎゅう}{肉|にく}や{豚|ぶた}{肉|にく}を{食|た}べるようになりました。',
          meaning: {
            vi: 'Người Nhật bắt đầu ăn thịt bò và thịt lợn từ khoảng 100 năm trước.',
            en: 'Japanese people started eating beef and pork about 100 years ago.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Đã làm được thì đáp はい、〜ように なりました. Chưa làm được thì đáp いいえ、まだ + thể khả năng phủ định (まだ {弾|ひ}けません), không lặp lại ように なりました.',
          en: 'If you can now, answer はい、〜ように なりました. If not yet, answer いいえ、まだ + the negative potential form (まだ {弾|ひ}けません), without repeating ように なりました.'
        },
        examples: [
          {
            ja: 'ショパンの{曲|きょく}が{弾|ひ}けるようになりましたか？',
            meaning: {
              vi: 'Chị đã đánh được nhạc Chopin chưa?',
              en: "Can you play Chopin's pieces now?"
            },

            dialogueGroup: 'qa-36-2-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、まだ{弾|ひ}けません。',
            meaning: {
              vi: 'Chưa, tôi vẫn chưa đánh được.',
              en: "No, I still can't play them."
            },

            dialogueGroup: 'qa-36-2-1',
            speaker: {
              name: 'クララ',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-dict / V-ない ＋ ように します',
      flashcardSentences: [
        {
          ja: '{甘|あま}いものを{食|た}べないようにしています。',
          meaning: {
            vi: 'Tôi cố gắng không ăn đồ ngọt.',
            en: 'I try not to eat sweets.'
          }
        },
        {
          ja: '{毎|まい}{日|にち}、{野|や}{菜|さい}を{食|た}べるようにしています。',
          meaning: {
            vi: 'Tôi cố gắng ăn rau mỗi ngày.',
            en: 'I try to eat vegetables every day.'
          }
        },
        {
          ja: 'あしたは{遅|おく}れないようにしてください。',
          meaning: {
            vi: 'Ngày mai cố gắng đừng đến muộn nhé. (nhờ nhẹ nhàng, mong người nghe cố gắng)',
            en: 'Please try not to be late tomorrow. (a gentle request, hoping the listener will make an effort)'
          }
        }
      ],
      clozes: [
        {
          before: '{絶|ぜっ}{対|たい}にパスポートを',
          answer: '{無|な}くさない',
          after: 'ようにしてください。',
          distractors: ['{無|な}くさなくて', '{無|な}くさないで', '{無|な}くしない'],
          meaning: {
            vi: 'Tuyệt đối đừng làm mất hộ chiếu nhé.',
            en: "Please make absolutely sure you don't lose your passport."
          }
        },
        {
          before: '{毎|まい}{日|にち}、{日|にっ}{記|き}を',
          answer: '{書|か}く',
          after: 'ようにしています。',
          distractors: ['{書|か}いて', '{書|か}き', '{書|か}こう'],
          meaning: {
            vi: 'Tôi cố gắng viết nhật ký mỗi ngày.',
            en: 'I try to write in my diary every day.'
          }
        },
        {
          before: '{夜|よる}{遅|おそ}くまでゲームをしない',
          answer: 'ように',
          after: 'してください。',
          distractors: ['ために', 'のに', 'ないで'],
          meaning: {
            vi: 'Hãy cố gắng đừng chơi game đến khuya.',
            en: 'Please try not to play games until late at night.'
          }
        }
      ],
      title: {
        vi: 'Cố gắng làm, không làm',
        en: 'Trying to do, trying not to do'
      },
      explanation: {
        vi: 'Thể nguyên dạng hoặc thể ない + ように します: cố gắng làm (hoặc không làm) một việc.\n- 〜ように して います: nói việc mình đang cố gắng giữ đều đặn, như một thói quen.\n- 〜ように して ください: nhờ người nghe cố gắng làm (hoặc tránh làm), nhẹ và lịch sự hơn 〜て ください / 〜ないで ください. Không dùng khi nhờ làm ngay lúc đó, như nhờ đưa lọ muối.\nĐừng nhầm với [ように なります](n4-36: V-dict ＋ ように なります): します là mình cố gắng, なります là kết quả đã thay đổi.',
        en: 'Dictionary form or ない form + ように します: make an effort to do (or not to do) something.\n- 〜ように して います: something you are trying to keep doing regularly, like a habit.\n- 〜ように して ください: ask the listener to try to do (or avoid doing) something. It is softer and more polite than 〜て ください / 〜ないで ください. Do not use it for something you want done on the spot, like passing the salt.\nDo not mix it up with [ように なります](n4-36: V-dict ＋ ように なります): します is your effort, なります is the change that results.'
      },
      examples: [
        {
          ja: '{毎|まい}{日|にち}{運|うん}{動|どう}して、{何|なん}でも{食|た}べるようにしています。',
          meaning: {
            vi: 'Tôi cố gắng vận động mỗi ngày và món gì cũng ăn.',
            en: 'I try to exercise every day and to eat everything.'
          }
        },
        {
          ja: '{歯|は}に{悪|わる}いですから、{甘|あま}いものを{食|た}べないようにしています。',
          meaning: {
            vi: 'Vì có hại cho răng nên tôi cố gắng không ăn đồ ngọt.',
            en: 'Sweets are bad for my teeth, so I try not to eat them.'
          }
        },
        {
          ja: '{絶|ぜっ}{対|たい}にパスポートを{無|な}くさないようにしてください。',
          meaning: {
            vi: 'Tuyệt đối đừng làm mất hộ chiếu nhé.',
            en: "Please make absolutely sure you don't lose your passport."
          }
        },
        {
          ja: 'もっと{野|や}{菜|さい}を{食|た}べるようにしてください。',
          meaning: {
            vi: 'Anh/chị cố gắng ăn nhiều rau hơn.',
            en: 'Please try to eat more vegetables.'
          }
        }
      ]
    },
    {
      pattern: 'い-adj-く / な-adj に ＋ V',
      flashcardSentences: [
        {
          ja: '{野|や}{菜|さい}を{小|ちい}さく{切|き}ります。',
          meaning: {
            vi: 'Tôi cắt nhỏ rau.',
            en: 'I cut the vegetables into small pieces.'
          }
        },
        {
          ja: '{部屋|へや}をきれいに{掃|そう}{除|じ}しました。',
          meaning: {
            vi: 'Tôi đã dọn phòng sạch sẽ.',
            en: 'I cleaned my room until it was spotless.'
          }
        }
      ],
      clozes: [
        {
          before: '{字|じ}をもっと',
          answer: '{大|おお}きく',
          after: '{書|か}いてください。',
          distractors: ['{大|おお}きい', '{大|おお}きいに', '{大|おお}きくて'],
          meaning: {
            vi: 'Anh/Chị viết chữ to hơn nhé.',
            en: 'Please write the letters bigger.'
          }
        },
        {
          before: 'やっと{日|に}{本|ほん}{語|ご}が',
          answer: '{上手|じょうず}に',
          after: '{話|はな}せるようになりました。',
          distractors: ['{上手|じょうず}な', '{上手|じょうず}で', '{上手|じょうず}だ'],
          meaning: {
            vi: 'Cuối cùng tôi cũng nói giỏi tiếng Nhật rồi.',
            en: 'I can finally speak Japanese well.'
          }
        },
        {
          before: '{会|かい}{議|ぎ}をしていますから、ドアを',
          answer: '{静|しず}かに',
          after: '{閉|し}めてください。',
          distractors: ['{静|しず}かく', '{静|しず}かな', '{静|しず}かで'],
          meaning: {
            vi: 'Đang họp nên anh/chị đóng cửa nhẹ nhàng nhé.',
            en: "There's a meeting going on, so please close the door quietly."
          }
        }
      ],
      title: {
        vi: 'Tính từ bổ nghĩa động từ',
        en: 'Adjectives describing verbs'
      },
      explanation: {
        vi: 'Dùng khi muốn nói làm một việc như thế nào. Tính từ đứng trước động từ (hoặc trước một tính từ khác) và đổi đuôi:\n- Tính từ い: đổi い cuối thành く ({早|はや}い → {早|はや}く). Riêng いい thành よく.\n- Tính từ な: thêm に ({上手|じょうず} → {上手|じょうず}に).\nLưu ý: cách đổi đuôi giống [〜く / 〜に なります](n5-19: い-adj-く / な-adj に / N に なります), nhưng ở đây động từ nào cũng đi sau được.',
        en: 'Use this to say how something is done, like "quickly" or "well" in English. The adjective goes before a verb (or before another adjective), and its ending changes:\n- い-adjective: change the final い to く ({早|はや}い → {早|はや}く). The exception is いい, which becomes よく.\n- な-adjective: add に ({上手|じょうず} → {上手|じょうず}に).\nNote: the endings change as in [〜く / 〜に なります](n5-19: い-adj-く / な-adj に / N に なります), but here any verb can follow.'
      },
      examples: [
        {
          ja: '{早|はや}く{上手|じょうず}にお{茶|ちゃ}がたてられるようになりたいです。',
          meaning: {
            vi: 'Tôi muốn sớm đánh trà giỏi.',
            en: 'I want to be able to make tea well soon. (in a tea ceremony)'
          }
        },
        {
          ja: '{字|じ}を{大|おお}きく{書|か}いてください。',
          meaning: {
            vi: 'Anh/Chị viết chữ to lên nhé.',
            en: 'Please write in big letters.'
          }
        }
      ]
    }
  ]
};
