import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson2SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'これ / それ / あれ は N です',
      items: [
        {
          prompt: { vi: 'Đây là quyển sách.' },
          ja: 'これは{本|ほん}です。'
        },
        {
          prompt: { vi: 'Đó là từ điển.' },
          ja: 'それは{辞|じ}{書|しょ}です。'
        },
        {
          prompt: { vi: 'Cái kia là tạp chí.' },
          ja: 'あれは{雑|ざっ}{誌|し}です。'
        },
        {
          prompt: { vi: 'Đây là vở.' },
          ja: 'これはノートです。'
        },
        {
          prompt: { vi: 'Đó là tivi.' },
          ja: 'それはテレビです。'
        },
        {
          prompt: { vi: 'Cái kia là xe hơi. (dùng 車)' },
          ja: 'あれは{車|くるま}です。'
        }
      ]
    },
    {
      pattern: 'この / その / あの N',
      items: [
        {
          prompt: { vi: 'Tờ báo này là của tôi.' },
          ja: 'この{新|しん}{聞|ぶん}は{私|わたし}のです。'
        },
        {
          prompt: { vi: 'Cái cặp đó là của anh Alex.' },
          ja: 'そのかばんはアレックスさんのです。'
        },
        {
          prompt: { vi: 'Cái ô kia là của chị Maria.' },
          ja: 'あの{傘|かさ}はマリアさんのです。'
        },
        {
          prompt: { vi: 'Cây bút chì này là của bé Yuki.' },
          ja: 'この{鉛|えん}{筆|ぴつ}はゆきちゃんのです。'
        },
        {
          prompt: { vi: 'Chiếc đồng hồ đó là quà.' },
          ja: 'その{時|と}{計|けい}はお{土|み}{産|やげ}です。'
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      items: [
        {
          prompt: { vi: 'Đây là từ điển tiếng Nhật.' },
          ja: 'これは{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}です。'
        },
        {
          prompt: { vi: 'Đó là báo tiếng Anh.' },
          ja: 'それは{英|えい}{語|ご}の{新|しん}{聞|ぶん}です。'
        },
        {
          prompt: { vi: 'Đây là danh thiếp của anh Alex.' },
          ja: 'これはアレックスさんの{名|めい}{刺|し}です。'
        },
        {
          prompt: { vi: 'Cái kia là xe hơi Nhật. (dùng 車)' },
          ja: 'あれは{日|に}{本|ほん}の{車|くるま}です。'
        },
        {
          prompt: { vi: 'Đây là sổ tay của bé Yuki.' },
          ja: 'これはゆきちゃんの{手|て}{帳|ちょう}です。'
        }
      ]
    },
    {
      pattern: 'N は {何|なん} ですか',

      items: [
        {
          prompt: { vi: 'Đây là sách gì?' },
          ja: 'これは{何|なん}の{本|ほん}ですか？'
        },
        {
          prompt: { vi: 'Chìa khóa đó là chìa khóa gì?' },
          ja: 'その{鍵|かぎ}は{何|なん}の{鍵|かぎ}ですか？'
        },
        {
          prompt: { vi: 'Cái kia là gì?' },
          ja: 'あれは{何|なん}ですか？'
        },
        {
          prompt: { vi: 'Thẻ này là gì?' },
          ja: 'このカードは{何|なん}ですか？'
        },
        {
          prompt: { vi: 'Đó là cái gì vậy? ...Là sô cô la Nhật.' },
          ja: 'それは{何|なん}ですか？……{日|に}{本|ほん}のチョコレートです。'
        }
      ]
    },
    {
      pattern: 'はい、そうです / いいえ、{違|ちが}います',

      items: [
        {
          prompt: { vi: 'Đó là máy ảnh phải không? ...Vâng, đúng vậy.' },
          ja: 'それはカメラですか？……はい、そうです。'
        },
        {
          prompt: { vi: 'Đây là ô của chị Lin à? ...Vâng, đúng vậy.' },
          ja: 'これはリンさんの{傘|かさ}ですか？……はい、そうです。'
        },
        {
          prompt: { vi: 'Đây là radio phải không? ...Không, không phải.' },
          ja: 'これはラジオですか？……いいえ、{違|ちが}います。'
        },
        {
          prompt: { vi: 'Đó là cặp của anh Tanaka à? ...Không, không phải.' },
          ja: 'それは{田|た}{中|なか}さんのかばんですか？……いいえ、{違|ちが}います。'
        },
        {
          prompt: { vi: 'Đó là đĩa CD à? ...Không, là băng cassette.' },
          ja: 'それは{CD|シーディー}ですか？……いいえ、テープです。'
        }
      ]
    },
    {
      pattern: '～か、～か',
      items: [
        {
          prompt: { vi: 'Đây là bút bi hay bút chì bấm?' },
          ja: 'これはボールペンですか、シャープペンシルですか？'
        },
        {
          prompt: { vi: 'Đó là sách tiếng Nhật hay sách tiếng Anh? ...Sách tiếng Anh.' },
          ja: 'それは{日|に}{本|ほん}{語|ご}の{本|ほん}ですか、{英|えい}{語|ご}の{本|ほん}ですか？……{英|えい}{語|ご}の{本|ほん}です。'
        },
        {
          prompt: { vi: 'Đó là ghế hay bàn?' },
          ja: 'それは{椅|い}{子|す}ですか、{机|つくえ}ですか？'
        },
        {
          prompt: { vi: 'Đây là chữ "a" hay chữ "o"? ...Chữ "o".' },
          ja: 'これは「あ」ですか、「お」ですか？……「お」です。'
        },
        {
          prompt: { vi: 'Cái kia là máy ghi âm hay máy tính?' },
          ja: 'あれはテープレコーダーですか、コンピューターですか？'
        }
      ]
    },
    {
      pattern: 'お～',
      items: [
        {
          prompt: { vi: 'Đây là quà.' },
          ja: 'これはお{土|み}{産|やげ}です。'
        },
        {
          prompt: { vi: 'Sô cô la này là quà.' },
          ja: 'このチョコレートはお{土|み}{産|やげ}です。'
        },
        {
          prompt: { vi: 'Đây là quà. Anh nhận nhé. (dùng どうぞ)' },
          ja: 'これはお{土|み}{産|やげ}です。どうぞ。'
        },
        {
          prompt: { vi: 'Bạn tên là gì?' },
          ja: 'お{名|な}{前|まえ}は{何|なん}ですか？'
        },
        {
          prompt: { vi: 'Đó là quà phải không?' },
          ja: 'それはお{土|み}{産|やげ}ですか？'
        }
      ]
    },
    {
      pattern: 'そうですか',
      items: [
        {
          prompt: { vi: 'Người kia là giáo viên tiếng Nhật. (dùng 先生) ...Vậy à.' },
          ja: 'あの{人|ひと}は{日|に}{本|ほん}{語|ご}の{先|せん}{生|せい}です。……そうですか。'
        },
        {
          prompt: { vi: 'Cái cặp này là của tôi. ...Vậy à.' },
          ja: 'このかばんは{私|わたし}のです。……そうですか。'
        },
        {
          prompt: { vi: 'Đây là từ điển tiếng Nhật. ...Vậy à.' },
          ja: 'これは{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}です。……そうですか。'
        },
        {
          prompt: { vi: 'Anh Wang là bác sĩ. ...Vậy à.' },
          ja: 'ワンさんは{医|い}{者|しゃ}です。……そうですか。'
        },
        {
          prompt: { vi: 'Đây là chìa khóa của anh Alex. ...Vậy à.' },
          ja: 'これはアレックスさんの{鍵|かぎ}です。……そうですか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'À, xin lỗi... (mở lời để hỏi hoặc nhờ)' },
      ja: 'あのう、すみません。'
    },
    {
      prompt: { vi: 'Cái này là gì?' },
      ja: 'これは{何|なん}ですか？'
    },
    {
      prompt: { vi: 'Vậy à. / Ra vậy.' },
      ja: 'そうですか。'
    },
    {
      prompt: { vi: 'Cảm ơn rất nhiều.' },
      ja: 'どうもありがとうございます。'
    },
    {
      prompt: { vi: 'Mời bạn. / Xin mời.' },
      ja: 'どうぞ。'
    },
    {
      prompt: { vi: 'Hả? (khi nghe điều bất ngờ)' },
      ja: 'えっ。'
    },
    {
      prompt: { vi: 'Ồ! (vừa nhận ra điều gì)' },
      ja: 'あ。'
    },
    {
      prompt: { vi: 'Từ nay mong được anh/chị giúp đỡ.' },
      ja: 'これからお{世|せ}{話|わ}になります。'
    },
    {
      prompt: {
        vi: 'Tôi cũng rất mong được anh/chị giúp đỡ. (đáp lại どうぞよろしくおねがいします)'
      },
      ja: 'こちらこそ、どうぞよろしくお{願|ねが}いします。'
    }
  ]
};
