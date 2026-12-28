import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson7SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N で V',
      items: [
        {
          prompt: {
            vi: 'Người Nhật ăn cơm bằng đũa.',
            en: 'Japanese people eat rice with chopsticks.'
          },
          ja: '{日|に}{本|ほん}{人|じん}は、はしでごはんを{食|た}べます。'
        },
        {
          prompt: {
            vi: 'Tôi viết email bằng tiếng Nhật.',
            en: 'I write emails in Japanese.'
          },
          ja: '{日|に}{本|ほん}{語|ご}でメールを{書|か}きます。'
        }
      ]
    },
    {
      pattern: 'N は 〜{語|ご} で {何|なん} ですか',

      items: [
        {
          prompt: {
            vi: '"Arigatou" tiếng Anh nói thế nào?',
            en: 'How do you say "arigatou" in English?'
          },
          ja: '「ありがとう」は{英|えい}{語|ご}で{何|なん}ですか？'
        },
        {
          prompt: {
            vi: 'Cái này tiếng Nhật gọi là gì? ..."Hasami" (cái kéo).',
            en: 'What is this called in Japanese? ..."Hasami" (scissors).'
          },
          ja: 'これは{日|に}{本|ほん}{語|ご}で{何|なん}ですか？……「はさみ」です。'
        }
      ]
    },
    {
      pattern: 'N1 に N2 を あげます',
      items: [
        {
          prompt: {
            vi: 'Tôi đã tặng hoa cho anh Yamada.',
            en: 'I gave Mr. Yamada flowers.'
          },
          ja: '{山|やま}{田|だ}さんに{花|はな}をあげました。'
        },
        {
          prompt: {
            vi: 'Tôi đã cho chị Lin mượn sách.',
            en: 'I lent Lin a book.'
          },
          ja: 'リンさんに{本|ほん}を{貸|か}しました。'
        }
      ]
    },
    {
      pattern: 'N1 に / から N2 を もらいます',
      items: [
        {
          prompt: {
            vi: 'Tôi đã được anh Yamada tặng hoa. (dùng に)',
            en: 'I got flowers from Mr. Yamada. (use に)'
          },
          ja: '{山|やま}{田|だ}さんに{花|はな}をもらいました。'
        },
        {
          prompt: {
            vi: 'Tôi đã vay tiền ngân hàng.',
            en: 'I borrowed money from the bank.'
          },
          ja: '{銀|ぎん}{行|こう}からお{金|かね}を{借|か}りました。'
        }
      ]
    },
    {
      pattern: 'もう V ました',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị ăn tối chưa? ...Rồi, tôi ăn rồi. (câu đáp dùng もう)',
            en: 'Have you had dinner yet? ...Yes, I have already had it. (use もう in the answer)'
          },
          ja: 'もう{晩|ばん}ごはんを{食|た}べましたか？……はい、もう{食|た}べました。'
        },
        {
          prompt: {
            vi: 'Anh/Chị gửi báo cáo chưa? ...Chưa. Bây giờ tôi gửi đây. (dùng これから)',
            en: "Have you sent the report yet? ...No, not yet. I'm going to send it now. (use これから)"
          },
          ja: 'もうレポートを{送|おく}りましたか？……いいえ、まだです。これから{送|おく}ります。'
        }
      ]
    },
    {
      pattern: 'N [は] / N [を]',
      items: [
        {
          prompt: {
            vi: 'Cái thìa này đẹp nhỉ. (lược は)',
            en: 'This spoon is lovely. (drop は)'
          },
          ja: 'このスプーン、すてきですね。'
        },
        {
          prompt: {
            vi: 'Anh/Chị uống cà phê không? (lược を)',
            en: 'Will you drink some coffee? (drop を)'
          },
          ja: 'コーヒー、{飲|の}みますか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Đẹp quá nhỉ. (không dùng いいですね, khen đồ vật, ảnh, ...)',
        en: 'How lovely! (do not use いいですね; praising a thing, a photo, ...)'
      },
      ja: 'すてきですね。'
    },
    {
      prompt: {
        vi: 'Chào mừng anh/chị đến chơi. (đón khách đến nhà)',
        en: 'Welcome. (greeting a visitor to your home)'
      },
      ja: 'いらっしゃい。'
    },
    {
      prompt: {
        vi: 'Mời anh/chị vào nhà.',
        en: 'Please come in. (inviting someone into your home)'
      },
      ja: 'どうぞお{上|あ}がりください。'
    },
    {
      prompt: {
        vi: 'Tôi xin phép vào ạ. (khi bước vào nhà người khác)',
        en: "Excuse me. (said when entering someone else's home)"
      },
      ja: '{失|しつ}{礼|れい}します。'
    },
    {
      prompt: {
        vi: 'Anh/Chị dùng ~ nhé? (mời ăn uống, chỉ viết phần sau tên món)',
        en: 'Would you like some ~? (offering food or drink; write only the part after the name of the food or drink)'
      },
      ja: 'いかがですか？'
    },
    {
      prompt: {
        vi: 'Tôi xin phép dùng ạ. (nói trước khi ăn hoặc uống)',
        en: "Thank you, I'll have some. (said before eating or drinking)"
      },
      ja: 'いただきます。'
    },
    {
      prompt: {
        vi: 'Cảm ơn vì bữa ăn ngon. (nói sau khi ăn hoặc uống xong)',
        en: 'Thank you for the meal. (said after eating or drinking)'
      },
      ja: 'ごちそうさまでした。'
    }
  ]
};
