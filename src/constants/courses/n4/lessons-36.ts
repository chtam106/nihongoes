import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 36 (V-dict ように, ようになりました, ように, ～から). */
export const n4Lesson36: Lesson<Bilingual> = {
  id: 'lesson-36',
  number: 36,
  title: {
    vi: 'Tôi đã đọc được chữ kanji rồi',
    en: 'I can read kanji now'
  },
  focus: {
    vi: 'Nói mục đích với V-nguyên dạng ように, mô tả thay đổi với ようになりました, nhờ nhẹ nhàng với ように, và nêu lý do với tính từ な ～から.',
    en: 'State a purpose with dictionary form + ように, describe a change with ようになりました, make gentle requests with ように, and give reasons with な-adjective + だから.'
  },
  vocab: [
    {
      word: 'あいます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'gặp [tai nạn]',
        en: 'to meet with, to have [an accident]'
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
        vi: 'quá [7 giờ]',
        en: "to pass, to be past [7 o'clock]"
      }
    },
    {
      word: '{慣|な}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'quen với [công việc]',
        en: 'to get used to [work]'
      }
    },
    {
      word: '{腐|くさ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'bị hỏng, bị thiu [thức ăn ~]',
        en: 'to go bad, to rot [food]'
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
      word: 'ラッシュ',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'rush - giờ cao điểm',
        en: 'rush hour'
      }
    },
    {
      word: '{宇|う}{宙|ちゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vũ trụ',
        en: 'space, the universe'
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
        vi: 'hàng tuần',
        en: 'every week'
      }
    },
    {
      word: '{毎|まい}{月|つき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hàng tháng',
        en: 'every month'
      }
    },
    {
      word: '{毎|まい}{年|とし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hàng năm',
        en: 'every year'
      }
    },
    {
      word: 'このごろ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'dạo này',
        en: 'these days'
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
      word: '{上|じょう}{手|ず}に',
      partOfSpeech: 'adverb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'giỏi, khéo',
        en: 'well, skillfully'
      }
    },
    {
      word: 'できるだけ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'trong khả năng có thể',
        en: 'as much as possible'
      }
    },
    {
      word: 'ほとんど',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'hầu hết, phần lớn (khẳng định); gần như hoàn toàn (phủ định)',
        en: 'almost all, most (affirmative); hardly, almost not at all (negative)'
      }
    },
    {
      word: 'お{客|きゃく}{様|さま}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'quý khách',
        en: 'guest, customer (respectful)'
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
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'khác nhau',
        en: 'to be different, to differ'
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
      word: '{気|き}{持|も}ち',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tâm thế, cảm giác',
        en: 'feeling, attitude'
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
        vi: 'vận chuyển',
        en: 'to transport, to carry'
      }
    },
    {
      word: '{利|り}{用|よう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'sử dụng',
        en: 'to use, to make use of'
      }
    },
    {
      word: '{自|じ}{由|ゆう}に',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'thoải mái, tự do',
        en: 'freely'
      }
    }
  ],
  phrases: [
    {
      word: 'お{客|きゃく}{様|さま}、{今日|きょう}は {特|とく}{別|べつ}な ことを していらっしゃいますか。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Quý khách hôm nay có làm điều gì đặc biệt không?',
        en: 'Are you doing anything special today? (respectful, to a guest)'
      }
    },
    {
      word: '{毎|まい}{日|にち} {運|うん}{動|どう} する ように しています。',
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
          ja: '{今日|きょう}の お{客|きゃく}{様|さま}は {小|お}{川|がわ}{米|よね} さん、{８０歳|はちじゅっさい}です。',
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
          ja: '{毎|まい}{日|にち} {何|なに}か {特|とく}{別|べつ}な ことを されていますか。',
          meaning: {
            vi: 'Ba có làm điều gì đặc biệt mỗi ngày không?',
            en: 'Do you do anything special every day?'
          }
        },
        {
          speakerId: 'yone',
          ja: '{毎|まい}{日|にち} {運|うん}{動|どう}する ように しています。{水|すい}{泳|えい}や {剣|けん}{道|どう}などです。',
          meaning: {
            vi: 'Tôi cố gắng vận động mỗi ngày. Bơi, kiếm đạo, v.v.',
            en: 'I make an effort to exercise every day. I do swimming, kendo and so on.'
          }
        },
        {
          speakerId: 'host',
          ja: '{最|さい}{近|きん} ５００メートル {泳|およ}げる ように なりました。',
          meaning: {
            vi: 'Gần đây bà đã có thể bơi xa được 500 mét.',
            en: 'Recently you became able to swim 500 meters.'
          }
        },
        {
          speakerId: 'yone',
          ja: '{食|しょく}{事|じ}も {大|たい}{切|せつ}に しています。{何|なん}でも {食|た}べますが、{特|とく}に {魚|さかな}が {好|す}きです。',
          meaning: {
            vi: 'Tôi cũng chú ý chuyện ăn uống. Món gì tôi cũng ăn, nhưng đặc biệt thích cá.',
            en: 'I take care over my meals too. I eat everything, but I especially like fish.'
          }
        },
        {
          speakerId: 'host',
          ja: '{本|ほん}{当|とう}に すごいですね。{来|らい}{年|ねん} フランスへ {行|い}くんですか。',
          meaning: {
            vi: 'Thật đáng khâm phục. Sang năm bà định đi đến Pháp à?',
            en: "That's really amazing. Are you going to France next year?"
          }
        },
        {
          speakerId: 'yone',
          ja: 'はい。フランス{語|ご}が {話|はな}せる ように {勉|べん}{強|きょう}しています。「チャレンジする {気|き}{持|も}ち」が {大|たい}{切|せつ}です。',
          meaning: {
            vi: 'Vâng. Tôi đang học để nói được tiếng Pháp. Tinh thần "cái gì cũng thử làm" rất quan trọng.',
            en: "Yes. I'm studying so that I can speak French. Being willing to try new things is important."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'V-dict ように',
      flashcardSentences: [
        {
          ja: 'よく {見|み}える ように、{前|まえ}に {座|すわ}ります。',
          meaning: {
            vi: 'Tôi ngồi phía trước để nhìn cho rõ. (mục đích là một trạng thái hay khả năng, không phải hành động chủ ý)',
            en: 'I sit at the front so that I can see well. (the purpose is a state or an ability, not a deliberate action)'
          }
        },
        {
          ja: '{忘|わす}れない ように、メモします。',
          meaning: {
            vi: 'Tôi ghi chú lại để không quên.',
            en: "I take notes so that I don't forget."
          }
        }
      ],
      clozes: [
        {
          before: '{忘|わす}れない ',
          answer: 'ように',
          after: ' メモします。',
          distractors: ['ために', 'のに', 'ことに'],
          meaning: {
            vi: 'Tôi ghi chú lại để khỏi quên.',
            en: "I take notes so I won't forget."
          }
        },
        {
          before: '{毎|まい}{日|にち} {練|れん}{習|しゅう}して ',
          answer: '{泳|およ}げる',
          after: ' ように しています。',
          distractors: ['{泳|およ}ぐ', '{泳|およ}げた', '{泳|およ}ぎ'],
          meaning: {
            vi: 'Ngày nào tôi cũng luyện tập để bơi được.',
            en: 'I practice every day so that I can swim.'
          }
        },
        {
          before: '{後|うし}ろの {人|ひと}にも {聞|き}こえる ように、{大|おお}きい {声|こえ}で ',
          answer: '{話|はな}して',
          after: ' ください。',
          distractors: ['{話|はな}す', '{話|はな}せる', '{話|はな}した'],
          meaning: {
            vi: 'Hãy nói to để người ngồi sau cũng nghe thấy.',
            en: 'Please speak loudly so that the people at the back can hear too.'
          }
        }
      ],
      title: {
        vi: 'Mục đích với ように (V-nguyên dạng)',
        en: 'Purpose with ように (dictionary form)'
      },
      explanation: {
        vi: 'Thể từ điển (hoặc thể ない) + ように chỉ mục đích, thường đi với động từ khả năng hoặc động từ không ý chí.',
        en: 'Dictionary form (or ない form) + ように shows a purpose. It usually goes with potential verbs or verbs for things you do not control.'
      },
      examples: [
        {
          ja: '{毎|まい}{日|にち} {練|れん}{習|しゅう}して {泳|およ}げる ように しています。',
          meaning: {
            vi: 'Hàng ngày tôi luyện tập để có thể bơi được.',
            en: 'I practice every day so that I can swim.'
          }
        },
        {
          ja: '{忘|わす}れない ように メモします。',
          meaning: {
            vi: 'Tôi ghi chú để không quên.',
            en: "I take notes so that I won't forget."
          }
        }
      ]
    },
    {
      pattern: 'V-dict / ない ようになりました',
      flashcardSentences: [
        {
          ja: '{日|に}{本|ほん}{語|ご}が {話|はな}せる ように なりました。',
          meaning: {
            vi: 'Tôi đã nói được tiếng Nhật.',
            en: 'I can speak Japanese now.'
          }
        },
        {
          ja: '{最|さい}{近|きん} {朝|あさ}ごはんを {食|た}べなく なりました。',
          meaning: {
            vi: 'Dạo này tôi không còn ăn sáng nữa.',
            en: "Lately I've stopped eating breakfast."
          }
        }
      ],
      clozes: [
        {
          before: 'やっと {自|じ}{転|てん}{車|しゃ}に ',
          answer: '{乗|の}れる',
          after: ' ように なりました。',
          distractors: ['{乗|の}る', '{乗|の}られる', '{乗|の}れた'],
          meaning: {
            vi: 'Cuối cùng tôi cũng đã đi được xe đạp.',
            en: 'I can finally ride a bicycle.'
          }
        },
        {
          before:
            '{日|に}{本|ほん}に {来|き}てから、{毎|まい}{朝|あさ} {朝|あさ}ごはんを {食|た}べる ように ',
          answer: 'なりました',
          after: '。',
          distractors: ['しました', 'しています', 'ありました'],
          meaning: {
            vi: 'Từ khi sang Nhật, tôi đã thành thói quen ăn sáng mỗi ngày. (tự nhiên thay đổi, không phải do cố gắng)',
            en: "Since coming to Japan, I've started eating breakfast every morning. (a change that came about naturally, not through effort)"
          }
        },
        {
          before: '{子|こ}どもは {野|や}{菜|さい}を ',
          answer: '{食|た}べなく',
          after: ' なりました。',
          distractors: ['{食|た}べない', '{食|た}べないで', '{食|た}べなくて'],
          meaning: {
            vi: 'Con tôi không còn ăn rau nữa.',
            en: "My child doesn't eat vegetables any more."
          }
        }
      ],
      title: {
        vi: 'Thay đổi khả năng/thói quen (ようになりました)',
        en: 'Change of ability or habit (ようになりました)'
      },
      explanation: {
        vi: 'ように なりました đánh dấu sự thay đổi sang khả năng hoặc thói quen mới. Muốn nói "không còn ~ nữa" thì dùng ～なく なりました.',
        en: 'ように なりました marks a change to a new ability or habit. To say "not ~ any more", use ～なく なりました.'
      },
      examples: [
        {
          ja: 'やっと {自|じ}{転|てん}{車|しゃ}に {乗|の}れる ようになりました。',
          meaning: {
            vi: 'Cuối cùng tôi cũng đi được xe đạp.',
            en: 'I can finally ride a bicycle.'
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: 'ショパンの {曲|きょく}が {弾|ひ}ける ようになりましたか。',
            meaning: {
              vi: 'Anh/chị đã đánh được bản nhạc của Chopin chưa?',
              en: "Can you play Chopin's pieces now?"
            },

            dialogueGroup: 'qa-36-2-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: '……いいえ、まだ {弾|ひ}けません。',
            meaning: {
              vi: '...Chưa, tôi vẫn chưa đánh được.',
              en: "...No, I still can't play them."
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
      pattern: 'V-dict / ない ように (request)',
      flashcardSentences: [
        {
          ja: '{甘|あま}い ものを {食|た}べない ように して います。',
          meaning: {
            vi: 'Tôi cố gắng không ăn đồ ngọt.',
            en: 'I try not to eat sweets.'
          }
        },
        {
          ja: '{毎|まい}{日|にち} {野|や}{菜|さい}を {食|た}べる ように して います。',
          meaning: {
            vi: 'Tôi cố gắng ăn rau mỗi ngày.',
            en: 'I try to eat vegetables every day.'
          }
        },
        {
          ja: 'あしたは {遅|おく}れない ように して ください。',
          meaning: {
            vi: 'Ngày mai cố gắng đừng đến muộn nhé. (nhờ nhẹ nhàng, mong người nghe cố gắng)',
            en: 'Please try not to be late tomorrow. (a gentle request, hoping the listener will make an effort)'
          }
        }
      ],
      clozes: [
        {
          before: '',
          answer: '{遅|ち}{刻|こく}しない',
          after: ' ように して ください。',
          distractors: [
            '{遅|ち}{刻|こく}しなく',
            '{遅|ち}{刻|こく}すない',
            '{遅|ち}{刻|こく}しないで'
          ],
          meaning: {
            vi: 'Xin cố gắng đừng đến muộn.',
            en: 'Please try not to be late.'
          }
        },
        {
          before: 'もっと {野|や}{菜|さい}を {食|た}べる ように ',
          answer: 'して',
          after: ' ください。',
          distractors: ['なって', 'いて', 'あって'],
          meaning: {
            vi: 'Hãy cố gắng ăn nhiều rau hơn.',
            en: 'Please try to eat more vegetables.'
          }
        },
        {
          before: '{夜|よる} {遅|おそ}くまで ゲームを しない ',
          answer: 'ように',
          after: ' して ください。',
          distractors: ['ために', 'のに', 'ないで'],
          meaning: {
            vi: 'Hãy cố gắng đừng chơi game đến khuya.',
            en: 'Please try not to play games until late at night.'
          }
        }
      ],
      title: {
        vi: 'Nhờ nhẹ nhàng với ように',
        en: 'Gentle request with ように'
      },
      explanation: {
        vi: 'V-る / V-ない ように してください: nhờ người nghe cố gắng làm (hoặc tránh làm) việc gì như một thói quen, nhẹ hơn 〜てください. Không dùng khi nhờ làm ngay lúc đó, như nhờ đưa lọ muối.',
        en: 'V-る / V-ない ように してください: ask the listener to try to do (or avoid doing) something as a habit. It is softer than 〜てください. Do not use it for something you want done on the spot, like passing the salt.'
      },
      examples: [
        {
          ja: '{遅|ち}{刻|こく}しない ように してください。',
          meaning: {
            vi: 'Xin đừng đến muộn.',
            en: 'Please try not to be late.'
          }
        },
        {
          ja: 'もっと {野|や}{菜|さい}を {食|た}べる ように してください。',
          meaning: {
            vi: 'Anh/chị cố gắng ăn nhiều rau hơn.',
            en: 'Please try to eat more vegetables.'
          }
        }
      ]
    },
    {
      pattern: 'na-adj / N + だから',
      flashcardSentences: [
        {
          ja: 'きょうは {日|にち}{曜|よう}{日|び}だから、{銀|ぎん}{行|こう}は {休|やす}みです。',
          meaning: {
            vi: 'Hôm nay là chủ nhật nên ngân hàng nghỉ.',
            en: "It's Sunday today, so the bank is closed."
          }
        }
      ],
      clozes: [
        {
          before: 'この {図|と}{書|しょ}{館|かん}は {静|しず}か',
          answer: 'だから',
          after: '、よく ここで {勉|べん}{強|きょう}します。',
          distractors: ['から', 'なから', 'のから'],
          meaning: {
            vi: 'Thư viện này yên tĩnh nên tôi hay học ở đây.',
            en: 'This library is quiet, so I often study here.'
          }
        },
        {
          before: 'あしたは {休|やす}み',
          answer: 'だから',
          after: '、ゆっくり {寝|ね}よう。',
          distractors: ['から', 'なから', 'のから'],
          meaning: {
            vi: 'Mai là ngày nghỉ nên ngủ cho thoải mái thôi. (nói thân mật)',
            en: "Tomorrow is a day off, so I'm going to sleep in. (casual)"
          }
        },
        {
          before: '{外|そと}は ',
          answer: '{寒|さむ}い',
          after: 'から、コートを {着|き}て {行|い}きなさい。',
          distractors: ['{寒|さむ}いだ', '{寒|さむ}', '{寒|さむ}いな'],
          meaning: {
            vi: 'Ngoài trời lạnh nên hãy mặc áo khoác vào rồi đi.',
            en: "It's cold outside, so put on a coat before you go."
          }
        }
      ],
      title: {
        vi: 'Nêu lý do với tính từ な và danh từ (だから)',
        en: 'Reasons with な-adjectives and nouns (だから)'
      },
      explanation: {
        vi: 'Tính từ な và danh từ thêm だ trước から khi nói thân mật, thêm です khi nói lịch sự. Ví dụ: {静|しず}かだから / {静|しず}かですから, {雨|あめ}だから / {雨|あめ}ですから. Không nói {静|しず}かなから. Tính từ い thì đặt thẳng trước から ({高|たか}いから).',
        en: 'な-adjectives and nouns take だ before から in casual speech and です in polite speech. Examples: {静|しず}かだから / {静|しず}かですから, {雨|あめ}だから / {雨|あめ}ですから. Do not say {静|しず}かなから. An い-adjective goes straight before から ({高|たか}いから).'
      },

      examples: [
        {
          ja: 'この {図|と}{書|しょ}{館|かん}は {静|しず}かだから、よく ここで {勉|べん}{強|きょう}します。',
          meaning: {
            vi: 'Thư viện này yên tĩnh nên tôi hay học ở đây.',
            en: 'This library is quiet, so I often study here.'
          }
        },
        {
          ja: 'あしたは {休|やす}みですから、ゆっくり {寝|ね}ます。',
          meaning: {
            vi: 'Ngày mai được nghỉ nên tôi sẽ ngủ thoải mái.',
            en: "Tomorrow is a day off, so I'll sleep in."
          }
        }
      ]
    }
  ]
};
