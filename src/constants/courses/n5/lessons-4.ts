import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu I - Lesson 4 (Time and schedules (時, 曜日, daily routines)). */
export const n5Lesson4: Lesson = {
  id: 'lesson-4',
  number: 4,
  title: { vi: 'Mấy giờ rồi?' },
  focus: { vi: 'Nói giờ, các thứ trong tuần và sinh hoạt hàng ngày.' },
  vocab: [
    {
      word: '{起|お}きます',
      tts: 'おきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'dậy, thức dậy' }
    },
    {
      word: '{寝|ね}ます',
      tts: 'ねます',
      partOfSpeech: 'verb',
      meaning: { vi: 'ngủ, đi ngủ' }
    },
    {
      word: '{働|はたら}きます',
      tts: 'はたらきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm việc' }
    },
    {
      word: '{休|やす}みます',
      tts: 'やすみます',
      partOfSpeech: 'verb',
      meaning: { vi: 'nghỉ, nghỉ ngơi' }
    },
    {
      word: '{勉|べん}{強|きょう}します',
      tts: 'べんきょうします',
      partOfSpeech: 'verb',
      meaning: { vi: 'học' }
    },
    {
      word: '{終|お}わります',
      tts: 'おわります',
      partOfSpeech: 'verb',
      meaning: { vi: 'kết thúc, xong (việc, giờ học)' }
    },
    {
      word: 'デパート',
      tts: 'デパート',
      partOfSpeech: 'noun',
      meaning: { vi: 'department store - cửa hàng bách hóa' }
    },
    {
      word: '{銀|ぎん}{行|こう}',
      tts: 'ぎんこう',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngân hàng' }
    },
    {
      word: '{郵|ゆう}{便|びん}{局|きょく}',
      tts: 'ゆうびんきょく',
      partOfSpeech: 'noun',
      meaning: { vi: 'bưu điện' }
    },
    {
      word: '{図|と}{書|しょ}{館|かん}',
      tts: 'としょかん',
      partOfSpeech: 'noun',
      meaning: { vi: 'thư viện' }
    },
    {
      word: '{美|び}{術|じゅつ}{館|かん}',
      tts: 'びじゅつかん',
      partOfSpeech: 'noun',
      meaning: { vi: 'bảo tàng mỹ thuật' }
    },
    {
      word: '{今|いま}',
      tts: 'いま',
      partOfSpeech: 'noun',
      meaningPartOfSpeech: { vi: 'adverb' },
      meaning: { vi: 'bây giờ' }
    },
    {
      word: '〜{時|じ}',
      tts: 'じ',
      partOfSpeech: 'suffix',
      speech: 'じ',
      meaning: { vi: '~ giờ' }
    },
    {
      word: '〜{分|ふん}',
      tts: 'ふん',
      partOfSpeech: 'suffix',
      speech: 'ふん',
      meaning: { vi: '~ phút (đọc là ふん hoặc ぷん)' }
    },
    {
      word: '{半|はん}',
      tts: 'はん',
      partOfSpeech: 'suffix',
      meaning: { vi: 'rưỡi, nửa' }
    },
    {
      word: '{何|なん}{時|じ}',
      tts: 'なんじ',
      partOfSpeech: 'noun',
      meaning: { vi: 'mấy giờ' }
    },
    {
      word: '{何|なん}{分|ぷん}',
      tts: 'なんぷん',
      partOfSpeech: 'noun',
      meaning: { vi: 'mấy phút' }
    },
    {
      word: '{午|ご}{前|ぜん}',
      tts: 'ごぜん',
      partOfSpeech: 'noun',
      meaning: { vi: 'buổi sáng, trước 12 giờ trưa (nói trước giờ)' }
    },
    {
      word: '{午|ご}{後|ご}',
      tts: 'ごご',
      partOfSpeech: 'noun',
      meaning: { vi: 'buổi chiều tối, sau 12 giờ trưa (nói trước giờ)' }
    },
    {
      word: '{朝|あさ}',
      tts: 'あさ',
      partOfSpeech: 'noun',
      meaning: { vi: 'buổi sáng, sáng' }
    },
    {
      word: '{昼|ひる}',
      tts: 'ひる',
      partOfSpeech: 'noun',
      meaning: { vi: 'buổi trưa, trưa' }
    },
    {
      word: '{晩|ばん}',
      tts: 'ばん',
      partOfSpeech: 'noun',
      meaning: { vi: 'buổi tối, tối (cũng nói よる)' }
    },
    {
      word: 'おととい',
      tts: 'おととい',
      partOfSpeech: 'noun',
      meaning: { vi: 'hôm kia (hai ngày trước)' }
    },
    {
      word: 'きのう',
      tts: 'きのう',
      partOfSpeech: 'noun',
      meaning: { vi: 'hôm qua' }
    },
    {
      word: '{今日|きょう}',
      tts: 'きょう',
      partOfSpeech: 'noun',
      meaning: { vi: 'hôm nay' }
    },
    {
      word: 'あした',
      tts: 'あした',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày mai' }
    },
    {
      word: 'あさって',
      tts: 'あさって',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày kia' }
    },
    {
      word: 'けさ',
      tts: 'けさ',
      partOfSpeech: 'noun',
      meaning: { vi: 'sáng nay' }
    },
    {
      word: '{今|こん}{晩|ばん}',
      tts: 'こんばん',
      partOfSpeech: 'noun',
      meaning: { vi: 'tối nay' }
    },
    {
      word: '{休|やす}み',
      tts: 'やすみ',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày nghỉ, giờ nghỉ, kỳ nghỉ' }
    },
    {
      word: '{昼|ひる}{休|やす}み',
      tts: 'ひるやすみ',
      partOfSpeech: 'noun',
      meaning: { vi: 'giờ nghỉ trưa' }
    },
    {
      word: '{試|し}{験|けん}',
      tts: 'しけん',
      partOfSpeech: 'noun',
      meaning: { vi: 'kỳ thi, bài kiểm tra' }
    },
    {
      word: '{会|かい}{議|ぎ}',
      tts: 'かいぎ',
      partOfSpeech: 'noun',
      meaning: { vi: 'cuộc họp, hội nghị (会議をします: tổ chức cuộc họp)' }
    },
    {
      word: '{映|えい}{画|が}',
      tts: 'えいが',
      partOfSpeech: 'noun',
      meaning: { vi: 'phim, điện ảnh' }
    },
    {
      word: '{毎|まい}{朝|あさ}',
      tts: 'まいあさ',
      partOfSpeech: 'noun',
      meaning: { vi: 'hàng sáng, mỗi sáng' }
    },
    {
      word: '{毎|まい}{晩|ばん}',
      tts: 'まいばん',
      partOfSpeech: 'noun',
      meaning: { vi: 'hàng tối, mỗi tối' }
    },
    {
      word: '{毎|まい}{日|にち}',
      tts: 'まいにち',
      partOfSpeech: 'noun',
      meaning: { vi: 'hàng ngày, mỗi ngày' }
    },
    {
      word: '{月|げつ}{曜|よう}{日|び}',
      tts: 'げつようび',
      partOfSpeech: 'noun',
      meaning: { vi: 'thứ hai' }
    },
    {
      word: '{火|か}{曜|よう}{日|び}',
      tts: 'かようび',
      partOfSpeech: 'noun',
      meaning: { vi: 'thứ ba' }
    },
    {
      word: '{水|すい}{曜|よう}{日|び}',
      tts: 'すいようび',
      partOfSpeech: 'noun',
      meaning: { vi: 'thứ tư' }
    },
    {
      word: '{木|もく}{曜|よう}{日|び}',
      tts: 'もくようび',
      partOfSpeech: 'noun',
      meaning: { vi: 'thứ năm' }
    },
    {
      word: '{金|きん}{曜|よう}{日|び}',
      tts: 'きんようび',
      partOfSpeech: 'noun',
      meaning: { vi: 'thứ sáu' }
    },
    {
      word: '{土|ど}{曜|よう}{日|び}',
      tts: 'どようび',
      partOfSpeech: 'noun',
      meaning: { vi: 'thứ bảy' }
    },
    {
      word: '{日|にち}{曜|よう}{日|び}',
      tts: 'にちようび',
      partOfSpeech: 'noun',
      meaning: { vi: 'chủ nhật' }
    },
    {
      word: '{何|なん}{曜|よう}{日|び}',
      tts: 'なんようび',
      partOfSpeech: 'noun',
      meaning: { vi: 'thứ mấy (hỏi ngày trong tuần)' }
    },
    {
      word: '〜から',
      tts: 'から',
      partOfSpeech: 'particle',
      speech: 'から',
      meaning: { vi: 'từ ~' }
    },
    {
      word: '〜まで',
      tts: 'まで',
      partOfSpeech: 'particle',
      speech: 'まで',
      meaning: { vi: 'đến ~' }
    },
    {
      word: '〜と〜',
      tts: 'と',
      partOfSpeech: 'particle',
      meaningPartOfSpeech: { vi: 'conjunction' },
      meaning: { vi: '~ và ~ (nối danh từ)' }
    },
    {
      word: 'そちら',
      tts: 'そちら',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'phía anh/chị, bên đó (lịch sự, hay dùng khi gọi điện)' }
    }
  ],
  phrases: [
    {
      word: '{大|たい}{変|へん}ですね。',
      tts: 'たいへんですね。',
      partOfSpeech: 'expression',
      meaning: { vi: 'Vất vả quá nhỉ. (thông cảm)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson4-phone',
      title: { vi: 'Hỏi số điện thoại' },
      speakers: [
        { id: 'alex', name: 'アレックス', gender: 'male' },
        { id: 'yamada', name: 'やまだ', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'alex',
          ja: 'すみません。さくら{図|と}{書|しょ}{館|かん}の{電|でん}{話|わ}{番|ばん}{号|ごう}は{何|なん}{番|ばん}ですか？',
          tts: 'すみません。さくらとしょかんのでんわばんごうはなんばんですか？',
          meaning: { vi: 'Xin lỗi. Số điện thoại của thư viện Sakura là số mấy?' }
        },
        {
          speakerId: 'yamada',
          ja: 'さくら{図|と}{書|しょ}{館|かん}ですか？{3|さん}{8|はち}{6|ろく}{1|いち}の{4|よん}{9|きゅう}{2|に}{7|なな}です。',
          tts: 'さくらとしょかんですか？さんはちろくいちのよんきゅうにななです。',
          meaning: { vi: 'Thư viện Sakura à. Số 3861-4927.' }
        },
        {
          speakerId: 'alex',
          ja: 'どうもありがとうございます。',
          tts: 'どうもありがとうございます。',
          meaning: { vi: 'Cảm ơn nhiều.' }
        }
      ]
    },
    {
      id: 'conv-lesson4-library-hours',
      title: { vi: 'Gọi điện cho thư viện' },
      speakers: [
        { id: 'staff', name: 'うけつけ', gender: 'female' },
        { id: 'alex', name: 'アレックス', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'staff',
          ja: 'はい、さくら{図|と}{書|しょ}{館|かん}です。',
          tts: 'はい、さくらとしょかんです。',
          meaning: { vi: 'Dạ, đây là thư viện Sakura.' }
        },
        {
          speakerId: 'alex',
          ja: 'すみません。そちらは{何|なん}{時|じ}までですか？',
          tts: 'すみません。そちらはなんじまでですか？',
          meaning: { vi: 'Xin lỗi. Bên đó mở cửa đến mấy giờ ạ?' }
        },
        {
          speakerId: 'staff',
          ja: '{午|ご}{後|ご}{7時|しちじ}までです。',
          tts: 'ごごしちじまでです。',
          meaning: { vi: 'Đến 7 giờ tối.' }
        },
        {
          speakerId: 'alex',
          ja: '{休|やす}みは{何|なん}{曜|よう}{日|び}ですか？',
          tts: 'やすみはなんようびですか？',
          meaning: { vi: 'Ngày nghỉ là thứ mấy?' }
        },
        {
          speakerId: 'staff',
          ja: '{月|げつ}{曜|よう}{日|び}です。',
          tts: 'げつようびです。',
          meaning: { vi: 'Thứ hai.' }
        },
        {
          speakerId: 'alex',
          ja: 'そうですか。ありがとうございます。',
          tts: 'そうですか。ありがとうございます。',
          meaning: { vi: 'Thế à. Cảm ơn chị.' }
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
          meaning: { vi: 'Bây giờ là 3 giờ 15 phút.' }
        },
        {
          ja: '{今|いま}{何|なん}{時|じ}ですか？',
          tts: 'いまなんじですか？',
          meaning: { vi: 'Bây giờ là mấy giờ?' }
        }
      ],

      highlights: ['時', '分', 'です', '何'],
      clozes: [
        {
          before: '{今|いま}',
          answer: '{何|なん}{時|じ}',
          after: 'ですか？',
          distractors: ['{何|なん}{分|ぷん}', '{何|なん}{歳|さい}', '{何|なん}{曜|よう}{日|び}'],
          meaning: { vi: 'Bây giờ là mấy giờ?' }
        },
        {
          before: '{7|しち}',
          answer: '{時|じ}',
          after: '{10分|じゅっぷん}です。',
          distractors: ['{分|ふん}', '{歳|さい}', '{階|かい}'],
          meaning: { vi: 'Bây giờ là 7 giờ 10 phút.' }
        },
        {
          before: '{今|いま}{9時|くじ}',
          answer: '{半|はん}',
          after: 'です。',
          distractors: ['{分|ふん}', '{時|じ}', '{歳|さい}'],
          meaning: { vi: 'Bây giờ là 9 giờ rưỡi.' }
        }
      ],
      title: { vi: 'Nói giờ' },
      explanation: {
        vi: 'Thêm {時|じ} (giờ) và {分|ふん} (phút) sau số. {分|ふん} đọc ふん sau 2, 5, 7, 9 và ぷん sau 1, 3, 4, 6, 8, 10 ({1分|いっぷん} いっぷん, {6分|ろっぷん} ろっぷん, {8分|はっぷん} はっぷん, {10分|じゅっぷん} じゅっぷん, cũng đọc じっぷん). Có ba mốc giờ đọc đặc biệt: {4時|よじ} よじ, {7時|しちじ} しちじ, {9時|くじ} くじ. {午|ご}{前|ぜん} và {午|ご}{後|ご} đứng trước giờ: {午|ご}{後|ご} {3|さん}{時|じ}. {午|ご}{後|ご} tính từ 12 giờ trưa đến nửa đêm nên gồm cả buổi tối ({晩|ばん}): 8 giờ tối là {午|ご}{後|ご} {8|はち}{時|じ}.'
      },

      examples: [],
      answers: {
        explanation: {
          vi: 'Hỏi giờ với {今|いま} {何|なん}{時|じ}ですか, hỏi phút với {何|なん}{分|ぷん}.'
        },

        examples: [
          {
            ja: '{今|いま}{何|なん}{時|じ}ですか？',
            tts: 'いまなんじですか？',
            meaning: { vi: 'Bây giờ là mấy giờ?' },

            dialogueGroup: 'qa-4-1-1'
          },
          {
            ja: '{7時|しちじ}{10分|じゅっぷん}です。',
            tts: 'しちじじゅっぷんです。',
            meaning: { vi: '7 giờ 10 phút.' },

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
          meaning: { vi: 'Tối nào tôi cũng học.' }
        },
        {
          ja: 'きのう{勉|べん}{強|きょう}しました。',
          tts: 'きのうべんきょうしました。',
          meaning: { vi: 'Hôm qua tôi đã học.' }
        },
        {
          ja: 'あさっては{働|はたら}きません。',
          tts: 'あさってははたらきません。',
          meaning: { vi: 'Ngày kia tôi không làm việc.' }
        },
        {
          ja: 'おととい{勉|べん}{強|きょう}しませんでした。',
          tts: 'おとといべんきょうしませんでした。',
          meaning: { vi: 'Hôm kia tôi không học.' }
        }
      ],
      highlights: ['ます', 'ません', 'ました', 'ませんでした'],
      clozes: [
        {
          before: '{毎|まい}{日|にち}{勉|べん}{強|きょう}し',
          answer: 'ます',
          after: '。',
          distractors: ['ません', 'ました', 'ませんでした'],
          meaning: { vi: 'Tôi học mỗi ngày.' }
        },
        {
          before: 'けさ{6|ろく}{時|じ}に{起|お}き',
          answer: 'ました',
          after: '。',
          distractors: ['ます', 'ません', 'ませんでした'],
          meaning: { vi: 'Sáng nay tôi đã dậy lúc 6 giờ.' }
        },
        {
          before: 'きのう{働|はたら}き',
          answer: 'ませんでした',
          after: '。',
          distractors: ['ます', 'ません', 'ました'],
          meaning: { vi: 'Hôm qua tôi đã không làm việc.' }
        }
      ],
      title: { vi: 'Động từ thể ます' },
      explanation: {
        vi: 'Thể ます là vị ngữ lịch sự: ます (hiện tại/tương lai), ません (phủ định), ました (quá khứ), ませんでした (quá khứ phủ định). Dùng cho thói quen, sự thật chung hoặc hành động tương lai. に sau giờ ({6|ろく}{時|じ}に) được giải thích ở mục bên dưới.'
      },
      examples: [
        {
          ja: '{私|わたし}は{毎|まい}{日|にち}{勉|べん}{強|きょう}します。',
          tts: 'わたしはまいにちべんきょうします。',
          meaning: { vi: 'Tôi học hàng ngày.' }
        },
        {
          ja: '{毎|まい}{朝|あさ}{6|ろく}{時|じ}に{起|お}きます。',
          tts: 'まいあさろくじにおきます。',
          meaning: { vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' }
        },
        {
          ja: 'あした{6|ろく}{時|じ}に{起|お}きます。',
          tts: 'あしたろくじにおきます。',
          meaning: { vi: 'Ngày mai tôi (sẽ) dậy lúc 6 giờ.' }
        },
        {
          ja: 'けさ{6|ろく}{時|じ}に{起|お}きました。',
          tts: 'けさろくじにおきました。',
          meaning: { vi: 'Sáng nay tôi (đã) dậy lúc 6 giờ.' }
        }
      ]
    },
    {
      pattern: 'V ますか',
      flashcardSentences: [
        {
          ja: 'あした{働|はたら}きますか？',
          tts: 'あしたはたらきますか？',
          meaning: { vi: 'Ngày mai bạn có làm việc không?' }
        },
        {
          ja: 'きのう{働|はたら}きましたか？',
          tts: 'きのうはたらきましたか？',
          meaning: { vi: 'Hôm qua bạn có làm việc không?' }
        },
        {
          ja: 'はい、{働|はたら}きます。',
          tts: 'はい、はたらきます。',
          meaning: { vi: 'Có, tôi có làm việc. (trả lời câu "Ngày mai bạn có làm việc không?")' }
        },
        {
          ja: 'いいえ、{働|はたら}きませんでした。',
          tts: 'いいえ、はたらきませんでした。',
          meaning: {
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
          meaning: { vi: 'Hôm qua bạn có học không?' }
        },
        {
          before: '{毎|まい}{朝|あさ}{何|なん}{時|じ}に{起|お}き',
          answer: 'ますか？',
          after: '',
          distractors: ['ます。', 'ましたか？', 'ません。'],
          meaning: { vi: 'Mỗi sáng bạn dậy lúc mấy giờ?' }
        },
        {
          before: 'あした{働|はたら}き',
          answer: 'ますか？',
          after: '',
          distractors: ['ます。', 'ましたか？', 'ません。'],
          meaning: { vi: 'Ngày mai bạn có làm việc không?' }
        }
      ],
      title: { vi: 'Câu hỏi với động từ' },
      explanation: {
        vi: 'Thêm か để hỏi có/không, trật tự câu giữ nguyên. Từ để hỏi đặt vào đúng chỗ của phần cần hỏi.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Khi trả lời thì nhắc lại động từ: はい/いいえ kèm động từ, hoặc nêu giờ với ～に ～ます. Câu hỏi có động từ không trả lời bằng そうです hay ちがいます.'
        },
        examples: [
          {
            ja: 'きのう{勉|べん}{強|きょう}しましたか？',
            tts: 'きのうべんきょうしましたか？',
            meaning: { vi: 'Hôm qua anh/chị có học không?' },

            dialogueGroup: 'qa-4-3-1'
          },
          {
            ja: 'いいえ、{勉|べん}{強|きょう}しませんでした。',
            tts: 'いいえ、べんきょうしませんでした。',
            meaning: { vi: 'Không, tôi không học.' },

            dialogueGroup: 'qa-4-3-1'
          },
          {
            ja: '{毎|まい}{晩|ばん}{何|なん}{時|じ}に{寝|ね}ますか？',
            tts: 'まいばんなんじにねますか？',
            meaning: { vi: 'Mỗi tối anh/chị ngủ lúc mấy giờ?' },

            dialogueGroup: 'qa-4-3-2'
          },
          {
            ja: '{12|じゅうに}{時|じ}に{寝|ね}ます。',
            tts: 'じゅうにじにねます。',
            meaning: { vi: 'Tôi ngủ lúc 12 giờ.' },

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
          meaning: { vi: 'Tôi đi ngủ lúc 11 giờ.' }
        }
      ],
      highlights: ['に'],
      clozes: [
        {
          before: '{6|ろく}{時|じ}{半|はん}',
          answer: 'に',
          after: '{起|お}きます。',
          distractors: ['から', 'まで', 'と'],
          meaning: { vi: 'Tôi dậy lúc 6 giờ rưỡi.' }
        },
        {
          before: '{日|にち}{曜|よう}{日|び}',
          answer: 'に',
          after: '{休|やす}みます。',
          distractors: ['から', 'まで', 'と'],
          meaning: { vi: 'Tôi nghỉ vào chủ nhật.' }
        },
        {
          before: '{毎|まい}{晩|ばん}{11|じゅういち}{時|じ}',
          answer: 'に',
          after: '{寝|ね}ます。',
          distractors: ['から', 'まで', 'と'],
          meaning: { vi: 'Mỗi tối tôi đi ngủ lúc 11 giờ.' }
        }
      ],
      title: { vi: 'Thời gian + に + động từ' },
      explanation: {
        vi: 'Thêm に sau danh từ chỉ thời điểm ({6|ろく}{時|じ}{半|はん}に {起|お}きます). KHÔNG dùng に sau きょう, あした, きのう, けさ, こんばん, いま, {毎|まい}{朝|あさ}, v.v. に có thể lược sau thứ trong tuần và あさ/ひる/ばん.'
      },

      examples: [
        {
          ja: '{6|ろく}{時|じ}{半|はん}に{起|お}きます。',
          tts: 'ろくじはんにおきます。',
          meaning: { vi: 'Tôi dậy lúc 6 giờ rưỡi.' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}に{休|やす}みます。',
          tts: 'にちようびにやすみます。',
          meaning: { vi: 'Chủ nhật tôi nghỉ.' }
        }
      ]
    },
    {
      pattern: 'N1 から N2 まで',
      flashcardSentences: [
        {
          ja: '{郵|ゆう}{便|びん}{局|きょく}は{9時|くじ}から{5|ご}{時|じ}までです。',
          tts: 'ゆうびんきょくはくじからごじまでです。',
          meaning: { vi: 'Bưu điện mở cửa từ 9 giờ đến 5 giờ.' }
        }
      ],
      highlights: ['から', 'まで'],
      clozes: [
        {
          before: '{9時|くじ}',
          answer: 'から',
          after: '{5|ご}{時|じ}まで{働|はたら}きます。',
          distractors: ['まで', 'に', 'と'],
          meaning: { vi: 'Tôi làm việc từ 9 giờ đến 5 giờ.' }
        },
        {
          before: '{9時|くじ}から{5|ご}{時|じ}',
          answer: 'まで',
          after: '{勉|べん}{強|きょう}します。',
          distractors: ['から', 'に', 'と'],
          meaning: { vi: 'Tôi học từ 9 giờ đến 5 giờ.' }
        },
        {
          before: '{銀|ぎん}{行|こう}は{3|さん}{時|じ}',
          answer: 'まで',
          after: 'です。',
          distractors: ['から', 'に', 'と'],
          meaning: { vi: 'Ngân hàng mở cửa đến 3 giờ.' }
        }
      ],
      title: { vi: 'Từ ~ đến ~ (から / まで)' },
      explanation: {
        vi: 'から đánh dấu điểm bắt đầu, まで điểm kết thúc (thời gian hoặc nơi chốn). Có thể dùng riêng hoặc kết hợp. Cũng có thể đứng ngay trước です để nói giờ mở cửa hoặc khoảng thời gian. から trong アメリカから きました (bài 1) cũng là から này: "từ Mỹ".'
      },
      examples: [
        {
          ja: '{9時|くじ}から{5|ご}{時|じ}まで{勉|べん}{強|きょう}します。',
          tts: 'くじからごじまでべんきょうします。',
          meaning: { vi: 'Tôi học từ 9 giờ đến 5 giờ.' }
        },
        {
          ja: '{9時|くじ}から{働|はたら}きます。',
          tts: 'くじからはたらきます。',
          meaning: { vi: 'Tôi làm việc từ 9 giờ.' }
        },
        {
          ja: '{銀|ぎん}{行|こう}は{9時|くじ}から{3|さん}{時|じ}までです。',
          tts: 'ぎんこうはくじからさんじまでです。',
          meaning: { vi: 'Ngân hàng mở cửa từ 9 giờ đến 3 giờ.' }
        },
        {
          ja: '{昼|ひる}{休|やす}みは{12|じゅうに}{時|じ}からです。',
          tts: 'ひるやすみはじゅうにじからです。',
          meaning: { vi: 'Giờ nghỉ trưa bắt đầu từ 12 giờ.' }
        }
      ]
    },
    {
      pattern: 'N1 と N2',
      flashcardSentences: [
        {
          ja: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}と{木|もく}{曜|よう}{日|び}です。',
          tts: 'としょかんのやすみはげつようびともくようびです。',
          meaning: { vi: 'Thư viện nghỉ vào thứ Hai và thứ Năm.' }
        }
      ],
      highlights: ['と'],
      clozes: [
        {
          before: '{休|やす}みは{土|ど}{曜|よう}{日|び}',
          answer: 'と',
          after: '{日|にち}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: { vi: 'Ngày nghỉ là thứ bảy và chủ nhật.' }
        },
        {
          before: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}',
          answer: 'と',
          after: '{火|か}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: { vi: 'Thư viện nghỉ vào thứ hai và thứ ba.' }
        },
        {
          before: '{試|し}{験|けん}は{水|すい}{曜|よう}{日|び}',
          answer: 'と',
          after: '{金|きん}{曜|よう}{日|び}です。',
          distractors: ['の', 'も', 'に'],
          meaning: { vi: 'Kỳ thi vào thứ tư và thứ sáu.' }
        }
      ],
      title: { vi: 'と (và, nối danh từ)' },
      explanation: {
        vi: 'と nối hai danh từ ngang hàng, tương đương "và" trong tiếng Việt. と chỉ nối danh từ: không dùng と để nối hai động từ hay hai câu.'
      },
      examples: [
        {
          ja: '{銀|ぎん}{行|こう}の{休|やす}みは{土|ど}{曜|よう}{日|び}と{日|にち}{曜|よう}{日|び}です。',
          tts: 'ぎんこうのやすみはどようびとにちようびです。',
          meaning: { vi: 'Ngày nghỉ của ngân hàng là thứ bảy và chủ nhật.' }
        }
      ]
    },
    {
      pattern: '～ ね',
      flashcardSentences: [
        {
          ja: '{今日|きょう}は{休|やす}みですね。',
          tts: 'きょうはやすみですね。',
          meaning: { vi: 'Hôm nay là ngày nghỉ nhỉ.' }
        }
      ],
      highlights: ['ね'],
      clozes: [
        {
          before: '{大|たい}{変|へん}です',
          answer: 'ね',
          after: '。',
          distractors: ['か', 'よ', 'も'],
          meaning: { vi: 'Vất vả quá nhỉ. (đồng cảm với người nghe)' }
        },
        {
          before: '{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}です',
          answer: 'ね',
          after: '。',
          distractors: ['と', 'よ', 'も'],
          meaning: { vi: 'Số 871-6813, đúng không ạ? (nhắc lại để xác nhận)' }
        },
        {
          before: 'あしたは{日|にち}{曜|よう}{日|び}です',
          answer: 'ね',
          after: '。',
          distractors: ['か', 'よ', 'も'],
          meaning: { vi: 'Ngày mai là chủ nhật nhỉ.' }
        }
      ],
      title: { vi: 'ね (nhỉ / đúng không ạ)' },
      explanation: {
        vi: 'Thêm ね cuối câu để xin đồng ý, thể hiện đồng cảm, hoặc xác nhận lại - giống "nhỉ", "đúng không" trong tiếng Việt.'
      },
      examples: [
        {
          ja: '{毎|まい}{日|にち}{10|じゅう}{時|じ}まで{勉|べん}{強|きょう}します。',
          tts: 'まいにちじゅうじまでべんきょうします。',
          meaning: { vi: 'Hàng ngày tôi học đến 10 giờ.' },
          dialogueGroup: 'sympathy'
        },
        {
          ja: '{大|たい}{変|へん}ですね。',
          tts: 'たいへんですね。',
          meaning: { vi: 'Vất vả quá nhỉ.' },
          dialogueGroup: 'sympathy'
        },
        {
          ja: '{山|やま}{田|だ}さんの{電|でん}{話|わ}{番|ばん}{号|ごう}は{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}です。',
          tts: 'やまださんのでんわばんごうははちなないちのろくはちいちさんです。',
          meaning: { vi: 'Số điện thoại của anh Yamada là 871-6813.' },
          dialogueGroup: 'confirm'
        },
        {
          ja: '{8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}ですね。',
          tts: 'はちなないちのろくはちいちさんですね。',
          meaning: { vi: '871-6813, đúng không ạ.' },
          dialogueGroup: 'confirm'
        }
      ]
    }
  ],
  reading: [
    {
      id: 'reading-1',
      title: { vi: 'Giờ mở cửa' },
      titleJa: 'デパート',

      lines: [
        {
          ja: 'デパートは{午|ご}{前|ぜん}{10|じゅう}{時|じ}から{午|ご}{後|ご}{8|はち}{時|じ}までです。',
          tts: 'デパートはごぜんじゅうじからごごはちじまでです。',
          meaning: { vi: 'Cửa hàng bách hóa mở cửa từ 10 giờ sáng đến 8 giờ tối.' }
        },
        {
          ja: '{休|やす}みは{水|すい}{曜|よう}{日|び}です。',
          tts: 'やすみはすいようびです。',
          meaning: { vi: 'Ngày nghỉ là thứ tư.' }
        },
        {
          ja: '{土|ど}{曜|よう}{日|び}は{午|ご}{後|ご}{9時|くじ}までです。',
          tts: 'どようびはごごくじまでです。',
          meaning: { vi: 'Thứ bảy mở cửa đến 9 giờ tối.' }
        },
        {
          ja: '{電|でん}{話|わ}{番|ばん}{号|ごう}は{3|さん}{3|さん}{0|ゼロ}{5|ご}の{1|いち}{8|はち}{4|よん}{6|ろく}です。',
          tts: 'でんわばんごうはさんさんゼロごのいちはちよんろくです。',
          meaning: { vi: 'Số điện thoại là 3305-1846.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Thứ sáu cửa hàng bách hóa mở cửa đến mấy giờ?' },
          ja: '{金|きん}{曜|よう}{日|び}は{何|なん}{時|じ}までですか？',

          choices: [
            {
              id: 'a',
              label: { vi: '8 giờ tối' },
              ja: '{午|ご}{後|ご}{8|はち}{時|じ}'
            },
            { id: 'b', label: { vi: '9 giờ tối' }, ja: '{午|ご}{後|ご}{9時|くじ}' },
            {
              id: 'c',
              label: { vi: '10 giờ tối' },
              ja: '{午|ご}{後|ご}{10|じゅう}{時|じ}'
            },
            { id: 'd', label: { vi: '7 giờ tối' }, ja: '{午|ご}{後|ご}{7時|しちじ}' }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Cửa hàng bách hóa nghỉ thứ mấy?' },
          ja: '{休|やす}みは{何|なん}{曜|よう}{日|び}ですか？',

          choices: [
            {
              id: 'a',
              label: { vi: 'Chủ nhật' },
              ja: '{日|にち}{曜|よう}{日|び}'
            },
            {
              id: 'b',
              label: { vi: 'Thứ bảy' },
              ja: '{土|ど}{曜|よう}{日|び}'
            },
            {
              id: 'c',
              label: { vi: 'Thứ hai' },
              ja: '{月|げつ}{曜|よう}{日|び}'
            },
            {
              id: 'd',
              label: { vi: 'Thứ tư' },
              ja: '{水|すい}{曜|よう}{日|び}'
            }
          ],
          correctId: 'd'
        }
      ]
    },
    {
      id: 'reading-2',
      title: { vi: 'Sinh hoạt hàng ngày' },
      titleJa: '{毎|まい}{日|にち}',

      lines: [
        {
          ja: '{私|わたし}は{毎|まい}{朝|あさ}{6|ろく}{時|じ}{半|はん}に{起|お}きます。',
          tts: 'わたしはまいあさろくじはんにおきます。',
          meaning: { vi: 'Mỗi sáng tôi dậy lúc 6 giờ rưỡi.' }
        },
        {
          ja: '{7時|しちじ}から{8|はち}{時|じ}まで{勉|べん}{強|きょう}します。',
          tts: 'しちじからはちじまでべんきょうします。',
          meaning: { vi: 'Tôi học từ 7 giờ đến 8 giờ.' }
        },
        {
          ja: '{9時|くじ}から{5|ご}{時|じ}まで{働|はたら}きます。',
          tts: 'くじからごじまではたらきます。',
          meaning: { vi: 'Tôi làm việc từ 9 giờ đến 5 giờ.' }
        },
        {
          ja: '{昼|ひる}{休|やす}みは{12|じゅうに}{時|じ}から{1|いち}{時|じ}までです。',
          tts: 'ひるやすみはじゅうにじからいちじまでです。',
          meaning: { vi: 'Nghỉ trưa từ 12 giờ đến 1 giờ.' }
        },
        {
          ja: '{毎|まい}{晩|ばん}{10|じゅう}{時|じ}に{寝|ね}ます。',
          tts: 'まいばんじゅうじにねます。',
          meaning: { vi: 'Mỗi tối tôi đi ngủ lúc 10 giờ.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Người nói dậy lúc mấy giờ?' },
          ja: '{何|なん}{時|じ}に{起|お}きますか？',

          choices: [
            {
              id: 'a',
              label: { vi: '6 giờ rưỡi' },
              ja: '{6|ろく}{時|じ}{半|はん}'
            },
            {
              id: 'b',
              label: { vi: '7 giờ' },
              ja: '{7時|しちじ}'
            },
            {
              id: 'c',
              label: { vi: '6 giờ' },
              ja: '{6|ろく}{時|じ}'
            },
            {
              id: 'd',
              label: { vi: '8 giờ' },
              ja: '{8|はち}{時|じ}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Người nói đi ngủ lúc mấy giờ?' },
          ja: '{何|なん}{時|じ}に{寝|ね}ますか？',

          choices: [
            {
              id: 'a',
              label: { vi: '10 giờ tối' },
              ja: '{午|ご}{後|ご}{10|じゅう}{時|じ}'
            },
            {
              id: 'b',
              label: { vi: '9 giờ tối' },
              ja: '{午|ご}{後|ご}{9時|くじ}'
            },
            {
              id: 'c',
              label: { vi: '11 giờ tối' },
              ja: '{午|ご}{後|ご}{11|じゅういち}{時|じ}'
            },
            {
              id: 'd',
              label: { vi: '8 giờ tối' },
              ja: '{午|ご}{後|ご}{8|はち}{時|じ}'
            }
          ],
          correctId: 'a'
        }
      ]
    },
    {
      id: 'reading-3',
      title: { vi: 'Thư viện' },
      titleJa: 'みどり{図|と}{書|しょ}{館|かん}',

      lines: [
        {
          ja: 'みどり{図|と}{書|しょ}{館|かん}の{休|やす}みは{月|げつ}{曜|よう}{日|び}です。',
          tts: 'みどりとしょかんのやすみはげつようびです。',
          meaning: { vi: 'Thư viện Midori nghỉ thứ hai.' }
        },
        {
          ja: '{図|と}{書|しょ}{館|かん}は{9時|くじ}から{6|ろく}{時|じ}までです。',
          tts: 'としょかんはくじからろくじまでです。',
          meaning: { vi: 'Thư viện mở cửa từ 9 giờ đến 6 giờ.' }
        },
        {
          ja: '{今日|きょう}は{火|か}{曜|よう}{日|び}です。{今|いま}{3|さん}{時|じ}{10分|じゅっぷん}です。',
          tts: 'きょうはかようびです。いまさんじじゅっぷんです。',
          meaning: { vi: 'Hôm nay là thứ ba. Bây giờ là 3 giờ 10 phút.' }
        }
      ],
      questions: [
        {
          id: 'q1',
          question: { vi: 'Thư viện nghỉ thứ mấy?' },
          ja: '{図|と}{書|しょ}{館|かん}の{休|やす}みは{何|なん}{曜|よう}{日|び}ですか？',

          choices: [
            {
              id: 'a',
              label: { vi: 'Thứ hai' },
              ja: '{月|げつ}{曜|よう}{日|び}'
            },
            {
              id: 'b',
              label: { vi: 'Thứ ba' },
              ja: '{火|か}{曜|よう}{日|び}'
            },
            {
              id: 'c',
              label: { vi: 'Thứ bảy' },
              ja: '{土|ど}{曜|よう}{日|び}'
            },
            {
              id: 'd',
              label: { vi: 'Chủ nhật' },
              ja: '{日|にち}{曜|よう}{日|び}'
            }
          ],
          correctId: 'a'
        },
        {
          id: 'q2',
          question: { vi: 'Bây giờ mấy giờ?' },
          ja: '{今|いま}{何|なん}{時|じ}ですか？',

          choices: [
            {
              id: 'a',
              label: { vi: '3 giờ 10 phút' },
              ja: '{3|さん}{時|じ}{10分|じゅっぷん}'
            },
            {
              id: 'b',
              label: { vi: '9 giờ' },
              ja: '{9時|くじ}'
            },
            {
              id: 'c',
              label: { vi: '6 giờ' },
              ja: '{6|ろく}{時|じ}'
            },
            {
              id: 'd',
              label: { vi: '3 giờ' },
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
      title: { vi: 'Điện thoại & thư tín' },
      intro: {
        vi: 'Số điện thoại đọc từng chữ số: 4 đọc よん, 7 đọc なな, 9 đọc きゅう, 0 đọc ゼロ hoặc れい. の thay cho dấu gạch nối: {8|はち}{7|なな}{1|いち}の{6|ろく}{8|はち}{1|いち}{3|さん}.'
      },
      items: [
        {
          word: '{電|でん}{話|わ}',
          tts: 'でんわ',
          partOfSpeech: 'noun',
          meaning: { vi: 'điện thoại' }
        },
        {
          word: '{手|て}{紙|がみ}',
          tts: 'てがみ',
          partOfSpeech: 'noun',
          meaning: { vi: 'lá thư' }
        },
        {
          word: '{番|ばん}{号|ごう}',
          tts: 'ばんごう',
          partOfSpeech: 'noun',
          meaning: { vi: 'số (điện thoại, phòng...)' }
        },
        {
          word: '{電|でん}{話|わ}{番|ばん}{号|ごう}',
          tts: 'でんわばんごう',
          partOfSpeech: 'noun',
          meaning: { vi: 'số điện thoại' }
        },
        {
          word: '{何|なん}{番|ばん}',
          tts: 'なんばん',
          partOfSpeech: 'noun',
          meaning: { vi: 'số mấy, số bao nhiêu' }
        },
        {
          word: 'テレホンカード',
          tts: 'テレホンカード',
          partOfSpeech: 'noun',
          meaning: { vi: 'telephone card - thẻ điện thoại' }
        }
      ]
    },
    {
      kind: 'steps',
      title: { vi: 'Gọi điện thoại công cộng' },
      steps: [
        {
          text: { vi: 'Nhấc ống nghe.' }
        },
        {
          text: { vi: 'Cho tiền xu hoặc thẻ điện thoại vào.' }
        },
        {
          text: { vi: 'Ấn số.' }
        },
        {
          text: { vi: 'Gác ống nghe.' }
        },
        {
          text: { vi: 'Lấy lại tiền thừa (nếu có) hoặc thẻ điện thoại.' }
        }
      ],
      notes: [
        {
          vi: 'Máy công cộng dùng thẻ hoặc xu 10 yên và 100 yên. Cho xu 100 yên thì máy không trả lại tiền thừa.'
        },
        { vi: 'Nếu máy có nút bắt đầu, ấn nút đó sau khi quay số.' }
      ]
    },
    {
      kind: 'list',
      title: { vi: 'Số điện thoại đặc biệt' },
      rows: [
        {
          number: '110',
          ja: '{警|けい}{察|さつ}{署|しょ}',

          meaning: { vi: 'Đồn cảnh sát' }
        },
        {
          number: '119',
          ja: '{消|しょう}{防|ぼう}{署|しょ}',

          meaning: { vi: 'Trạm cứu hỏa (gọi khi có cháy hoặc cần xe cấp cứu)' }
        },
        {
          number: '117',
          ja: '{時|じ}{報|ほう}',

          meaning: { vi: 'Dịch vụ hỏi giờ' }
        }
      ]
    },
    {
      kind: 'address',
      title: { vi: 'Cách viết địa chỉ' },
      intro: {
        vi: 'Địa chỉ viết từ rộng đến hẹp. Tỉnh, thành phố, quận viết liền không cách. Xuống dòng giữa mã bưu điện, dòng phố, và dòng tòa nhà. 〒 là ký hiệu mã bưu điện, けん là tỉnh, し là thành phố, く là quận, ちょう là khu phố, ごう là số phòng. Số nhà như 1-23 thì dấu gạch nối đọc là の: いちの にじゅうさん.'
      },
      sample: {
        ja: '〒650-0021\n{兵|ひょう}{庫|ご}{県|けん}{神|こう}{戸|べ}{市|し}{中|ちゅう}{央|おう}{区|く}{三|さんの}{宮|みや}{町|ちょう}1-23\nコウベハイツ405{号|ごう}'
      },
      parts: [
        { label: { vi: 'Mã bưu điện' }, ja: '〒650-0021' },
        {
          label: { vi: 'Tỉnh' },
          ja: '{兵|ひょう}{庫|ご}{県|けん}'
        },
        {
          label: { vi: 'Thành phố' },
          ja: '{神|こう}{戸|べ}{市|し}'
        },
        {
          label: { vi: 'Quận' },
          ja: '{中|ちゅう}{央|おう}{区|く}'
        },
        {
          label: { vi: 'Khu phố' },
          ja: '{三|さんの}{宮|みや}{町|ちょう}1-23'
        },
        { label: { vi: 'Tên tòa nhà' }, ja: 'コウベハイツ' },
        {
          label: { vi: 'Số phòng' },
          ja: '405{号|ごう}'
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Địa danh' },
      includeInQuiz: false,
      items: [
        {
          word: 'ニューヨーク',
          tts: 'ニューヨーク',
          partOfSpeech: 'noun',
          meaning: { vi: 'New York' }
        },
        {
          word: 'ペキン',
          tts: 'ペキン',
          partOfSpeech: 'noun',
          meaning: { vi: 'Beijing - Bắc Kinh' }
        },
        {
          word: 'ロサンゼルス',
          tts: 'ロサンゼルス',
          partOfSpeech: 'noun',
          meaning: { vi: 'Los Angeles' }
        },
        {
          word: 'ロンドン',
          tts: 'ロンドン',
          partOfSpeech: 'noun',
          meaning: { vi: 'London - Luân Đôn' }
        }
      ]
    },
    {
      kind: 'vocab',
      title: { vi: 'Tên riêng trong bài' },
      includeInQuiz: false,
      intro: { vi: 'Địa điểm giả định xuất hiện trong các ví dụ.' },
      items: [
        {
          word: 'あすか',
          tts: 'あすか',
          partOfSpeech: 'noun',
          meaning: { vi: 'Asuka (nhà hàng giả định)' }
        },
        {
          word: 'みどり{図|と}{書|しょ}{館|かん}',
          tts: 'みどりとしょかん',
          partOfSpeech: 'noun',

          meaning: { vi: 'Thư viện Midori (giả định)' }
        }
      ]
    }
  ]
};
