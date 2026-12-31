import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 5 (going / coming / dates). */
export const n5Lesson5: Lesson<Bilingual> = {
  id: 'lesson-5',
  number: 5,
  title: {
    vi: 'Bạn đi đâu?',
    en: 'Where are you going?'
  },
  focus: {
    vi: 'Nói mình đi đâu, đi bằng gì, đi với ai và vào ngày nào.',
    en: 'Say where you are going, how you get there, who you go with, and on what day.'
  },
  vocab: [
    {
      word: '{行|い}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đi',
        en: 'to go'
      }
    },
    {
      word: '{来|き}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đến, tới (nơi người nói đang ở)',
        en: 'to come (to where the speaker is)'
      }
    },
    {
      word: '{帰|かえ}ります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'về (nhà, nước, ...)',
        en: 'to go back, return (home, to your country, ...)'
      }
    },
    {
      word: '{学|がっ}{校|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trường học',
        en: 'school'
      }
    },
    {
      word: 'スーパー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'supermarket - siêu thị',
        en: 'supermarket'
      }
    },
    {
      word: '{駅|えき}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ga, nhà ga',
        en: 'station'
      }
    },
    {
      word: '{飛|ひ}{行|こう}{機|き}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'máy bay',
        en: 'airplane'
      }
    },
    {
      word: '{船|ふね}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thuyền, tàu thủy',
        en: 'boat, ship'
      }
    },
    {
      word: '{電|でん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tàu điện',
        en: 'train (electric)'
      }
    },
    {
      word: '{地|ち}{下|か}{鉄|てつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tàu điện ngầm',
        en: 'subway'
      }
    },
    {
      word: '{新|しん}{幹|かん}{線|せん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tàu Shinkansen (tàu cao tốc Nhật)',
        en: 'Shinkansen (Japanese bullet train)'
      }
    },
    {
      word: 'バス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bus - xe buýt',
        en: 'bus'
      }
    },
    {
      word: 'タクシー',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'taxi',
        en: 'taxi'
      }
    },
    {
      word: '{自|じ}{転|てん}{車|しゃ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'xe đạp',
        en: 'bicycle'
      }
    },
    {
      word: '{歩|ある}いて',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đi bộ (nói cách đi, không thêm で)',
        en: 'on foot (says how you go, with no で)'
      }
    },
    {
      word: '{人|ひと}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'người',
        en: 'person, people'
      }
    },
    {
      word: '{友|とも}{達|だち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bạn bè, người bạn',
        en: 'friend'
      }
    },
    {
      word: '{彼|かれ}',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'anh ấy; bạn trai (người yêu)',
        en: 'he; boyfriend'
      }
    },
    {
      word: '{彼|かの}{女|じょ}',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'chị ấy; bạn gái (người yêu)',
        en: 'she; girlfriend'
      }
    },
    {
      word: '{家|か}{族|ぞく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'gia đình',
        en: 'family'
      }
    },
    {
      word: '{一人|ひとり}で',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'một mình',
        en: 'alone, by oneself'
      }
    },
    {
      word: '{先|せん}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tuần trước',
        en: 'last week'
      }
    },
    {
      word: '{今|こん}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tuần này',
        en: 'this week'
      }
    },
    {
      word: '{来|らい}{週|しゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tuần sau',
        en: 'next week'
      }
    },
    {
      word: '{先|せん}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tháng trước',
        en: 'last month'
      }
    },
    {
      word: '{今|こん}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tháng này',
        en: 'this month'
      }
    },
    {
      word: '{来|らい}{月|げつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tháng sau',
        en: 'next month'
      }
    },
    {
      word: '{去|きょ}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'năm ngoái',
        en: 'last year'
      }
    },
    {
      word: '{今年|ことし}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'năm nay',
        en: 'this year'
      }
    },
    {
      word: '{来|らい}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sang năm',
        en: 'next year'
      }
    },
    {
      word: '〜{年|ねん}',
      partOfSpeech: 'suffix',
      speech: 'ねん',
      meaning: {
        vi: 'năm ~, ~ năm',
        en: 'the year ~; ~ year(s)'
      }
    },
    {
      word: '{何|なん}{年|ねん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mấy năm, năm bao nhiêu',
        en: 'what year; how many years'
      }
    },
    {
      word: '〜{月|がつ}',
      partOfSpeech: 'suffix',
      speech: 'がつ',
      meaning: {
        vi: 'tháng ~',
        en: 'month ~ (for the names of the months)'
      }
    },
    {
      word: '{何|なん}{月|がつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tháng mấy',
        en: 'what month'
      }
    },
    {
      word: '{一日|ついたち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 1 (1 ngày thì đọc là いちにち)',
        en: 'the 1st of the month ("one day" is read いちにち)'
      }
    },
    {
      word: '{二|ふつ}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 2, 2 ngày',
        en: 'the 2nd; 2 days'
      }
    },
    {
      word: '{三|みっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 3, 3 ngày',
        en: 'the 3rd; 3 days'
      }
    },
    {
      word: '{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 4, 4 ngày',
        en: 'the 4th; 4 days'
      }
    },
    {
      word: '{五|いつ}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 5, 5 ngày',
        en: 'the 5th; 5 days'
      }
    },
    {
      word: '{六|むい}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 6, 6 ngày',
        en: 'the 6th; 6 days'
      }
    },
    {
      word: '{七|なの}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 7, 7 ngày',
        en: 'the 7th; 7 days'
      }
    },
    {
      word: '{八|よう}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 8, 8 ngày',
        en: 'the 8th; 8 days'
      }
    },
    {
      word: '{九|ここの}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 9, 9 ngày',
        en: 'the 9th; 9 days'
      }
    },
    {
      word: '{十|とお}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mồng 10, 10 ngày',
        en: 'the 10th; 10 days'
      }
    },
    {
      word: '{十|じゅう}{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày 14, 14 ngày',
        en: 'the 14th; 14 days'
      }
    },
    {
      word: '{二十日|はつか}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày 20, 20 ngày',
        en: 'the 20th; 20 days'
      }
    },
    {
      word: '{二|に}{十|じゅう}{四|よっ}{日|か}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày 24, 24 ngày',
        en: 'the 24th; 24 days'
      }
    },
    {
      word: '〜{日|にち}',
      partOfSpeech: 'suffix',
      speech: 'にち',
      meaning: {
        vi: 'ngày ~, ~ ngày',
        en: 'day ~ of the month; ~ day(s)'
      }
    },
    {
      word: '{何|なん}{日|にち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mấy, ngày bao nhiêu, mấy ngày',
        en: 'what day of the month; how many days'
      }
    },
    {
      word: 'いつ',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'bao giờ, khi nào',
        en: 'when'
      }
    },
    {
      word: '{誕|たん}{生|じょう}{日|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sinh nhật',
        en: 'birthday'
      }
    },
    {
      word: '〜{番|ばん}{線|せん}',
      partOfSpeech: 'suffix',
      speech: 'ばんせん',
      meaning: {
        vi: 'sân ga số ~',
        en: 'platform ~'
      }
    },
    {
      word: '{次|つぎ}の',
      partOfSpeech: 'determiner',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'tiếp theo, kế tiếp (đứng trước danh từ)',
        en: 'next, following (used before a noun)'
      }
    },
    {
      word: '{普|ふ}{通|つう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tàu thường (dừng ở tất cả các ga)',
        en: 'local train (stops at every station)'
      }
    },
    {
      word: '{急|きゅう}{行|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tàu tốc hành (chỉ dừng ở một số ga)',
        en: 'express train (stops only at some stations)'
      }
    },
    {
      word: '{特|とっ}{急|きゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tàu tốc hành đặc biệt (nhanh hơn, dừng ít ga hơn tàu tốc hành)',
        en: 'limited express train (faster, with fewer stops than an express)'
      }
    }
  ],
  phrases: [
    {
      word: 'そうですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Ừ nhỉ. (đồng ý, đồng cảm)',
        en: "That's true. / Right. (agreeing, sharing a feeling)"
      }
    },
    {
      word: 'ありがとうございました。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Xin cảm ơn anh/chị. (khi việc đã xong, thường kèm どうも)',
        en: 'Thank you very much. (for something already done, often with どうも)'
      }
    },
    {
      word: 'どういたしまして。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Không có chi. (lịch sự, đáp lời cảm ơn)',
        en: "You're welcome. (a polite reply to thanks)"
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson5-weekend-plans',
      title: {
        vi: 'Kế hoạch cuối tuần',
        en: 'Weekend plans'
      },
      summary: {
        vi: 'Mai và Ken hỏi nhau chủ nhật đi đâu.',
        en: 'Mai and Ken ask each other where they are going on Sunday.'
      },
      speakers: [
        {
          id: 'mai',
          name: 'マイ',
          gender: 'female'
        },
        {
          id: 'ken',
          name: 'ケン',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'mai',
          ja: 'ケンさん、{日|にち}{曜|よう}{日|び}どこへ{行|い}きますか？',
          meaning: {
            vi: 'Ken, chủ nhật bạn đi đâu?',
            en: 'Ken, where are you going on Sunday?'
          }
        },
        {
          speakerId: 'ken',
          ja: '{広|ひろ}{島|しま}へ{行|い}きます。{友|とも}{達|だち}と{行|い}きます。',
          meaning: {
            vi: 'Tôi đi Hiroshima. Đi với bạn bè.',
            en: "I'm going to Hiroshima. I'm going with a friend."
          }
        },
        {
          speakerId: 'mai',
          ja: '{何|なん}で{行|い}きますか？',
          meaning: {
            vi: 'Đi bằng gì?',
            en: 'How are you getting there?'
          }
        },
        {
          speakerId: 'ken',
          ja: '{新|しん}{幹|かん}{線|せん}で{行|い}きます。',
          meaning: {
            vi: 'Đi bằng tàu Shinkansen.',
            en: "I'm going by Shinkansen."
          }
        },
        {
          speakerId: 'mai',
          ja: 'そうですか。',
          meaning: {
            vi: 'Vậy à.',
            en: 'I see.'
          }
        },
        {
          speakerId: 'ken',
          ja: 'マイさんは？',
          meaning: {
            vi: 'Còn Mai?',
            en: 'How about you, Mai?'
          }
        },
        {
          speakerId: 'mai',
          ja: '{私|わたし}はどこも{行|い}きません。{月|げつ}{曜|よう}{日|び}は{試|し}{験|けん}です。',
          meaning: {
            vi: 'Tôi không đi đâu cả. Thứ hai tôi có bài kiểm tra.',
            en: "I'm not going anywhere. I have an exam on Monday."
          }
        },
        {
          speakerId: 'ken',
          ja: '{大|たい}{変|へん}ですね。',
          meaning: {
            vi: 'Vất vả quá nhỉ.',
            en: 'That must be tough.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson5-birthday',
      title: {
        vi: 'Hỏi sinh nhật',
        en: 'Asking about a birthday'
      },
      summary: {
        vi: 'Yuki và anh Alex hỏi nhau về ngày sinh nhật.',
        en: 'Yuki and Alex ask each other when their birthdays are.'
      },
      speakers: [
        {
          id: 'yuki',
          name: 'ユキ',
          gender: 'female'
        },
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yuki',
          ja: 'アレックスさん、{誕|たん}{生|じょう}{日|び}はいつですか？',
          meaning: {
            vi: 'Anh Alex, sinh nhật anh là khi nào?',
            en: 'Alex, when is your birthday?'
          }
        },
        {
          speakerId: 'alex',
          ja: '{９月|くがつ}{１日|ついたち}です。',
          meaning: {
            vi: 'Ngày mồng 1 tháng 9.',
            en: 'September 1st.'
          }
        },
        {
          speakerId: 'yuki',
          ja: 'そうですか。{来|らい}{週|しゅう}ですね。',
          meaning: {
            vi: 'Vậy à. Tuần sau rồi nhỉ.',
            en: "I see. That's next week, isn't it?"
          }
        },
        {
          speakerId: 'alex',
          ja: 'あ、そうですね。ユキさんの{誕|たん}{生|じょう}{日|び}はいつですか？',
          meaning: {
            vi: 'À, ừ nhỉ. Còn sinh nhật chị là khi nào?',
            en: "Oh, that's true. When is your birthday, Yuki?"
          }
        },
        {
          speakerId: 'yuki',
          ja: '{来|らい}{月|げつ}の{２０日|はつか}です。',
          meaning: {
            vi: 'Ngày 20 tháng sau.',
            en: 'The 20th of next month.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。',
          meaning: {
            vi: 'Vậy à.',
            en: 'I see.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson5-at-the-station',
      title: {
        vi: 'Ở nhà ga',
        en: 'At the station'
      },
      summary: {
        vi: 'Lin hỏi nhân viên nhà ga về chuyến tàu đi Kyoto.',
        en: 'Lin asks a station employee about the train to Kyoto.'
      },
      speakers: [
        {
          id: 'lin',
          name: 'リン',
          gender: 'female'
        },
        {
          id: 'staff',
          name: '駅員',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'lin',
          ja: 'すみません。{次|つぎ}の{電|でん}{車|しゃ}は{何|なん}{時|じ}ですか？',
          meaning: {
            vi: 'Xin lỗi, cho hỏi chuyến tàu tiếp theo lúc mấy giờ ạ?',
            en: 'Excuse me. What time is the next train?'
          }
        },
        {
          speakerId: 'staff',
          ja: '{１０|じゅう}{時|じ}です。「{特|とっ}{急|きゅう}」ですよ。',
          meaning: {
            vi: '10 giờ. Là tàu tốc hành đặc biệt đấy ạ.',
            en: "It's at 10. It's a limited express."
          }
        },
        {
          speakerId: 'lin',
          ja: 'その{電|でん}{車|しゃ}は{京|きょう}{都|と}へ{行|い}きますか？',
          meaning: {
            vi: 'Tàu đó có đi Kyoto không ạ?',
            en: 'Does that train go to Kyoto?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'いいえ、{行|い}きません。{京|きょう}{都|と}は{３|さん}{番|ばん}{線|せん}の「{急|きゅう}{行|こう}」です。',
          meaning: {
            vi: 'Dạ không, tàu đó không đi. Muốn đi Kyoto thì chị đi tàu tốc hành ở sân ga số 3 ạ.',
            en: "No, it doesn't. For Kyoto, take the express from platform 3."
          }
        },
        {
          speakerId: 'lin',
          ja: '{３|さん}{番|ばん}{線|せん}ですね。どうもありがとうございました。',
          meaning: {
            vi: 'Sân ga số 3, đúng không ạ? Cảm ơn anh rất nhiều.',
            en: 'Platform 3, right? Thank you very much.'
          }
        },
        {
          speakerId: 'staff',
          ja: 'どういたしまして。',
          meaning: {
            vi: 'Không có chi ạ.',
            en: "You're welcome."
          }
        }
      ]
    },
    {
      id: 'conv-lesson5-going-home',
      title: {
        vi: 'Về nước',
        en: 'Going back home'
      },
      summary: {
        vi: 'Ken hỏi Lin đến Nhật khi nào và bao giờ về nước.',
        en: 'Ken asks Lin when she came to Japan and when she is going home.'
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
          ja: 'リンさんはいつ{日|に}{本|ほん}へ{来|き}ましたか？',
          meaning: {
            vi: 'Lin, bạn đến Nhật khi nào?',
            en: 'Lin, when did you come to Japan?'
          }
        },
        {
          speakerId: 'lin',
          ja: '{去|きょ}{年|ねん}の{９月|くがつ}に{来|き}ました。',
          meaning: {
            vi: 'Tôi đến hồi tháng 9 năm ngoái.',
            en: 'I came in September last year.'
          }
        },
        {
          speakerId: 'ken',
          ja: '{今年|ことし}、{国|くに}へ{帰|かえ}りますか？',
          meaning: {
            vi: 'Năm nay bạn có về nước không?',
            en: 'Are you going back to your country this year?'
          }
        },
        {
          speakerId: 'lin',
          ja: 'いいえ、{帰|かえ}りません。{来|らい}{年|ねん}の{３|さん}{月|がつ}に{帰|かえ}ります。',
          meaning: {
            vi: 'Không, tôi không về. Tháng 3 sang năm tôi mới về.',
            en: "No, I'm not. I'm going back in March next year."
          }
        },
        {
          speakerId: 'ken',
          ja: 'だれと{帰|かえ}りますか？',
          meaning: {
            vi: 'Bạn về cùng ai?',
            en: 'Who are you going back with?'
          }
        },
        {
          speakerId: 'lin',
          ja: '{一人|ひとり}で{帰|かえ}ります。',
          meaning: {
            vi: 'Tôi về một mình.',
            en: "I'm going back alone."
          }
        },
        {
          speakerId: 'ken',
          ja: 'そうですか。',
          meaning: {
            vi: 'Vậy à.',
            en: 'I see.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N へ {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: 'あした{大|おお}{阪|さか}へ{行|い}きます。',
          meaning: {
            vi: 'Ngày mai tôi đi Osaka.',
            en: "I'm going to Osaka tomorrow."
          }
        },
        {
          ja: 'スーパーへ{行|い}きます。',
          meaning: {
            vi: 'Tôi đi siêu thị. (trả lời câu "Chủ nhật anh/chị đi đâu?")',
            en: 'I\'m going to the supermarket. (answer to "Where are you going on Sunday?")'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}どこへ{行|い}きますか？',
          meaning: {
            vi: 'Chủ nhật anh/chị đi đâu?',
            en: 'Where are you going on Sunday?'
          }
        }
      ],

      clozes: [
        {
          before: '{京|きょう}{都|と}',
          answer: 'へ',
          after: '{行|い}きます。',
          distractors: ['で', 'と', 'を'],
          meaning: {
            vi: 'Tôi đi Kyoto.',
            en: "I'm going to Kyoto."
          }
        },
        {
          before: '{家|うち}へ',
          answer: '{帰|かえ}ります',
          after: '。',
          distractors: ['{行|い}きます', '{来|き}ます', '{休|やす}みます'],
          meaning: {
            vi: 'Tôi về nhà.',
            en: "I'm going home."
          }
        },
        {
          before: '{日|に}{本|ほん}へ',
          answer: '{来|き}ました',
          after: '。',
          distractors: ['{行|い}きました', '{帰|かえ}りました', '{来|き}ます'],
          meaning: {
            vi: 'Tôi đã đến Nhật Bản. (nói khi đang ở Nhật)',
            en: 'I came to Japan. (said while in Japan)'
          }
        }
      ],
      title: {
        vi: 'Điểm đến (へ)',
        en: 'Destination (へ)'
      },
      explanation: {
        vi: 'Với động từ di chuyển, へ chỉ hướng đi. Đọc là "e", không phải "he". Các động từ thường gặp: {行|い}きます (đi), {来|き}ます (đến), {帰|かえ}ります (về). Đi tới một nơi khác thì dùng {行|い}きます, đến nơi mình đang ở thì dùng {来|き}ます. {日|に}{本|ほん}へ {来|き}ました là câu của người đang ở Nhật. きました trong アメリカから きました là quá khứ của {来|き}ます.',
        en: 'With verbs of movement, へ shows where someone is heading. It is read "e", not "he". Common verbs: {行|い}きます (to go), {来|き}ます (to come), {帰|かえ}ります (to go back). Use {行|い}きます for going to another place and {来|き}ます for coming to the place where you are now. {日|に}{本|ほん}へ {来|き}ました is said by someone who is in Japan. The きました in アメリカから きました is the past of {来|き}ます.'
      },

      examples: [
        {
          ja: '{京|きょう}{都|と}へ{行|い}きます。',
          meaning: {
            vi: 'Tôi đi Kyoto.',
            en: "I'm going to Kyoto."
          }
        },
        {
          ja: '{日|に}{本|ほん}へ{来|き}ました。',
          meaning: {
            vi: 'Tôi đã đến Nhật Bản.',
            en: 'I came to Japan.'
          }
        },
        {
          ja: '{家|うち}へ{帰|かえ}ります。',
          meaning: {
            vi: 'Tôi về nhà.',
            en: "I'm going home."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi điểm đến bằng どこへ. Trả lời bằng địa điểm + へ + động từ di chuyển, hoặc nói không đi đâu cả bằng [どこも {行|い}きません](n5-5: どこ [へ] も {行|い}きません).',
          en: 'Ask about the destination with どこへ. Answer with a place + へ + a verb of movement, or use [どこも {行|い}きません](n5-5: どこ [へ] も {行|い}きません) to say you are not going anywhere.'
        },
        examples: [
          {
            ja: 'あしたどこへ{行|い}きますか？',
            meaning: {
              vi: 'Ngày mai anh đi đâu?',
              en: 'Where are you going tomorrow?'
            },
            dialogueGroup: 'where-go',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: '{奈|な}{良|ら}へ{行|い}きます。',
            meaning: {
              vi: 'Tôi đi Nara.',
              en: "I'm going to Nara."
            },
            dialogueGroup: 'where-go',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'どこ [へ] も {行|い}きません',
      flashcardSentences: [
        {
          ja: '{日|にち}{曜|よう}{日|び}はどこへも{行|い}きませんでした。',
          meaning: {
            vi: 'Hôm chủ nhật tôi không đi đâu cả.',
            en: "I didn't go anywhere on Sunday."
          }
        }
      ],

      clozes: [
        {
          before: 'どこも',
          answer: '{行|い}きません',
          after: '。',
          distractors: ['{行|い}きます', '{行|い}きました', '{行|い}きますか'],
          meaning: {
            vi: 'Tôi không đi đâu cả.',
            en: "I'm not going anywhere."
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}どこへも',
          answer: '{行|い}きませんでした',
          after: '。',
          distractors: ['{行|い}きました', '{行|い}きます', '{行|い}きません'],
          meaning: {
            vi: 'Hôm chủ nhật tôi không đi đâu cả.',
            en: "I didn't go anywhere on Sunday."
          }
        },
        {
          before: 'だれ',
          answer: 'も',
          after: '{来|き}ませんでした。',
          distractors: ['は', 'と', 'で'],
          meaning: {
            vi: 'Không có ai đến cả.',
            en: 'No one came.'
          }
        }
      ],
      title: {
        vi: 'Không nơi nào, không gì, không ai',
        en: 'Nowhere, nothing, no one'
      },
      explanation: {
        vi: 'Thêm も sau từ để hỏi và dùng động từ ở dạng phủ định (〜ません, 〜ませんでした) để nói "không ... cả":\n- どこも: không nơi nào cả.\n- {何|なに}も: không gì cả.\n- だれも: không ai cả.\nCó thể giữ hoặc bỏ へ sau どこ: どこへも / どこも.\nLưu ý: cách thêm も này không dùng cho いつ (khi nào). いつも nghĩa là "luôn luôn", không phải "không bao giờ".',
        en: 'To say "not ... at all", add も after a question word and use the verb in the negative (〜ません, 〜ませんでした):\n- どこも: nowhere.\n- {何|なに}も: nothing.\n- だれも: no one.\nYou can keep or drop へ after どこ: どこへも / どこも.\nNote: this does not work with いつ (when). いつも means "always", not "never".'
      },
      examples: [
        {
          ja: 'どこも{行|い}きません。',
          meaning: {
            vi: 'Tôi không đi đâu cả.',
            en: "I'm not going anywhere."
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}どこへも{行|い}きませんでした。',
          meaning: {
            vi: 'Hôm chủ nhật tôi không đi đâu cả.',
            en: "I didn't go anywhere on Sunday."
          }
        },
        {
          ja: '{何|なに}も{勉|べん}{強|きょう}しませんでした。',
          meaning: {
            vi: 'Tôi không học gì cả.',
            en: "I didn't study anything."
          }
        },
        {
          ja: 'だれも{来|き}ませんでした。',
          meaning: {
            vi: 'Không có ai đến cả.',
            en: 'No one came.'
          }
        }
      ]
    },
    {
      pattern: 'N で {行|い}きます / {来|き}ます / {帰|かえ}ります',
      flashcardSentences: [
        {
          ja: '{私|わたし}はバスで{会|かい}{社|しゃ}へ{行|い}きます。',
          meaning: {
            vi: 'Tôi đi làm bằng xe buýt.',
            en: 'I go to work by bus.'
          }
        },
        {
          ja: '{飛|ひ}{行|こう}{機|き}で{行|い}きます。',
          meaning: {
            vi: 'Tôi đi bằng máy bay.',
            en: "I'm going by plane."
          }
        },
        {
          ja: '{東|とう}{京|きょう}へ{何|なん}で{行|い}きますか？',
          meaning: {
            vi: 'Anh/Chị đi Tokyo bằng gì?',
            en: 'How are you getting to Tokyo?'
          }
        },
        {
          ja: '{駅|えき}まで{歩|ある}いて{行|い}きます。',
          meaning: {
            vi: 'Tôi đi bộ đến nhà ga.',
            en: 'I walk to the station.'
          }
        }
      ],

      clozes: [
        {
          before: '{電|でん}{車|しゃ}',
          answer: 'で',
          after: '{行|い}きます。',
          distractors: ['へ', 'と', 'に'],
          meaning: {
            vi: 'Tôi đi bằng tàu điện.',
            en: "I'm going by train."
          }
        },
        {
          before: '{駅|えき}から',
          answer: '{歩|ある}いて',
          after: '{帰|かえ}りました。',
          distractors: ['{歩|ある}いてで', '{電|でん}{車|しゃ}で', '{一人|ひとり}で'],
          meaning: {
            vi: 'Tôi đã đi bộ từ ga về nhà.',
            en: 'I walked home from the station.'
          }
        },
        {
          before: '',
          answer: '{何|なん}で',
          after: '{東|とう}{京|きょう}へ{行|い}きますか？',
          distractors: ['だれと', 'いつ', 'どこへ'],
          meaning: {
            vi: 'Anh/Chị đi Tokyo bằng gì?',
            en: 'How are you getting to Tokyo?'
          }
        }
      ],
      title: {
        vi: 'Phương tiện (で)',
        en: 'Means of transport (で)'
      },
      explanation: {
        vi: 'で đứng sau phương tiện đi lại, nghĩa là "bằng". Đi bộ dùng {歩|ある}いて, không thêm で.',
        en: 'で comes after a means of transport and means "by". For going on foot, use {歩|ある}いて with no で.'
      },

      examples: [
        {
          ja: '{電|でん}{車|しゃ}で{行|い}きます。',
          meaning: {
            vi: 'Tôi đi bằng tàu điện.',
            en: "I'm going by train."
          }
        },
        {
          ja: 'タクシーで{来|き}ました。',
          meaning: {
            vi: 'Tôi đến đây bằng taxi.',
            en: 'I came here by taxi.'
          }
        },
        {
          ja: '{駅|えき}から{歩|ある}いて{帰|かえ}りました。',
          meaning: {
            vi: 'Tôi đã đi bộ từ ga về nhà.',
            en: 'I walked home from the station.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi phương tiện bằng {何|なん}で. Trả lời bằng phương tiện + で, hoặc {歩|ある}いて.',
          en: 'Ask about the means of transport with {何|なん}で. Answer with the transport + で, or with {歩|ある}いて.'
        },

        examples: [
          {
            ja: '{何|なん}で{東|とう}{京|きょう}へ{行|い}きますか？',
            meaning: {
              vi: 'Chị đi Tokyo bằng gì?',
              en: 'How are you getting to Tokyo?'
            },
            dialogueGroup: 'how-go',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          },
          {
            ja: '{新|しん}{幹|かん}{線|せん}で{行|い}きます。',
            meaning: {
              vi: 'Tôi đi bằng tàu Shinkansen.',
              en: "I'm going by Shinkansen."
            },
            dialogueGroup: 'how-go',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N と V',
      flashcardSentences: [
        {
          ja: '{友|とも}{達|だち}とデパートへ{行|い}きました。',
          meaning: {
            vi: 'Tôi đã đi cửa hàng bách hóa với bạn bè.',
            en: 'I went to the department store with a friend.'
          }
        },
        {
          ja: '{家|か}{族|ぞく}と{行|い}きます。',
          meaning: {
            vi: 'Tôi đi với gia đình.',
            en: "I'm going with my family."
          }
        },
        {
          ja: 'だれと{行|い}きますか？',
          meaning: {
            vi: 'Anh/Chị đi với ai?',
            en: 'Who are you going with?'
          }
        },
        {
          ja: '{一人|ひとり}で{行|い}きます。',
          meaning: {
            vi: 'Tôi đi một mình.',
            en: "I'm going alone."
          }
        }
      ],
      clozes: [
        {
          before: '{家|か}{族|ぞく}',
          answer: 'と',
          after: '{日|に}{本|ほん}へ{来|き}ました。',
          distractors: ['を', 'へ', 'の'],
          meaning: {
            vi: 'Tôi đã đến Nhật Bản cùng gia đình.',
            en: 'I came to Japan with my family.'
          }
        },
        {
          before: '',
          answer: '{一人|ひとり}で',
          after: '{東|とう}{京|きょう}へ{行|い}きます。',
          distractors: ['{一人|ひとり}と', '{一人|ひとり}へ', '{一人|ひとり}の'],
          meaning: {
            vi: 'Tôi đi Tokyo một mình.',
            en: "I'm going to Tokyo alone."
          }
        },
        {
          before: '',
          answer: 'だれと',
          after: '{東|とう}{京|きょう}へ{行|い}きますか？',
          distractors: ['だれの', 'だれへ', 'だれも'],
          meaning: {
            vi: 'Anh/Chị đi Tokyo với ai?',
            en: 'Who are you going to Tokyo with?'
          }
        }
      ],
      title: {
        vi: 'Người đi cùng (と)',
        en: 'Who you go with (と)'
      },
      explanation: {
        vi: 'と sau người (hoặc động vật) chỉ người cùng thực hiện hành động. と trong [N1 と N2](n5-4: N1 と N2) nối hai danh từ, nghĩa là "và", còn ở đây nghĩa là "với". Nếu làm một mình, dùng {一人|ひとり}で - không dùng と.',
        en: 'と after a person (or an animal) shows who you do something with. The と in [N1 と N2](n5-4: N1 と N2) joins two nouns and means "and", but here it means "with". If you do it alone, use {一人|ひとり}で, not と.'
      },

      examples: [
        {
          ja: '{家|か}{族|ぞく}と{日|に}{本|ほん}へ{来|き}ました。',
          meaning: {
            vi: 'Tôi đã đến Nhật Bản cùng gia đình.',
            en: 'I came to Japan with my family.'
          }
        },
        {
          ja: '{一人|ひとり}で{東|とう}{京|きょう}へ{行|い}きます。',
          meaning: {
            vi: 'Tôi đi Tokyo một mình.',
            en: "I'm going to Tokyo alone."
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi ai đi cùng bằng だれと. Trả lời bằng người + と + động từ di chuyển.',
          en: 'Ask who someone is going with by using だれと. Answer with a person + と + a verb of movement.'
        },
        examples: [
          {
            ja: 'だれと{東|とう}{京|きょう}へ{行|い}きますか？',
            meaning: {
              vi: 'Bạn đi Tokyo với ai?',
              en: 'Who are you going to Tokyo with?'
            },
            dialogueGroup: 'who-with',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          },
          {
            ja: 'ケンさんと{行|い}きます。',
            meaning: {
              vi: 'Tôi đi với Ken.',
              en: "I'm going with Ken."
            },
            dialogueGroup: 'who-with',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'いつ',
      flashcardSentences: [
        {
          ja: 'いつ{国|くに}へ{帰|かえ}りますか？',
          meaning: {
            vi: 'Khi nào anh/chị về nước?',
            en: 'When are you going back to your country?'
          }
        },
        {
          ja: '{５|ご}{月|がつ}{３日|みっか}です。',
          meaning: {
            vi: 'Ngày 3 tháng 5. (trả lời câu "Sinh nhật anh/chị là khi nào?")',
            en: 'It\'s May 3rd. (answer to "When is your birthday?")'
          }
        },
        {
          ja: '{誕|たん}{生|じょう}{日|び}はいつですか？',
          meaning: {
            vi: 'Sinh nhật anh/chị là khi nào?',
            en: 'When is your birthday?'
          }
        }
      ],
      clozes: [
        {
          before: '{誕|たん}{生|じょう}{日|び}は',
          answer: 'いつ',
          after: 'ですか？',
          distractors: ['どこ', 'だれ', '{何|なん}'],
          meaning: {
            vi: 'Sinh nhật anh/chị là khi nào?',
            en: 'When is your birthday?'
          }
        }
      ],
      title: {
        vi: 'Hỏi khi nào',
        en: 'Asking when'
      },
      explanation: {
        vi: 'Dùng いつ để hỏi một việc xảy ra khi nào. Đặt いつ vào chỗ của từ chỉ thời gian trong câu, và không thêm に sau nó.\n- Hỏi khi nào làm một việc: いつ + động từ.\n- Hỏi ngày của một sự kiện: N は いつですか.\nLưu ý: いつ hỏi thời điểm nói chung. Muốn hỏi cụ thể hơn thì dùng {何|なん}{時|じ} (mấy giờ), {何|なん}{曜|よう}{日|び} (thứ mấy), {何|なん}{月|がつ}{何|なん}{日|にち} (ngày mấy tháng mấy).',
        en: 'Use いつ to ask when something happens. Put いつ where the time word would go in the sentence, and do not add に after it.\n- To ask when someone does something: いつ + verb.\n- To ask the date of an event: N は いつですか.\nNote: いつ asks "when" in general. To ask for something more exact, use {何|なん}{時|じ} (what time), {何|なん}{曜|よう}{日|び} (what day of the week) or {何|なん}{月|がつ}{何|なん}{日|にち} (what date).'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Trả lời bằng từ chỉ thời gian, đặt đúng vào chỗ của いつ. Có thêm に sau từ đó hay không thì xem [cách nói ngày tháng](n5-5: Time words).',
          en: 'Answer with a time word, put right where いつ was. To know whether to add に after it, see [how to say dates and times](n5-5: Time words).'
        },

        examples: [
          {
            ja: 'いつ{日|に}{本|ほん}へ{来|き}ましたか？',
            meaning: {
              vi: 'Chị đến Nhật khi nào?',
              en: 'When did you come to Japan?'
            },

            dialogueGroup: 'qa-5-5-1',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: '{３|さん}{月|がつ}{２５|にじゅうご}{日|にち}に{来|き}ました。',
            meaning: {
              vi: 'Tôi đến ngày 25 tháng 3.',
              en: 'I came on March 25th.'
            },

            dialogueGroup: 'qa-5-5-1',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: '{誕|たん}{生|じょう}{日|び}はいつですか？',
            meaning: {
              vi: 'Sinh nhật anh là khi nào?',
              en: 'When is your birthday?'
            },

            dialogueGroup: 'qa-5-5-2',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: '{６|ろく}{月|がつ}{１３|じゅうさん}{日|にち}です。',
            meaning: {
              vi: 'Ngày 13 tháng 6.',
              en: "It's June 13th."
            },

            dialogueGroup: 'qa-5-5-2',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      },
      parts: [
        {
          pattern: 'Time words',
          flashcardSentences: [
            {
              ja: '{去|きょ}{年|ねん}の{４月|しがつ}に{日|に}{本|ほん}へ{来|き}ました。',
              meaning: {
                vi: 'Tôi đến Nhật vào tháng 4 năm ngoái.',
                en: 'I came to Japan in April last year.'
              }
            },
            {
              ja: '{先|せん}{週|しゅう}{京|きょう}{都|と}へ{行|い}きました。',
              meaning: {
                vi: 'Tuần trước tôi đi Kyoto.',
                en: 'I went to Kyoto last week.'
              }
            }
          ],
          clozes: [
            {
              before: '{去|きょ}{年|ねん}',
              answer: 'の',
              after: '{４月|しがつ}に{日|に}{本|ほん}へ{来|き}ました。',
              distractors: ['に', 'へ', 'と'],
              meaning: {
                vi: 'Tôi đến Nhật vào tháng 4 năm ngoái.',
                en: 'I came to Japan in April last year.'
              }
            },
            {
              before: '{３|さん}{月|がつ}{２５|にじゅうご}{日|にち}',
              answer: 'に',
              after: '{日|に}{本|ほん}へ{来|き}ました。',
              distractors: ['の', 'へ', 'と'],
              meaning: {
                vi: 'Tôi đến Nhật ngày 25 tháng 3.',
                en: 'I came to Japan on March 25th.'
              }
            }
          ],
          title: {
            vi: 'Cách nói ngày tháng',
            en: 'Saying dates and times'
          },
          explanation: {
            vi: 'Dùng để nói một việc xảy ra lúc nào. Đó cũng là cách trả lời câu hỏi いつ (khi nào).\nCó thêm に trước động từ hay không:\n- Ngày, tháng, năm, giờ nói bằng số: thêm [に](n5-4: N (time) に V).\n- Thứ trong tuần ({金|きん}{曜|よう}{日|び}, ...): thêm hay bỏ [に](n5-4: N (time) に V) đều được.\n- Từ chỉ thời gian so với bây giờ, như きのう, あした: không thêm に. Gồm {先|せん}{週|しゅう} (tuần trước), {来|らい}{週|しゅう} (tuần sau), {先|せん}{月|げつ} (tháng trước), {今年|ことし} (năm nay), ...\nGhép hai mốc thời gian: mốc lớn đứng trước, mốc nhỏ đứng sau, ngược với tiếng Việt.\n- Thường nối hai mốc bằng の: {去|きょ}{年|ねん}の {４月|しがつ} (tháng 4 năm ngoái), {来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び}.\n- Năm, tháng, ngày viết bằng số thì đi liền nhau, không có の: {３|さん}{月|がつ}{２５|にじゅうご}{日|にち}.\n- あした hay {毎|まい}{朝|あさ} (mỗi sáng) đứng trước giờ thì cũng đi liền, không có の: あした {６|ろく}{時|じ}に.\nLưu ý về cách đọc:\n- Tháng 4, 7, 9 đọc là {４月|しがつ} しがつ, {７月|しちがつ} しちがつ, {９月|くがつ} くがつ. 4 năm đọc là {４年|よねん} よねん.\n- Ngày 1 đến 10, 14, 20, 24 có cách đọc riêng, như trong phần từ vựng. Các ngày khác đọc số + にち: １７ じゅうしちにち, １９ じゅうくにち, ２７ にじゅうしちにち, ２９ にじゅうくにち.',
            en: 'Use this to say when something happens. It is also how you answer a question with いつ (when).\nWith or without に before the verb:\n- A date, month, year or clock time given in numbers: add [に](n5-4: N (time) に V).\n- Days of the week ({金|きん}{曜|よう}{日|び}, ...): you can add [に](n5-4: N (time) に V) or leave it out.\n- Time words that count from now, like きのう and あした: no に. These include {先|せん}{週|しゅう} (last week), {来|らい}{週|しゅう} (next week), {先|せん}{月|げつ} (last month), {今年|ことし} (this year), ...\nPutting two time words together: the larger unit comes first, then the smaller one.\n- Usually join the two with の: {去|きょ}{年|ねん}の {４月|しがつ} (April last year), {来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び}.\n- Years, months and days written in numbers simply follow each other, with no の: {３|さん}{月|がつ}{２５|にじゅうご}{日|にち}.\n- A clock time after あした or {毎|まい}{朝|あさ} (every morning) also follows directly, with no の: あした {６|ろく}{時|じ}に.\nNote on readings:\n- April, July and September are {４月|しがつ} しがつ, {７月|しちがつ} しちがつ, {９月|くがつ} くがつ. Four years is {４年|よねん} よねん.\n- The 1st to the 10th, the 14th, the 20th and the 24th have their own readings, as in the vocabulary list. The other days are number + にち: １７ じゅうしちにち, １９ じゅうくにち, ２７ にじゅうしちにち, ２９ にじゅうくにち.'
          },

          examples: [
            {
              ja: '{去|きょ}{年|ねん}の{４月|しがつ}に{日|に}{本|ほん}へ{来|き}ました。',
              meaning: {
                vi: 'Tôi đến Nhật vào tháng 4 năm ngoái.',
                en: 'I came to Japan in April last year.'
              }
            },
            {
              ja: '{先|せん}{週|しゅう}{京|きょう}{都|と}へ{行|い}きました。',
              meaning: {
                vi: 'Tuần trước tôi đi Kyoto.',
                en: 'I went to Kyoto last week.'
              }
            },
            {
              ja: 'あした{６|ろく}{時|じ}に{起|お}きます。',
              meaning: {
                vi: 'Ngày mai tôi dậy lúc 6 giờ.',
                en: "I'll get up at 6 tomorrow."
              }
            }
          ]
        }
      ]
    },
    {
      pattern: '〜 よ',
      flashcardSentences: [
        {
          ja: 'このバスは{駅|えき}へ{行|い}きますよ。',
          meaning: {
            vi: 'Xe buýt này đi đến nhà ga đấy.',
            en: 'This bus goes to the station, you know.'
          }
        }
      ],
      clozes: [
        {
          before: 'いいえ、{行|い}きません。{次|つぎ}の「{普|ふ}{通|つう}」です',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: {
            vi: 'Không, tàu này không đi. Chuyến tàu thường tiếp theo mới đi đấy. (cho biết điều người nghe chưa biết)',
            en: "No, this one doesn't. The next local train does. (telling the listener something new)"
          }
        },
        {
          before: 'あのバスは{駅|えき}へ{行|い}きます',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: {
            vi: 'Xe buýt kia đi đến nhà ga đấy. (cho biết điều người nghe chưa biết)',
            en: 'That bus over there goes to the station, you know. (telling the listener something new)'
          }
        },
        {
          before: 'あしたは{休|やす}みです',
          answer: 'よ',
          after: '。',
          distractors: ['ね', 'か', 'も'],
          meaning: {
            vi: 'Ngày mai được nghỉ đấy. (cho biết điều người nghe chưa biết)',
            en: 'Tomorrow is a day off, you know. (telling the listener something new)'
          }
        }
      ],
      title: {
        vi: 'よ (đấy, nhấn mạnh)',
        en: 'よ (stressing new information)'
      },
      explanation: {
        vi: 'Thêm よ vào cuối câu khi báo cho người nghe một điều họ chưa biết, hoặc khi nêu ý kiến riêng và muốn người nghe để ý đến nó, giống "... đấy".\nよ đi được với câu lịch sự 〜です, 〜ます.',
        en: 'Add よ to the end of a sentence when you tell the listener something they do not know yet, or when you give your own opinion and want them to take note of it. English often has no word for it. Sometimes "you know" comes close.\nよ goes with polite sentences ending in 〜です and 〜ます.'
      },
      examples: [],
      answers: {
        examples: [
          {
            ja: 'この{電|でん}{車|しゃ}は{広|ひろ}{島|しま}へ{行|い}きますか？',
            meaning: {
              vi: 'Tàu này có đi Hiroshima không ạ?',
              en: 'Does this train go to Hiroshima?'
            },

            dialogueGroup: 'qa-5-6-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'いいえ、{行|い}きません。{次|つぎ}の「{特|とっ}{急|きゅう}」ですよ。',
            meaning: {
              vi: 'Dạ không, tàu này không đi. Chuyến tàu tốc hành đặc biệt tiếp theo mới đi đấy ạ.',
              en: "No, this one doesn't. The next limited express does."
            },

            dialogueGroup: 'qa-5-6-1',
            speaker: {
              name: '駅員',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'そうですね',
      flashcardSentences: [
        {
          ja: 'あしたは{休|やす}みですね。……そうですね。',
          meaning: {
            vi: 'Ngày mai được nghỉ nhỉ. ...Ừ nhỉ.',
            en: "Tomorrow is a day off, isn't it? ...That's true."
          }
        }
      ],
      clozes: [
        {
          before: '「あしたは{日|にち}{曜|よう}{日|び}ですね。」「あ、',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: {
            vi: 'Ngày mai là chủ nhật nhỉ. - À, ừ nhỉ. (đồng ý với người nói)',
            en: "Tomorrow is Sunday, isn't it? - Oh, that's true. (agreeing with the speaker)"
          }
        },
        {
          before: '「{今日|きょう}は{休|やす}みですね。」「',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: {
            vi: 'Hôm nay được nghỉ nhỉ. - Ừ nhỉ. (đồng ý với người nói)',
            en: "Today is a day off, isn't it? - That's true. (agreeing with the speaker)"
          }
        },
        {
          before: '「{次|つぎ}の{電|でん}{車|しゃ}は{９時|くじ}ですね。」「',
          answer: 'そうですね',
          after: '。」',
          distractors: ['そうですか', 'どうも', '{違|ちが}います'],
          meaning: {
            vi: 'Chuyến tàu tiếp theo lúc 9 giờ nhỉ. - Ừ nhỉ. (đồng ý với người nói)',
            en: "The next train is at 9, isn't it? - That's true. (agreeing with the speaker)"
          }
        }
      ],
      title: {
        vi: 'Đồng ý, đồng cảm',
        en: 'Agreeing, sympathizing'
      },
      explanation: {
        vi: 'Dùng để đáp lại khi mình đồng ý với điều người kia vừa nói, hoặc cũng cảm thấy như họ, giống "ừ nhỉ".\nLưu ý: đừng nhầm với [そうですか](n5-2: そうですか) (vậy à). そうですか dùng khi vừa nghe điều mình chưa biết. そうですね dùng khi điều đó mình cũng biết, cũng nghĩ như vậy.',
        en: 'Use this to respond when you agree with what the other person just said, or feel the same way, like "That\'s right" or "It sure is."\nNote: do not confuse it with [そうですか](n5-2: そうですか) (I see). Use そうですか when you have just heard something you did not know. Use そうですね when you already know it too, or think the same.'
      },
      examples: [
        {
          ja: 'あしたは{日|にち}{曜|よう}{日|び}ですね。',
          meaning: {
            vi: 'Ngày mai là chủ nhật nhỉ.',
            en: "Tomorrow is Sunday, isn't it?"
          },
          dialogueGroup: 'sou-desu-ne',
          speaker: {
            name: 'マイ',
            gender: 'female'
          }
        },
        {
          ja: 'あ、そうですね。',
          meaning: {
            vi: 'À, ừ nhỉ.',
            en: "Oh, that's true."
          },
          dialogueGroup: 'sou-desu-ne',
          speaker: {
            name: 'ケン',
            gender: 'male'
          }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: {
        vi: 'Ngày nghỉ quốc gia',
        en: 'National holidays'
      },
      intro: {
        vi: 'Các ngày nghỉ quốc gia của Nhật. Trong ngày tháng, {第|だい} + số nghĩa là "lần thứ mấy": {第|だい}２ là lần thứ 2. 〜の{日|ひ} ở cuối tên nghĩa là "Ngày ...".',
        en: 'The national holidays of Japan. In the dates, {第|だい} + a number means "first", "second", "third" and so on: {第|だい}２ is "the second". 〜の{日|ひ} at the end of a name means "... Day".'
      },
      introTerm: {
        ja: '{祝|しゅく}{祭|さい}{日|じつ}'
      },
      layout: 'stacked-2col',
      rows: [
        {
          number: '１{月|がつ}{１日|ついたち}',

          ja: '{元|がん}{日|じつ}',

          meaning: {
            vi: 'Ngày mồng 1 Tết Dương lịch',
            en: "New Year's Day"
          }
        },
        {
          number: '１{月|がつ}{第|だい}２{月|げつ}{曜|よう}{日|び} **',

          ja: '{成|せい}{人|じん}の{日|ひ}',

          meaning: {
            vi: 'Ngày Trưởng thành, Lễ thành nhân',
            en: 'Coming of Age Day'
          }
        },
        {
          number: '２{月|がつ}１１{日|にち}',

          ja: '{建|けん}{国|こく}{記|き}{念|ねん}の{日|ひ}',

          meaning: {
            vi: 'Ngày Quốc khánh (kỷ niệm kiến quốc)',
            en: 'National Foundation Day'
          }
        },
        {
          number: '２{月|がつ}２３{日|にち}',

          ja: '{天|てん}{皇|のう}{誕|たん}{生|じょう}{日|び}',

          meaning: {
            vi: 'Sinh nhật Thiên hoàng',
            en: "The Emperor's Birthday"
          }
        },
        {
          number: '３{月|がつ}{２０日|はつか} *',

          ja: '{春|しゅん}{分|ぶん}の{日|ひ}',

          meaning: {
            vi: 'Ngày Xuân phân',
            en: 'Vernal Equinox Day'
          }
        },
        {
          number: '{４月|しがつ}２９{日|にち}',

          ja: '{昭|しょう}{和|わ}の{日|ひ}',

          meaning: {
            vi: 'Ngày Showa (nhìn lại thời Showa)',
            en: 'Showa Day (for looking back on the Showa era)'
          }
        },
        {
          number: '５{月|がつ}{３日|みっか}',

          ja: '{憲|けん}{法|ぽう}{記|き}{念|ねん}{日|び}',

          meaning: {
            vi: 'Ngày Kỷ niệm Hiến pháp',
            en: 'Constitution Memorial Day'
          }
        },
        {
          number: '５{月|がつ}{４日|よっか}',

          ja: 'みどりの{日|ひ}',

          meaning: {
            vi: 'Ngày Cây xanh',
            en: 'Greenery Day'
          }
        },
        {
          number: '５{月|がつ}{５日|いつか}',

          ja: '{子|こ}どもの{日|ひ}',

          meaning: {
            vi: 'Ngày Trẻ em',
            en: "Children's Day"
          }
        },
        {
          number: '{７月|しちがつ}{第|だい}３{月|げつ}{曜|よう}{日|び} ***',

          ja: '{海|うみ}の{日|ひ}',

          meaning: {
            vi: 'Ngày Biển',
            en: 'Marine Day'
          }
        },
        {
          number: '８{月|がつ}１１{日|にち}',

          ja: '{山|やま}の{日|ひ}',

          meaning: {
            vi: 'Ngày Núi',
            en: 'Mountain Day'
          }
        },
        {
          number: '{９月|くがつ}{第|だい}３{月|げつ}{曜|よう}{日|び} ***',

          ja: '{敬|けい}{老|ろう}の{日|ひ}',

          meaning: {
            vi: 'Ngày Kính lão',
            en: 'Respect for the Aged Day'
          }
        },
        {
          number: '{９月|くがつ}２３{日|にち} *',

          ja: '{秋|しゅう}{分|ぶん}の{日|ひ}',

          meaning: {
            vi: 'Ngày Thu phân',
            en: 'Autumnal Equinox Day'
          }
        },
        {
          number: '１０{月|がつ}{第|だい}２{月|げつ}{曜|よう}{日|び} **',

          ja: 'スポーツの{日|ひ}',

          meaning: {
            vi: 'Ngày Thể thao',
            en: 'Sports Day'
          }
        },
        {
          number: '１１{月|がつ}{３日|みっか}',

          ja: '{文|ぶん}{化|か}の{日|ひ}',

          meaning: {
            vi: 'Ngày Văn hóa',
            en: 'Culture Day'
          }
        },
        {
          number: '１１{月|がつ}２３{日|にち}',

          ja: '{勤|きん}{労|ろう}{感|かん}{謝|しゃ}の{日|ひ}',

          meaning: {
            vi: 'Ngày Cảm tạ lao động',
            en: 'Labor Thanksgiving Day'
          }
        }
      ],
      notes: [
        {
          vi: 'Dấu * là ngày đổi theo năm, dấu ** là ngày thứ hai lần thứ 2 trong tháng, dấu *** là ngày thứ hai lần thứ 3 trong tháng.',
          en: '* means the date changes from year to year, ** means the second Monday of the month, and *** means the third Monday of the month.'
        },
        {
          vi: 'Nếu ngày nghỉ quốc gia rơi vào chủ nhật thì được nghỉ bù vào ngày đầu tiên sau đó không phải ngày lễ (thường là thứ hai).',
          en: 'If a national holiday falls on a Sunday, the first day after it that is not a holiday (usually Monday) becomes a day off instead.'
        },
        {
          vi: 'Khoảng thời gian có nhiều ngày nghỉ từ 29/4 đến 5/5 gọi là ゴールデンウィーク (Tuần lễ vàng). Một số công ty cho nghỉ cả tuần.',
          en: 'The period from April 29 to May 5 has many holidays and is called ゴールデンウィーク (Golden Week). Some companies give the whole week off.'
        }
      ]
    },
    {
      kind: 'vocab',
      title: {
        vi: 'Địa danh',
        en: 'Place names'
      },
      includeInQuiz: false,
      items: [
        {
          word: '{甲|こう}{子|し}{園|えん}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Koshien (khu phố gần Osaka)',
            en: 'Koshien (an area near Osaka)'
          }
        },
        {
          word: '{大|おお}{阪|さか}{城|じょう}',
          partOfSpeech: 'noun',
          meaning: {
            vi: 'Lâu đài Osaka',
            en: 'Osaka Castle'
          }
        }
      ]
    }
  ]
};
