import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson7SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N で V',
      items: [
        {
          prompt: { vi: 'Người Nhật ăn cơm bằng đũa.' },
          ja: '{日|に}{本|ほん}{人|じん}は はしで ごはんを {食|た}べます。'
        },
        {
          prompt: { vi: 'Tôi viết email bằng tiếng Nhật.' },
          ja: '{日|に}{本|ほん}{語|ご}で メールを {書|か}きます。'
        },
        {
          prompt: { vi: 'Tôi cắt giấy bằng kéo.' },
          ja: 'はさみで {紙|かみ}を {切|き}ります。'
        },
        {
          prompt: { vi: 'Tôi chụp ảnh bằng điện thoại.' },
          ja: 'ケータイで {写|しゃ}{真|しん}を {撮|と}ります。'
        },
        {
          prompt: { vi: 'Tôi cắt thịt bằng dao.' },
          ja: 'ナイフで {肉|にく}を {切|き}ります。'
        },
        {
          prompt: { vi: 'Tôi viết email bằng máy tính.' },
          ja: 'パソコンで メールを {書|か}きます。'
        }
      ]
    },
    {
      pattern: 'N は 〜{語|ご} で {何|なん} ですか',

      items: [
        {
          prompt: { vi: '"Arigatou" tiếng Anh nói thế nào?' },
          ja: '「ありがとう」は {英|えい}{語|ご}で {何|なん}ですか。'
        },
        {
          prompt: { vi: '"Sayounara" tiếng Anh nói thế nào? ..."Goodbye".' },
          ja: '「さようなら」は {英|えい}{語|ご}で {何|なん}ですか。……「Goodbye」です。'
        },
        {
          prompt: { vi: 'Cái này tiếng Nhật gọi là gì? ..."Hasami" (cái kéo).' },
          ja: 'これは {日|に}{本|ほん}{語|ご}で {何|なん}ですか。……「はさみ」です。'
        },
        {
          prompt: { vi: '"Thank you" tiếng Nhật nói thế nào? ..."Arigatou".' },
          ja: '「Thank you」は {日|に}{本|ほん}{語|ご}で {何|なん}ですか。……「ありがとう」です。'
        },
        {
          prompt: { vi: '"Hand" tiếng Nhật nói thế nào?' },
          ja: '「hand」は {日|に}{本|ほん}{語|ご}で {何|なん}ですか。'
        }
      ]
    },
    {
      pattern: 'N1 に N2 を あげます',
      items: [
        {
          prompt: { vi: 'Tôi đã tặng hoa cho anh/chị Yamada.' },
          ja: '{山|やま}{田|だ}さんに {花|はな}を あげました。'
        },
        {
          prompt: { vi: 'Tôi đã cho Lin mượn sách.' },
          ja: 'リンさんに {本|ほん}を {貸|か}しました。'
        },
        {
          prompt: { vi: 'Tôi dạy tiếng Anh cho Ken.' },
          ja: 'ケンさんに {英|えい}{語|ご}を {教|おし}えます。'
        },
        {
          prompt: { vi: 'Tôi đã tặng mẹ một chiếc áo sơ mi.' },
          ja: '{母|はは}に シャツを あげました。'
        },
        {
          prompt: { vi: 'Vào ngày sinh nhật, tôi đã tặng bố cà vạt.' },
          ja: '{誕|たん}{生|じょう}{日|び}に {父|ちち}に ネクタイを あげました。'
        }
      ]
    },
    {
      pattern: 'N1 に / から N2 を もらいます',
      items: [
        {
          prompt: { vi: 'Tôi đã nhận hoa từ anh/chị Yamada. (dùng に)' },
          ja: '{山|やま}{田|だ}さんに {花|はな}を もらいました。'
        },
        {
          prompt: { vi: 'Tôi đã mượn sách của Lin. (dùng に)' },
          ja: 'リンさんに {本|ほん}を {借|か}りました。'
        },
        {
          prompt: { vi: 'Tôi học tiếng Nhật với thầy/cô. (dùng に)' },
          ja: '{先|せん}{生|せい}に {日|に}{本|ほん}{語|ご}を {習|なら}います。'
        },
        {
          prompt: { vi: 'Tôi đã vay tiền từ ngân hàng.' },
          ja: '{銀|ぎん}{行|こう}から お{金|かね}を {借|か}りました。'
        },
        {
          prompt: { vi: 'Tôi đã nhận thiếp mừng năm mới từ Ken. (dùng から)' },
          ja: 'ケンさんから {年|ねん}{賀|が}{状|じょう}を もらいました。'
        }
      ]
    },
    {
      pattern: 'もう V ました',
      items: [
        {
          prompt: { vi: 'Tôi đã gửi hành lý rồi.' },
          ja: 'もう {荷|に}{物|もつ}を {送|おく}りました。'
        },
        {
          prompt: { vi: 'Bạn đã mua vé chưa?' },
          ja: 'もう {切|きっ}{符|ぷ}を {買|か}いましたか。'
        },
        {
          prompt: { vi: 'Anh ăn tối chưa? ...Rồi, tôi ăn rồi. (câu đáp dùng もう)' },
          ja: 'もう {晩|ばん}ごはんを {食|た}べましたか。……はい、もう {食|た}べました。'
        },
        {
          prompt: { vi: 'Làm bài tập chưa? ...Chưa.' },
          ja: 'もう {宿|しゅく}{題|だい}を しましたか。……いいえ、まだです。'
        },
        {
          prompt: { vi: 'Anh gửi báo cáo chưa? ...Chưa. Bây giờ tôi gửi.' },
          ja: 'もう レポートを {送|おく}りましたか。……いいえ、まだです。これから {送|おく}ります。'
        },
        {
          prompt: { vi: 'Tôi đã gọi điện rồi. (dùng かけます)' },
          ja: 'もう {電|でん}{話|わ}を かけました。'
        }
      ]
    },
    {
      pattern: 'N [は] / N [を]',
      items: [
        {
          prompt: { vi: 'Cái thìa này đẹp nhỉ. (lược は)' },
          ja: 'この スプーン、すてきですね。'
        },
        {
          prompt: { vi: 'Bạn dùng trà nhé? (lược は)' },
          ja: 'お{茶|ちゃ}、いかがですか。'
        },
        {
          prompt: { vi: 'Cục tẩy này là của Ken. (lược は)' },
          ja: 'この {消|け}しゴム、ケンさんのです。'
        },
        {
          prompt: { vi: 'Băng dính này tốt nhỉ. (lược は)' },
          ja: 'この セロテープ、いいですね。'
        },
        {
          prompt: { vi: 'Cái điện thoại di động này bao nhiêu tiền? (dùng ケータイ, lược は)' },
          ja: 'この ケータイ、いくらですか。'
        },
        {
          prompt: { vi: 'Bạn uống cà phê không? (lược を)' },
          ja: 'コーヒー、{飲|の}みますか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Hay nhỉ. / Đẹp nhỉ.' },
      ja: 'すてきですね。'
    },
    {
      prompt: { vi: 'Chào mừng anh/chị đến chơi.' },
      ja: 'いらっしゃい。'
    },
    {
      prompt: { vi: 'Mời anh/chị vào.' },
      ja: 'どうぞ お{上|あ}がり ください。'
    },
    {
      prompt: { vi: 'Tôi xin phép vào ạ. (khi bước vào nhà người khác)' },
      ja: '{失|しつ}{礼|れい}します。'
    },
    {
      prompt: { vi: 'Anh/Chị dùng ~ nhé? (chỉ viết phần sau tên món)' },
      ja: 'いかがですか。'
    },
    {
      prompt: { vi: 'Tôi xin phép dùng ạ. (nói trước khi ăn hoặc uống)' },
      ja: 'いただきます。'
    },
    {
      prompt: { vi: 'Cảm ơn vì bữa ăn ngon. (nói sau khi ăn xong)' },
      ja: 'ごちそうさまでした。'
    }
  ]
};
