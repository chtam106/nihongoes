import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 4 (Time and schedules (時, 曜日, daily routines)). */
export const n5Lesson4: Lesson = {
  id: 'lesson-4',
  number: 4,
  title: {
    en: 'What time is it?',
    vi: 'Mấy giờ rồi?'
  },
  focus: {
    en: 'Tell the time, name days of the week, and describe daily activities and schedules.',
    vi: 'Nói giờ, các thứ trong tuần và sinh hoạt hàng ngày.'
  },
  vocab: [
    {
      word: '{起|お}きます',
      tts: 'おきます',
      partOfSpeech: 'verb',
      meaning: { en: 'to wake up, get up', vi: 'dậy, thức dậy' }
    },
    {
      word: '{寝|ね}ます',
      tts: 'ねます',
      partOfSpeech: 'verb',
      meaning: { en: 'to sleep, go to bed', vi: 'ngủ, đi ngủ' }
    },
    {
      word: '{働|はたら}きます',
      tts: 'はたらきます',
      partOfSpeech: 'verb',
      meaning: { en: 'to work', vi: 'làm việc' }
    },
    {
      word: '{休|やす}みます',
      tts: 'やすみます',
      partOfSpeech: 'verb',
      meaning: { en: 'to rest, take a break', vi: 'nghỉ, nghỉ ngơi' }
    },
    {
      word: '{勉|べん}{強|きょう}します',
      tts: 'べんきょうします',
      partOfSpeech: 'verb',
      meaning: { en: 'to study', vi: 'học' }
    },
    {
      word: '{終|お}わります',
      tts: 'おわります',
      partOfSpeech: 'verb',
      meaning: { en: 'to finish, end (work, a class)', vi: 'kết thúc, xong (việc, giờ học)' }
    },
    {
      word: 'デパート',
      tts: 'デパート',
      partOfSpeech: 'noun',
      meaning: { en: 'department store', vi: 'department store - cửa hàng bách hóa' }
    },
    {
      word: '{銀|ぎん}{行|こう}',
      tts: 'ぎんこう',
      partOfSpeech: 'noun',
      meaning: { en: 'bank', vi: 'ngân hàng' }
    },
    {
      word: '{郵|ゆう}{便|びん}{局|きょく}',
      tts: 'ゆうびんきょく',
      partOfSpeech: 'noun',
      meaning: { en: 'post office', vi: 'bưu điện' }
    },
    {
      word: '{図|と}{書|しょ}{館|かん}',
      tts: 'としょかん',
      partOfSpeech: 'noun',
      meaning: { en: 'library', vi: 'thư viện' }
    },
    {
      word: '{美|び}{術|じゅつ}{館|かん}',
      tts: 'びじゅつかん',
      partOfSpeech: 'noun',
      meaning: { en: 'art museum', vi: 'bảo tàng mỹ thuật' }
    },
    {
      word: '{今|いま}',
      tts: 'いま',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb', vi: 'adverb' },
      meaning: { en: 'now', vi: 'bây giờ' }
    },
    {
      word: '〜{時|じ}',
      tts: 'じ',
      partOfSpeech: 'suffix',
      speech: 'じ',
      meaning: { en: "o'clock (~ hour)", vi: '~ giờ' }
    },
    {
      word: '〜{分|ふん}',
      tts: 'ふん',
      partOfSpeech: 'suffix',
      speech: 'ふん',
      meaning: {
        en: '~ minute(s) (read ふん or ぷん)',
        vi: '~ phút (đọc là ふん hoặc ぷん)'
      }
    },
    {
      word: '{半|はん}',
      tts: 'はん',
      partOfSpeech: 'suffix',
      meaning: { en: 'half (past the hour)', vi: 'rưỡi, nửa' }
    },
    {
      word: '{何|なん}{時|じ}',
      tts: 'なんじ',
      partOfSpeech: 'noun',
      meaning: { en: 'what time', vi: 'mấy giờ' }
    },
    {
      word: '{何|なん}{分|ぷん}',
      tts: 'なんぷん',
      partOfSpeech: 'noun',
      meaning: { en: 'how many minutes', vi: 'mấy phút' }
    },
    {
      word: '{午|ご}{前|ぜん}',
      tts: 'ごぜん',
      partOfSpeech: 'noun',
      meaning: {
        en: 'a.m. (said before the hour)',
        vi: 'buổi sáng, trước 12 giờ trưa (nói trước giờ)'
      }
    },
    {
      word: '{午|ご}{後|ご}',
      tts: 'ごご',
      partOfSpeech: 'noun',
      meaning: {
        en: 'p.m. (said before the hour)',
        vi: 'buổi chiều tối, sau 12 giờ trưa (nói trước giờ)'
      }
    },
    {
      word: '{朝|あさ}',
      tts: 'あさ',
      partOfSpeech: 'noun',
      meaning: { en: 'morning', vi: 'buổi sáng, sáng' }
    },
    {
      word: '{昼|ひる}',
      tts: 'ひる',
      partOfSpeech: 'noun',
      meaning: { en: 'noon, midday', vi: 'buổi trưa, trưa' }
    },
    {
      word: '{晩|ばん}',
      tts: 'ばん',
      partOfSpeech: 'noun',
      meaning: { en: 'evening, night (also よる)', vi: 'buổi tối, tối (cũng nói よる)' }
    },
    {
      word: 'おととい',
      tts: 'おととい',
      partOfSpeech: 'noun',
      meaning: { en: 'the day before yesterday', vi: 'hôm kia (hai ngày trước)' }
    },
    {
      word: 'きのう',
      tts: 'きのう',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      meaning: { en: 'yesterday', vi: 'hôm qua' }
    },
    {
      word: '{今日|きょう}',
      tts: 'きょう',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      meaning: { en: 'today', vi: 'hôm nay' }
    },
    {
      word: 'あした',
      tts: 'あした',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      meaning: { en: 'tomorrow', vi: 'ngày mai' }
    },
    {
      word: 'あさって',
      tts: 'あさって',
      partOfSpeech: 'noun',
      meaning: { en: 'the day after tomorrow', vi: 'ngày kia' }
    },
    {
      word: 'けさ',
      tts: 'けさ',
      partOfSpeech: 'noun',
      meaning: { en: 'this morning', vi: 'sáng nay' }
    },
    {
      word: '{今|こん}{晩|ばん}',
      tts: 'こんばん',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { en: 'adverb' },
      meaning: { en: 'tonight, this evening', vi: 'tối nay' }
    },
    {
      word: '{休|やす}み',
      tts: 'やすみ',
      partOfSpeech: 'noun',
      meaning: { en: 'rest, day off, vacation', vi: 'ngày nghỉ, giờ nghỉ, kỳ nghỉ' }
    },
    {
      word: '{昼|ひる}{休|やす}み',
      tts: 'ひるやすみ',
      partOfSpeech: 'noun',
      meaning: { en: 'lunch break', vi: 'giờ nghỉ trưa' }
    },
    {
      word: '{試|し}{験|けん}',
      tts: 'しけん',
      partOfSpeech: 'noun',
      meaning: { en: 'exam, test', vi: 'kỳ thi, bài kiểm tra' }
    },
    {
      word: '{会|かい}{議|ぎ}',
      tts: 'かいぎ',
      partOfSpeech: 'noun',
      meaning: {
        en: 'meeting (会議をします: to hold a meeting)',
        vi: 'cuộc họp, hội nghị (会議をします: tổ chức cuộc họp)'
      }
    },
    {
      word: '{映|えい}{画|が}',
      tts: 'えいが',
      partOfSpeech: 'noun',
      meaning: { en: 'movie, film', vi: 'phim, điện ảnh' }
    },
    {
      word: '{毎|まい}{朝|あさ}',
      tts: 'まいあさ',
      partOfSpeech: 'noun',
      meaning: { en: 'every morning', vi: 'hàng sáng, mỗi sáng' }
    },
    {
      word: '{毎|まい}{晩|ばん}',
      tts: 'まいばん',
      partOfSpeech: 'noun',
      meaning: { en: 'every evening', vi: 'hàng tối, mỗi tối' }
    },
    {
      word: '{毎|まい}{日|にち}',
      tts: 'まいにち',
      partOfSpeech: 'noun',
      meaning: { en: 'every day', vi: 'hàng ngày, mỗi ngày' }
    },
    {
      word: '{月|げつ}{曜|よう}{日|び}',
      tts: 'げつようび',
      partOfSpeech: 'noun',
      meaning: { en: 'Monday', vi: 'thứ hai' }
    },
    {
      word: '{火|か}{曜|よう}{日|び}',
      tts: 'かようび',
      partOfSpeech: 'noun',
      meaning: { en: 'Tuesday', vi: 'thứ ba' }
    },
    {
      word: '{水|すい}{曜|よう}{日|び}',
      tts: 'すいようび',
      partOfSpeech: 'noun',
      meaning: { en: 'Wednesday', vi: 'thứ tư' }
    },
    {
      word: '{木|もく}{曜|よう}{日|び}',
      tts: 'もくようび',
      partOfSpeech: 'noun',
      meaning: { en: 'Thursday', vi: 'thứ năm' }
    },
    {
      word: '{金|きん}{曜|よう}{日|び}',
      tts: 'きんようび',
      partOfSpeech: 'noun',
      meaning: { en: 'Friday', vi: 'thứ sáu' }
    },
    {
      word: '{土|ど}{曜|よう}{日|び}',
      tts: 'どようび',
      partOfSpeech: 'noun',
      meaning: { en: 'Saturday', vi: 'thứ bảy' }
    },
    {
      word: '{日|にち}{曜|よう}{日|び}',
      tts: 'にちようび',
      partOfSpeech: 'noun',
      meaning: { en: 'Sunday', vi: 'chủ nhật' }
    },
    {
      word: '{何|なん}{曜|よう}{日|び}',
      tts: 'なんようび',
      partOfSpeech: 'noun',
      meaning: { en: 'what day of the week', vi: 'thứ mấy (hỏi ngày trong tuần)' }
    },
    {
      word: '〜から',
      tts: 'から',
      partOfSpeech: 'particle',
      speech: 'から',
      meaning: { en: 'from ~', vi: 'từ ~' }
    },
    {
      word: '〜まで',
      tts: 'まで',
      partOfSpeech: 'particle',
      speech: 'まで',
      meaning: { en: 'until ~, to ~', vi: 'đến ~' }
    },
    {
      word: '〜と〜',
      tts: 'と',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { en: 'conjunction', vi: 'conjunction' },
      meaning: { en: '~ and ~ (links nouns)', vi: '~ và ~ (nối danh từ)' }
    },
    {
      word: 'そちら',
      tts: 'そちら',
      partOfSpeech: 'pronoun',
      meaning: {
        en: 'your side, your place (polite, often on the phone)',
        vi: 'phía anh/chị, bên đó (lịch sự, hay dùng khi gọi điện)'
      }
    }
  ],
  phrases: [
    {
      word: '{大|たい}{変|へん}ですね。',
      tts: 'たいへんですね。',
      partOfSpeech: 'expression',
      meaning: {
        en: "That's tough, isn't it? (sympathy)",
        vi: 'Vất vả quá nhỉ. (thông cảm)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson4-phone',
      title: { en: 'Asking for a phone number', vi: 'Hỏi số điện thoại' },
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'yamada', name: 'やまだ', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'すみません。さくら{図|と}{書|しょ}{館|かん}の{電|でん}{話|わ}{番|ばん}{号|ごう}は{何|なん}{番|ばん}ですか？',
          tts: 'すみません。さくらとしょかんのでんわばんごうはなんばんですか？',
          meaning: {
            en: 'Excuse me. What is the phone number of Sakura Library?',
            vi: 'Xin lỗi. Số điện thoại của thư viện Sakura là số mấy?'
          }
        },
        {
          speakerId: 'yamada',
          ja: 'さくら{図|と}{書|しょ}{館|かん}ですか？{3|さん}{8|はち}{6|ろく}{1|いち}の{4|よん}{9|きゅう}{2|に}{7|なな}です。',
          tts: 'さくらとしょかんですか？さんはちろくいちのよんきゅうにななです。',
          meaning: {
            en: 'Sakura Library? It is 3861-4927.',
            vi: 'Thư viện Sakura à. Số 3861-4927.'
          }
        },
        {
          speakerId: 'alex',
          ja: 'どうもありがとうございます。',
          tts: 'どうもありがとうございます。',
          meaning: { en: 'Thank you very much.', vi: 'Cảm ơn nhiều.' }
        }
      ]
    },
    {
      id: 'conv-lesson4-library-hours',
      title: { en: 'Calling the library', vi: 'Gọi điện cho thư viện' },
      speakers: [
        { id: 'staff', name: 'うけつけ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: 'はい、さくら{図|と}{書|しょ}{館|かん}です。',
          tts: 'はい、さくらとしょかんです。',
          meaning: { en: 'Hello, this is Sakura Library.', vi: 'Dạ, đây là thư viện Sakura.' }
        },
        {
          speakerId: 'alex',
          ja: 'すみません。そちらは{何|なん}{時|じ}までですか？',
          tts: 'すみません。そちらはなんじまでですか？',
          meaning: {
            en: 'Excuse me. Until what time are you open?',
            vi: 'Xin lỗi. Bên đó mở cửa đến mấy giờ ạ?'
          }
        },
        {
          speakerId: 'staff',
          ja: '{午|ご}{後|ご}{7時|しちじ}までです。',
          tts: 'ごごしちじまでです。',
          meaning: { en: 'Until 7 p.m.', vi: 'Đến 7 giờ tối.' }
        },
        {
          speakerId: 'alex',
          ja: '{休|やす}みは{何|なん}{曜|よう}{日|び}ですか？',
          tts: 'やすみはなんようびですか？',
          meaning: { en: 'What day is your day off?', vi: 'Ngày nghỉ là thứ mấy?' }
        },
        {
          speakerId: 'staff',
          ja: '{月|げつ}{曜|よう}{日|び}です。',
          tts: 'げつようびです。',
          meaning: { en: 'Monday.', vi: 'Thứ hai.' }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。ありがとうございます。',
          tts: 'そうですか。ありがとうございます。',
          meaning: { en: 'I see. Thank you.', vi: 'Thế à. Cảm ơn chị.' }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'N {時|じ} N {分|ふん} です',
      flashcardSentences: [
        {
          ja: '{今|いま}{3|さん}{時|じ}{15|じゅうご}{分|ふん}です。',
          tts: 'いまさんじじゅうごふんです。',
          meaning: { en: 'It is 3:15 now.', vi: 'Bây giờ là 3 giờ 15 phút.' }
        },
        {
          ja: '{今|いま}{何|なん}{時|じ}ですか？',
          tts: 'いまなんじですか？',
          meaning: { en: 'What time is it now?', vi: 'Bây giờ là mấy giờ?' }
        }
      ],

      highlights: ['時', '分', 'です', '何'],
      clozes: [
        {
          before: '{今|いま}',
          answer: '{何|なん}{時|じ}',
          after: 'ですか？',
          distractors: ['{何|なん}{分|ぷん}', '{何|なん}{歳|さい}', '{何|なん}{曜|よう}{日|び}'],
          meaning: { en: 'What time is it now?', vi: 'Bây giờ là mấy giờ?' }
        },
        {
          before: '{7|しち}',
          answer: '{時|じ}',
          after: '{10分|じゅっぷん}です。',
          distractors: ['{分|ふん}', '{歳|さい}', '{階|かい}'],
          meaning: { en: 'It is 7:10.', vi: 'Bây giờ là 7 giờ 10 phút.' }
        },
        {
          before: '{今|いま}{9時|くじ}',
          answer: '{半|はん}',
          after: 'です。',
          distractors: ['{分|ふん}', '{時|じ}', '{歳|さい}'],
          meaning: { en: 'It is half past nine.', vi: 'Bây giờ là 9 giờ rưỡi.' }
        }
      ],
      title: { en: 'Telling the time', vi: 'Nói giờ' },
      explanation: {
        en: 'Add {時|じ} (hours) and {分|ふん} (minutes) after numbers. {分|ふん} is read ふん after 2, 5, 7, 9 and ぷん after 1, 3, 4, 6, 8, 10 ({1分|いっぷん} いっぷん, {6分|ろっぷん} ろっぷん, {8分|はっぷん} はっぷん, {10分|じゅっぷん} じゅっぷん, also read じっぷん). Three hours have a special reading: {4時|よじ} よじ, {7時|しちじ} しちじ, {9時|くじ} くじ. {午|ご}{前|ぜん} and {午|ご}{後|ご} go before the hour: {午|ご}{後|ご} {3|さん}{時|じ}. {午|ご}{後|ご} runs from noon to midnight, so it includes the evening ({晩|ばん}): 8 in the evening is {午|ご}{後|ご} {8|はち}{時|じ}.',
        vi: 'Thêm {時|じ} (giờ) và {分|ふん} (phút) sau số. {分|ふん} đọc ふん sau 2, 5, 7, 9 và ぷん sau 1, 3, 4, 6, 8, 10 ({1分|いっぷん} いっぷん, {6分|ろっぷん} ろっぷん, {8分|はっぷん} はっぷん, {10分|じゅっぷん} じゅっぷん, cũng đọc じっぷん). Có ba mốc giờ đọc đặc biệt: {4時|よじ} よじ, {7時|しちじ} しちじ, {9時|くじ} くじ. {午|ご}{前|ぜん} và {午|ご}{後|ご} đứng trước giờ: {午|ご}{後|ご} {3|さん}{時|じ}. {午|ご}{後|ご} tính từ 12 giờ trưa đến nửa đêm nên gồm cả buổi tối ({晩|ばん}): 8 giờ tối là {午|ご}{後|ご} {8|はち}{時|じ}.'
      },

      examples: [],
      answers: {
        explanation: {
          en: 'Ask the time with {今|いま} {何|なん}{時|じ}ですか and the minutes with {何|なん}{分|ぷん}.',
          vi: 'Hỏi giờ với {今|いま} {何|なん}{時|じ}ですか, hỏi phút với {何|なん}{分|ぷん}.'
        },

        examples: [
          {
            ja: '{今|いま}{何|なん}{時|じ}ですか？',
            tts: 'いまなんじですか？',
            meaning: { en: 'What time is it now?', vi: 'Bây giờ là mấy giờ?' },

            dialogueGroup: 'qa-4-1-1'
          },
          {
            ja: '{7時|しちじ}{10分|じゅっぷん}です。',
            tts: 'しちじじゅっぷんです。',
            meaning: { en: "It's 7:10.", vi: '7 giờ 10 phút.' },

            dialogueGroup: 'qa-4-1-1'
          }
        ]
      }
    },
    {
      pattern: 'V ます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{毎|まい}{晩|ばん}{勉|べん}{強|きょう}します。',
          tts: 'わたしはまいばんべんきょうします。',
          meaning: { en: 'I study every night.', vi: 'Tối nào tôi cũng học.' }
        },
        {
          ja: 'きのう{勉|べん}{強|きょう}しました。',
          tts: 'きのうべんきょうしました。',
          meaning: { en: 'I studied yesterday.', vi: 'Hôm qua tôi đã học.' }
        },
        {
          ja: 'あさっては{働|はたら}きません。',
          tts: 'あさってははたらきません。',
          meaning: {
            en: "I won't work the day after tomorrow.",
            vi: 'Ngày kia tôi không làm việc.'
          }
        },
        {
          ja: 'おととい{勉|べん}{強|きょう}しませんでした。',
          tts: 'おとといべんきょうしませんでした。',
          meaning: { en: "I didn't study the day before yesterday.", vi: 'Hôm kia tôi không học.' }
        }
      ],
      highlights: ['ます', 'ません', 'ました', 'ませんでした'],
      clozes: [
        {
          before: '{毎|まい}{日|にち}{勉|べん}{強|きょう}し',
          answer: 'ます',
          after: '。',
          distractors: ['ません', 'ました', 'ませんでした'],
          meaning: { en: 'I study every day.', vi: 'Tôi học mỗi ngày.' }
        },
        {
          before: 'けさ{6|ろく}{時|じ}に{起|お}き',
          answer: 'ました',
          after: '。',
          distractors: ['ます', 'ません', 'ませんでした'],
          meaning: { en: 'I got up at 6 this morning.', vi: 'Sáng nay tôi đã dậy lúc 6 giờ.' }
        },
        {
          before: 'きのう{働|はたら}き',
          answer: 'ませんでした',
          after: '。',
          distractors: ['ます', 'ません', 'ました'],
          meaning: { en: 'I did not work yesterday.', vi: 'Hôm qua tôi đã không làm việc.' }
        }
      ],
      title: { en: 'Verb ます forms', vi: 'Động từ thể ます' },
      explanation: {
        en: 'The ます form is the polite predicate: ます (present/future), ません (negative), ました (past), ませんでした (past negative). It states habits, general truths, or future actions. に after the hour ({6|ろく}{時|じ}に) is explained below.',
        vi: 'Thể ます là vị ngữ lịch sự: ます (hiện tại/tương lai), ません (phủ định), ました (quá khứ), ませんでした (quá khứ phủ định). Dùng cho thói quen, sự thật chung hoặc hành động tương lai. に sau giờ ({6|ろく}{時|じ}に) được giải thích ở mục bên dưới.'
      },
      examples: [
        {
          ja: '{私|わたし}は{毎|まい}{日|にち}{勉|べん}{強|きょう}します。',
          tts: 'わたしはまいにちべんきょうします。',
          meaning: { en: 'I study every day.', vi: 'Tôi học hàng ngày.' }
        },
        {
          ja: '{毎|まい}{朝|あさ}{6|ろく}{時|じ}に{起|お}きます。',
          tts: 'まいあさろくじにおきます。',
          meaning: { en: 'I get up at 6 every morning.', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' }
        },
        {
          ja: 'あした{6|ろく}{時|じ}に{起|お}きます。',
          tts: 'あしたろくじにおきます。',
          meaning: {
            en: 'Tomorrow I will get up at 6.',
            vi: 'Ngày mai tôi (sẽ) dậy lúc 6 giờ.'
          }
        },
        {
          ja: 'けさ{6|ろく}{時|じ}に{起|お}きました。',
          tts: 'けさろくじにおきました。',
          meaning: {
            en: 'This morning I got up at 6.',
            vi: 'Sáng nay tôi (đã) dậy lúc 6 giờ.'
          }
        }
      ]
    },
    {
      pattern: 'V ますか',
      flashcardSentences: [
        {
          ja: 'あした{働|はたら}きますか？',
          tts: 'あしたはたらきますか？',
          meaning: { en: 'Are you working tomorrow?', vi: 'Ngày mai bạn có làm việc không?' }
        },
        {
          ja: 'きのう{働|はたら}きましたか？',
          tts: 'きのうはたらきましたか？',
          meaning: { en: 'Did you work yesterday?', vi: 'Hôm qua bạn có làm việc không?' }
        },
        {
          ja: 'はい、{働|はたら}きます。',
          tts: 'はい、はたらきます。',
          meaning: {
            en: 'Yes, I do. (answer to "Are you working tomorrow?")',
            vi: 'Có, tôi có làm việc. (trả lời câu "Ngày mai bạn có làm việc không?")'
          }
        },
        {
          ja: 'いいえ、{働|はたら}きませんでした。',
          tts: 'いいえ、はたらきませんでした。',
          meaning: {
            en: 'No, I didn\'t. (answer to "Did you work yesterday?")',
            vi: 'Không, tôi không làm việc. (trả lời câu "Hôm qua bạn có làm việc không?")'
          }
        }
      ],
      highlights: ['ます', 'か', '何', 'に'],
      clozes: [
        {
          before: 'きのう{勉|べん}{強|きょう}し',
          answer: 'ましたか？',
          after: '',
          distractors: ['ますか？', 'ました。', 'ませんでした。'],
          meaning: { en: 'Did you study yesterday?', vi: 'Hôm qua bạn có học không?' }
        },
        {
          before: '{毎|まい}{朝|あさ}{何|なん}{時|じ}に{起|お}き',
          answer: 'ますか？',
          after: '',
          distractors: ['ます。', 'ましたか？', 'ません。'],
          meaning: {
            en: 'What time do you get up every morning?',
            vi: 'Mỗi sáng bạn dậy lúc mấy giờ?'
          }
        },
        {
          before: 'あした{働|はたら}き',
          answer: 'ますか？',
          after: '',
          distractors: ['ます。', 'ましたか？', 'ません。'],
          meaning: { en: 'Will you work tomorrow?', vi: 'Ngày mai bạn có làm việc không?' }
        }
      ],
      title: { en: 'Verb questions', vi: 'Câu hỏi với động từ' },
      explanation: {
        en: 'Add か to make a yes/no question; word order stays the same. Put the question word where the answer goes.',
        vi: 'Thêm か để hỏi có/không, trật tự câu giữ nguyên. Từ để hỏi đặt vào đúng chỗ của phần cần hỏi.'
      },
      examples: [],
      answers: {
        explanation: {
          en: 'Repeat the verb in the answer: はい/いいえ plus the verb form, or give the time with ～に ～ます. Do not answer a verb question with そうです or ちがいます.',
          vi: 'Khi trả lời thì nhắc lại động từ: はい/いいえ kèm động từ, hoặc nêu giờ với ～に ～ます. Câu hỏi có động từ không trả lời bằng そうです hay ちがいます.'
        },
        examples: [
          {
            ja: 'きのう{勉|べん}{強|きょう}しましたか？',
            tts: 'きのうべんきょうしましたか？',
            meaning: { en: 'Did you study yesterday?', vi: 'Hôm qua anh/chị có học không?' },

            dialogueGroup: 'qa-4-3-1'
          },
          {
            ja: 'いいえ、{勉|べん}{強|きょう}しませんでした。',
            tts: 'いいえ、べんきょうしませんでした。',
            meaning: { en: 'No, I did not study.', vi: 'Không, tôi không học.' },

            dialogueGroup: 'qa-4-3-1'
          },
          {
            ja: '{毎|まい}{晩|ばん}{何|なん}{時|じ}に{寝|ね}ますか？',
            tts: 'まいばんなんじにねますか？',
            meaning: {
              en: 'What time do you go to bed every night?',
              vi: 'Mỗi tối anh/chị ngủ lúc mấy giờ?'
            },

            dialogueGroup: 'qa-4-3-2'
          },
          {
            ja: '{12|じゅうに}{時|じ}に{寝|ね}ます。',
            tts: 'じゅうにじにねます。',
            meaning: { en: 'I go to bed at 12.', vi: 'Tôi ngủ lúc 12 giờ.' },

            dialogueGroup: 'qa-4-3-2'
          }
        ],
        highlights: ['ました', 'ませんでした', 'に', 'ます']
      }
    },
    {
      pattern: 'N (time) に V',
      flashcardSentences: [
        {
          ja: '{11|じゅういち}{時|じ}に{寝|ね}ます。',
          tts: 'じゅういちじにねます。',
          meaning: { en: 'I go to bed at 11.', vi: 'Tôi đi ngủ lúc 11 giờ.' }
        }
      ],
      highlights: ['に'],
      clozes: [
        {
          before: '{6|ろく}{時|じ}{半|はん}',
          answer: 'に',
          after: '{起|お}きます。',
          distractors: ['から', 'まで', 'と'],
          meaning: { en: 'I get up at 6:30.', vi: 'Tôi dậy lúc 6 giờ rưỡi.' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}',
          answer: 'に',
          after: '{休|やす}みます。',
          distractors: ['から', 'まで', 'と'],
          meaning: { en: 'I rest on Sunday.', vi: 'Tôi nghỉ vào chủ nhật.' }
        },
        {
          before: '{毎|まい}{晩|ばん}{11|じゅういち}{時|じ}',
          answer: 'に',
          after: '{寝|ね}ます。',
          distractors: ['から', 'まで', 'と'],
          meaning: { en: 'I go to bed at 11 every night.', vi: 'Mỗi tối tôi đi ngủ lúc 11 giờ.' }
        }
      ],
      title: { en: 'Time + に + verb', vi: 'Thời gian + に + động từ' },
      explanation: {
        en: 'Put に after a time noun for when an action happens ({6|ろく}{時|じ}{半|はん}に {起|お}きます). Do NOT use に after きょう, あした, きのう, けさ, こんばん, いま, {毎|まい}{朝|あさ}, etc. に is optional after days of the week and あさ/ひる/ばん.',
        vi: 'Thêm に sau danh từ chỉ thời điểm ({6|ろく}{時|じ}{半|はん}に {起|お}きます). KHÔNG dùng に sau きょう, あした, きのう, けさ, こんばん, いま, {毎|まい}{朝|あさ}, v.v. に có thể lược sau thứ trong tuần và あさ/ひる/ばん.'
      },

      examples: [
        {
          ja: '{6|ろく}{時|じ}{半|はん}に{起|お}きます。',
          tts: 'ろくじはんにおきます。',
          meaning: { en: 'I get up at 6:30.', vi: 'Tôi dậy lúc 6 giờ rưỡi.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}に{休|やす}みます。',
          tts: 'にちようびにやすみます。',
          meaning: { en: 'I rest on Sundays.', vi: 'Chủ nhật tôi nghỉ.' }
        }
      ]
    },
    {
      pattern: 'N1 から N2 まで',
      flashcardSentences: [
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{9時|くじ}から{5|ご}{時|じ}までです。',
          tts: 'ゆうびんきょくはくじからごじまでです。',
          meaning: {
            en: 'The post office is open from 9 to 5.',
            vi: 'Bưu điện mở cửa từ 9 giờ đến 5 giờ.'
          }
        }
      ],
      highlights: ['から', 'まで'],
      clozes: [
        {
          before: '{9時|くじ}',
          answer: 'から',
          after: '{5|ご}{時|じ}まで{働|はたら}きます。',
          distractors: ['まで', 'に', 'と'],
          meaning: { en: 'I work from 9 to 5.', vi: 'Tôi làm việc từ 9 giờ đến 5 giờ.' }
        },
        {
          before: '{9時|くじ}から{5|ご}{時|じ}',
          answer: 'まで',
          after: '{勉|べん}{強|きょう}します。',
          distractors: ['から', 'に', 'と'],
          meaning: { en: 'I study from 9 to 5.', vi: 'Tôi học từ 9 giờ đến 5 giờ.' }
        },
        {
          before: '{銀|ぎん}{行|こう}は{3|さん}{時|じ}',
          answer: 'まで',
          after: 'です。',
          distractors: ['から', 'に', 'と'],
          meaning: { en: 'The bank is open until 3.', vi: 'Ngân hàng mở cửa đến 3 giờ.' }
        }
      ],
      title: { en: 'From ~ to ~ (から / まで)', vi: 'Từ ~ đến ~ (から / まで)' },
      explanation: {
        en: 'から marks the start and まで the end of a time or place range. They can be used together or alone. With nouns and です, state opening hours or a time span. The から in アメリカから きました (lesson 1) is this same から: "from America".',
        vi: 'から đánh dấu điểm bắt đầu, まで điểm kết thúc (thời gian hoặc nơi chốn). Có thể dùng riêng hoặc kết hợp. Cũng có thể đứng ngay trước です để nói giờ mở cửa hoặc khoảng thời gian. から trong アメリカから きました (bài 1) cũng là から này: "từ Mỹ".'
      },
      examples: [
        {
          ja: '{9時|くじ}から{5|ご}{時|じ}まで{勉|べん}{強|きょう}します。',
          tts: 'くじからごじまでべんきょうします。',
          meaning: { en: 'I study from 9 to 5.', vi: 'Tôi học từ 9 giờ đến 5 giờ.' }
        },
        {
          ja: '{9時|くじ}から{働|はたら}きます。',
          tts: 'くじからはたらきます。',
          meaning: { en: 'I work starting at 9.', vi: 'Tôi làm việc từ 9 giờ.' }
        },
        {
          ja: '{銀|ぎん}{行|こう}は{9時|くじ}から{3|さん}{時|じ}までです。',
          tts: 'ぎんこうはくじからさんじまでです。',
          meaning: {
            en: 'The bank is open from 9 to 3.',
            vi: 'Ngân hàng mở cửa từ 9 giờ đến 3 giờ.'
          }
        },
        {
          ja: '{昼|ひる}{休|やす}みは{12|じゅうに}{時|じ}からです。',
          tts: 'ひるやすみはじゅうにじからです。',
          meaning: {
            en: 'The lunch break starts at 12.',
            vi: 'Giờ nghỉ trưa bắt đầu từ 12 giờ.'
          }
        }
      ]
    },
    {
      pattern: 'N1 と N2',
      flashcardSentences: [
        {
          ja: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}と{木|もく}{曜|よう}{日|び}です。',
          tts: 'としょかんのやすみはげつようびともくようびです。',
          meaning: {
            en: 'The library is closed on Mondays and Thursdays.',
            vi: 'Thư viện nghỉ vào thứ Hai và thứ Năm.'
          }
        }
      ],
      highlights: ['と'],
      clozes: [
        {
          before: '{休|やす}みは{土|ど}{曜|よう}{日|び}',
          answer: 'と',
          after: '{日|にち}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: {
            en: 'The days off are Saturday and Sunday.',
            vi: 'Ngày nghỉ là thứ bảy và chủ nhật.'
          }
        },
        {
          before: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}',
          answer: 'と',
          after: '{火|か}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: {
            en: 'The library is closed on Monday and Tuesday.',
            vi: 'Thư viện nghỉ vào thứ hai và thứ ba.'
          }
        },
        {
          before: '{試|し}{験|けん}は{水|すい}{曜|よう}{日|び}',
          answer: 'と',
          after: '{金|きん}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: {
            en: 'The exams are on Wednesday and Friday.',
            vi: 'Kỳ thi vào thứ tư và thứ sáu.'
          }
        }
      ],
      title: { en: 'と (and, linking nouns)', vi: 'と (và, nối danh từ)' },
      explanation: {
        en: 'と connects two nouns of equal status, like "and" in English. It joins nouns only: do not use it to join two verbs or two sentences.',
        vi: 'と nối hai danh từ ngang hàng, tương đương "và" trong tiếng Việt. と chỉ nối danh từ: không dùng と để nối hai động từ hay hai câu.'
      },
      examples: [
        {
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}です。',
          tts: 'ぎんこうのやすみはどようびとにちようびです。',
          meaning: {
            en: 'The bank is closed on Saturday and Sunday.',
            vi: 'Ngày nghỉ của ngân hàng là thứ bảy và chủ nhật.'
          }
        }
      ]
    },
    {
      pattern: '～ ね',
      flashcardSentences: [
        {
          ja: '{今日|きょう}は{休|やす}みですね。',
          tts: 'きょうはやすみですね。',
          meaning: { en: "Today is a day off, isn't it?", vi: 'Hôm nay là ngày nghỉ nhỉ.' }
        }
      ],
      highlights: ['ね'],
      clozes: [
        {
          before: '{大|たい}{変|へん}です',
          answer: 'ね',
          after: '。',
          distractors: ['か', 'よ', 'も'],
          meaning: {
            en: "That's tough, isn't it? (sympathizing)",
            vi: 'Vất vả quá nhỉ. (đồng cảm với người nghe)'
          }
        },
        {
          before: '{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}です',
          answer: 'ね',
          after: '。',
          distractors: ['と', 'よ', 'も'],
          meaning: {
            en: '871-6813, right? (repeating to confirm)',
            vi: 'Số 871-6813, đúng không ạ? (nhắc lại để xác nhận)'
          }
        },
        {
          before: 'あしたは{日|にち}{曜|よう}{日|び}です',
          answer: 'ね',
          after: '。',
          distractors: ['か', 'よ', 'も'],
          meaning: { en: "Tomorrow is Sunday, isn't it?", vi: 'Ngày mai là chủ nhật nhỉ.' }
        }
      ],
      title: { en: "Sentence-ending ね (isn't it?)", vi: 'ね (nhỉ / đúng không ạ)' },
      explanation: {
        en: 'ね at the end seeks agreement, sympathy, or confirms what was just said.',
        vi: 'Thêm ね cuối câu để xin đồng ý, thể hiện đồng cảm, hoặc xác nhận lại - giống "nhỉ", "đúng không" trong tiếng Việt.'
      },
      examples: [
        {
          ja: '{毎|まい}{日|にち}{10|じゅう}{時|じ}まで{勉|べん}{強|きょう}します。',
          tts: 'まいにちじゅうじまでべんきょうします。',
          meaning: { en: 'I study until 10 every day.', vi: 'Hàng ngày tôi học đến 10 giờ.' },
          dialogueGroup: 'sympathy'
        },
        {
          ja: '{大|たい}{変|へん}ですね。',
          tts: 'たいへんですね。',
          meaning: { en: "That's tough, isn't it?", vi: 'Vất vả quá nhỉ.' },
          dialogueGroup: 'sympathy'
        },
        {
          ja: '{山|やま}{田|だ}さんの{電|でん}{話|わ}{番|ばん}{号|ごう}は{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}です。',
          tts: 'やまださんのでんわばんごうははちなないちのろくはちいちさんです。',
          meaning: {
            en: "Mr. Yamada's phone number is 871-6813.",
            vi: 'Số điện thoại của anh Yamada là 871-6813.'
          },
          dialogueGroup: 'confirm'
        },
        {
          ja: '{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}ですね。',
          tts: 'はちなないちのろくはちいちさんですね。',
          meaning: { en: '871-6813, right?', vi: '871-6813, đúng không ạ.' },
          dialogueGroup: 'confirm'
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-1',
      title: { en: 'Opening hours', vi: 'Giờ mở cửa' },
      titleJa: 'デパート',

      lines: [
        {
          ja: 'デパートは{午|ご}{前|ぜん}{10|じゅう}{時|じ}から{午|ご}{後|ご}{8|はち}{時|じ}までです。',
          tts: 'デパートはごぜんじゅうじからごごはちじまでです。',
          meaning: {
            en: 'The department store is open from 10 a.m. to 8 p.m.',
            vi: 'Cửa hàng bách hóa mở cửa từ 10 giờ sáng đến 8 giờ tối.'
          }
        },
        {
          ja: '{休|やす}みは{水|すい}{曜|よう}{日|び}です。',
          tts: 'やすみはすいようびです。',
          meaning: { en: 'The day off is Wednesday.', vi: 'Ngày nghỉ là thứ tư.' }
        },
        {
          ja: '{土|ど}{曜|よう}{日|び}は{午|ご}{後|ご}{9時|くじ}までです。',
          tts: 'どようびはごごくじまでです。',
          meaning: {
            en: 'On Saturdays it is open until 9 p.m.',
            vi: 'Thứ bảy mở cửa đến 9 giờ tối.'
          }
        },
        {
          ja: '{電|でん}{話|わ}{番|ばん}{号|ごう}は{3|さん}{3|さん}{0|ゼロ}{5|ご}の{1|いち}{8|はち}{4|よん}{6|ろく}です。',
          tts: 'でんわばんごうはさんさんゼロごのいちはちよんろくです。',
          meaning: {
            en: 'The phone number is 3305-1846.',
            vi: 'Số điện thoại là 3305-1846.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'Until what time is the department store open on Friday?',
            vi: 'Thứ sáu cửa hàng bách hóa mở cửa đến mấy giờ?'
          },
          ja: '{金|きん}{曜|よう}{日|び}は{何|なん}{時|じ}までですか？',

          choices: [
            {
              id: 'a',
              label: { en: '8 p.m.', vi: '8 giờ tối' },
              ja: '{午|ご}{後|ご}{8|はち}{時|じ}'
            },
            { id: 'b', label: { en: '9 p.m.', vi: '9 giờ tối' }, ja: '{午|ご}{後|ご}{9時|くじ}' },
            {
              id: 'c',
              label: { en: '10 p.m.', vi: '10 giờ tối' },
              ja: '{午|ご}{後|ご}{10|じゅう}{時|じ}'
            },
            { id: 'd', label: { en: '7 p.m.', vi: '7 giờ tối' }, ja: '{午|ご}{後|ご}{7時|しちじ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'What day is the department store closed?',
            vi: 'Cửa hàng bách hóa nghỉ thứ mấy?'
          },
          ja: '{休|やす}みは{何|なん}{曜|よう}{日|び}ですか？',

          choices: [
            {
              id: 'a',
              label: { en: 'Sunday', vi: 'Chủ nhật' },
              ja: '{日|にち}{曜|よう}{日|び}'
            },
            {
              id: 'b',
              label: { en: 'Saturday', vi: 'Thứ bảy' },
              ja: '{土|ど}{曜|よう}{日|び}'
            },
            {
              id: 'c',
              label: { en: 'Monday', vi: 'Thứ hai' },
              ja: '{月|げつ}{曜|よう}{日|び}'
            },
            {
              id: 'd',
              label: { en: 'Wednesday', vi: 'Thứ tư' },
              ja: '{水|すい}{曜|よう}{日|び}'
            }
          ],
          correctId: 'd'
        }
      ]
    },
    {
      id: 'reading-2',
      title: { en: 'Daily schedule', vi: 'Sinh hoạt hàng ngày' },
      titleJa: '{毎|まい}{日|にち}',

      lines: [
        {
          ja: '{私|わたし}は{毎|まい}{朝|あさ}{6|ろく}{時|じ}{半|はん}に{起|お}きます。',
          tts: 'わたしはまいあさろくじはんにおきます。',
          meaning: {
            en: 'I get up at 6:30 every morning.',
            vi: 'Mỗi sáng tôi dậy lúc 6 giờ rưỡi.'
          }
        },
        {
          ja: '{7時|しちじ}から{8|はち}{時|じ}まで{勉|べん}{強|きょう}します。',
          tts: 'しちじからはちじまでべんきょうします。',
          meaning: { en: 'I study from 7 to 8.', vi: 'Tôi học từ 7 giờ đến 8 giờ.' }
        },
        {
          ja: '{9時|くじ}から{5|ご}{時|じ}まで{働|はたら}きます。',
          tts: 'くじからごじまではたらきます。',
          meaning: { en: 'I work from 9 to 5.', vi: 'Tôi làm việc từ 9 giờ đến 5 giờ.' }
        },
        {
          ja: '{昼|ひる}{休|やす}みは{12|じゅうに}{時|じ}から{1|いち}{時|じ}までです。',
          tts: 'ひるやすみはじゅうにじからいちじまでです。',
          meaning: {
            en: 'Lunch break is from 12 to 1.',
            vi: 'Nghỉ trưa từ 12 giờ đến 1 giờ.'
          }
        },
        {
          ja: '{毎|まい}{晩|ばん}{10|じゅう}{時|じ}に{寝|ね}ます。',
          tts: 'まいばんじゅうじにねます。',
          meaning: {
            en: 'I go to bed at 10 every evening.',
            vi: 'Mỗi tối tôi đi ngủ lúc 10 giờ.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What time does the speaker get up?',
            vi: 'Người nói dậy lúc mấy giờ?'
          },
          ja: '{何|なん}{時|じ}に{起|お}きますか？',

          choices: [
            {
              id: 'a',
              label: { en: '6:30', vi: '6 giờ rưỡi' },
              ja: '{6|ろく}{時|じ}{半|はん}'
            },
            {
              id: 'b',
              label: { en: '7:00', vi: '7 giờ' },
              ja: '{7時|しちじ}'
            },
            {
              id: 'c',
              label: { en: '6:00', vi: '6 giờ' },
              ja: '{6|ろく}{時|じ}'
            },
            {
              id: 'd',
              label: { en: '8:00', vi: '8 giờ' },
              ja: '{8|はち}{時|じ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: {
            en: 'When does the speaker go to bed?',
            vi: 'Người nói đi ngủ lúc mấy giờ?'
          },
          ja: '{何|なん}{時|じ}に{寝|ね}ますか？',

          choices: [
            {
              id: 'a',
              label: { en: '10 p.m.', vi: '10 giờ tối' },
              ja: '{午|ご}{後|ご}{10|じゅう}{時|じ}'
            },
            {
              id: 'b',
              label: { en: '9 p.m.', vi: '9 giờ tối' },
              ja: '{午|ご}{後|ご}{9時|くじ}'
            },
            {
              id: 'c',
              label: { en: '11 p.m.', vi: '11 giờ tối' },
              ja: '{午|ご}{後|ご}{11|じゅういち}{時|じ}'
            },
            {
              id: 'd',
              label: { en: '8 p.m.', vi: '8 giờ tối' },
              ja: '{午|ご}{後|ご}{8|はち}{時|じ}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-3',
      title: { en: 'The library', vi: 'Thư viện' },
      titleJa: 'みどり{図|と}{書|しょ}{館|かん}',

      lines: [
        {
          ja: 'みどり{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}です。',
          tts: 'みどりとしょかんのやすみはげつようびです。',
          meaning: {
            en: 'Midori Library is closed on Mondays.',
            vi: 'Thư viện Midori nghỉ thứ hai.'
          }
        },
        {
          ja: '{図|と}{書|しょ}{館|かん}は{9時|くじ}から{6|ろく}{時|じ}までです。',
          tts: 'としょかんはくじからろくじまでです。',
          meaning: {
            en: 'The library is open from 9 to 6.',
            vi: 'Thư viện mở cửa từ 9 giờ đến 6 giờ.'
          }
        },
        {
          ja: '{今日|きょう}は{火|か}{曜|よう}{日|び}です。{今|いま}{3|さん}{時|じ}{10分|じゅっぷん}です。',
          tts: 'きょうはかようびです。いまさんじじゅっぷんです。',
          meaning: {
            en: 'Today is Tuesday. It is 3:10 now.',
            vi: 'Hôm nay là thứ ba. Bây giờ là 3 giờ 10 phút.'
          }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: {
            en: 'What day is the library closed?',
            vi: 'Thư viện nghỉ thứ mấy?'
          },
          ja: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{何|なん}{曜|よう}{日|び}ですか？',

          choices: [
            {
              id: 'a',
              label: { en: 'Monday', vi: 'Thứ hai' },
              ja: '{月|げつ}{曜|よう}{日|び}'
            },
            {
              id: 'b',
              label: { en: 'Tuesday', vi: 'Thứ ba' },
              ja: '{火|か}{曜|よう}{日|び}'
            },
            {
              id: 'c',
              label: { en: 'Saturday', vi: 'Thứ bảy' },
              ja: '{土|ど}{曜|よう}{日|び}'
            },
            {
              id: 'd',
              label: { en: 'Sunday', vi: 'Chủ nhật' },
              ja: '{日|にち}{曜|よう}{日|び}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { en: 'What time is it now?', vi: 'Bây giờ mấy giờ?' },
          ja: '{今|いま}{何|なん}{時|じ}ですか？',

          choices: [
            {
              id: 'a',
              label: { en: '3:10', vi: '3 giờ 10 phút' },
              ja: '{3|さん}{時|じ}{10分|じゅっぷん}'
            },
            {
              id: 'b',
              label: { en: '9:00', vi: '9 giờ' },
              ja: '{9時|くじ}'
            },
            {
              id: 'c',
              label: { en: '6:00', vi: '6 giờ' },
              ja: '{6|ろく}{時|じ}'
            },
            {
              id: 'd',
              label: { en: '3:00', vi: '3 giờ' },
              ja: '{3|さん}{時|じ}'
            }
          ],
          correctId: 'a'
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'vocab',
      title: { en: 'Telephone & mail', vi: 'Điện thoại & thư tín' },
      intro: {
        en: 'Read a phone number digit by digit: 4 is よん, 7 なな, 9 きゅう, 0 ゼロ or れい. の stands for the hyphen: {8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}.',
        vi: 'Số điện thoại đọc từng chữ số: 4 đọc よん, 7 đọc なな, 9 đọc きゅう, 0 đọc ゼロ hoặc れい. の thay cho dấu gạch nối: {8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}.'
      },
      items: [
        {
          word: '{電|でん}{話|わ}',
          tts: 'でんわ',
          partOfSpeech: 'noun',
          meaning: { en: 'telephone', vi: 'điện thoại' }
        },
        {
          word: '{手|て}{紙|がみ}',
          tts: 'てがみ',
          partOfSpeech: 'noun',
          meaning: { en: 'letter', vi: 'lá thư' }
        },
        {
          word: '{番|ばん}{号|ごう}',
          tts: 'ばんごう',
          partOfSpeech: 'noun',
          meaning: { en: 'number (phone, room...)', vi: 'số (điện thoại, phòng...)' }
        },
        {
          word: '{電|でん}{話|わ}{番|ばん}{号|ごう}',
          tts: 'でんわばんごう',
          partOfSpeech: 'noun',
          meaning: { en: 'phone number', vi: 'số điện thoại' }
        },
        {
          word: '{何|なん}{番|ばん}',
          tts: 'なんばん',
          partOfSpeech: 'noun',
          meaning: { en: 'what number', vi: 'số mấy, số bao nhiêu' }
        },
        {
          word: 'テレホンカード',
          tts: 'テレホンカード',
          partOfSpeech: 'noun',
          meaning: { en: 'telephone card', vi: 'telephone card - thẻ điện thoại' }
        }
      ]
    },
    {
      kind: 'steps',
      title: { en: 'Using a public phone', vi: 'Gọi điện thoại công cộng' },
      steps: [
        {
          text: { en: 'Pick up the receiver.', vi: 'Nhấc ống nghe.' }
        },
        {
          text: {
            en: 'Insert coins or a telephone card.',
            vi: 'Cho tiền xu hoặc thẻ điện thoại vào.'
          }
        },
        {
          text: { en: 'Dial the number.', vi: 'Ấn số.' }
        },
        {
          text: { en: 'Hang up the receiver.', vi: 'Gác ống nghe.' }
        },
        {
          text: {
            en: 'Take back any change or your telephone card.',
            vi: 'Lấy lại tiền thừa (nếu có) hoặc thẻ điện thoại.'
          }
        }
      ],
      notes: [
        {
          en: 'Public phones accept telephone cards or 10-yen and 100-yen coins. A 100-yen coin is not returned as change.',
          vi: 'Máy công cộng dùng thẻ hoặc xu 10 yên và 100 yên. Cho xu 100 yên thì máy không trả lại tiền thừa.'
        },
        {
          en: 'If the phone has a start button, press it after dialing.',
          vi: 'Nếu máy có nút bắt đầu, ấn nút đó sau khi quay số.'
        }
      ]
    },
    {
      kind: 'list',
      title: { en: 'Special phone numbers', vi: 'Số điện thoại đặc biệt' },
      rows: [
        {
          number: '110',
          ja: '{警|けい}{察|さつ}{署|しょ}',

          meaning: { en: 'Police (station)', vi: 'Đồn cảnh sát' }
        },
        {
          number: '119',
          ja: '{消|しょう}{防|ぼう}{署|しょ}',

          meaning: {
            en: 'Fire department (also for an ambulance)',
            vi: 'Trạm cứu hỏa (gọi khi có cháy hoặc cần xe cấp cứu)'
          }
        },
        {
          number: '117',
          ja: '{時|じ}{報|ほう}',

          meaning: { en: 'Time service', vi: 'Dịch vụ hỏi giờ' }
        }
      ]
    },
    {
      kind: 'address',
      title: { en: 'How to write an address', vi: 'Cách viết địa chỉ' },
      intro: {
        en: 'Japanese addresses run large to small. Prefecture, city, and ward are written consecutively without spaces; use line breaks between the postcode, street line, and building line. 〒 marks the postcode, けん is a prefecture, し a city, く a ward, ちょう a neighborhood and ごう a room number. In a block number such as 1-23, the hyphen is read の: いちの にじゅうさん.',
        vi: 'Địa chỉ viết từ rộng đến hẹp. Tỉnh, thành phố, quận viết liền không cách. Xuống dòng giữa mã bưu điện, dòng phố, và dòng tòa nhà. 〒 là ký hiệu mã bưu điện, けん là tỉnh, し là thành phố, く là quận, ちょう là khu phố, ごう là số phòng. Số nhà như 1-23 thì dấu gạch nối đọc là の: いちの にじゅうさん.'
      },
      sample: {
        ja: '〒650-0021\n{兵|ひょう}{庫|ご}{県|けん}{神|こう}{戸|べ}{市|し}{中|ちゅう}{央|おう}{区|く}{三|さんの}{宮|みや}{町|ちょう}1-23\nコウベハイツ405{号|ごう}'
      },
      parts: [
        { label: { en: 'Postcode', vi: 'Mã bưu điện' }, ja: '〒650-0021' },
        {
          label: { en: 'Prefecture', vi: 'Tỉnh' },
          ja: '{兵|ひょう}{庫|ご}{県|けん}'
        },
        {
          label: { en: 'City', vi: 'Thành phố' },
          ja: '{神|こう}{戸|べ}{市|し}'
        },
        {
          label: { en: 'Ward', vi: 'Quận' },
          ja: '{中|ちゅう}{央|おう}{区|く}'
        },
        {
          label: { en: 'District / block', vi: 'Khu phố' },
          ja: '{三|さんの}{宮|みや}{町|ちょう}1-23'
        },
        { label: { en: 'Building name', vi: 'Tên tòa nhà' }, ja: 'コウベハイツ' },
        {
          label: { en: 'Room number', vi: 'Số phòng' },
          ja: '405{号|ごう}'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Place names', vi: 'Địa danh' },
      includeInQuiz: false,
      items: [
        {
          word: 'ニューヨーク',
          tts: 'ニューヨーク',
          partOfSpeech: 'noun',
          meaning: { en: 'New York', vi: 'New York' }
        },
        {
          word: 'ペキン',
          tts: 'ペキン',
          partOfSpeech: 'noun',
          meaning: { en: 'Beijing', vi: 'Beijing - Bắc Kinh' }
        },
        {
          word: 'ロサンゼルス',
          tts: 'ロサンゼルス',
          partOfSpeech: 'noun',
          meaning: { en: 'Los Angeles', vi: 'Los Angeles' }
        },
        {
          word: 'ロンドン',
          tts: 'ロンドン',
          partOfSpeech: 'noun',
          meaning: { en: 'London', vi: 'London - Luân Đôn' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { en: 'Names in this lesson', vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      intro: {
        en: 'Fictional places used in the examples.',
        vi: 'Địa điểm giả định xuất hiện trong các ví dụ.'
      },
      items: [
        {
          word: 'あすか',
          tts: 'あすか',
          partOfSpeech: 'noun',
          meaning: { en: 'Asuka (fictional restaurant)', vi: 'Asuka (nhà hàng giả định)' }
        },
        {
          word: 'みどり{図|と}{書|しょ}{館|かん}',
          tts: 'みどりとしょかん',
          partOfSpeech: 'noun',

          meaning: { en: 'Midori Library (fictional)', vi: 'Thư viện Midori (giả định)' }
        }
      ]
    }
  ]
};
