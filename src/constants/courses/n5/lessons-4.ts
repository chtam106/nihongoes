import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 4 (Time and schedules (時, 曜日, daily routines)). */
export const n5Lesson4: Lesson = {
  id: 'lesson-4',
  number: 4,
  title: 'Mấy giờ rồi?',
  focus: 'Nói giờ, các thứ trong tuần và sinh hoạt hàng ngày.',
  vocab: [
    {
      word: '{起|お}きます',
      partOfSpeech: 'verb',
      meaning: 'dậy, thức dậy'
    },
    {
      word: '{寝|ね}ます',
      partOfSpeech: 'verb',
      meaning: 'ngủ, đi ngủ'
    },
    {
      word: '{働|はたら}きます',
      partOfSpeech: 'verb',
      meaning: 'làm việc'
    },
    {
      word: '{休|やす}みます',
      partOfSpeech: 'verb',
      meaning: 'nghỉ, nghỉ ngơi'
    },
    {
      word: '{勉|べん}{強|きょう}します',
      partOfSpeech: 'verb',
      meaning: 'học, học bài (nói chung)'
    },
    {
      word: '{終|お}わります',
      partOfSpeech: 'verb',
      meaning: 'kết thúc, xong (việc, giờ học, ...)'
    },
    {
      word: 'デパート',
      partOfSpeech: 'noun',
      meaning: 'department store - cửa hàng bách hóa'
    },
    {
      word: '{銀|ぎん}{行|こう}',
      partOfSpeech: 'noun',
      meaning: 'ngân hàng'
    },
    {
      word: '{郵|ゆう}{便|びん}{局|きょく}',
      partOfSpeech: 'noun',
      meaning: 'bưu điện'
    },
    {
      word: '{図|と}{書|しょ}{館|かん}',
      partOfSpeech: 'noun',
      meaning: 'thư viện'
    },
    {
      word: '{美|び}{術|じゅつ}{館|かん}',
      partOfSpeech: 'noun',
      meaning: 'bảo tàng mỹ thuật'
    },
    {
      word: '{今|いま}',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: 'adverb',
      meaning: 'bây giờ'
    },
    {
      word: '〜{時|じ}',
      partOfSpeech: 'suffix',
      speech: 'じ',
      meaning: '~ giờ'
    },
    {
      word: '〜{分|ふん}',
      partOfSpeech: 'suffix',
      speech: 'ふん',
      meaning: '~ phút'
    },
    {
      word: '{半|はん}',
      partOfSpeech: 'suffix',
      meaning: 'rưỡi (30 phút, đứng sau số giờ)'
    },
    {
      word: '{何|なん}{時|じ}',
      partOfSpeech: 'noun',
      meaning: 'mấy giờ'
    },
    {
      word: '{何|なん}{分|ぷん}',
      partOfSpeech: 'noun',
      meaning: 'mấy phút'
    },
    {
      word: '{午|ご}{前|ぜん}',
      partOfSpeech: 'noun',
      meaning: 'sáng (trước 12 giờ trưa, thường đứng trước số giờ)'
    },
    {
      word: '{午|ご}{後|ご}',
      partOfSpeech: 'noun',
      meaning: 'chiều, tối (sau 12 giờ trưa, thường đứng trước số giờ)'
    },
    {
      word: '{朝|あさ}',
      partOfSpeech: 'noun',
      meaning: 'buổi sáng, sáng'
    },
    {
      word: '{昼|ひる}',
      partOfSpeech: 'noun',
      meaning: 'buổi trưa, trưa'
    },
    {
      word: '{晩|ばん}',
      partOfSpeech: 'noun',
      meaning: 'buổi tối, tối (cũng nói よる)'
    },
    {
      word: 'おととい',
      partOfSpeech: 'noun',
      meaning: 'hôm kia (hai ngày trước)'
    },
    {
      word: 'きのう',
      partOfSpeech: 'noun',
      meaning: 'hôm qua'
    },
    {
      word: '{今日|きょう}',
      partOfSpeech: 'noun',
      meaning: 'hôm nay'
    },
    {
      word: 'あした',
      partOfSpeech: 'noun',
      meaning: 'ngày mai'
    },
    {
      word: 'あさって',
      partOfSpeech: 'noun',
      meaning: 'ngày kia (hai ngày nữa)'
    },
    {
      word: 'けさ',
      partOfSpeech: 'noun',
      meaning: 'sáng nay'
    },
    {
      word: '{今|こん}{晩|ばん}',
      partOfSpeech: 'noun',
      meaning: 'tối nay'
    },
    {
      word: '{休|やす}み',
      partOfSpeech: 'noun',
      meaning: 'ngày nghỉ, giờ nghỉ, kỳ nghỉ'
    },
    {
      word: '{昼|ひる}{休|やす}み',
      partOfSpeech: 'noun',
      meaning: 'giờ nghỉ trưa'
    },
    {
      word: '{試|し}{験|けん}',
      partOfSpeech: 'noun',
      meaning: 'kỳ thi, bài kiểm tra'
    },
    {
      word: '{会|かい}{議|ぎ}',
      partOfSpeech: 'noun',
      meaning: 'cuộc họp, hội nghị'
    },
    {
      word: '{映|えい}{画|が}',
      partOfSpeech: 'noun',
      meaning: 'phim, điện ảnh'
    },
    {
      word: '{毎|まい}{朝|あさ}',
      partOfSpeech: 'noun',
      meaning: 'mỗi sáng'
    },
    {
      word: '{毎|まい}{晩|ばん}',
      partOfSpeech: 'noun',
      meaning: 'mỗi tối'
    },
    {
      word: '{毎|まい}{日|にち}',
      partOfSpeech: 'noun',
      meaning: 'hàng ngày, mỗi ngày'
    },
    {
      word: '{月|げつ}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: 'thứ hai (trong tuần)'
    },
    {
      word: '{火|か}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: 'thứ ba (trong tuần)'
    },
    {
      word: '{水|すい}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: 'thứ tư (trong tuần)'
    },
    {
      word: '{木|もく}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: 'thứ năm (trong tuần)'
    },
    {
      word: '{金|きん}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: 'thứ sáu (trong tuần)'
    },
    {
      word: '{土|ど}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: 'thứ bảy (trong tuần)'
    },
    {
      word: '{日|にち}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: 'chủ nhật'
    },
    {
      word: '{何|なん}{曜|よう}{日|び}',
      partOfSpeech: 'noun',
      meaning: 'thứ mấy (hỏi ngày trong tuần)'
    },
    {
      word: '〜から',
      partOfSpeech: 'particle',
      speech: 'から',
      meaning: 'từ ~'
    },
    {
      word: '〜まで',
      partOfSpeech: 'particle',
      speech: 'まで',
      meaning: 'đến ~'
    },
    {
      word: '〜と〜',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: 'conjunction',
      meaning: '~ và ~ (nối danh từ)'
    },
    {
      word: '{番|ばん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: 'số (điện thoại, phòng, ...)'
    },
    {
      word: '{何|なん}{番|ばん}',
      partOfSpeech: 'noun',
      meaning: 'số mấy, số bao nhiêu'
    },
    {
      word: '{電|でん}{話|わ}{番|ばん}{号|ごう}',
      partOfSpeech: 'noun',
      meaning: 'số điện thoại'
    },
    {
      word: 'そちら',
      partOfSpeech: 'pronoun',
      meaning: 'phía anh/chị, bên đó (lịch sự, hay dùng khi gọi điện)'
    }
  ],
  phrases: [
    {
      word: '{大|たい}{変|へん}ですね。',
      partOfSpeech: 'expression',
      meaning: 'Vất vả quá nhỉ. (đồng cảm với người nghe)'
    }
  ],
  conversation: [
    {
      id: 'conv-lesson4-phone',
      title: 'Hỏi số điện thoại',
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'yamada', name: '山田', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: '{山|やま}{田|だ}さん、すみません。さくら{図|と}{書|しょ}{館|かん}の{電|でん}{話|わ}{番|ばん}{号|ごう}は{何|なん}{番|ばん}ですか？',
          meaning: 'Anh Yamada ơi, cho tôi hỏi. Số điện thoại của thư viện Sakura là bao nhiêu?'
        },
        {
          speakerId: 'yamada',
          ja: '{3|さん}{8|はち}{6|ろく}{1|いち}の{4|よん}{9|きゅう}{2|に}{7|なな}です。',
          meaning: 'Số 3861-4927.'
        },
        {
          speakerId: 'alex',
          ja: '{3|さん}{8|はち}{6|ろく}{1|いち}の{4|よん}{9|きゅう}{2|に}{7|なな}ですね。',
          meaning: '3861-4927, đúng không ạ?'
        },
        {
          speakerId: 'yamada',
          ja: 'はい、そうです。',
          meaning: 'Vâng, đúng vậy.'
        },
        {
          speakerId: 'alex',
          ja: 'どうもありがとうございます。',
          meaning: 'Cảm ơn anh rất nhiều.'
        }
      ]
    },
    {
      id: 'conv-lesson4-library-hours',
      title: 'Gọi điện cho thư viện',
      speakers: [
        { id: 'staff', name: '受付', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: 'はい、さくら{図|と}{書|しょ}{館|かん}です。',
          meaning: 'Dạ, đây là thư viện Sakura.'
        },
        {
          speakerId: 'alex',
          ja: 'すみません。そちらは{今日|きょう}{何|なん}{時|じ}までですか？',
          meaning: 'Xin lỗi, cho hỏi hôm nay bên đó mở cửa đến mấy giờ ạ?'
        },
        {
          speakerId: 'staff',
          ja: '{午|ご}{後|ご}{7時|しちじ}までです。',
          meaning: 'Đến 7 giờ tối ạ.'
        },
        {
          speakerId: 'alex',
          ja: '{土|ど}{曜|よう}{日|び}も{7時|しちじ}までですか？',
          meaning: 'Thứ bảy cũng đến 7 giờ ạ?'
        },
        {
          speakerId: 'staff',
          ja: 'いいえ、{土|ど}{曜|よう}{日|び}は{5|ご}{時|じ}までです。{休|やす}みは{月|げつ}{曜|よう}{日|び}です。',
          meaning: 'Dạ không, thứ bảy đến 5 giờ. Ngày nghỉ là thứ hai ạ.'
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。どうもありがとうございます。',
          meaning: 'Vậy à. Cảm ơn chị rất nhiều.'
        }
      ]
    },
    {
      id: 'conv-lesson4-daily-life',
      title: 'Một ngày của Alex',
      speakers: [
        { id: 'yamada', name: '山田', gender: 'male' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yamada',
          ja: 'アレックスさん、きのう{勉|べん}{強|きょう}しましたか？',
          meaning: 'Anh Alex, hôm qua anh có học không?'
        },
        {
          speakerId: 'alex',
          ja: 'はい、{11|じゅういち}{時|じ}まで{勉|べん}{強|きょう}しました。{12|じゅうに}{時|じ}に{寝|ね}ました。',
          meaning: 'Có, tôi học đến 11 giờ. Tôi đi ngủ lúc 12 giờ.'
        },
        {
          speakerId: 'yamada',
          ja: 'そうですか。{毎|まい}{朝|あさ}{何|なん}{時|じ}に{起|お}きますか？',
          meaning: 'Vậy à. Mỗi sáng anh dậy lúc mấy giờ?'
        },
        {
          speakerId: 'alex',
          ja: '{5|ご}{時|じ}{半|はん}に{起|お}きます。{8|はち}{時|じ}{15|じゅうご}{分|ふん}から{5|ご}{時|じ}まで{働|はたら}きます。',
          meaning: 'Tôi dậy lúc 5 giờ rưỡi. Tôi làm việc từ 8 giờ 15 phút đến 5 giờ.'
        },
        {
          speakerId: 'yamada',
          ja: '{土|ど}{曜|よう}{日|び}も{働|はたら}きますか？',
          meaning: 'Thứ bảy anh cũng làm việc à?'
        },
        {
          speakerId: 'alex',
          ja: 'いいえ、{働|はたら}きません。{休|やす}みは{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}です。',
          meaning: 'Không, tôi không làm. Ngày nghỉ là thứ bảy và chủ nhật.'
        },
        {
          speakerId: 'yamada',
          ja: '{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}も{勉|べん}{強|きょう}しますか？',
          meaning: 'Thứ bảy và chủ nhật anh cũng học à?'
        },
        {
          speakerId: 'alex',
          ja: 'はい、{毎|まい}{日|にち}{勉|べん}{強|きょう}します。',
          meaning: 'Vâng, ngày nào tôi cũng học.'
        },
        {
          speakerId: 'yamada',
          ja: '{大|たい}{変|へん}ですね。',
          meaning: 'Vất vả quá nhỉ.'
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
          meaning: 'Bây giờ là 3 giờ 15 phút.'
        },
        {
          ja: '{今|いま}{何|なん}{時|じ}ですか？',
          meaning: 'Bây giờ là mấy giờ?'
        }
      ],

      clozes: [
        {
          before: '{今|いま}',
          answer: '{何|なん}{時|じ}',
          after: 'ですか？',
          distractors: ['{何|なん}{分|ぷん}', '{何|なん}{歳|さい}', '{何|なん}{曜|よう}{日|び}'],
          meaning: 'Bây giờ là mấy giờ?'
        },
        {
          before: '{今|いま}{7|しち}',
          answer: '{時|じ}',
          after: '{10分|じゅっぷん}です。',
          distractors: ['{分|ふん}', '{歳|さい}', '{階|かい}'],
          meaning: 'Bây giờ là 7 giờ 10 phút.'
        },
        {
          before: '{今|いま}{9時|くじ}',
          answer: '{半|はん}',
          after: 'です。',
          distractors: ['{分|ふん}', '{時|じ}', '{歳|さい}'],
          meaning: 'Bây giờ là 9 giờ rưỡi.'
        }
      ],
      title: 'Nói giờ',
      explanation:
        'Thêm {時|じ} (giờ) và {分|ふん} (phút) sau số. {分|ふん} đọc ふん sau 2, 5, 7, 9 và ぷん sau 1, 3, 4, 6, 8, 10 ({1分|いっぷん} いっぷん, {6分|ろっぷん} ろっぷん, {8分|はっぷん} はっぷん, {10分|じゅっぷん} じゅっぷん, cũng đọc じっぷん). Số phút lớn hơn 10 đọc theo chữ số cuối: {15|じゅうご}{分|ふん} じゅうごふん (như 5 phút). Số tròn chục đọc như 10 phút: {20分|にじゅっぷん} にじゅっぷん, {30分|さんじゅっぷん} さんじゅっぷん. Có ba mốc giờ đọc đặc biệt: {4時|よじ} よじ, {7時|しちじ} しちじ, {9時|くじ} くじ. {午|ご}{前|ぜん} và {午|ご}{後|ご} đứng trước giờ: {午|ご}{後|ご} {3|さん}{時|じ}. {午|ご}{後|ご} tính từ 12 giờ trưa đến nửa đêm nên gồm cả buổi tối ({晩|ばん}): 8 giờ tối là {午|ご}{後|ご} {8|はち}{時|じ}.',

      examples: [],
      answers: {
        explanation:
          'Hỏi giờ với {今|いま} {何|なん}{時|じ}ですか, hỏi phút với {何|なん}{分|ぷん}.',

        examples: [
          {
            ja: '{今|いま}{何|なん}{時|じ}ですか？',
            meaning: 'Bây giờ là mấy giờ?',

            dialogueGroup: 'qa-4-1-1',
            speaker: { name: 'マイ', gender: 'female' }
          },
          {
            ja: '{7時|しちじ}{10分|じゅっぷん}です。',
            meaning: '7 giờ 10 phút.',

            dialogueGroup: 'qa-4-1-1',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    },
    {
      pattern: 'V ます',
      flashcardSentences: [
        {
          ja: '{私|わたし}は{毎|まい}{晩|ばん}{勉|べん}{強|きょう}します。',
          meaning: 'Tối nào tôi cũng học.'
        },
        {
          ja: 'きのう{勉|べん}{強|きょう}しました。',
          meaning: 'Hôm qua tôi học.'
        },
        {
          ja: 'あさっては{働|はたら}きません。',
          meaning: 'Ngày kia tôi không làm việc.'
        },
        {
          ja: 'おととい{勉|べん}{強|きょう}しませんでした。',
          meaning: 'Hôm kia tôi không học.'
        }
      ],
      clozes: [
        {
          before: '{毎|まい}{日|にち}{勉|べん}{強|きょう}し',
          answer: 'ます',
          after: '。',
          distractors: ['ません', 'ました', 'ませんでした'],
          meaning: 'Tôi học hàng ngày.'
        },
        {
          before: 'けさ{6|ろく}{時|じ}に{起|お}き',
          answer: 'ました',
          after: '。',
          distractors: ['ます', 'ません', 'ませんでした'],
          meaning: 'Sáng nay tôi dậy lúc 6 giờ.'
        },
        {
          before: 'きのう{働|はたら}き',
          answer: 'ませんでした',
          after: '。',
          distractors: ['ます', 'ません', 'ました'],
          meaning: 'Hôm qua tôi không làm việc.'
        }
      ],
      title: 'Động từ thể ます',
      explanation:
        'Thể ます là dạng lịch sự của động từ: ます (hiện tại/tương lai), ません (phủ định), ました (quá khứ), ませんでした (quá khứ phủ định). Dùng cho thói quen, sự thật chung hoặc hành động tương lai. に sau giờ ({6|ろく}{時|じ}に) được giải thích ở mục bên dưới.',
      examples: [
        {
          ja: '{私|わたし}は{毎|まい}{日|にち}{勉|べん}{強|きょう}します。',
          meaning: 'Tôi học hàng ngày.'
        },
        {
          ja: '{毎|まい}{朝|あさ}{6|ろく}{時|じ}に{起|お}きます。',
          meaning: 'Mỗi sáng tôi dậy lúc 6 giờ.'
        },
        {
          ja: 'あした{6|ろく}{時|じ}に{起|お}きます。',
          meaning: 'Ngày mai tôi sẽ dậy lúc 6 giờ.'
        },
        {
          ja: 'けさ{6|ろく}{時|じ}に{起|お}きました。',
          meaning: 'Sáng nay tôi dậy lúc 6 giờ.'
        }
      ]
    },
    {
      pattern: 'V ますか',
      flashcardSentences: [
        {
          ja: 'あした{働|はたら}きますか？',
          meaning: 'Ngày mai bạn có làm việc không?'
        },
        {
          ja: 'きのう{働|はたら}きましたか？',
          meaning: 'Hôm qua bạn có làm việc không?'
        },
        {
          ja: 'はい、{働|はたら}きます。',
          meaning: 'Có, tôi có làm việc. (trả lời câu "Ngày mai bạn có làm việc không?")'
        },
        {
          ja: 'いいえ、{働|はたら}きませんでした。',
          meaning: 'Không, tôi không làm việc. (trả lời câu "Hôm qua bạn có làm việc không?")'
        }
      ],
      clozes: [
        {
          before: 'きのう{勉|べん}{強|きょう}し',
          answer: 'ましたか？',
          after: '',
          distractors: ['ますか？', 'ました。', 'ませんでした。'],
          meaning: 'Hôm qua bạn có học không?'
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
          meaning: 'Mỗi sáng bạn dậy lúc mấy giờ?'
        },
        {
          before: 'あした{働|はたら}き',
          answer: 'ますか？',
          after: '',
          distractors: ['ます。', 'ましたか？', 'ません。'],
          meaning: 'Ngày mai bạn có làm việc không?'
        }
      ],
      title: 'Câu hỏi với động từ',
      explanation:
        'Thêm か để hỏi có/không, trật tự câu giữ nguyên. Từ để hỏi đặt vào đúng chỗ của phần cần hỏi.',
      examples: [],
      answers: {
        explanation:
          'Câu hỏi có/không thì trả lời はい hoặc いいえ rồi nhắc lại động từ. Câu hỏi mấy giờ thì trả lời bằng giờ + に + động từ. Câu hỏi có động từ không trả lời bằng そうです hay ちがいます.',
        examples: [
          {
            ja: 'きのう{勉|べん}{強|きょう}しましたか？',
            meaning: 'Hôm qua anh có học không?',

            dialogueGroup: 'qa-4-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いいえ、{勉|べん}{強|きょう}しませんでした。',
            meaning: 'Không, tôi không học.',

            dialogueGroup: 'qa-4-3-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{毎|まい}{晩|ばん}{何|なん}{時|じ}に{寝|ね}ますか？',
            meaning: 'Mỗi tối chị đi ngủ lúc mấy giờ?',

            dialogueGroup: 'qa-4-3-2',
            speaker: { name: '山田', gender: 'male' }
          },
          {
            ja: '{12|じゅうに}{時|じ}に{寝|ね}ます。',
            meaning: 'Tôi đi ngủ lúc 12 giờ.',

            dialogueGroup: 'qa-4-3-2',
            speaker: { name: 'リン', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N (time) に V',
      flashcardSentences: [
        {
          ja: '{11|じゅういち}{時|じ}に{寝|ね}ます。',
          meaning: 'Tôi đi ngủ lúc 11 giờ.'
        }
      ],
      clozes: [
        {
          before: '{6|ろく}{時|じ}{半|はん}',
          answer: 'に',
          after: '{起|お}きます。',
          distractors: ['から', 'まで', 'と'],
          meaning: 'Tôi dậy lúc 6 giờ rưỡi.'
        },
        {
          before: '{日|にち}{曜|よう}{日|び}',
          answer: 'に',
          after: '{休|やす}みます。',
          distractors: ['から', 'まで', 'と'],
          meaning: 'Chủ nhật tôi nghỉ.'
        },
        {
          before: '',
          answer: '{毎|まい}{晩|ばん}',
          after: '{11|じゅういち}{時|じ}に{寝|ね}ます。',
          distractors: ['{毎|まい}{晩|ばん}に', '{毎|まい}{晩|ばん}から', '{毎|まい}{晩|ばん}まで'],
          meaning: 'Mỗi tối tôi đi ngủ lúc 11 giờ.'
        }
      ],
      title: 'Thời gian + に + động từ',
      explanation:
        'Thêm に sau danh từ chỉ thời điểm ({6|ろく}{時|じ}{半|はん}に {起|お}きます). KHÔNG dùng に sau {今日|きょう}, あした, あさって, きのう, おととい, けさ, {今|こん}{晩|ばん}, {今|いま}, {毎|まい}{朝|あさ}, {毎|まい}{晩|ばん}, {毎|まい}{日|にち}. Với thứ trong tuần và {朝|あさ}, {昼|ひる}, {晩|ばん}, よる thì dùng hay bỏ に đều được.',

      examples: [
        {
          ja: '{6|ろく}{時|じ}{半|はん}に{起|お}きます。',
          meaning: 'Tôi dậy lúc 6 giờ rưỡi.'
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}に{休|やす}みます。',
          meaning: 'Chủ nhật tôi nghỉ.'
        }
      ]
    },
    {
      pattern: 'N1 から N2 まで',
      flashcardSentences: [
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{9時|くじ}から{5|ご}{時|じ}までです。',
          meaning: 'Bưu điện mở cửa từ 9 giờ đến 5 giờ.'
        }
      ],
      clozes: [
        {
          before: '{9時|くじ}',
          answer: 'から',
          after: '{5|ご}{時|じ}まで{働|はたら}きます。',
          distractors: ['まで', 'に', 'と'],
          meaning: 'Tôi làm việc từ 9 giờ đến 5 giờ.'
        },
        {
          before: '{9時|くじ}から{5|ご}{時|じ}',
          answer: 'まで',
          after: '{勉|べん}{強|きょう}します。',
          distractors: ['から', 'に', 'と'],
          meaning: 'Tôi học từ 9 giờ đến 5 giờ.'
        },
        {
          before: '{銀|ぎん}{行|こう}は{3|さん}{時|じ}',
          answer: 'まで',
          after: 'です。',
          distractors: ['から', 'に', 'と'],
          meaning: 'Ngân hàng mở cửa đến 3 giờ.'
        }
      ],
      title: 'Từ ~ đến ~ (から / まで)',
      explanation:
        'から đánh dấu điểm bắt đầu, まで điểm kết thúc (thời gian hoặc nơi chốn). Có thể dùng riêng hoặc kết hợp. Cũng có thể đứng ngay trước です để nói giờ mở cửa hoặc khoảng thời gian. から trong アメリカから {来|き}ました (bài 1) cũng là から này: "từ Mỹ".',
      examples: [
        {
          ja: '{9時|くじ}から{5|ご}{時|じ}まで{勉|べん}{強|きょう}します。',
          meaning: 'Tôi học từ 9 giờ đến 5 giờ.'
        },
        {
          ja: '{9時|くじ}から{働|はたら}きます。',
          meaning: 'Tôi làm việc từ 9 giờ.'
        },
        {
          ja: '{銀|ぎん}{行|こう}は{9時|くじ}から{3|さん}{時|じ}までです。',
          meaning: 'Ngân hàng mở cửa từ 9 giờ đến 3 giờ.'
        },
        {
          ja: '{昼|ひる}{休|やす}みは{12|じゅうに}{時|じ}からです。',
          meaning: 'Giờ nghỉ trưa bắt đầu từ 12 giờ.'
        }
      ]
    },
    {
      pattern: 'N1 と N2',
      flashcardSentences: [
        {
          ja: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}と{木|もく}{曜|よう}{日|び}です。',
          meaning: 'Ngày nghỉ của thư viện là thứ hai và thứ năm.'
        }
      ],
      clozes: [
        {
          before: '{休|やす}みは{土|ど}{曜|よう}{日|び}',
          answer: 'と',
          after: '{日|にち}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: 'Ngày nghỉ là thứ bảy và chủ nhật.'
        },
        {
          before: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}',
          answer: 'と',
          after: '{火|か}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: 'Ngày nghỉ của thư viện là thứ hai và thứ ba.'
        },
        {
          before: '{試|し}{験|けん}は{水|すい}{曜|よう}{日|び}',
          answer: 'と',
          after: '{金|きん}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: 'Kỳ thi diễn ra vào thứ tư và thứ sáu.'
        }
      ],
      title: 'と (và, nối danh từ)',
      explanation:
        'と nối hai danh từ ngang hàng, tương đương "và" trong tiếng Việt. と chỉ nối danh từ: không dùng と để nối hai động từ hay hai câu.',
      examples: [
        {
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}です。',
          meaning: 'Ngày nghỉ của ngân hàng là thứ bảy và chủ nhật.'
        }
      ]
    },
    {
      pattern: '～ ね',
      flashcardSentences: [
        {
          ja: '{今日|きょう}は{休|やす}みですね。',
          meaning: 'Hôm nay được nghỉ nhỉ.'
        }
      ],
      clozes: [
        {
          before: '{大|たい}{変|へん}です',
          answer: 'ね',
          after: '。',
          distractors: ['か', 'の', 'も'],
          meaning: 'Vất vả quá nhỉ. (đồng cảm với người nghe)'
        },
        {
          before: '{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}です',
          answer: 'ね',
          after: '。',
          distractors: ['と', 'は', 'も'],
          meaning: '871-6813, đúng không ạ? (nhắc lại để xác nhận)'
        },
        {
          before: 'あしたは{日|にち}{曜|よう}{日|び}です',
          answer: 'ね',
          after: '。',
          distractors: ['か', 'の', 'も'],
          meaning: 'Ngày mai là chủ nhật nhỉ.'
        }
      ],
      title: 'ね (nhỉ / đúng không ạ)',
      explanation:
        'Thêm ね vào cuối câu khi muốn người nghe đồng tình, khi đồng cảm với người nghe, hoặc khi xác nhận lại điều vừa nghe. Giống "nhỉ", "đúng không" trong tiếng Việt.',
      examples: [
        {
          ja: '{毎|まい}{日|にち}{10|じゅう}{時|じ}まで{勉|べん}{強|きょう}します。',
          meaning: 'Hàng ngày tôi học đến 10 giờ.',
          dialogueGroup: 'sympathy',
          speaker: { name: 'トム', gender: 'male' }
        },
        {
          ja: '{大|たい}{変|へん}ですね。',
          meaning: 'Vất vả quá nhỉ.',
          dialogueGroup: 'sympathy',
          speaker: { name: '佐藤', gender: 'female' }
        },
        {
          ja: '{山|やま}{田|だ}さんの{電|でん}{話|わ}{番|ばん}{号|ごう}は{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}です。',
          meaning: 'Số điện thoại của anh Yamada là 871-6813.',
          dialogueGroup: 'confirm',
          speaker: { name: '佐藤', gender: 'female' }
        },
        {
          ja: '{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}ですね。',
          meaning: '871-6813, đúng không ạ?',
          dialogueGroup: 'confirm',
          speaker: { name: 'ミラー', gender: 'male' }
        }
      ]
    }
  ],
  reference: [
    {
      kind: 'list',
      title: 'Cách đọc số điện thoại',
      intro:
        'Đọc từng chữ số một. 4 đọc よん, 7 đọc なな, 9 đọc きゅう, 0 đọc ゼロ hoặc れい. Dấu gạch nối đọc là の.',
      rows: [
        {
          ja: '{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}',
          meaning: '871-6813',
          note: 'Đọc là: はち なな いち の ろく はち いち さん.'
        }
      ]
    },
    {
      kind: 'address',
      title: 'Cách viết địa chỉ',
      intro:
        'Địa chỉ viết từ rộng đến hẹp. Tỉnh, thành phố, quận viết liền không cách. Xuống dòng giữa mã bưu điện, dòng phố, và dòng tòa nhà. 〒 là ký hiệu mã bưu điện, {県|けん} là tỉnh, {市|し} là thành phố, {区|く} là quận, {町|ちょう} là khu phố, {号|ごう} là số phòng. Số nhà như 1-23 thì dấu gạch nối đọc là の: いちの にじゅうさん.',
      sample: {
        ja: '〒650-0021\n{兵|ひょう}{庫|ご}{県|けん}{神|こう}{戸|べ}{市|し}{中|ちゅう}{央|おう}{区|く}{三|さんの}{宮|みや}{町|ちょう}1-23\nコウベハイツ405{号|ごう}'
      }
    }
  ]
};
