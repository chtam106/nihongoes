import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson7SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N で V',
      items: [
        {
          prompt: {
            en: 'Japanese people eat rice with chopsticks.',
            vi: 'Người Nhật ăn cơm bằng đũa.'
          },
          ja: '{日|に}{本|ほん}{人|じん}は はしで ごはんを {食|た}べます。'
        },
        {
          prompt: { en: 'I write emails in Japanese.', vi: 'Tôi viết email bằng tiếng Nhật.' },
          ja: '{日|に}{本|ほん}{語|ご}で メールを {書|か}きます。'
        },
        {
          prompt: { en: 'I cut paper with scissors.', vi: 'Tôi cắt giấy bằng kéo.' },
          ja: 'はさみで {紙|かみ}を {切|き}ります。'
        },
        {
          prompt: { en: 'I take photos with my phone.', vi: 'Tôi chụp ảnh bằng điện thoại.' },
          ja: 'ケータイで {写|しゃ}{真|しん}を {撮|と}ります。'
        },
        {
          prompt: { en: 'I cut meat with a knife.', vi: 'Tôi cắt thịt bằng dao.' },
          ja: 'ナイフで {肉|にく}を {切|き}ります。'
        },
        {
          prompt: { en: 'I write email on a computer.', vi: 'Tôi viết email bằng máy tính.' },
          ja: 'パソコンで メールを {書|か}きます。'
        }
      ]
    },
    {
      pattern: 'N は 〜{語|ご} で {何|なん} ですか',

      items: [
        {
          prompt: {
            en: 'How do you say "arigatou" in English?',
            vi: '"Arigatou" tiếng Anh nói thế nào?'
          },
          ja: '「ありがとう」は {英|えい}{語|ご}で {何|なん}ですか。'
        },
        {
          prompt: {
            en: 'How do you say "sayounara" in English? ..."Goodbye".',
            vi: '"Sayounara" tiếng Anh nói thế nào? ..."Goodbye".'
          },
          ja: '「さようなら」は {英|えい}{語|ご}で {何|なん}ですか。……「Goodbye」です。'
        },
        {
          prompt: {
            en: 'What is this called in Japanese? ..."Hasami" (scissors).',
            vi: 'Cái này tiếng Nhật gọi là gì? ..."Hasami" (cái kéo).'
          },
          ja: 'これは {日|に}{本|ほん}{語|ご}で {何|なん}ですか。……「はさみ」です。'
        },
        {
          prompt: {
            en: 'How do you say "thank you" in Japanese? ..."Arigatou".',
            vi: '"Thank you" tiếng Nhật nói thế nào? ..."Arigatou".'
          },
          ja: '「Thank you」は {日|に}{本|ほん}{語|ご}で {何|なん}ですか。……「ありがとう」です。'
        },
        {
          prompt: {
            en: 'How do you say "hand" in Japanese?',
            vi: '"Hand" tiếng Nhật nói thế nào?'
          },
          ja: '「hand」は {日|に}{本|ほん}{語|ご}で {何|なん}ですか。'
        }
      ]
    },
    {
      pattern: 'N1 に N2 を あげます',
      items: [
        {
          prompt: {
            en: 'I gave flowers to Yamada-san.',
            vi: 'Tôi đã tặng hoa cho anh/chị Yamada.'
          },
          ja: '{山|やま}{田|だ}さんに {花|はな}を あげました。'
        },
        {
          prompt: { en: 'I lent Lin a book.', vi: 'Tôi đã cho Lin mượn sách.' },
          ja: 'リンさんに {本|ほん}を {貸|か}しました。'
        },
        {
          prompt: { en: 'I teach Ken English.', vi: 'Tôi dạy tiếng Anh cho Ken.' },
          ja: 'ケンさんに {英|えい}{語|ご}を {教|おし}えます。'
        },
        {
          prompt: { en: 'I gave my mother a shirt.', vi: 'Tôi đã tặng mẹ một chiếc áo sơ mi.' },
          ja: '{母|はは}に シャツを あげました。'
        },
        {
          prompt: {
            en: 'On his birthday I gave my father a necktie.',
            vi: 'Vào ngày sinh nhật, tôi đã tặng bố cà vạt.'
          },
          ja: '{誕|たん}{生|じょう}{日|び}に {父|ちち}に ネクタイを あげました。'
        }
      ]
    },
    {
      pattern: 'N1 に / から N2 を もらいます',
      items: [
        {
          prompt: {
            en: 'I received flowers from Yamada-san. (use に)',
            vi: 'Tôi đã nhận hoa từ anh/chị Yamada. (dùng に)'
          },
          ja: '{山|やま}{田|だ}さんに {花|はな}を もらいました。'
        },
        {
          prompt: {
            en: 'I borrowed a book from Lin. (use に)',
            vi: 'Tôi đã mượn sách của Lin. (dùng に)'
          },
          ja: 'リンさんに {本|ほん}を {借|か}りました。'
        },
        {
          prompt: {
            en: 'I learn Japanese from my teacher. (use に)',
            vi: 'Tôi học tiếng Nhật với thầy/cô. (dùng に)'
          },
          ja: '{先|せん}{生|せい}に {日|に}{本|ほん}{語|ご}を {習|なら}います。'
        },
        {
          prompt: { en: 'I borrowed money from the bank.', vi: 'Tôi đã vay tiền từ ngân hàng.' },
          ja: '{銀|ぎん}{行|こう}から お{金|かね}を {借|か}りました。'
        },
        {
          prompt: {
            en: "I received a New Year's card from Ken. (use から)",
            vi: 'Tôi đã nhận thiếp mừng năm mới từ Ken. (dùng から)'
          },
          ja: 'ケンさんから {年|ねん}{賀|が}{状|じょう}を もらいました。'
        }
      ]
    },
    {
      pattern: 'もう V ました',
      items: [
        {
          prompt: { en: 'I have already sent the package.', vi: 'Tôi đã gửi hành lý rồi.' },
          ja: 'もう {荷|に}{物|もつ}を {送|おく}りました。'
        },
        {
          prompt: { en: 'Have you bought the ticket yet?', vi: 'Bạn đã mua vé chưa?' },
          ja: 'もう {切|きっ}{符|ぷ}を {買|か}いましたか。'
        },
        {
          prompt: {
            en: 'Have you eaten dinner yet? ...Yes, I already ate. (use もう in the answer)',
            vi: 'Anh ăn tối chưa? ...Rồi, tôi ăn rồi. (câu đáp dùng もう)'
          },
          ja: 'もう {晩|ばん}ごはんを {食|た}べましたか。……はい、もう {食|た}べました。'
        },
        {
          prompt: {
            en: 'Have you done your homework yet? ...No, not yet.',
            vi: 'Làm bài tập chưa? ...Chưa.'
          },
          ja: 'もう {宿|しゅく}{題|だい}を しましたか。……いいえ、まだです。'
        },
        {
          prompt: {
            en: 'Have you sent the report yet? ...No, not yet. I am sending it now.',
            vi: 'Anh gửi báo cáo chưa? ...Chưa. Bây giờ tôi gửi.'
          },
          ja: 'もう レポートを {送|おく}りましたか。……いいえ、まだです。これから {送|おく}ります。'
        },
        {
          prompt: {
            en: 'I have already made a phone call. (use かけます)',
            vi: 'Tôi đã gọi điện rồi. (dùng かけます)'
          },
          ja: 'もう {電|でん}{話|わ}を かけました。'
        }
      ]
    },
    {
      pattern: 'N [は] / N [を]',
      items: [
        {
          prompt: { en: 'This spoon is lovely. (drop は)', vi: 'Cái thìa này đẹp nhỉ. (lược は)' },
          ja: 'この スプーン、すてきですね。'
        },
        {
          prompt: { en: 'Would you like some tea? (drop は)', vi: 'Bạn dùng trà nhé? (lược は)' },
          ja: 'お{茶|ちゃ}、いかがですか。'
        },
        {
          prompt: {
            en: "This eraser is Ken's. (drop は)",
            vi: 'Cục tẩy này là của Ken. (lược は)'
          },
          ja: 'この {消|け}しゴム、ケンさんのです。'
        },
        {
          prompt: { en: 'This tape is good. (drop は)', vi: 'Băng dính này tốt nhỉ. (lược は)' },
          ja: 'この セロテープ、いいですね。'
        },
        {
          prompt: {
            en: 'How much is this mobile phone? (use ケータイ, drop は)',
            vi: 'Cái điện thoại di động này bao nhiêu tiền? (dùng ケータイ, lược は)'
          },
          ja: 'この ケータイ、いくらですか。'
        },
        {
          prompt: { en: 'Will you have coffee? (drop を)', vi: 'Bạn uống cà phê không? (lược を)' },
          ja: 'コーヒー、{飲|の}みますか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'How lovely. / That is nice.', vi: 'Hay nhỉ. / Đẹp nhỉ.' },
      ja: 'すてきですね。'
    },
    {
      prompt: {
        en: 'Welcome. (greeting a visitor to your home)',
        vi: 'Chào mừng anh/chị đến chơi.'
      },
      ja: 'いらっしゃい。'
    },
    {
      prompt: { en: 'Please come in.', vi: 'Mời anh/chị vào.' },
      ja: 'どうぞ お{上|あ}がり ください。'
    },
    {
      prompt: {
        en: "Excuse me. (said when entering someone else's home)",
        vi: 'Tôi xin phép vào ạ. (khi bước vào nhà người khác)'
      },
      ja: '{失|しつ}{礼|れい}します。'
    },
    {
      prompt: {
        en: 'Would you like some? (only the part after the name of the food or drink)',
        vi: 'Anh/Chị dùng ~ nhé? (chỉ viết phần sau tên món)'
      },
      ja: 'いかがですか。'
    },
    {
      prompt: {
        en: 'I will start the meal. (said before eating or drinking)',
        vi: 'Tôi xin phép dùng ạ. (nói trước khi ăn hoặc uống)'
      },
      ja: 'いただきます。'
    },
    {
      prompt: {
        en: 'Thank you for the meal. (said after eating)',
        vi: 'Cảm ơn vì bữa ăn ngon. (nói sau khi ăn xong)'
      },
      ja: 'ごちそうさまでした。'
    }
  ]
};
