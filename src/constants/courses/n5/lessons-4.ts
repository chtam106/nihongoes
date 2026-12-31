import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 4 (Time and schedules (時, 曜日, daily routines)). */
export const n5Lesson4: Lesson<Bilingual> = {
  id: 'lesson-4',
  number: 4,
  title: {
    vi: 'Mấy giờ rồi?',
    en: 'What time is it?'
  },
  focus: {
    vi: 'Nói giờ, các thứ trong tuần và sinh hoạt hàng ngày.',
    en: 'Tell the time, name the days of the week, and talk about your daily routine.'
  },
  vocab: [
    {
      word: '{起|お}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'dậy, thức dậy',
        en: 'to get up, wake up'
      }
    },
    {
      word: '{寝|ね}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'ngủ, đi ngủ',
        en: 'to sleep, go to bed'
      }
    },
    {
      word: '{働|はたら}きます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm việc',
        en: 'to work'
      }
    },
    {
      word: '{休|やす}みます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nghỉ, nghỉ ngơi',
        en: 'to rest, take time off'
      }
    },
    {
      word: '{勉|べん}{強|きょう}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'học, học bài (nói chung)',
        en: 'to study (in general)'
      }
    },
    {
      word: '{終|お}わります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'kết thúc, xong (việc, giờ học, ...)',
        en: 'to end, finish (work, a class, ...)'
      }
    },
    {
      word: 'デパート',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'department store - cửa hàng bách hóa',
        en: 'department store'
      }
    },
    {
      word: '{銀|ぎん}{行|こう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngân hàng',
        en: 'bank'
      }
    },
    {
      word: '{郵|ゆう}{便|びん}{局|きょく}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bưu điện',
        en: 'post office'
      }
    },
    {
      word: '{図|と}{書|しょ}{館|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thư viện',
        en: 'library'
      }
    },
    {
      word: '{美|び}{術|じゅつ}{館|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bảo tàng mỹ thuật',
        en: 'art museum'
      }
    },
    {
      word: '{今|いま}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: {
        vi: 'bây giờ',
        en: 'now'
      }
    },
    {
      word: '〜{時|じ}',
      partOfSpeech: 'suffix',
      speech: 'じ',
      meaning: {
        vi: '~ giờ',
        en: "~ o'clock"
      }
    },
    {
      word: '〜{分|ふん}',
      partOfSpeech: 'suffix',
      speech: 'ふん',
      meaning: {
        vi: '~ phút',
        en: '~ minute(s)'
      }
    },
    {
      word: '{半|はん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'rưỡi (30 phút, đứng sau số giờ)',
        en: 'half past (30 minutes, added after the hour)'
      }
    },
    {
      word: '{何|なん}{時|じ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mấy giờ',
        en: 'what time'
      }
    },
    {
      word: '{何|なん}{分|ぷん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mấy phút',
        en: 'what minute, how many minutes'
      }
    },
    {
      word: '{午|ご}{前|ぜん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sáng (trước 12 giờ trưa, thường đứng trước số giờ)',
        en: 'a.m. (before noon, usually said before the hour)'
      }
    },
    {
      word: '{午|ご}{後|ご}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chiều, tối (sau 12 giờ trưa, thường đứng trước số giờ)',
        en: 'p.m. (after noon, usually said before the hour)'
      }
    },
    {
      word: '{朝|あさ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'buổi sáng, sáng',
        en: 'morning'
      }
    },
    {
      word: '{昼|ひる}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'buổi trưa, trưa',
        en: 'noon, midday'
      }
    },
    {
      word: '{晩|ばん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'buổi tối, tối (đến lúc đi ngủ)',
        en: 'evening, night (until bedtime)'
      }
    },
    {
      word: '{夜|よる}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'đêm, buổi đêm (từ lúc trời tối đến lúc trời sáng)',
        en: 'night (from dark until dawn)'
      }
    },
    {
      word: 'おととい',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hôm kia (hai ngày trước)',
        en: 'the day before yesterday (two days ago)'
      }
    },
    {
      word: 'きのう',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hôm qua',
        en: 'yesterday'
      }
    },
    {
      word: '{今日|きょう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hôm nay',
        en: 'today'
      }
    },
    {
      word: 'あした',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày mai',
        en: 'tomorrow'
      }
    },
    {
      word: 'あさって',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày kia (hai ngày nữa)',
        en: 'the day after tomorrow (two days from now)'
      }
    },
    {
      word: 'けさ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'sáng nay',
        en: 'this morning'
      }
    },
    {
      word: '{今|こん}{晩|ばん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tối nay',
        en: 'tonight, this evening'
      }
    },
    {
      word: '{休|やす}み',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày nghỉ, giờ nghỉ, kỳ nghỉ',
        en: 'day off, break, vacation'
      }
    },
    {
      word: '{昼|ひる}{休|やす}み',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'giờ nghỉ trưa',
        en: 'lunch break'
      }
    },
    {
      word: '{試|し}{験|けん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'kỳ thi, bài kiểm tra',
        en: 'exam, test'
      }
    },
    {
      word: '{会|かい}{議|ぎ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cuộc họp, hội nghị',
        en: 'meeting, conference'
      }
    },
    {
      word: '{映|えい}{画|が}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'phim, điện ảnh',
        en: 'movie, film'
      }
    },
    {
      word: '{毎|まい}{朝|あさ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mỗi sáng',
        en: 'every morning'
      }
    },
    {
      word: '{毎|まい}{晩|ばん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'mỗi tối',
        en: 'every night, every evening'
      }
    },
    {
      word: '{毎|まい}{日|にち}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hàng ngày, mỗi ngày',
        en: 'every day'
      }
    },
    {
      word: '{月|げつ}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thứ hai (trong tuần)',
        en: 'Monday'
      }
    },
    {
      word: '{火|か}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thứ ba (trong tuần)',
        en: 'Tuesday'
      }
    },
    {
      word: '{水|すい}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thứ tư (trong tuần)',
        en: 'Wednesday'
      }
    },
    {
      word: '{木|もく}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thứ năm (trong tuần)',
        en: 'Thursday'
      }
    },
    {
      word: '{金|きん}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thứ sáu (trong tuần)',
        en: 'Friday'
      }
    },
    {
      word: '{土|ど}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thứ bảy (trong tuần)',
        en: 'Saturday'
      }
    },
    {
      word: '{日|にち}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chủ nhật',
        en: 'Sunday'
      }
    },
    {
      word: '{何|なん}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'thứ mấy (hỏi ngày trong tuần)',
        en: 'what day of the week'
      }
    },
    {
      word: '〜から',
      partOfSpeech: 'particle',
      speech: 'から',
      meaning: {
        vi: 'từ ~',
        en: 'from ~'
      }
    },
    {
      word: '〜まで',
      partOfSpeech: 'particle',
      speech: 'まで',
      meaning: {
        vi: 'đến ~',
        en: 'until ~, to ~'
      }
    },
    {
      word: '〜と〜',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: {
        vi: '~ và ~ (nối danh từ)',
        en: '~ and ~ (joins nouns)'
      }
    },
    {
      word: '{番|ばん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'số (điện thoại, phòng, ...)',
        en: 'number (phone, room, ...)'
      }
    },
    {
      word: '{何|なん}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'số mấy, số bao nhiêu',
        en: 'what number'
      }
    },
    {
      word: '{電|でん}{話|わ}{番|ばん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'số điện thoại',
        en: 'phone number'
      }
    },
    {
      word: 'そちら',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'phía anh/chị, bên đó (lịch sự, hay dùng khi gọi điện)',
        en: 'you, your side (polite, often used on the phone)'
      }
    }
  ],
  phrases: [
    {
      word: '{大|たい}{変|へん}ですね。',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Vất vả quá nhỉ. (đồng cảm với người nghe)',
        en: 'That must be tough. (showing sympathy to the listener)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson4-phone',
      title: {
        vi: 'Hỏi số điện thoại',
        en: 'Asking for a phone number'
      },
      summary: {
        vi: 'Anh Alex hỏi anh Yamada số điện thoại của thư viện.',
        en: "Alex asks Mr. Yamada for the library's phone number."
      },
      speakers: [
        {
          id: 'alex',
          name: 'アレックス',
          gender: 'male'
        },
        {
          id: 'yamada',
          name: '山田',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: '{山|やま}{田|だ}さん、すみません。さくら{図|と}{書|しょ}{館|かん}の{電|でん}{話|わ}{番|ばん}{号|ごう}は{何|なん}{番|ばん}ですか？',
          meaning: {
            vi: 'Anh Yamada ơi, cho tôi hỏi. Số điện thoại của thư viện Sakura là bao nhiêu?',
            en: 'Excuse me, Mr. Yamada. What is the phone number of Sakura Library?'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{３|さん}{８|はち}{６|ろく}{１|いち}の{４|よん}{９|きゅう}{２|に}{７|なな}です。',
          meaning: {
            vi: 'Số 3861-4927.',
            en: "It's 3861-4927."
          }
        },
        {
          speakerId: 'alex',
          ja: '{３|さん}{８|はち}{６|ろく}{１|いち}の{４|よん}{９|きゅう}{２|に}{７|なな}ですね。',
          meaning: {
            vi: '3861-4927, đúng không ạ?',
            en: '3861-4927, right?'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'はい、そうです。',
          meaning: {
            vi: 'Vâng, đúng vậy.',
            en: "Yes, that's right."
          }
        },
        {
          speakerId: 'alex',
          ja: 'どうもありがとうございます。',
          meaning: {
            vi: 'Cảm ơn anh rất nhiều.',
            en: 'Thank you very much.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson4-library-hours',
      title: {
        vi: 'Gọi điện cho thư viện',
        en: 'Calling the library'
      },
      summary: {
        vi: 'Anh Alex hỏi nhân viên thư viện về giờ mở cửa.',
        en: 'Alex asks the library staff about opening hours.'
      },
      speakers: [
        {
          id: 'staff',
          name: '受付',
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
          speakerId: 'staff',
          ja: 'はい、さくら{図|と}{書|しょ}{館|かん}です。',
          meaning: {
            vi: 'Dạ, đây là thư viện Sakura.',
            en: 'Hello, this is Sakura Library.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'すみません。そちらは{今日|きょう}{何|なん}{時|じ}までですか？',
          meaning: {
            vi: 'Xin lỗi, cho hỏi hôm nay bên đó mở cửa đến mấy giờ ạ?',
            en: 'Excuse me. Until what time are you open today?'
          }
        },
        {
          speakerId: 'staff',
          ja: '{午|ご}{後|ご}{７時|しちじ}までです。',
          meaning: {
            vi: 'Đến 7 giờ tối ạ.',
            en: 'Until 7 p.m.'
          }
        },
        {
          speakerId: 'alex',
          ja: '{土|ど}{曜|よう}{日|び}も{７時|しちじ}までですか？',
          meaning: {
            vi: 'Thứ bảy cũng đến 7 giờ ạ?',
            en: 'Are you open until 7 on Saturdays too?'
          }
        },
        {
          speakerId: 'staff',
          ja: 'いいえ、{土|ど}{曜|よう}{日|び}は{５|ご}{時|じ}までです。{休|やす}みは{月|げつ}{曜|よう}{日|び}です。',
          meaning: {
            vi: 'Dạ không, thứ bảy đến 5 giờ. Ngày nghỉ là thứ hai ạ.',
            en: "No, on Saturdays we're open until 5. We're closed on Mondays."
          }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。どうもありがとうございます。',
          meaning: {
            vi: 'Vậy à. Cảm ơn chị rất nhiều.',
            en: 'I see. Thank you very much.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson4-daily-life',
      title: {
        vi: 'Một ngày của Alex',
        en: "A day in Alex's life"
      },
      summary: {
        vi: 'Anh Yamada hỏi anh Alex về giờ giấc làm việc và học tập.',
        en: 'Mr. Yamada asks Alex about his work and study schedule.'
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
          ja: 'アレックスさん、きのう{勉|べん}{強|きょう}しましたか？',
          meaning: {
            vi: 'Anh Alex, hôm qua anh có học không?',
            en: 'Alex, did you study yesterday?'
          }
        },
        {
          speakerId: 'alex',
          ja: 'はい、{１１|じゅういち}{時|じ}まで{勉|べん}{強|きょう}しました。{１２|じゅうに}{時|じ}に{寝|ね}ました。',
          meaning: {
            vi: 'Có, tôi học đến 11 giờ. Tôi đi ngủ lúc 12 giờ.',
            en: 'Yes, I studied until 11. I went to bed at 12.'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。{毎|まい}{朝|あさ}{何|なん}{時|じ}に{起|お}きますか？',
          meaning: {
            vi: 'Vậy à. Mỗi sáng anh dậy lúc mấy giờ?',
            en: 'I see. What time do you get up every morning?'
          }
        },
        {
          speakerId: 'alex',
          ja: '{５|ご}{時|じ}{半|はん}に{起|お}きます。{８|はち}{時|じ}{１５|じゅうご}{分|ふん}から{５|ご}{時|じ}まで{働|はたら}きます。',
          meaning: {
            vi: 'Tôi dậy lúc 5 giờ rưỡi. Tôi làm việc từ 8 giờ 15 phút đến 5 giờ.',
            en: 'I get up at 5:30. I work from 8:15 to 5.'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{土|ど}{曜|よう}{日|び}も{働|はたら}きますか？',
          meaning: {
            vi: 'Thứ bảy anh cũng làm việc à?',
            en: 'Do you work on Saturdays too?'
          }
        },
        {
          speakerId: 'alex',
          ja: 'いいえ、{働|はたら}きません。{休|やす}みは{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}です。',
          meaning: {
            vi: 'Không, tôi không làm. Ngày nghỉ là thứ bảy và chủ nhật.',
            en: "No, I don't. My days off are Saturday and Sunday."
          }
        },
        {
          speakerId: 'yamada',
          ja: '{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}も{勉|べん}{強|きょう}しますか？',
          meaning: {
            vi: 'Thứ bảy và chủ nhật anh cũng học à?',
            en: 'Do you study on Saturdays and Sundays too?'
          }
        },
        {
          speakerId: 'alex',
          ja: 'はい、{毎|まい}{日|にち}{勉|べん}{強|きょう}します。',
          meaning: {
            vi: 'Vâng, ngày nào tôi cũng học.',
            en: 'Yes, I study every day.'
          }
        },
        {
          speakerId: 'yamada',
          ja: '{大|たい}{変|へん}ですね。',
          meaning: {
            vi: 'Vất vả quá nhỉ.',
            en: 'That must be tough.'
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N {時|じ} N {分|ふん} です',
      flashcardSentences: [
        {
          ja: '{今|いま}{３|さん}{時|じ}{１５|じゅうご}{分|ふん}です。',
          meaning: {
            vi: 'Bây giờ là 3 giờ 15 phút.',
            en: 'It is 3:15 now.'
          }
        },
        {
          ja: '{今|いま}{何|なん}{時|じ}ですか？',
          meaning: {
            vi: 'Bây giờ là mấy giờ?',
            en: 'What time is it now?'
          }
        }
      ],

      clozes: [
        {
          before: '{今|いま}',
          answer: '{何|なん}{時|じ}',
          after: 'ですか？',
          distractors: ['{何|なん}{分|ぷん}', '{何|なん}{歳|さい}', '{何|なん}{曜|よう}{日|び}'],
          meaning: {
            vi: 'Bây giờ là mấy giờ?',
            en: 'What time is it now?'
          }
        },
        {
          before: '{今|いま}{７|しち}',
          answer: '{時|じ}',
          after: '{１０分|じゅっぷん}です。',
          distractors: ['{分|ふん}', '{歳|さい}', '{階|かい}'],
          meaning: {
            vi: 'Bây giờ là 7 giờ 10 phút.',
            en: 'It is 7:10 now.'
          }
        },
        {
          before: '{今|いま}{９時|くじ}',
          answer: '{半|はん}',
          after: 'です。',
          distractors: ['{分|ふん}', '{時|じ}', '{歳|さい}'],
          meaning: {
            vi: 'Bây giờ là 9 giờ rưỡi.',
            en: 'It is half past nine now.'
          }
        }
      ],
      title: {
        vi: 'Nói giờ',
        en: 'Telling the time'
      },
      explanation: {
        vi: 'Dùng để nói giờ: đọc số giờ rồi thêm {時|じ}, đọc số phút rồi thêm {分|ふん}. Muốn nói rõ sáng hay chiều thì đặt {午|ご}{前|ぜん} (sáng) hoặc {午|ご}{後|ご} (chiều, tối) trước giờ: {午|ご}{後|ご} {３|さん}{時|じ}.\nCách đọc:\n- Giờ: đọc số như thường, trừ ４ よじ, ７ しちじ, ９ くじ.\n- Phút từ 1 đến 10: １ いっぷん, ２ にふん, ３ さんぷん, ４ よんぷん, ５ ごふん, ６ ろっぷん, ７ ななふん, ８ はっぷん, ９ きゅうふん, １０ じゅっぷん (cũng đọc じっぷん).\n- Phút lớn hơn 10 đọc theo chữ số cuối: {１５|じゅうご}{分|ふん} じゅうごふん. Số tròn chục đọc như 10: {２０分|にじゅっぷん} にじゅっぷん, {３０分|さんじゅっぷん} さんじゅっぷん.\n- 30 phút cũng hay nói là {半|はん} (rưỡi), như {９時|くじ}{半|はん}.\nLưu ý: {午|ご}{後|ご} tính từ 12 giờ trưa đến nửa đêm nên gồm cả buổi tối: 8 giờ tối là {午|ご}{後|ご} {８|はち}{時|じ}.',
        en: 'Use this to tell the time: say the number of hours + {時|じ}, then the number of minutes + {分|ふん}. To make clear whether it is morning or afternoon, put {午|ご}{前|ぜん} (a.m.) or {午|ご}{後|ご} (p.m.) before the hour: {午|ご}{後|ご} {３|さん}{時|じ}.\nReadings:\n- Hours: read the number as usual, except ４ よじ, ７ しちじ, ９ くじ.\n- Minutes 1 to 10: １ いっぷん, ２ にふん, ３ さんぷん, ４ よんぷん, ５ ごふん, ６ ろっぷん, ７ ななふん, ８ はっぷん, ９ きゅうふん, １０ じゅっぷん (also read じっぷん).\n- Above 10 minutes, the last digit decides the reading: {１５|じゅうご}{分|ふん} じゅうごふん. Round tens are read like 10: {２０分|にじゅっぷん} にじゅっぷん, {３０分|さんじゅっぷん} さんじゅっぷん.\n- For 30 minutes past the hour, people often say {半|はん} (half), as in {９時|くじ}{半|はん} (half past nine).\nNote: {午|ご}{後|ご} runs from noon to midnight, so it covers the evening too: 8 in the evening is {午|ご}{後|ご} {８|はち}{時|じ}.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Hỏi giờ với {今|いま} {何|なん}{時|じ}ですか, hỏi phút với {何|なん}{分|ぷん}.',
          en: 'Ask the time with {今|いま} {何|なん}{時|じ}ですか, and the minutes with {何|なん}{分|ぷん}.'
        },

        examples: [
          {
            ja: '{今|いま}{何|なん}{時|じ}ですか？',
            meaning: {
              vi: 'Bây giờ là mấy giờ?',
              en: 'What time is it now?'
            },

            dialogueGroup: 'qa-4-1-1',
            speaker: {
              name: 'マイ',
              gender: 'female'
            }
          },
          {
            ja: '{７時|しちじ}{１０分|じゅっぷん}です。',
            meaning: {
              vi: '7 giờ 10 phút.',
              en: "It's 7:10."
            },

            dialogueGroup: 'qa-4-1-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V ます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{毎|まい}{晩|ばん}{勉|べん}{強|きょう}します。',
          meaning: {
            vi: 'Tối nào tôi cũng học.',
            en: 'I study every night.'
          }
        },
        {
          ja: 'きのう{勉|べん}{強|きょう}しました。',
          meaning: {
            vi: 'Hôm qua tôi học.',
            en: 'I studied yesterday.'
          }
        },
        {
          ja: 'あさっては{働|はたら}きません。',
          meaning: {
            vi: 'Ngày kia tôi không làm việc.',
            en: "I won't work the day after tomorrow."
          }
        },
        {
          ja: 'おととい{勉|べん}{強|きょう}しませんでした。',
          meaning: {
            vi: 'Hôm kia tôi không học.',
            en: "I didn't study the day before yesterday."
          }
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{日|にち}{勉|べん}{強|きょう}し',
          answer: 'ます',
          after: '。',
          distractors: ['ません', 'ました', 'ませんでした'],
          meaning: {
            vi: 'Tôi học hàng ngày.',
            en: 'I study every day.'
          }
        },
        {
          before: 'けさ{６|ろく}{時|じ}に{起|お}き',
          answer: 'ました',
          after: '。',
          distractors: ['ます', 'ません', 'ませんでした'],
          meaning: {
            vi: 'Sáng nay tôi dậy lúc 6 giờ.',
            en: 'I got up at 6 this morning.'
          }
        },
        {
          before: 'きのう{働|はたら}き',
          answer: 'ませんでした',
          after: '。',
          distractors: ['ます', 'ません', 'ました'],
          meaning: {
            vi: 'Hôm qua tôi không làm việc.',
            en: "I didn't work yesterday."
          }
        }
      ],
      explanation: {
        vi: 'Thể ます là dạng lịch sự của động từ. Đổi đuôi ます để nói việc đó có làm hay không, đã qua hay chưa:\n- ます: làm, sẽ làm.\n- ません: không làm.\n- ました: đã làm.\n- ませんでした: đã không làm.\nます và ません dùng cho thói quen, sự thật chung hoặc việc sẽ làm. ました và ませんでした dùng cho việc đã qua, kể cả khi tiếng Việt không nói "đã".',
        en: 'The ます form is the polite form of a verb. Change the ending ます to say whether the action happens or not, and whether it is past:\n- ます: do, will do.\n- ません: do not do.\n- ました: did.\n- ませんでした: did not do.\nます and ません are used for habits, general facts and things you will do, so the same form can mean "I study" or "I will study". ました and ませんでした are used for what is already past.'
      },
      examples: [
        {
          ja: '{私|わたし}は{毎|まい}{日|にち}{勉|べん}{強|きょう}します。',
          meaning: {
            vi: 'Tôi học hàng ngày.',
            en: 'I study every day.'
          }
        },
        {
          ja: '{毎|まい}{朝|あさ}{６|ろく}{時|じ}に{起|お}きます。',
          meaning: {
            vi: 'Mỗi sáng tôi dậy lúc 6 giờ.',
            en: 'I get up at 6 every morning.'
          }
        },
        {
          ja: 'あした{６|ろく}{時|じ}に{起|お}きます。',
          meaning: {
            vi: 'Ngày mai tôi sẽ dậy lúc 6 giờ.',
            en: 'I will get up at 6 tomorrow.'
          }
        },
        {
          ja: 'けさ{６|ろく}{時|じ}に{起|お}きました。',
          meaning: {
            vi: 'Sáng nay tôi dậy lúc 6 giờ.',
            en: 'I got up at 6 this morning.'
          }
        }
      ]
    },
    {
      pattern: 'V ますか',
      flashcardSentences: [
        {
          ja: 'あした{働|はたら}きますか？',
          meaning: {
            vi: 'Ngày mai anh/chị có làm việc không?',
            en: 'Will you work tomorrow?'
          }
        },
        {
          ja: 'きのう{働|はたら}きましたか？',
          meaning: {
            vi: 'Hôm qua anh/chị có làm việc không?',
            en: 'Did you work yesterday?'
          }
        },
        {
          ja: 'はい、{働|はたら}きます。',
          meaning: {
            vi: 'Có, tôi có làm việc. (trả lời câu "Ngày mai anh/chị có làm việc không?")',
            en: 'Yes, I will. (answer to "Will you work tomorrow?")'
          }
        },
        {
          ja: 'いいえ、{働|はたら}きませんでした。',
          meaning: {
            vi: 'Không, tôi không làm việc. (trả lời câu "Hôm qua anh/chị có làm việc không?")',
            en: 'No, I didn\'t. (answer to "Did you work yesterday?")'
          }
        }
      ],
      clozes: [
        {
          before: 'きのう{勉|べん}{強|きょう}し',
          answer: 'ましたか？',
          after: '',
          distractors: ['ますか？', 'ました。', 'ませんでした。'],
          meaning: {
            vi: 'Hôm qua anh/chị có học không?',
            en: 'Did you study yesterday?'
          }
        },
        {
          before: '{毎|まい}{朝|あさ}',
          answer: '{何|なん}{時|じ}に',
          after: '{起|お}きますか？',
          distractors: [
            '{何|なん}{時|じ}まで',
            '{何|なん}{時|じ}から',
            '{何|なん}{曜|よう}{日|び}に'
          ],
          meaning: {
            vi: 'Mỗi sáng anh/chị dậy lúc mấy giờ?',
            en: 'What time do you get up every morning?'
          }
        },
        {
          before: 'あした{働|はたら}き',
          answer: 'ますか？',
          after: '',
          distractors: ['ます。', 'ましたか？', 'ません。'],
          meaning: {
            vi: 'Ngày mai anh/chị có làm việc không?',
            en: 'Will you work tomorrow?'
          }
        }
      ],
      explanation: {
        vi: 'Dùng để hỏi ai đó có làm một việc hay không, hoặc làm việc đó lúc nào.\n- Hỏi có hay không: thêm か vào cuối câu như [câu hỏi với です](n5-1: N1 は N2 ですか), trật tự từ giữ nguyên, giống "có ... không?".\n- Hỏi bằng từ để hỏi: đặt từ để hỏi vào đúng chỗ của phần cần hỏi, cuối câu vẫn có か.\nVí dụ: {１２|じゅうに}{時|じ}に {寝|ね}ます → {何|なん}{時|じ}に {寝|ね}ますか.',
        en: 'Use this to ask whether someone does something, or when they do it.\n- To ask yes or no: add か to the end of the sentence, as in [questions with です](n5-1: N1 は N2 ですか), and keep the word order, like "Do you ...?".\n- To ask with a question word: put the question word right where the part you ask about would go, and still end with か.\nExample: {１２|じゅうに}{時|じ}に {寝|ね}ます → {何|なん}{時|じ}に {寝|ね}ますか.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: '- Câu hỏi có hay không: trả lời はい hoặc いいえ, rồi nhắc lại động từ: はい、{勉|べん}{強|きょう}しました hoặc いいえ、{勉|べん}{強|きょう}しませんでした.\n- Câu hỏi mấy giờ: trả lời bằng giờ + に + động từ.\nLưu ý: câu hỏi có động từ thì không trả lời bằng [そうです hay {違|ちが}います](n5-2: はい、そうです / いいえ、{違|ちが}います). Hai câu này chỉ dùng cho câu hỏi về danh từ.',
          en: '- A yes/no question: answer はい or いいえ, then repeat the verb: はい、{勉|べん}{強|きょう}しました or いいえ、{勉|べん}{強|きょう}しませんでした.\n- A "what time" question: answer with the time + に + the verb.\nNote: do not answer a question that has a verb with [そうです or {違|ちが}います](n5-2: はい、そうです / いいえ、{違|ちが}います). These two are only for questions about a noun.'
        },
        examples: [
          {
            ja: 'きのう{勉|べん}{強|きょう}しましたか？',
            meaning: {
              vi: 'Hôm qua anh có học không?',
              en: 'Did you study yesterday?'
            },

            dialogueGroup: 'qa-4-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、{勉|べん}{強|きょう}しませんでした。',
            meaning: {
              vi: 'Không, tôi không học.',
              en: "No, I didn't study."
            },

            dialogueGroup: 'qa-4-3-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{毎|まい}{晩|ばん}{何|なん}{時|じ}に{寝|ね}ますか？',
            meaning: {
              vi: 'Mỗi tối chị đi ngủ lúc mấy giờ?',
              en: 'What time do you go to bed every night?'
            },

            dialogueGroup: 'qa-4-3-2',
            speaker: {
              name: '山田',
              gender: 'male'
            }
          },
          {
            ja: '{１２|じゅうに}{時|じ}に{寝|ね}ます。',
            meaning: {
              vi: 'Tôi đi ngủ lúc 12 giờ.',
              en: 'I go to bed at 12.'
            },

            dialogueGroup: 'qa-4-3-2',
            speaker: {
              name: 'リン',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N (time) に V',
      flashcardSentences: [
        {
          ja: '{１１|じゅういち}{時|じ}に{寝|ね}ます。',
          meaning: {
            vi: 'Tôi đi ngủ lúc 11 giờ.',
            en: 'I go to bed at 11.'
          }
        }
      ],
      clozes: [
        {
          before: '{６|ろく}{時|じ}{半|はん}',
          answer: 'に',
          after: '{起|お}きます。',
          distractors: ['から', 'まで', 'と'],
          meaning: {
            vi: 'Tôi dậy lúc 6 giờ rưỡi.',
            en: 'I get up at 6:30.'
          }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}',
          answer: 'に',
          after: '{休|やす}みます。',
          distractors: ['から', 'まで', 'と'],
          meaning: {
            vi: 'Chủ nhật tôi nghỉ.',
            en: 'I take Sunday off.'
          }
        },
        {
          before: '',
          answer: '{毎|まい}{晩|ばん}',
          after: '{１１|じゅういち}{時|じ}に{寝|ね}ます。',
          distractors: ['{毎|まい}{晩|ばん}に', '{毎|まい}{晩|ばん}から', '{毎|まい}{晩|ばん}まで'],
          meaning: {
            vi: 'Mỗi tối tôi đi ngủ lúc 11 giờ.',
            en: 'I go to bed at 11 every night.'
          }
        }
      ],
      explanation: {
        vi: 'Muốn nói làm việc gì vào lúc nào thì thêm に ngay sau từ chỉ thời điểm, giống "lúc", "vào" trong tiếng Việt.\nLưu ý:\n- Không dùng に sau các từ chỉ thời gian tính so với hôm nay, bây giờ: {今日|きょう} (hôm nay), あした (ngày mai), あさって (ngày kia), きのう (hôm qua), おととい (hôm kia), けさ (sáng nay), {今|こん}{晩|ばん} (tối nay), {今|いま} (bây giờ). Ví dụ: trong けさ {６|ろく}{時|じ}に {起|お}きました, けさ không có に, còn {６|ろく}{時|じ} thì có.\n- Cũng không dùng に sau các từ có chữ "mỗi": {毎|まい}{朝|あさ} (mỗi sáng), {毎|まい}{晩|ばん} (mỗi tối), {毎|まい}{日|にち} (mỗi ngày).\n- Với thứ trong tuần và {朝|あさ} (buổi sáng), {昼|ひる} (buổi trưa), {晩|ばん} (buổi tối), よる (đêm) thì thêm hay bỏ に đều được.',
        en: 'To say when you do something, add に right after the word for the point in time, like "at", "on" or "in" in English.\nNote:\n- Do not use に after time words that count from today or now: {今日|きょう} (today), あした (tomorrow), あさって (the day after tomorrow), きのう (yesterday), おととい (the day before yesterday), けさ (this morning), {今|こん}{晩|ばん} (tonight), {今|いま} (now). For example, in けさ {６|ろく}{時|じ}に {起|お}きました, けさ has no に but {６|ろく}{時|じ} does.\n- Do not use に after words with "every" either: {毎|まい}{朝|あさ} (every morning), {毎|まい}{晩|ばん} (every evening), {毎|まい}{日|にち} (every day).\n- With days of the week and with {朝|あさ} (morning), {昼|ひる} (noon), {晩|ばん} (evening), よる (night), you can use に or leave it out.'
      },

      examples: [
        {
          ja: '{６|ろく}{時|じ}{半|はん}に{起|お}きます。',
          meaning: {
            vi: 'Tôi dậy lúc 6 giờ rưỡi.',
            en: 'I get up at 6:30.'
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}に{休|やす}みます。',
          meaning: {
            vi: 'Chủ nhật tôi nghỉ.',
            en: 'I take Sunday off.'
          }
        }
      ]
    },
    {
      pattern: 'N1 から N2 まで',
      flashcardSentences: [
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{９時|くじ}から{５|ご}{時|じ}までです。',
          meaning: {
            vi: 'Bưu điện mở cửa từ 9 giờ đến 5 giờ.',
            en: 'The post office is open from 9 to 5.'
          }
        }
      ],
      clozes: [
        {
          before: '{９時|くじ}',
          answer: 'から',
          after: '{５|ご}{時|じ}まで{働|はたら}きます。',
          distractors: ['まで', 'に', 'と'],
          meaning: {
            vi: 'Tôi làm việc từ 9 giờ đến 5 giờ.',
            en: 'I work from 9 to 5.'
          }
        },
        {
          before: '{９時|くじ}から{５|ご}{時|じ}',
          answer: 'まで',
          after: '{勉|べん}{強|きょう}します。',
          distractors: ['から', 'に', 'と'],
          meaning: {
            vi: 'Tôi học từ 9 giờ đến 5 giờ.',
            en: 'I study from 9 to 5.'
          }
        },
        {
          before: '{銀|ぎん}{行|こう}は{３|さん}{時|じ}',
          answer: 'まで',
          after: 'です。',
          distractors: ['から', 'に', 'と'],
          meaning: {
            vi: 'Ngân hàng mở cửa đến 3 giờ.',
            en: 'The bank is open until 3.'
          }
        }
      ],
      title: {
        vi: 'Từ ~ đến ~',
        en: 'From ~ to ~'
      },
      explanation: {
        vi: 'から đánh dấu điểm bắt đầu, まで điểm kết thúc (thời gian hoặc nơi chốn). Có thể dùng riêng hoặc kết hợp. Cũng có thể đứng ngay trước です để nói giờ mở cửa hoặc khoảng thời gian. から trong アメリカから {来|き}ました cũng là から này: "từ Mỹ".',
        en: 'から marks the starting point and まで the end point, in time or place. You can use one of them alone or both together. They can also come right before です to give opening hours or a period of time. The から in アメリカから {来|き}ました is the same から: "from the US".'
      },
      examples: [
        {
          ja: '{９時|くじ}から{５|ご}{時|じ}まで{勉|べん}{強|きょう}します。',
          meaning: {
            vi: 'Tôi học từ 9 giờ đến 5 giờ.',
            en: 'I study from 9 to 5.'
          }
        },
        {
          ja: '{９時|くじ}から{働|はたら}きます。',
          meaning: {
            vi: 'Tôi làm việc từ 9 giờ.',
            en: 'I work from 9.'
          }
        },
        {
          ja: '{銀|ぎん}{行|こう}は{９時|くじ}から{３|さん}{時|じ}までです。',
          meaning: {
            vi: 'Ngân hàng mở cửa từ 9 giờ đến 3 giờ.',
            en: 'The bank is open from 9 to 3.'
          }
        },
        {
          ja: '{昼|ひる}{休|やす}みは{１２|じゅうに}{時|じ}からです。',
          meaning: {
            vi: 'Giờ nghỉ trưa bắt đầu từ 12 giờ.',
            en: 'The lunch break starts at 12.'
          }
        }
      ]
    },
    {
      pattern: 'N1 と N2',
      flashcardSentences: [
        {
          ja: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}と{木|もく}{曜|よう}{日|び}です。',
          meaning: {
            vi: 'Ngày nghỉ của thư viện là thứ hai và thứ năm.',
            en: 'The library is closed on Mondays and Thursdays.'
          }
        }
      ],
      clozes: [
        {
          before: '{休|やす}みは{土|ど}{曜|よう}{日|び}',
          answer: 'と',
          after: '{日|にち}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: {
            vi: 'Ngày nghỉ là thứ bảy và chủ nhật.',
            en: 'The days off are Saturday and Sunday.'
          }
        },
        {
          before: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}',
          answer: 'と',
          after: '{火|か}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: {
            vi: 'Ngày nghỉ của thư viện là thứ hai và thứ ba.',
            en: 'The library is closed on Mondays and Tuesdays.'
          }
        },
        {
          before: '{試|し}{験|けん}は{水|すい}{曜|よう}{日|び}',
          answer: 'と',
          after: '{金|きん}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: {
            vi: 'Kỳ thi diễn ra vào thứ tư và thứ sáu.',
            en: 'The exams are on Wednesday and Friday.'
          }
        }
      ],
      title: {
        vi: 'と (và, nối danh từ)',
        en: 'と (and, joining nouns)'
      },
      explanation: {
        vi: 'と nối hai danh từ ngang hàng, tương đương "và" trong tiếng Việt. と chỉ nối danh từ: không dùng と để nối hai động từ hay hai câu.',
        en: 'と joins two nouns of equal standing, like "and" in English. But it joins nouns only: do not use と to join two verbs or two sentences.'
      },
      examples: [
        {
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}です。',
          meaning: {
            vi: 'Ngày nghỉ của ngân hàng là thứ bảy và chủ nhật.',
            en: 'The bank is closed on Saturdays and Sundays.'
          }
        }
      ]
    },
    {
      pattern: '〜 ね',
      flashcardSentences: [
        {
          ja: '{今日|きょう}は{休|やす}みですね。',
          meaning: {
            vi: 'Hôm nay được nghỉ nhỉ.',
            en: "Today is a day off, isn't it?"
          }
        }
      ],
      clozes: [
        {
          before: '{大|たい}{変|へん}です',
          answer: 'ね',
          after: '。',
          distractors: ['か', 'の', 'も'],
          meaning: {
            vi: 'Vất vả quá nhỉ. (đồng cảm với người nghe)',
            en: 'That must be tough. (showing sympathy to the listener)'
          }
        },
        {
          before: '{８|はち}{７|なな}{１|いち}の{６|ろく}{８|はち}{１|いち}{３|さん}です',
          answer: 'ね',
          after: '。',
          distractors: ['と', 'は', 'も'],
          meaning: {
            vi: '871-6813, đúng không ạ? (nhắc lại để xác nhận)',
            en: '871-6813, right? (repeating it to check)'
          }
        },
        {
          before: 'あしたは{日|にち}{曜|よう}{日|び}です',
          answer: 'ね',
          after: '。',
          distractors: ['か', 'の', 'も'],
          meaning: {
            vi: 'Ngày mai là chủ nhật nhỉ.',
            en: "Tomorrow is Sunday, isn't it?"
          }
        }
      ],
      title: {
        vi: 'ね (nhỉ / đúng không ạ)',
        en: "ね (isn't it? / right?)"
      },
      explanation: {
        vi: 'Thêm ね vào cuối câu khi muốn người nghe đồng tình, khi đồng cảm với người nghe, hoặc khi xác nhận lại điều vừa nghe. Giống "nhỉ", "đúng không" trong tiếng Việt.',
        en: 'Add ね to the end of a sentence when you want the listener to agree, when you share the listener\'s feelings, or when you check something you have just heard. It works like "isn\'t it?" or "right?" in English.'
      },
      examples: [
        {
          ja: '{毎|まい}{日|にち}{１０|じゅう}{時|じ}まで{勉|べん}{強|きょう}します。',
          meaning: {
            vi: 'Hàng ngày tôi học đến 10 giờ.',
            en: 'I study until 10 every day.'
          },
          dialogueGroup: 'sympathy',
          speaker: {
            name: 'トム',
            gender: 'male'
          }
        },
        {
          ja: '{大|たい}{変|へん}ですね。',
          meaning: {
            vi: 'Vất vả quá nhỉ.',
            en: 'That must be tough.'
          },
          dialogueGroup: 'sympathy',
          speaker: {
            name: '佐藤',
            gender: 'female'
          }
        },
        {
          ja: '{山|やま}{田|だ}さんの{電|でん}{話|わ}{番|ばん}{号|ごう}は{８|はち}{７|なな}{１|いち}の{６|ろく}{８|はち}{１|いち}{３|さん}です。',
          meaning: {
            vi: 'Số điện thoại của anh Yamada là 871-6813.',
            en: "Mr. Yamada's phone number is 871-6813."
          },
          dialogueGroup: 'confirm',
          speaker: {
            name: '佐藤',
            gender: 'female'
          }
        },
        {
          ja: '{８|はち}{７|なな}{１|いち}の{６|ろく}{８|はち}{１|いち}{３|さん}ですね。',
          meaning: {
            vi: '871-6813, đúng không ạ?',
            en: '871-6813, right?'
          },
          dialogueGroup: 'confirm',
          speaker: {
            name: 'ミラー',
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
        vi: 'Cách đọc số điện thoại',
        en: 'How to read a phone number'
      },
      intro: {
        vi: 'Đọc từng chữ số một. 4 đọc よん, 7 đọc なな, 9 đọc きゅう, 0 đọc ゼロ hoặc れい. Dấu gạch nối đọc là の.',
        en: 'Read the digits one by one. 4 is よん, 7 is なな, 9 is きゅう, and 0 is ゼロ or れい. The hyphen is read の.'
      },
      rows: [
        {
          ja: '{８|はち}{７|なな}{１|いち}の{６|ろく}{８|はち}{１|いち}{３|さん}',
          meaning: {
            vi: '871-6813',
            en: '871-6813'
          },
          note: {
            vi: 'Đọc là: はち なな いち の ろく はち いち さん.',
            en: 'Read: はち なな いち の ろく はち いち さん.'
          }
        }
      ]
    },
    {
      kind: 'address',
      title: {
        vi: 'Cách viết địa chỉ',
        en: 'How to write an address'
      },
      intro: {
        vi: 'Địa chỉ viết từ rộng đến hẹp. Tỉnh, thành phố, quận viết liền không cách. Xuống dòng giữa mã bưu điện, dòng phố, và dòng tòa nhà. 〒 là ký hiệu mã bưu điện, {県|けん} là tỉnh, {市|し} là thành phố, {区|く} là quận, {町|ちょう} là khu phố, {号|ごう} là số phòng. Số nhà như 1-23 thì dấu gạch nối đọc là の: いちの にじゅうさん.',
        en: 'A Japanese address goes from the largest area to the smallest, the opposite of an English one. The prefecture, city and ward are written together with no spaces. Start a new line after the postal code and another one before the building. 〒 is the postal code mark, {県|けん} is a prefecture, {市|し} is a city, {区|く} is a ward, {町|ちょう} is a neighborhood, and {号|ごう} is a room number. In a house number such as 1-23, the hyphen is read の: いちの にじゅうさん.'
      },
      sample: {
        ja: '〒６５０-００２１\n{兵|ひょう}{庫|ご}{県|けん}{神|こう}{戸|べ}{市|し}{中|ちゅう}{央|おう}{区|く}{三|さんの}{宮|みや}{町|ちょう}１-２３\nコウベハイツ４０５{号|ごう}'
      }
    }
  ]
};
