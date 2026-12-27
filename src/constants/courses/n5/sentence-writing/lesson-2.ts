import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson2SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'これ / それ / あれ は N です',
      items: [
        {
          prompt: {
            vi: 'Đây là quyển sách.',
            en: 'This is a book.'
          },
          ja: 'これは{本|ほん}です。'
        },
        {
          prompt: {
            vi: 'Đó là từ điển.',
            en: 'That is a dictionary. (near the listener)'
          },
          ja: 'それは{辞|じ}{書|しょ}です。'
        },
        {
          prompt: {
            vi: 'Cái kia là tạp chí.',
            en: 'That over there is a magazine.'
          },
          ja: 'あれは{雑|ざっ}{誌|し}です。'
        },
        {
          prompt: {
            vi: 'Đây là vở.',
            en: 'This is a notebook. (for class notes)'
          },
          ja: 'これはノートです。'
        },
        {
          prompt: {
            vi: 'Đó là tivi.',
            en: 'That is a TV. (near the listener)'
          },
          ja: 'それはテレビです。'
        },
        {
          prompt: {
            vi: 'Cái kia là xe hơi. (dùng 車)',
            en: 'That over there is a car. (use 車)'
          },
          ja: 'あれは{車|くるま}です。'
        }
      ]
    },
    {
      pattern: 'この / その / あの N',
      items: [
        {
          prompt: {
            vi: 'Tờ báo này là của tôi.',
            en: 'This newspaper is mine.'
          },
          ja: 'この{新|しん}{聞|ぶん}は{私|わたし}のです。'
        },
        {
          prompt: {
            vi: 'Cái cặp đó là của anh Alex.',
            en: "That bag is Alex's. (near the listener)"
          },
          ja: 'そのかばんはアレックスさんのです。'
        },
        {
          prompt: {
            vi: 'Cái ô kia là của chị Maria.',
            en: "That umbrella over there is Maria's."
          },
          ja: 'あの{傘|かさ}はマリアさんのです。'
        },
        {
          prompt: {
            vi: 'Cây bút chì này là của bé Yuki.',
            en: "This pencil is Yuki's. (a little girl, use ちゃん)"
          },
          ja: 'この{鉛|えん}{筆|ぴつ}はゆきちゃんのです。'
        },
        {
          prompt: {
            vi: 'Chiếc đồng hồ đó là quà.',
            en: 'That watch is a souvenir. (near the listener)'
          },
          ja: 'その{時|と}{計|けい}はお{土|み}{産|やげ}です。'
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      items: [
        {
          prompt: {
            vi: 'Đây là từ điển tiếng Nhật.',
            en: 'This is a Japanese language dictionary.'
          },
          ja: 'これは{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}です。'
        },
        {
          prompt: {
            vi: 'Đó là báo tiếng Anh.',
            en: 'That is an English language newspaper. (near the listener)'
          },
          ja: 'それは{英|えい}{語|ご}の{新|しん}{聞|ぶん}です。'
        },
        {
          prompt: {
            vi: 'Đây là danh thiếp của anh Alex.',
            en: "This is Alex's business card."
          },
          ja: 'これはアレックスさんの{名|めい}{刺|し}です。'
        },
        {
          prompt: {
            vi: 'Cái kia là xe hơi Nhật. (dùng 車)',
            en: 'That over there is a Japanese car. (use 車)'
          },
          ja: 'あれは{日|に}{本|ほん}の{車|くるま}です。'
        },
        {
          prompt: {
            vi: 'Đây là sổ tay của bé Yuki.',
            en: "This is Yuki's pocket notebook. (a little girl, use ちゃん)"
          },
          ja: 'これはゆきちゃんの{手|て}{帳|ちょう}です。'
        }
      ]
    },
    {
      pattern: 'N は {何|なん} ですか',

      items: [
        {
          prompt: {
            vi: 'Đây là sách gì?',
            en: 'What kind of book is this?'
          },
          ja: 'これは{何|なん}の{本|ほん}ですか？'
        },
        {
          prompt: {
            vi: 'Chìa khóa đó là chìa khóa gì?',
            en: 'What is that key for? (near the listener, use 何の鍵)'
          },
          ja: 'その{鍵|かぎ}は{何|なん}の{鍵|かぎ}ですか？'
        },
        {
          prompt: {
            vi: 'Cái kia là gì?',
            en: 'What is that over there?'
          },
          ja: 'あれは{何|なん}ですか？'
        },
        {
          prompt: {
            vi: 'Món quà này là gì?',
            en: 'What is this souvenir?'
          },
          ja: 'このお{土|み}{産|やげ}は{何|なん}ですか？'
        },
        {
          prompt: {
            vi: 'Cái đó là gì? ...Là sô cô la Nhật.',
            en: 'What is that? (near the listener) ...It is Japanese chocolate.'
          },
          ja: 'それは{何|なん}ですか？……{日|に}{本|ほん}のチョコレートです。'
        }
      ]
    },
    {
      pattern: 'はい、そうです / いいえ、{違|ちが}います',

      items: [
        {
          prompt: {
            vi: 'Đó là máy ảnh phải không? ...Vâng, đúng vậy.',
            en: "Is that a camera? (near the listener) ...Yes, that's right."
          },
          ja: 'それはカメラですか？……はい、そうです。'
        },
        {
          prompt: {
            vi: 'Đây là ô của chị Lin à? ...Vâng, đúng vậy.',
            en: "Is this Ms. Lin's umbrella? ...Yes, that's right."
          },
          ja: 'これはリンさんの{傘|かさ}ですか？……はい、そうです。'
        },
        {
          prompt: {
            vi: 'Đây là radio phải không? ...Không, không phải.',
            en: "Is this a radio? ...No, that's not right."
          },
          ja: 'これはラジオですか？……いいえ、{違|ちが}います。'
        },
        {
          prompt: {
            vi: 'Đó là cặp của anh Tanaka à? ...Không, không phải.',
            en: "Is that Mr. Tanaka's bag? (near the listener) ...No, that's not right."
          },
          ja: 'それは{田|た}{中|なか}さんのかばんですか？……いいえ、{違|ちが}います。'
        },
        {
          prompt: {
            vi: 'Đó là đĩa CD à? ...Không, là băng cassette.',
            en: 'Is that a CD? (near the listener) ...No, it is a cassette tape.'
          },
          ja: 'それは{CD|シーディー}ですか？……いいえ、テープです。'
        }
      ]
    },
    {
      pattern: '～か、～か',
      items: [
        {
          prompt: {
            vi: 'Đây là bút bi hay bút chì bấm?',
            en: 'Is this a ballpoint pen or a mechanical pencil?'
          },
          ja: 'これはボールペンですか、シャープペンシルですか？'
        },
        {
          prompt: {
            vi: 'Đó là sách tiếng Nhật hay sách tiếng Anh? ...Sách tiếng Anh.',
            en: 'Is that a Japanese language book or an English language book? (near the listener) ...It is an English language book.'
          },
          ja: 'それは{日|に}{本|ほん}{語|ご}の{本|ほん}ですか、{英|えい}{語|ご}の{本|ほん}ですか？……{英|えい}{語|ご}の{本|ほん}です。'
        },
        {
          prompt: {
            vi: 'Đó là ghế hay bàn?',
            en: 'Is that a chair or a desk? (near the listener)'
          },
          ja: 'それは{椅|い}{子|す}ですか、{机|つくえ}ですか？'
        },
        {
          prompt: {
            vi: 'Đây là chữ "a" hay chữ "o"? ...Chữ "o".',
            en: 'Is this the letter "a" or the letter "o"? ...It is "o". (write the letters in hiragana)'
          },
          ja: 'これは「あ」ですか、「お」ですか？……「お」です。'
        },
        {
          prompt: {
            vi: 'Cái kia là máy ghi âm hay máy tính?',
            en: 'Is that over there a tape recorder or a computer?'
          },
          ja: 'あれはテープレコーダーですか、コンピューターですか？'
        }
      ]
    },
    {
      pattern: 'お～',
      items: [
        {
          prompt: {
            vi: 'Đây là quà.',
            en: 'This is a souvenir.'
          },
          ja: 'これはお{土|み}{産|やげ}です。'
        },
        {
          prompt: {
            vi: 'Sô cô la này là quà.',
            en: 'This chocolate is a souvenir.'
          },
          ja: 'このチョコレートはお{土|み}{産|やげ}です。'
        },
        {
          prompt: {
            vi: 'Đây là quà. Anh/chị nhận nhé. (dùng どうぞ)',
            en: 'This is a souvenir. Please take it. (use どうぞ)'
          },
          ja: 'これはお{土|み}{産|やげ}です。どうぞ。'
        },
        {
          prompt: {
            vi: 'Bạn tên là gì?',
            en: 'What is your name?'
          },
          ja: 'お{名|な}{前|まえ}は{何|なん}ですか？'
        },
        {
          prompt: {
            vi: 'Đó là quà phải không?',
            en: 'Is that a souvenir? (near the listener)'
          },
          ja: 'それはお{土|み}{産|やげ}ですか？'
        }
      ]
    },
    {
      pattern: 'そうですか',
      items: [
        {
          prompt: {
            vi: 'Người kia là giáo viên tiếng Nhật. (dùng 先生) ...Vậy à.',
            en: 'That person is a Japanese language teacher. (use 先生) ...I see.'
          },
          ja: 'あの{人|ひと}は{日|に}{本|ほん}{語|ご}の{先|せん}{生|せい}です。……そうですか。'
        },
        {
          prompt: {
            vi: 'Cái cặp này là của tôi. ...Vậy à.',
            en: 'This bag is mine. ...I see.'
          },
          ja: 'このかばんは{私|わたし}のです。……そうですか。'
        },
        {
          prompt: {
            vi: 'Đây là từ điển tiếng Nhật. ...Vậy à.',
            en: 'This is a Japanese language dictionary. ...I see.'
          },
          ja: 'これは{日|に}{本|ほん}{語|ご}の{辞|じ}{書|しょ}です。……そうですか。'
        },
        {
          prompt: {
            vi: 'Anh Wang là bác sĩ. ...Vậy à.',
            en: 'Mr. Wang is a doctor. ...I see.'
          },
          ja: 'ワンさんは{医|い}{者|しゃ}です。……そうですか。'
        },
        {
          prompt: {
            vi: 'Đây là chìa khóa của anh Alex. ...Vậy à.',
            en: "This is Alex's key. ...I see."
          },
          ja: 'これはアレックスさんの{鍵|かぎ}です。……そうですか。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'À, xin lỗi... (mở lời để hỏi hoặc nhờ)',
        en: 'Um, excuse me... (before asking a question or a favor)'
      },
      ja: 'あのう、すみません。'
    },
    {
      prompt: {
        vi: 'Cái này là gì?',
        en: 'What is this?'
      },
      ja: 'これは{何|なん}ですか？'
    },
    {
      prompt: {
        vi: 'Vậy à. / Ra vậy.',
        en: 'I see. / Is that so.'
      },
      ja: 'そうですか。'
    },
    {
      prompt: {
        vi: 'Cảm ơn rất nhiều.',
        en: 'Thank you very much.'
      },
      ja: 'どうもありがとうございます。'
    },
    {
      prompt: {
        vi: 'Mời bạn. / Xin mời. (nói khi mời ai làm gì, đưa đồ cho ai, ...)',
        en: 'Here you are. / Please, go ahead. (when inviting someone to do something, handing something over, ...)'
      },
      ja: 'どうぞ。'
    },
    {
      prompt: {
        vi: 'Hả? (khi nghe điều bất ngờ)',
        en: 'Huh? / What? (when you hear something unexpected)'
      },
      ja: 'えっ。'
    },
    {
      prompt: {
        vi: 'À! / Ồ! (vừa nhận ra điều gì)',
        en: 'Ah! / Oh! (when you have just noticed something)'
      },
      ja: 'あ。'
    },
    {
      prompt: {
        vi: 'Từ nay mong được anh/chị giúp đỡ.',
        en: 'I look forward to your help from now on. (said when you have just moved in, started a job, ...)'
      },
      ja: 'これからお{世|せ}{話|わ}になります。'
    },
    {
      prompt: {
        vi: 'Tôi cũng rất mong được anh/chị giúp đỡ. (đáp lại どうぞよろしくおねがいします)',
        en: 'I look forward to your support too. (the reply to どうぞよろしくおねがいします)'
      },
      ja: 'こちらこそ、どうぞよろしくお{願|ねが}いします。'
    }
  ]
};
