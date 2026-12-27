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
        },
        {
          prompt: {
            vi: 'Tôi cắt giấy bằng kéo.',
            en: 'I cut paper with scissors.'
          },
          ja: 'はさみで{紙|かみ}を{切|き}ります。'
        },
        {
          prompt: {
            vi: 'Tôi chụp ảnh bằng điện thoại di động.',
            en: 'I take photos with my mobile phone.'
          },
          ja: 'ケータイで{写|しゃ}{真|しん}を{撮|と}ります。'
        },
        {
          prompt: {
            vi: 'Tôi cắt thịt bằng dao.',
            en: 'I cut meat with a knife.'
          },
          ja: 'ナイフで{肉|にく}を{切|き}ります。'
        },
        {
          prompt: {
            vi: 'Tôi viết email bằng máy tính.',
            en: 'I write emails on a PC.'
          },
          ja: 'パソコンでメールを{書|か}きます。'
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
            vi: '"Sayounara" (tạm biệt) tiếng Anh nói thế nào? ..."Goodbye".',
            en: 'How do you say "sayounara" in English? ..."Goodbye".'
          },
          ja: '「さようなら」は{英|えい}{語|ご}で{何|なん}ですか？……「{Goodbye|グッバイ}」です。'
        },
        {
          prompt: {
            vi: 'Cái này tiếng Nhật gọi là gì? ..."Hasami" (cái kéo).',
            en: 'What is this called in Japanese? ..."Hasami" (scissors).'
          },
          ja: 'これは{日|に}{本|ほん}{語|ご}で{何|なん}ですか？……「はさみ」です。'
        },
        {
          prompt: {
            vi: '"Thank you" tiếng Nhật nói thế nào? ..."Arigatou".',
            en: 'How do you say "thank you" in Japanese? ..."Arigatou".'
          },
          ja: '「{Thank you|サンキュー}」は{日|に}{本|ほん}{語|ご}で{何|なん}ですか？……「ありがとう」です。'
        },
        {
          prompt: {
            vi: '"Hand" tiếng Nhật nói thế nào?',
            en: 'How do you say "hand" in Japanese?'
          },
          ja: '「{hand|ハンド}」は{日|に}{本|ほん}{語|ご}で{何|なん}ですか？'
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
            vi: 'Tôi đã cho Lin mượn sách.',
            en: 'I lent Lin a book.'
          },
          ja: 'リンさんに{本|ほん}を{貸|か}しました。'
        },
        {
          prompt: {
            vi: 'Tôi dạy tiếng Anh cho Ken.',
            en: 'I teach Ken English.'
          },
          ja: 'ケンさんに{英|えい}{語|ご}を{教|おし}えます。'
        },
        {
          prompt: {
            vi: 'Tôi đã tặng mẹ một chiếc áo sơ mi.',
            en: 'I gave my mother a shirt.'
          },
          ja: '{母|はは}にシャツをあげました。'
        },
        {
          prompt: {
            vi: 'Tôi đã tặng bố cà vạt vào ngày sinh nhật.',
            en: 'I gave my father a necktie on his birthday.'
          },
          ja: '{誕|たん}{生|じょう}{日|び}に、{父|ちち}にネクタイをあげました。'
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
            vi: 'Tôi đã mượn sách của Lin. (dùng に)',
            en: 'I borrowed a book from Lin. (use に)'
          },
          ja: 'リンさんに{本|ほん}を{借|か}りました。'
        },
        {
          prompt: {
            vi: 'Tôi học tiếng Nhật với thầy/cô. (dùng に)',
            en: 'I learn Japanese from my teacher. (use に)'
          },
          ja: '{先|せん}{生|せい}に{日|に}{本|ほん}{語|ご}を{習|なら}います。'
        },
        {
          prompt: {
            vi: 'Tôi đã vay tiền ngân hàng.',
            en: 'I borrowed money from the bank.'
          },
          ja: '{銀|ぎん}{行|こう}からお{金|かね}を{借|か}りました。'
        },
        {
          prompt: {
            vi: 'Tôi đã nhận thiếp mừng năm mới từ Ken. (dùng から)',
            en: "I got a New Year's card from Ken. (use から)"
          },
          ja: 'ケンさんから{年|ねん}{賀|が}{状|じょう}をもらいました。'
        }
      ]
    },
    {
      pattern: 'もう V ました',
      items: [
        {
          prompt: {
            vi: 'Tôi đã gửi kiện hàng rồi.',
            en: 'I have already sent the package.'
          },
          ja: 'もう{荷|に}{物|もつ}を{送|おく}りました。'
        },
        {
          prompt: {
            vi: 'Bạn đã mua vé chưa?',
            en: 'Have you bought the ticket yet? (a train or bus ticket)'
          },
          ja: 'もう{切|きっ}{符|ぷ}を{買|か}いましたか？'
        },
        {
          prompt: {
            vi: 'Anh ăn tối chưa? ...Rồi, tôi ăn rồi. (câu đáp dùng もう)',
            en: 'Have you had dinner yet? ...Yes, I have already had it. (use もう in the answer)'
          },
          ja: 'もう{晩|ばん}ごはんを{食|た}べましたか？……はい、もう{食|た}べました。'
        },
        {
          prompt: {
            vi: 'Bạn làm bài tập chưa? ...Chưa.',
            en: 'Have you done your homework yet? ...No, not yet.'
          },
          ja: 'もう{宿|しゅく}{題|だい}をしましたか？……いいえ、まだです。'
        },
        {
          prompt: {
            vi: 'Anh gửi báo cáo chưa? ...Chưa. Bây giờ tôi gửi đây. (dùng これから)',
            en: "Have you sent the report yet? ...No, not yet. I'm going to send it now. (use これから)"
          },
          ja: 'もうレポートを{送|おく}りましたか？……いいえ、まだです。これから{送|おく}ります。'
        },
        {
          prompt: {
            vi: 'Tôi đã gọi điện rồi. (dùng かけます)',
            en: 'I have already made the phone call. (use かけます)'
          },
          ja: 'もう{電|でん}{話|わ}をかけました。'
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
            vi: 'Bạn dùng trà nhé? (lược は)',
            en: 'Would you like some tea? (drop は)'
          },
          ja: 'お{茶|ちゃ}、いかがですか？'
        },
        {
          prompt: {
            vi: 'Cục tẩy này là của Ken. (lược は)',
            en: "This eraser is Ken's. (drop は)"
          },
          ja: 'この{消|け}しゴム、ケンさんのです。'
        },
        {
          prompt: {
            vi: 'Băng dính này tốt nhỉ. (lược は)',
            en: "This tape is good, isn't it? (drop は)"
          },
          ja: 'このセロテープ、いいですね。'
        },
        {
          prompt: {
            vi: 'Cái điện thoại di động này bao nhiêu tiền? (dùng ケータイ, lược は)',
            en: 'How much is this mobile phone? (use ケータイ, drop は)'
          },
          ja: 'このケータイ、いくらですか？'
        },
        {
          prompt: {
            vi: 'Bạn uống cà phê không? (lược を)',
            en: 'Will you have some coffee? (drop を)'
          },
          ja: 'コーヒー、{飲|の}みますか？'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Đẹp quá nhỉ. (khen đồ vật, ảnh, không dùng いいですね)',
        en: 'How lovely! (praising a thing or a photo, do not use いいですね)'
      },
      ja: 'すてきですね。'
    },
    {
      prompt: {
        vi: 'Chào mừng anh/chị đến chơi.',
        en: 'Welcome. (greeting a visitor to your home)'
      },
      ja: 'いらっしゃい。'
    },
    {
      prompt: {
        vi: 'Mời anh/chị vào.',
        en: 'Please come in.'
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
        vi: 'Anh/Chị dùng ~ nhé? (chỉ viết phần sau tên món)',
        en: 'Would you like some ~? (write only the part after the name of the food or drink)'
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
        vi: 'Cảm ơn vì bữa ăn ngon. (nói sau khi ăn xong)',
        en: 'Thank you for the meal. (said after eating)'
      },
      ja: 'ごちそうさまでした。'
    }
  ]
};
