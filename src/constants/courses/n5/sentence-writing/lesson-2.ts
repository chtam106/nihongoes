import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson2SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'これ / それ / あれ は N です',
      items: [
        {
          prompt: { en: 'This is a book.', vi: 'Đây là quyển sách.' },
          ja: 'これは {本|ほん}です。'
        },
        {
          prompt: { en: 'That is a dictionary.', vi: 'Đó là từ điển.' },
          ja: 'それは {辞|じ}{書|しょ}です。'
        },
        {
          prompt: { en: 'That over there is a magazine.', vi: 'Cái kia là tạp chí.' },
          ja: 'あれは {雑|ざっ}{誌|し}です。'
        },
        {
          prompt: { en: 'This is a notebook.', vi: 'Đây là vở.' },
          ja: 'これは ノートです。'
        },
        {
          prompt: { en: 'That is a TV.', vi: 'Đó là tivi.' },
          ja: 'それは テレビです。'
        },
        {
          prompt: { en: 'That over there is a car. (use 車)', vi: 'Cái kia là xe hơi. (dùng 車)' },
          ja: 'あれは {車|くるま}です。'
        }
      ]
    },
    {
      pattern: 'この / その / あの N',
      items: [
        {
          prompt: { en: 'This newspaper is mine.', vi: 'Tờ báo này là của tôi.' },
          ja: 'この {新|しん}{聞|ぶん}は {私|わたし}のです。'
        },
        {
          prompt: { en: "That bag is Alex's.", vi: 'Cái cặp đó là của anh Alex.' },
          ja: 'その かばんは アレックスさんのです。'
        },
        {
          prompt: { en: "That umbrella over there is Maria's.", vi: 'Cái ô kia là của chị Maria.' },
          ja: 'あの {傘|かさ}は マリアさんのです。'
        },
        {
          prompt: { en: "This pencil is Yuki's.", vi: 'Cây bút chì này là của bé Yuki.' },
          ja: 'この {鉛|えん}{筆|ぴつ}は ゆきちゃんのです。'
        },
        {
          prompt: { en: 'That watch is a souvenir.', vi: 'Chiếc đồng hồ đó là quà.' },
          ja: 'その {時|と}{計|けい}は お{土|み}{産|やげ}です。'
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      items: [
        {
          prompt: {
            en: 'This is a Japanese-language dictionary.',
            vi: 'Đây là từ điển tiếng Nhật.'
          },
          ja: 'これは {日|に}{本|ほん}{語|ご}の {辞|じ}{書|しょ}です。'
        },
        {
          prompt: { en: 'That is an English-language newspaper.', vi: 'Đó là báo tiếng Anh.' },
          ja: 'それは {英|えい}{語|ご}の {新|しん}{聞|ぶん}です。'
        },
        {
          prompt: { en: "This is Alex's business card.", vi: 'Đây là danh thiếp của anh Alex.' },
          ja: 'これは アレックスさんの {名|めい}{刺|し}です。'
        },
        {
          prompt: {
            en: 'That over there is a Japanese car. (use 車)',
            vi: 'Cái kia là xe hơi Nhật. (dùng 車)'
          },
          ja: 'あれは {日|に}{本|ほん}の {車|くるま}です。'
        },
        {
          prompt: { en: "This is Yuki's pocket notebook.", vi: 'Đây là sổ tay của bé Yuki.' },
          ja: 'これは ゆきちゃんの {手|て}{帳|ちょう}です。'
        }
      ]
    },
    {
      pattern: 'N は {何|なん} ですか',

      items: [
        {
          prompt: { en: 'What kind of book is this?', vi: 'Đây là sách gì?' },
          ja: 'これは {何|なん}の {本|ほん}ですか。'
        },
        {
          prompt: { en: 'What is that key for?', vi: 'Chìa khóa đó là chìa khóa gì?' },
          ja: 'その {鍵|かぎ}は {何|なん}の {鍵|かぎ}ですか。'
        },
        {
          prompt: { en: 'What is that over there?', vi: 'Cái kia là gì?' },
          ja: 'あれは {何|なん}ですか。'
        },
        {
          prompt: { en: 'What is this card?', vi: 'Thẻ này là gì?' },
          ja: 'この カードは {何|なん}ですか。'
        },
        {
          prompt: {
            en: 'What is that? ...It is Japanese chocolate.',
            vi: 'Đó là cái gì vậy? ...Là sô-cô-la Nhật.'
          },
          ja: 'それは {何|なん}ですか。……{日|に}{本|ほん}の チョコレートです。'
        }
      ]
    },
    {
      pattern: 'はい、そうです / いいえ、{違|ちが}います',

      items: [
        {
          prompt: { en: 'Is that a camera?', vi: 'Đó là máy ảnh phải không?' },
          ja: 'それは カメラですか。'
        },
        {
          prompt: {
            en: 'Is this your umbrella? ...Yes, it is.',
            vi: 'Đây là ô của anh à? ...Vâng, đúng vậy.'
          },
          ja: 'これは あなたの {傘|かさ}ですか。……はい、そうです。'
        },
        {
          prompt: { en: 'Is this a radio?', vi: 'Đây là radio phải không?' },
          ja: 'これは ラジオですか。'
        },
        {
          prompt: {
            en: "Is that Mr. Tanaka's bag? ...No, it is not.",
            vi: 'Đó là cặp của anh Tanaka à? ...Không, không phải.'
          },
          ja: 'それは {田|た}{中|なか}さんの かばんですか。……いいえ、{違|ちが}います。'
        },
        {
          prompt: {
            en: 'Is that a CD? ...No, it is a tape.',
            vi: 'Đó là đĩa CD à? ...Không, là băng cát-xét.'
          },
          ja: 'それは CDですか。……いいえ、テープです。'
        }
      ]
    },
    {
      pattern: '～か、～か',
      items: [
        {
          prompt: {
            en: 'Is this a ballpoint pen or a mechanical pencil?',
            vi: 'Đây là bút bi hay bút chì bấm?'
          },
          ja: 'これは ボールペンですか、シャープペンシルですか。'
        },
        {
          prompt: {
            en: 'Is that a Japanese-language book or an English-language book? ...It is an English-language book.',
            vi: 'Đó là sách tiếng Nhật hay sách tiếng Anh? ...Sách tiếng Anh.'
          },
          ja: 'それは {日|に}{本|ほん}{語|ご}の {本|ほん}ですか、{英|えい}{語|ご}の {本|ほん}ですか。……{英|えい}{語|ご}の {本|ほん}です。'
        },
        {
          prompt: { en: 'Is that a chair or a desk?', vi: 'Đó là ghế hay bàn?' },
          ja: 'それは {椅|い}{子|す}ですか、{机|つくえ}ですか。'
        },
        {
          prompt: {
            en: 'Is this "a" or "o"? ...It is "o".',
            vi: 'Đây là chữ "a" hay chữ "o"? ...Chữ "o".'
          },
          ja: 'これは「あ」ですか、「お」ですか。……「お」です。'
        },
        {
          prompt: {
            en: 'Is that over there a tape recorder or a computer?',
            vi: 'Cái kia là máy ghi âm hay máy tính?'
          },
          ja: 'あれは テープレコーダーですか、コンピューターですか。'
        }
      ]
    },
    {
      pattern: 'お～',
      items: [
        {
          prompt: { en: 'This is a souvenir.', vi: 'Đây là quà.' },
          ja: 'これは お{土|み}{産|やげ}です。'
        },
        {
          prompt: { en: 'This chocolate is a souvenir.', vi: 'Sô-cô-la này là quà.' },
          ja: 'この チョコレートは お{土|み}{産|やげ}です。'
        },
        {
          prompt: {
            en: 'This is a souvenir. Here you are.',
            vi: 'Đây là quà. Mời anh.'
          },
          ja: 'これは お{土|み}{産|やげ}です。どうぞ。'
        },
        {
          prompt: {
            en: 'What is your name?',
            vi: 'Tên của bạn là gì?'
          },
          ja: 'お{名|な}{前|まえ}は {何|なん}ですか。'
        },
        {
          prompt: { en: 'Is that a souvenir?', vi: 'Đó là quà phải không?' },
          ja: 'それは お{土|み}{産|やげ}ですか。'
        }
      ]
    },
    {
      pattern: 'そうですか',
      items: [
        {
          prompt: {
            en: 'That person is a Japanese-language teacher. (use 先生) ...Oh, I see.',
            vi: 'Người kia là giáo viên tiếng Nhật. (dùng 先生) ...Thế à.'
          },
          ja: 'あの {人|ひと}は {日|に}{本|ほん}{語|ご}の {先|せん}{生|せい}です。……そうですか。'
        },
        {
          prompt: {
            en: 'This bag is mine. ...Oh, I see.',
            vi: 'Cái cặp này là của tôi. ...Thế à.'
          },
          ja: 'この かばんは {私|わたし}のです。……そうですか。'
        },
        {
          prompt: {
            en: 'This is a Japanese-language dictionary. ...Oh, I see.',
            vi: 'Đây là từ điển tiếng Nhật. ...Thế à.'
          },
          ja: 'これは {日|に}{本|ほん}{語|ご}の {辞|じ}{書|しょ}です。……そうですか。'
        },
        {
          prompt: {
            en: 'Mr. Yamada is a bank employee. ...Oh, I see.',
            vi: 'Anh Yamada là nhân viên ngân hàng. ...Thế à.'
          },
          ja: '{山|やま}{田|だ}さんは {銀|ぎん}{行|こう}{員|いん}です。……そうですか。'
        },
        {
          prompt: {
            en: "This is Alex's key. ...I see. Thank you.",
            vi: 'Đây là chìa khóa của anh Alex. ...Thế à. Cảm ơn anh.'
          },
          ja: 'これは アレックスさんの {鍵|かぎ}です。……そうですか。ありがとう ございます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'Um, excuse me.', vi: 'À, xin lỗi.' },
      ja: 'あのう、すみません。'
    },
    {
      prompt: { en: 'What is this?', vi: 'Cái này là gì?' },
      ja: 'これは{何|なん}ですか。'
    },
    {
      prompt: { en: 'I see.', vi: 'Vậy à. / Ra vậy.' },
      ja: 'そうですか。'
    },
    {
      prompt: { en: 'Thank you very much.', vi: 'Cảm ơn rất nhiều.' },
      ja: 'どうも ありがとうございます。'
    },
    {
      prompt: { en: 'Here you are. / Please.', vi: 'Mời bạn. / Xin mời.' },
      ja: 'どうぞ。'
    },
    {
      prompt: { en: 'Huh? (surprised, did not expect it)', vi: 'Hả? (nghe điều không ngờ)' },
      ja: 'えっ。'
    },
    {
      prompt: { en: 'Oh! (just realized something)', vi: 'Ồ! (vừa nhận ra điều gì)' },
      ja: 'あ。'
    },
    {
      prompt: {
        en: 'I look forward to your help from now on.',
        vi: 'Từ nay mong được anh/chị giúp đỡ.'
      },
      ja: 'これから お{世|せ}{話|わ}に なります。'
    },
    {
      prompt: {
        en: 'I am the one who looks forward to your help. (reply to どうぞよろしくおねがいします)',
        vi: 'Chính tôi mới mong được anh/chị giúp đỡ. (đáp lại どうぞよろしくおねがいします)'
      },
      ja: 'こちらこそ どうぞ よろしく おねがいします。'
    }
  ]
};
