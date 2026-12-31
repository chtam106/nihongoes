import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 13 (欲しい, 〜たい, purpose に, どこか/何か). */
export const n5Lesson13: Lesson<Bilingual> = {
  id: 'lesson-13',
  number: 13,
  title: {
    vi: 'Tôi muốn đi Nhật Bản',
    en: 'I want to go to Japan'
  },
  focus: {
    vi: 'Nói muốn có gì với 欲しい và muốn làm gì với 〜たい, và nói đi đâu để làm gì bằng 〜に 行きます.',
    en: 'Say what you want to have with 欲しい and what you want to do with 〜たい, and say what you go somewhere to do with 〜に 行きます.'
  },
  vocab: [
    {
      word: '{遊|あそ}びます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'chơi, đi chơi (chơi thể thao thì dùng します: サッカーを します)',
        en: 'to play, have fun, hang out (for sports use します: サッカーを します)'
      }
    },
    {
      word: '{泳|およ}ぎます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bơi',
        en: 'to swim'
      }
    },
    {
      word: '{迎|むか}えます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đón (友達を〜: đón bạn bè)',
        en: 'to pick up, to go to meet (友達を〜: pick up a friend)'
      }
    },
    {
      word: '{疲|つか}れます',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'mệt (đang mệt thì nói 疲れました)',
        en: 'to get tired (if you are tired now, say 疲れました)'
      }
    },
    {
      word: '{結|けっ}{婚|こん}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'kết hôn, lập gia đình, cưới',
        en: 'to get married'
      }
    },
    {
      word: '{買|か}い{物|もの}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'mua sắm (nói chung, không nêu món hàng)',
        en: 'to shop, to do some shopping (in general, without naming what you buy)'
      }
    },
    {
      word: '{食|しょく}{事|じ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dùng bữa, ăn cơm (trang trọng hơn ごはんを食べます)',
        en: 'to have a meal (more formal than ごはんを食べます)'
      }
    },
    {
      word: '{散|さん}{歩|ぽ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đi dạo (公園を〜: dạo ở công viên)',
        en: 'to take a walk (公園を〜: walk in the park)'
      }
    },
    {
      word: '{大|たい}{変|へん} [な]',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'vất vả, khổ (công việc, cuộc sống, ...)',
        en: 'tough, hard (work, life, ...)'
      }
    },
    {
      word: '{欲|ほ}しい',
      partOfSpeech: 'adjective',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'muốn có',
        en: 'to want (to have something)'
      }
    },
    {
      word: '{広|ひろ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'rộng',
        en: 'spacious, wide'
      }
    },
    {
      word: '{狭|せま}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'chật, hẹp',
        en: 'narrow, cramped'
      }
    },
    {
      word: 'プール',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'pool - bể bơi',
        en: 'swimming pool'
      }
    },
    {
      word: '{川|かわ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sông',
        en: 'river'
      }
    },
    {
      word: '{美|び}{術|じゅつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mỹ thuật',
        en: 'fine arts, art'
      }
    },
    {
      word: '{釣|つ}り',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'việc câu cá (〜を します: câu cá)',
        en: 'fishing (〜を します: to fish)'
      }
    },
    {
      word: 'スキー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ski - môn trượt tuyết (〜を します: trượt tuyết)',
        en: 'skiing (〜を します: to ski)'
      }
    },
    {
      word: '{週|しゅう}{末|まつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cuối tuần',
        en: 'weekend'
      }
    },
    {
      word: 'お{正|しょう}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'Tết Dương lịch, năm mới (お正月に: vào dịp Tết)',
        en: "New Year, New Year's Day (お正月に: at New Year)"
      }
    },
    {
      word: '{冬|ふゆ}{休|やす}み',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kỳ nghỉ đông',
        en: 'winter vacation'
      }
    },
    {
      word: '{夏|なつ}{休|やす}み',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kỳ nghỉ hè',
        en: 'summer vacation'
      }
    },
    {
      word: '〜ごろ',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'khoảng ~ (mốc thời gian: khoảng 3 giờ, khoảng tháng 5, ...)',
        en: "around ~ (a point in time: around 3 o'clock, around May, ...)"
      }
    },
    {
      word: '{何|なに}か',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'một thứ gì đó (không nói rõ là gì)',
        en: 'something (not saying what)'
      }
    },
    {
      word: 'どこか',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'một nơi nào đó (không nói rõ là đâu)',
        en: 'somewhere (not saying where)'
      }
    },
    {
      word: '{定|てい}{食|しょく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'suất ăn (cơm, món chính, canh, ...)',
        en: 'set meal (rice, main dish, soup, ...)'
      }
    },
    {
      word: '{牛|ぎゅう}どん',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bát cơm phủ thịt bò',
        en: 'beef bowl (rice topped with beef)'
      }
    },
    {
      word: '{別|べつ}{々|べつ}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'riêng, tách riêng ra (tính tiền, gói hàng, ...)',
        en: 'separately (paying, wrapping, ...)'
      }
    }
  ],
  phrases: [
    {
      word: 'のどが{渇|かわ}きます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'Khát nước. (のど: cổ họng. Đang khát thì nói のどが 渇きました, vì cổ họng đã khô rồi)',
        en: 'I get thirsty. (のど: throat. If you are thirsty now, say のどが 渇きました, because your throat has already become dry)'
      }
    },
    {
      word: 'おなかがすきます。',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'Đói bụng. (おなか: bụng. Đang đói thì nói おなかが すきました, vì bụng đã rỗng rồi)',
        en: 'I get hungry. (おなか: stomach. If you are hungry now, say おなかが すきました, because your stomach has already become empty)'
      }
    },
    {
      word: 'そうしましょう。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Vậy đi. (đồng ý với lời đề nghị)',
        en: "Let's do that. (agreeing to a suggestion)"
      }
    },
    {
      word: 'ええと',
      partOfSpeech: 'interjection',
      meaning: {
        vi: 'À, ừm... (nói ngập ngừng khi đang nghĩ, tìm từ, cố nhớ lại, ...)',
        en: 'Um..., er... (hesitating while you think, look for a word, try to remember, ...)'
      }
    },
    {
      word: 'ご{注|ちゅう}{文|もん}は？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị dùng món gì ạ? (nhân viên quán ăn hỏi khách. 注文: việc gọi món)',
        en: 'What would you like to order? (said by restaurant staff to customers. 注文: an order)'
      }
    },
    {
      word: '{少|しょう}{々|しょう}お{待|ま}ちください。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin vui lòng đợi một chút ạ. (câu cố định, rất lịch sự, nhân viên nói với khách)',
        en: 'Please wait a moment. (a set phrase, very polite, said by staff to customers)'
      }
    },
    {
      word: '〜でございます。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Là ~ ạ. (nghĩa giống です, nhân viên dùng thay です để rất lịch sự với khách: １,６８０円です → １,６８０円で ございます)',
        en: 'It is ~. (same meaning as です; staff use it in place of です to be very polite to customers: １,６８０円です → １,６８０円で ございます)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson13-lunch',
      title: {
        vi: 'Đi ăn trưa',
        en: 'Going out for lunch'
      },
      summary: {
        vi: 'Ken rủ Tom đi ăn trưa, rồi hai người gọi món ở nhà hàng.',
        en: 'Ken invites Tom to lunch, and they order at a restaurant.'
      },
      speakers: [
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        },
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        },
        {
          id: 'staff',
          name: '店員',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: 'おなかがすきましたね。{昼|ひる}ごはんを{食|た}べに{行|い}きませんか？',
          meaning: {
            vi: 'Đói bụng rồi nhỉ. Bạn có muốn đi ăn trưa với tôi không?',
            en: "I'm hungry, aren't you? Would you like to go and have lunch with me?"
          }
        },
        {
          speakerId: 'tom',
          ja: 'ええ、{行|い}きましょう。{何|なに}が{食|た}べたいですか？',
          meaning: {
            vi: 'Ừ, đi thôi. Bạn muốn ăn gì?',
            en: "Yes, let's go. What do you want to eat?"
          }
        },
        {
          speakerId: 'ken',
          ja: 'ええと……。{今日|きょう}は{牛|ぎゅう}どんが{食|た}べたいです。トムさんは？',
          meaning: {
            vi: 'Ừm... Hôm nay tôi muốn ăn cơm thịt bò. Còn Tom?',
            en: 'Um... Today I want to eat a beef bowl. How about you, Tom?'
          }
        },
        {
          speakerId: 'tom',
          ja: '{私|わたし}はすき{焼|や}きが{食|た}べたいです。',
          meaning: {
            vi: 'Tôi muốn ăn sukiyaki.',
            en: 'I want to eat sukiyaki.'
          }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{駅|えき}の{近|ちか}くのレストランへ{行|い}きましょう。',
          meaning: {
            vi: 'Vậy mình đến nhà hàng gần ga đi.',
            en: "Then let's go to the restaurant near the station."
          }
        },
        {
          speakerId: 'staff',
          ja: 'ご{注|ちゅう}{文|もん}は？',
          meaning: {
            vi: 'Các anh dùng món gì ạ?',
            en: 'What would you like to order?'
          }
        },
        {
          speakerId: 'tom',
          ja: 'すき{焼|や}き{定|てい}{食|しょく}をお{願|ねが}いします。',
          meaning: {
            vi: 'Cho tôi một suất sukiyaki.',
            en: 'The sukiyaki set meal, please.'
          }
        },
        {
          speakerId: 'ken',
          ja: '{私|わたし}は{牛|ぎゅう}どんをお{願|ねが}いします。',
          meaning: {
            vi: 'Còn tôi thì lấy một bát cơm thịt bò.',
            en: 'A beef bowl for me, please.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'はい。{少|しょう}{々|しょう}お{待|ま}ちください。',
          meaning: {
            vi: 'Vâng. Xin vui lòng đợi một chút ạ.',
            en: 'Certainly. Please wait a moment.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'ごちそうさまでした。',
          meaning: {
            vi: 'Cảm ơn chị, bữa ăn ngon lắm ạ.',
            en: 'Thank you, that was delicious.'
          }
        },
        {
          speakerId: 'staff',
          ja: '{１,９５０|せんきゅうひゃくごじゅう}{円|えん}でございます。',
          meaning: {
            vi: 'Hết 1.950 yên ạ.',
            en: 'That will be 1,950 yen.'
          }
        },
        {
          speakerId: 'ken',
          ja: 'すみません、{別|べつ}{々|べつ}にお{願|ねが}いします。',
          meaning: {
            vi: 'Chị ơi, chị tính riêng giúp chúng tôi nhé.',
            en: 'Excuse me, could we pay separately, please?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'はい。すき{焼|や}き{定|てい}{食|しょく}は{１,２００|せんにひゃく}{円|えん}、{牛|ぎゅう}どんは{７５０|ななひゃくごじゅう}{円|えん}です。',
          meaning: {
            vi: 'Vâng. Suất sukiyaki 1.200 yên, cơm thịt bò 750 yên ạ.',
            en: 'Certainly. The sukiyaki set meal is 1,200 yen, and the beef bowl is 750 yen.'
          }
        },
        {
          speakerId: 'ken',
          ja: 'はい、{７５０|ななひゃくごじゅう}{円|えん}です。',
          meaning: {
            vi: 'Vâng, tôi gửi chị 750 yên ạ.',
            en: 'Here you are, 750 yen.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson13-weekend',
      title: {
        vi: 'Kế hoạch cuối tuần',
        en: 'Weekend plans'
      },
      summary: {
        vi: 'Yuki hỏi Tom cuối tuần làm gì, rồi hai người hẹn đi cùng nhau.',
        en: 'Yuki asks Tom about his weekend, and they arrange to go out together.'
      },
      speakers: [
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        },
        {
          id: 'tom',
          name: 'トム',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'トムさん、{週|しゅう}{末|まつ}は{何|なに}をしますか？',
          meaning: {
            vi: 'Tom, cuối tuần bạn sẽ làm gì?',
            en: 'What are you doing this weekend, Tom?'
          }
        },
        {
          speakerId: 'tom',
          ja: '{友|とも}{達|だち}と{川|かわ}へ{釣|つ}りに{行|い}きます。',
          meaning: {
            vi: 'Tôi ra sông câu cá với bạn bè.',
            en: "I'm going fishing at the river with a friend."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'いいですね。{私|わたし}もどこか{行|い}きたいです。',
          meaning: {
            vi: 'Hay quá nhỉ. Tôi cũng muốn đi đâu đó.',
            en: 'How nice. I want to go somewhere too.'
          }
        },
        {
          speakerId: 'tom',
          ja: 'いっしょに{行|い}きませんか？',
          meaning: {
            vi: 'Bạn có muốn đi cùng không?',
            en: 'Would you like to come with us?'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'ええ、{行|い}きたいです。',
          meaning: {
            vi: 'Ừ, tôi muốn đi.',
            en: "Yes, I'd like to."
          }
        },
        {
          speakerId: 'tom',
          ja: 'じゃ、{日|にち}{曜|よう}{日|び}の{朝|あさ}{６|ろく}{時|じ}に{駅|えき}で{会|あ}いましょう。',
          meaning: {
            vi: 'Vậy 6 giờ sáng chủ nhật mình gặp nhau ở ga nhé.',
            en: "Then let's meet at the station at 6 on Sunday morning."
          }
        },
        {
          speakerId: 'yuki',
          ja: 'ええ、そうしましょう。',
          meaning: {
            vi: 'Ừ, vậy đi.',
            en: "Yes, let's do that."
          }
        }
      ]
    },
    {
      id: 'conv-lesson13-birthday-present',
      title: {
        vi: 'Quà sinh nhật',
        en: 'A birthday present'
      },
      summary: {
        vi: 'Ken hỏi Lin muốn quà gì cho sinh nhật tuần sau.',
        en: 'Ken asks Lin what she wants for her birthday next week.'
      },
      speakers: [
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        },
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        }
      ],
      lines: [
        {
          speakerId: 'ken',
          ja: '{来|らい}{週|しゅう}はリンさんの{誕|たん}{生|じょう}{日|び}ですね。{何|なに}が{欲|ほ}しいですか？',
          meaning: {
            vi: 'Tuần sau là sinh nhật Lin nhỉ. Bạn muốn quà gì?',
            en: "It's your birthday next week, isn't it, Lin? What would you like?"
          }
        },
        {
          speakerId: 'lin',
          ja: 'ええと……。{新|あたら}しい{靴|くつ}が{欲|ほ}しいです。',
          meaning: {
            vi: 'Ừm... Tôi muốn có một đôi giày mới.',
            en: 'Um... I want new shoes.'
          }
        },
        {
          speakerId: 'ken',
          ja: 'じゃ、{週|しゅう}{末|まつ}デパートへ{買|か}いに{行|い}きませんか？',
          meaning: {
            vi: 'Vậy cuối tuần mình đi cửa hàng bách hóa mua nhé?',
            en: 'Then would you like to go to the department store this weekend to buy some?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'いいですね。{行|い}きましょう。',
          meaning: {
            vi: 'Hay đấy. Mình đi nhé.',
            en: "Sounds good. Let's go."
          }
        }
      ]
    },
    {
      id: 'conv-lesson13-thirsty',
      title: {
        vi: 'Sau cuộc họp dài',
        en: 'After a long meeting'
      },
      summary: {
        vi: 'Họp xong, chị Sato than mệt và nói chuyện với anh Miller.',
        en: 'After a meeting, Ms. Sato tells Mr. Miller how tired she is.'
      },
      speakers: [
        {
          id: 'sato',
          name: '佐藤',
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
          speakerId: 'sato',
          ja: '{今日|きょう}は{何|なに}もしたくないです。{疲|つか}れました。',
          meaning: {
            vi: 'Hôm nay tôi chẳng muốn làm gì cả. Mệt rồi.',
            en: "I don't want to do anything today. I'm tired."
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですね。{会|かい}{議|ぎ}は{大|たい}{変|へん}でしたね。',
          meaning: {
            vi: 'Vâng, cuộc họp mệt thật.',
            en: "Yes, the meeting was tough, wasn't it?"
          }
        },
        {
          speakerId: 'sato',
          ja: 'のどが{渇|かわ}きました。{何|なに}か{飲|の}みたいです。',
          meaning: {
            vi: 'Tôi khát rồi, muốn uống thứ gì đó.',
            en: "I'm thirsty. I want to drink something."
          }
        },
        {
          speakerId: 'miller',
          ja: 'じゃ、{喫|きっ}{茶|さ}{店|てん}へ{行|い}きましょう。',
          meaning: {
            vi: 'Vậy mình ra quán cà phê đi.',
            en: "Then let's go to a cafe."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N が {欲|ほ}しい',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{新|あたら}しいパソコンが{欲|ほ}しいです。',
          meaning: {
            vi: 'Tôi muốn có một chiếc máy tính mới.',
            en: 'I want a new computer.'
          }
        }
      ],

      clozes: [
        {
          before: '{私|わたし}は{友|とも}{達|だち}',
          answer: 'が',
          after: '{欲|ほ}しいです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Tôi muốn có bạn bè.',
            en: 'I want friends.'
          }
        },
        {
          before: '{今|いま}、{何|なに}がいちばん',
          answer: '{欲|ほ}しい',
          after: 'ですか？',
          distractors: ['{欲|ほ}しく', '{欲|ほ}しかった', '{欲|ほ}しくない'],
          meaning: {
            vi: 'Bây giờ anh/chị muốn có gì nhất?',
            en: 'What do you want most right now?'
          }
        },
        {
          before: '「{子|こ}どもが{欲|ほ}しいですか？」「いいえ、',
          answer: '{欲|ほ}しくないです',
          after: '。」',
          distractors: ['{欲|ほ}しいです', '{欲|ほ}しいじゃありません', '{欲|ほ}しくなかったです'],
          meaning: {
            vi: 'Anh/Chị có muốn có con không? - Không, tôi không muốn.',
            en: "Do you want children? - No, I don't."
          }
        }
      ],
      title: {
        vi: 'Muốn có gì',
        en: 'Wanting something'
      },
      explanation: {
        vi: 'Muốn có vật gì hay có ai (bạn bè, con cái, ...) thì dùng N が {欲|ほ}しい. Trợ từ là が, không dùng を. Còn muốn làm gì thì dùng [V-たい](n5-13: V-stem + たい). {欲|ほ}しい chia như tính từ い: không muốn có là {欲|ほ}しくないです. Thường dùng để nói mong muốn của mình hoặc hỏi người nghe, không dùng để nói mong muốn của người thứ ba.',
        en: 'To say that you want a thing or a person (friends, children, ...), use N が {欲|ほ}しい. The particle is が, not を. To say that you want to do something, use [V-たい](n5-13: V-stem + たい). {欲|ほ}しい conjugates like an い-adjective: "do not want" is {欲|ほ}しくないです. It is normally used about yourself or to ask the listener, not to say what a third person wants.'
      },

      examples: [
        {
          ja: '{私|わたし}は{友|とも}{達|だち}が{欲|ほ}しいです。',
          meaning: {
            vi: 'Tôi muốn có bạn bè.',
            en: 'I want friends.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Trả lời: はい、{欲|ほ}しいです (có) hoặc いいえ、{欲|ほ}しくないです (không).',
          en: 'Answer: はい、{欲|ほ}しいです (yes) or いいえ、{欲|ほ}しくないです (no).'
        },
        examples: [
          {
            ja: '{今|いま}、{何|なに}がいちばん{欲|ほ}しいですか？',
            meaning: {
              vi: 'Bây giờ anh muốn có gì nhất?',
              en: 'What do you want most right now?'
            },

            dialogueGroup: 'qa-13-1-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{新|あたら}しいパソコンが{欲|ほ}しいです。',
            meaning: {
              vi: 'Tôi muốn có một chiếc máy tính mới.',
              en: 'I want a new computer.'
            },

            dialogueGroup: 'qa-13-1-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{新|あたら}しいカメラが{欲|ほ}しいですか？',
            meaning: {
              vi: 'Anh có muốn một chiếc máy ảnh mới không?',
              en: 'Do you want a new camera?'
            },

            dialogueGroup: 'qa-13-1-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{欲|ほ}しくないです。',
            meaning: {
              vi: 'Không, tôi không muốn.',
              en: "No, I don't."
            },

            dialogueGroup: 'qa-13-1-2',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-stem + たい',
      flashcardSentences: [
        {
          ja: '{冷|つめ}たいビールを{飲|の}みたいです。',
          meaning: {
            vi: 'Tôi muốn uống bia lạnh.',
            en: 'I want to drink a cold beer.'
          }
        },
        {
          ja: '{今日|きょう}はどこへも{行|い}きたくないです。',
          meaning: {
            vi: 'Hôm nay tôi không muốn đi đâu cả.',
            en: "I don't want to go anywhere today."
          }
        }
      ],
      clozes: [
        {
          before: '{沖|おき}{縄|なわ}へ',
          answer: '{行|い}きたい',
          after: 'です。',
          distractors: ['{行|い}きたくない', '{行|い}きます', '{行|い}くたい'],
          meaning: {
            vi: 'Tôi muốn đi Okinawa.',
            en: 'I want to go to Okinawa.'
          }
        },
        {
          before: '{疲|つか}れましたから、{何|なに}も',
          answer: 'したくない',
          after: 'です。',
          distractors: ['したい', 'したかった', 'しないたい'],
          meaning: {
            vi: 'Tôi mệt nên không muốn làm gì cả.',
            en: "I'm tired, so I don't want to do anything."
          }
        },
        {
          before: '{神|こう}{戸|べ}で{何|なに}を',
          answer: '{買|か}いたい',
          after: 'ですか？',
          distractors: ['{買|か}うたい', '{買|か}いたくない', '{買|か}いました'],
          meaning: {
            vi: 'Anh/Chị muốn mua gì ở Kobe?',
            en: 'What do you want to buy in Kobe?'
          }
        }
      ],
      title: {
        vi: 'Muốn làm gì',
        en: 'Wanting to do something'
      },
      explanation: {
        vi: 'Bỏ ます, thêm たい để nói muốn làm gì. Tân ngữ có thể dùng を hoặc が. Chia như tính từ い: {食|た}べたいです (muốn ăn) → {食|た}べたくないです (không muốn ăn). Dùng để nói mong muốn của mình hoặc hỏi người nghe.\nKhi mời thì không hỏi 〜たいですか hay {欲|ほ}しいですか, mà nói [〜ませんか](n5-6: V ませんか) hoặc [いかがですか](n5-8: N は どう ですか): コーヒーを {飲|の}みませんか.',
        en: 'Drop ます and add たい to say that you want to do something. The object can take を or が. It conjugates like an い-adjective: {食|た}べたいです (want to eat) → {食|た}べたくないです (do not want to eat). Use it about yourself or to ask the listener.\nWhen you invite someone or offer something, do not ask 〜たいですか or {欲|ほ}しいですか. Say [〜ませんか](n5-6: V ませんか) or [いかがですか](n5-8: N は どう ですか): コーヒーを {飲|の}みませんか.'
      },

      examples: [
        {
          ja: '{沖|おき}{縄|なわ}へ{行|い}きたいです。',
          meaning: {
            vi: 'Tôi muốn đi Okinawa.',
            en: 'I want to go to Okinawa.'
          }
        },
        {
          ja: 'てんぷらを{食|た}べたいです。',
          meaning: {
            vi: 'Tôi muốn ăn tempura.',
            en: 'I want to eat tempura.'
          }
        },
        {
          ja: '{疲|つか}れましたから、{何|なに}もしたくないです。',
          meaning: {
            vi: 'Tôi mệt nên không muốn làm gì cả.',
            en: "I'm tired, so I don't want to do anything."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Câu hỏi có hay không thì nhắc lại động từ: はい、{行|い}きたいです (có) hoặc いいえ、{行|い}きたくないです (không).',
          en: 'For a yes/no question, repeat the verb: はい、{行|い}きたいです (yes) or いいえ、{行|い}きたくないです (no).'
        },
        examples: [
          {
            ja: '{神|こう}{戸|べ}で{何|なに}を{買|か}いたいですか？',
            meaning: {
              vi: 'Chị muốn mua gì ở Kobe?',
              en: 'What do you want to buy in Kobe?'
            },

            dialogueGroup: 'qa-13-2-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: '{靴|くつ}を{買|か}いたいです。',
            meaning: {
              vi: 'Tôi muốn mua một đôi giày.',
              en: 'I want to buy shoes.'
            },

            dialogueGroup: 'qa-13-2-1',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'Place へ V / N に {行|い}きます',
      flashcardSentences: [
        {
          ja: 'デパートへ{靴|くつ}を{買|か}いに{行|い}きます。',
          meaning: {
            vi: 'Tôi đi cửa hàng bách hóa để mua giày. (nói mục đích của việc đi, cách nói hằng ngày)',
            en: "I'm going to the department store to buy shoes. (the everyday way to say why you are going)"
          }
        },
        {
          ja: '{公|こう}{園|えん}へ{散|さん}{歩|ぽ}に{行|い}きます。',
          meaning: {
            vi: 'Tôi ra công viên đi dạo.',
            en: "I'm going to the park for a walk."
          }
        }
      ],

      clozes: [
        {
          before: '{神|こう}{戸|べ}へ{買|か}い{物|もの}',
          answer: 'に',
          after: '{行|い}きます。',
          distractors: ['で', 'を', 'が'],
          meaning: {
            vi: 'Tôi đi Kobe để mua sắm.',
            en: "I'm going to Kobe to shop."
          }
        },
        {
          before: '{日|に}{本|ほん}',
          answer: 'へ',
          after: '{美|び}{術|じゅつ}の{勉|べん}{強|きょう}に{来|き}ました。',
          distractors: ['を', 'で', 'が'],
          meaning: {
            vi: 'Tôi đến Nhật để học mỹ thuật.',
            en: 'I came to Japan to study art.'
          }
        },
        {
          before: 'デパートへ{靴|くつ}を',
          answer: '{買|か}い',
          after: 'に{行|い}きます。',
          distractors: ['{買|か}います', '{買|か}う', '{買|か}いました'],
          meaning: {
            vi: 'Tôi đi cửa hàng bách hóa để mua giày.',
            en: "I'm going to the department store to buy shoes."
          }
        }
      ],
      title: {
        vi: 'Đi để làm gì',
        en: 'Going somewhere to do something'
      },
      explanation: {
        vi: 'Đặt mục đích + に trước {行|い}きます/{来|き}ます/{帰|かえ}ります.\n- Động từ: bỏ ます, thêm に ({見|み}ます → {見|み}に).\n- Danh từ: thêm に (スキーに). Với động từ có dạng danh từ + します như {買|か}い{物|もの}します, {食|しょく}{事|じ}します, {散|さん}{歩|ぽ}します, bỏ します, giữ danh từ ({買|か}い{物|もの}に). Nếu trước đó có を thì đổi を thành の: {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}します → {日|に}{本|ほん}{語|ご}の {勉|べん}{強|きょう}に {行|い}きます.\n- Danh từ chỉ sự kiện (お{祭|まつ}り, コンサート): thêm に nghĩa là đi xem lễ hội, đi nghe hòa nhạc, ...\nHỏi mục đích: {何|なに}を しに {行|い}きますか (đi để làm gì?).',
        en: 'Put the purpose + に before {行|い}きます/{来|き}ます/{帰|かえ}ります.\n- Verbs: drop ます and add に ({見|み}ます → {見|み}に).\n- Nouns: add に (スキーに). With verbs made of a noun + します, such as {買|か}い{物|もの}します, {食|しょく}{事|じ}します and {散|さん}{歩|ぽ}します, drop します and keep the noun ({買|か}い{物|もの}に). If there is an を before it, change を to の: {日|に}{本|ほん}{語|ご}を {勉|べん}{強|きょう}します → {日|に}{本|ほん}{語|ご}の {勉|べん}{強|きょう}に {行|い}きます.\n- Nouns for events (お{祭|まつ}り, コンサート): adding に means going to see the festival, going to hear the concert, ...\nTo ask about the purpose: {何|なに}を しに {行|い}きますか (what are you going there to do?).'
      },

      examples: [
        {
          ja: '{神|こう}{戸|べ}へ{買|か}い{物|もの}に{行|い}きます。',
          meaning: {
            vi: 'Tôi đi Kobe để mua sắm.',
            en: "I'm going to Kobe to shop."
          }
        },
        {
          ja: '{川|かわ}へ{泳|およ}ぎに{行|い}きます。',
          meaning: {
            vi: 'Tôi ra sông bơi.',
            en: "I'm going to the river to swim."
          }
        },
        {
          ja: '{日|に}{本|ほん}へ{美|び}{術|じゅつ}の{勉|べん}{強|きょう}に{来|き}ました。',
          meaning: {
            vi: 'Tôi đến Nhật để học mỹ thuật.',
            en: 'I came to Japan to study art.'
          }
        },
        {
          ja: 'あした{京|きょう}{都|と}のお{祭|まつ}りに{行|い}きます。',
          meaning: {
            vi: 'Ngày mai tôi đi Kyoto xem lễ hội.',
            en: "Tomorrow I'm going to Kyoto for the festival."
          }
        },
        {
          ja: '{冬|ふゆ}{休|やす}みに{北|ほっ}{海|かい}{道|どう}へスキーに{行|い}きました。',
          meaning: {
            vi: 'Nghỉ đông tôi đã đi Hokkaido trượt tuyết.',
            en: 'During winter vacation I went to Hokkaido to ski.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{日|に}{本|ほん}へ{何|なに}をしに{来|き}ましたか？',
            meaning: {
              vi: 'Anh đến Nhật để làm gì?',
              en: 'What did you come to Japan to do?'
            },
            dialogueGroup: 'qa-13-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{美|び}{術|じゅつ}の{勉|べん}{強|きょう}に{来|き}ました。',
            meaning: {
              vi: 'Tôi đến để học mỹ thuật.',
              en: 'I came to study art.'
            },
            dialogueGroup: 'qa-13-3-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'どこか / {何|なに}か',
      flashcardSentences: [
        {
          ja: '{何|なに}か{食|た}べたいです。',
          meaning: {
            vi: 'Tôi muốn ăn gì đó.',
            en: 'I want to eat something.'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}どこか{行|い}きましたか？',
          meaning: {
            vi: 'Hôm chủ nhật anh/chị có đi đâu không?',
            en: 'Did you go anywhere on Sunday?'
          }
        },
        {
          ja: 'はい、デパートへ{行|い}きました。',
          meaning: {
            vi: 'Có, tôi đã đi cửa hàng bách hóa. (trả lời câu "Hôm chủ nhật anh/chị có đi đâu không?")',
            en: 'Yes, I went to a department store. (answer to "Did you go anywhere on Sunday?")'
          }
        }
      ],

      clozes: [
        {
          before: 'のどが{渇|かわ}きましたから、',
          answer: '{何|なに}か',
          after: '{飲|の}みたいです。',
          distractors: ['{何|なに}', '{何|なに}も', 'どこか'],
          meaning: {
            vi: 'Tôi khát nên muốn uống thứ gì đó.',
            en: "I'm thirsty, so I want to drink something."
          }
        },
        {
          before: '{冬|ふゆ}{休|やす}みは',
          answer: 'どこか',
          after: '{行|い}きましたか？',
          distractors: ['どこ', 'どこも', '{何|なに}か'],
          meaning: {
            vi: 'Nghỉ đông anh/chị có đi đâu không?',
            en: 'Did you go anywhere during winter vacation?'
          }
        },
        {
          before: '「{何|なに}か{食|た}べますか？」「いいえ、',
          answer: '{何|なに}も',
          after: '{食|た}べたくないです。」',
          distractors: ['{何|なに}か', '{何|なに}', 'どこも'],
          meaning: {
            vi: 'Anh/Chị có ăn gì không? - Không, tôi không muốn ăn gì cả.',
            en: "Will you have something to eat? - No, I don't want to eat anything."
          }
        }
      ],
      title: {
        vi: 'Nơi nào đó, thứ gì đó',
        en: 'Somewhere, something'
      },
      explanation: {
        vi: 'Dùng khi không biết hoặc không cần nói rõ là nơi nào, thứ gì: どこか là "đâu đó", {何|なに}か là "gì đó". Trợ từ へ và を sau chúng thường được lược bỏ.\nCâu hỏi có どこか khác câu hỏi có どこ:\n- どこか {行|い}きましたか hỏi có đi đâu không, nên trả lời có hoặc không: はい、{北|ほっ}{海|かい}{道|どう}へ {行|い}きました hoặc いいえ、どこへも {行|い}きませんでした (không đi đâu cả).\n- どこへ {行|い}きましたか hỏi đã đi đâu, phải trả lời bằng tên một nơi.\nLưu ý: trong {冬|ふゆ}{休|やす}みは どこか {行|い}きましたか (nghỉ đông có đi đâu không?), は không thuộc mẫu どこか. Nó đi sau từ chỉ thời gian để lấy lúc đó làm chủ đề của câu.',
        en: 'Use these when you don\'t know or don\'t need to say exactly where or what: どこか means "somewhere", {何|なに}か means "something". The particles へ and を after them are usually left out. In a question, English often says "anywhere" or "anything" for these words, but "not ... anywhere" and "not ... anything" are どこへも and {何|なに}も.\nA question with どこか is different from one with どこ:\n- どこか {行|い}きましたか asks whether you went anywhere, so the answer is yes or no: はい、{北|ほっ}{海|かい}{道|どう}へ {行|い}きました or いいえ、どこへも {行|い}きませんでした (I didn\'t go anywhere).\n- どこへ {行|い}きましたか asks where you went, so you must answer with the name of a place.\nNote: in {冬|ふゆ}{休|やす}みは どこか {行|い}きましたか (did you go anywhere over the winter vacation?), the は is not part of the どこか pattern. It comes after the time word to make that time the topic of the sentence.'
      },

      examples: [
        {
          ja: 'のどが{渇|かわ}きましたから、{何|なに}か{飲|の}みたいです。',
          meaning: {
            vi: 'Tôi khát nên muốn uống thứ gì đó.',
            en: "I'm thirsty, so I want to drink something."
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{冬|ふゆ}{休|やす}みはどこか{行|い}きましたか？',
            meaning: {
              vi: 'Nghỉ đông anh có đi đâu không?',
              en: 'Did you go anywhere during winter vacation?'
            },

            dialogueGroup: 'qa-13-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'はい。{北|ほっ}{海|かい}{道|どう}へスキーに{行|い}きました。',
            meaning: {
              vi: 'Có. Tôi đã đi Hokkaido trượt tuyết.',
              en: 'Yes. I went to Hokkaido to ski.'
            },

            dialogueGroup: 'qa-13-4-1',
            speaker: {
              name: 'アレックス',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'ご〜',
      flashcardSentences: [
        {
          ja: 'ご{家|か}{族|ぞく}は{何|なん}{人|にん}ですか？',
          meaning: {
            vi: 'Gia đình anh/chị có mấy người ạ?',
            en: 'How many people are in your family? (polite)'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: 'ご',
          after: '{注|ちゅう}{文|もん}は？',
          distractors: ['お', 'の', 'も'],
          meaning: {
            vi: 'Anh/Chị dùng món gì ạ?',
            en: 'What would you like to order?'
          }
        },
        {
          before: '{私|わたし}の',
          answer: '{家|か}{族|ぞく}',
          after: 'は{５|ご}{人|にん}です。',
          distractors: ['ご{家|か}{族|ぞく}', 'お{家|か}{族|ぞく}', 'ご{両|りょう}{親|しん}'],
          meaning: {
            vi: 'Gia đình tôi có 5 người.',
            en: 'There are five people in my family.'
          }
        },
        {
          before: '',
          answer: 'ご',
          after: '{主|しゅ}{人|じん}はどこですか？',
          distractors: ['お', 'の', 'も'],
          meaning: {
            vi: 'Chồng chị đang ở đâu ạ?',
            en: 'Where is your husband? (polite)'
          }
        }
      ],
      title: {
        vi: 'Tiền tố lịch sự ご',
        en: 'Polite prefix ご'
      },
      explanation: {
        vi: 'Gắn ご trước một số từ để nói lịch sự về người nghe hoặc những gì của họ: ご{注|ちゅう}{文|もん} (món anh/chị gọi), ご{家|か}{族|ぞく} (gia đình anh/chị). Có từ lại dùng お: お{国|くに}, お{仕|し}{事|ごと}. Từ nào đi với ご hay お thì học theo từng từ, và không dùng khi nói về tên, gia đình, công việc của chính mình. Những từ luôn có sẵn お hay ご như お{茶|ちゃ}, お{金|かね}, ごはん thì ai cũng dùng được.',
        en: 'Add ご before certain words to speak politely about the listener or what belongs to them: ご{注|ちゅう}{文|もん} (your order), ご{家|か}{族|ぞく} (your family). Other words take お: お{国|くに}, お{仕|し}{事|ごと}. Learn word by word which one takes ご and which takes お, and do not use them for your own name, family or work. Words that always come with お or ご, like お{茶|ちゃ}, お{金|かね} and ごはん, can be used by anyone.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'ご{注|ちゅう}{文|もん}は？',
            meaning: {
              vi: 'Anh dùng món gì ạ?',
              en: 'What would you like to order?'
            },

            dialogueGroup: 'qa-13-5-1',
            speaker: {
              name: '店員',
              gender: 'female'
            }
          },
          {
            ja: '{牛|ぎゅう}どんをお{願|ねが}いします。',
            meaning: {
              vi: 'Cho tôi một bát cơm thịt bò.',
              en: 'A beef bowl, please.'
            },

            dialogueGroup: 'qa-13-5-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
