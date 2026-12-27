import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson1SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N1 は N2 です',
      items: [
        {
          prompt: 'Tôi là sinh viên.',
          ja: '{私|わたし}は{学|がく}{生|せい}です。'
        },
        {
          prompt: 'Anh Alex là nhân viên công ty.',
          ja: 'アレックスさんは{会|かい}{社|しゃ}{員|いん}です。'
        },
        {
          prompt: 'Tôi là kỹ sư.',
          ja: '{私|わたし}はエンジニアです。'
        },
        {
          prompt: 'Anh Wang là bác sĩ.',
          ja: 'ワンさんは{医|い}{者|しゃ}です。'
        },
        {
          prompt: 'Chị Lin là nhà nghiên cứu.',
          ja: 'リンさんは{研|けん}{究|きゅう}{者|しゃ}です。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 じゃありません',
      items: [
        {
          prompt: 'Tôi không phải là giáo viên. (dùng 教師)',
          ja: '{私|わたし}は{教|きょう}{師|し}じゃありません。'
        },
        {
          prompt: 'Tôi không phải là bác sĩ.',
          ja: '{私|わたし}は{医|い}{者|しゃ}じゃありません。'
        },
        {
          prompt: 'Người kia không phải là nhà nghiên cứu.',
          ja: 'あの{人|ひと}は{研|けん}{究|きゅう}{者|しゃ}じゃありません。'
        },
        {
          prompt: 'Tôi không phải là nhân viên ngân hàng.',
          ja: '{私|わたし}は{銀|ぎん}{行|こう}{員|いん}じゃありません。'
        },
        {
          prompt: 'Anh Alex không phải là giáo viên. (dùng 先生)',
          ja: 'アレックスさんは{先|せん}{生|せい}じゃありません。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 ですか',
      items: [
        {
          prompt: 'Chị Lin là sinh viên phải không?',
          ja: 'リンさんは{学|がく}{生|せい}ですか？'
        },
        {
          prompt: 'Anh Wang là bác sĩ à? ...Vâng, anh ấy là bác sĩ.',
          ja: 'ワンさんは{医|い}{者|しゃ}ですか？……はい、{医|い}{者|しゃ}です。'
        },
        {
          prompt:
            'Chị Lin là giáo viên à? (dùng 先生) ...Không, không phải giáo viên. Chị ấy là nhà nghiên cứu.',
          ja: 'リンさんは{先|せん}{生|せい}ですか？……いいえ、{先|せん}{生|せい}じゃありません。{研|けん}{究|きゅう}{者|しゃ}です。'
        },
        {
          prompt: 'Người kia là giáo viên phải không? (dùng 先生)',
          ja: 'あの{人|ひと}は{先|せん}{生|せい}ですか？'
        },
        {
          prompt: 'Anh Alex là nhân viên ngân hàng phải không?',
          ja: 'アレックスさんは{銀|ぎん}{行|こう}{員|いん}ですか？'
        }
      ]
    },
    {
      pattern: 'N も',
      items: [
        {
          prompt: 'Tôi cũng là sinh viên.',
          ja: '{私|わたし}も{学|がく}{生|せい}です。'
        },
        {
          prompt: 'Chúng tôi cũng là sinh viên.',
          ja: '{私|わたし}たちも{学|がく}{生|せい}です。'
        },
        {
          prompt: 'Anh Alex cũng là kỹ sư.',
          ja: 'アレックスさんもエンジニアです。'
        },
        {
          prompt: 'Chị Lin cũng là nhà nghiên cứu.',
          ja: 'リンさんも{研|けん}{究|きゅう}{者|しゃ}です。'
        },
        {
          prompt: 'Người kia cũng là nhân viên công ty.',
          ja: 'あの{人|ひと}も{会|かい}{社|しゃ}{員|いん}です。'
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      items: [
        {
          prompt: 'Tôi là sinh viên trường đại học Sakura.',
          ja: '{私|わたし}はさくら{大|だい}{学|がく}の{学|がく}{生|せい}です。'
        },
        {
          prompt: 'Người kia là bác sĩ ở bệnh viện.',
          ja: 'あの{人|ひと}は{病|びょう}{院|いん}の{医|い}{者|しゃ}です。'
        },
        {
          prompt: 'Anh Wang là bác sĩ của bệnh viện Sakura.',
          ja: 'ワンさんはさくら{病|びょう}{院|いん}の{医|い}{者|しゃ}です。'
        },
        {
          prompt: 'Anh Suzuki là nhân viên IMC.',
          ja: '{鈴|すず}{木|き}さんは{IMC|アイエムシー}の{社|しゃ}{員|いん}です。'
        },
        {
          prompt: 'Người kia là giảng viên đại học. (dùng 先生)',
          ja: 'あの{人|ひと}は{大|だい}{学|がく}の{先|せん}{生|せい}です。'
        }
      ]
    },
    {
      pattern: 'N は だれ ですか',
      items: [
        {
          prompt: 'Người kia là ai?',
          ja: 'あの{人|ひと}はだれですか？'
        },
        {
          prompt: 'Vị kia là ai ạ? (lịch sự)',
          ja: 'あの{方|かた}はどなたですか？'
        },
        {
          prompt: 'Người kia là anh Alex.',
          ja: 'あの{人|ひと}はアレックスさんです。'
        },
        {
          prompt: 'Vị kia là thầy Yamada.',
          ja: 'あの{方|かた}は{山|やま}{田|だ}{先|せん}{生|せい}です。'
        },
        {
          prompt: 'Vị kia là ai ạ? (lịch sự) ...Là anh Wang.',
          ja: 'あの{方|かた}はどなたですか？……ワンさんです。'
        }
      ]
    },
    {
      pattern: 'N は {何|なん}{歳|さい} ですか',

      items: [
        {
          prompt: 'Bé Yuki mấy tuổi?',
          ja: 'ゆきちゃんは{何|なん}{歳|さい}ですか？'
        },
        {
          prompt: 'Anh/chị bao nhiêu tuổi ạ? (lịch sự)',
          ja: 'おいくつですか？'
        },
        {
          prompt: 'Bé Taro mấy tuổi? (dùng くん) ...6 tuổi.',
          ja: 'たろう{君|くん}は{何|なん}{歳|さい}ですか？……{６|ろく}{歳|さい}です。'
        },
        {
          prompt: 'Anh Miller bao nhiêu tuổi ạ? (lịch sự) ...28 tuổi.',
          ja: 'ミラーさんはおいくつですか？……{２８歳|にじゅうはっさい}です。'
        },
        {
          prompt: 'Người kia bao nhiêu tuổi? (hỏi bình thường)',
          ja: 'あの{人|ひと}は{何|なん}{歳|さい}ですか？'
        }
      ]
    },
    {
      pattern: '〜さん',
      items: [
        {
          prompt: 'Người kia là anh Miller.',
          ja: 'あの{人|ひと}はミラーさんです。'
        },
        {
          prompt: 'Tôi là Alex. (không thêm さん vào tên mình)',
          ja: '{私|わたし}はアレックスです。'
        },
        {
          prompt: 'Bé Yuki là người Nhật.',
          ja: 'ゆきちゃんは{日|に}{本|ほん}{人|じん}です。'
        },
        {
          prompt: 'Bé Taro là người Nhật. (dùng くん)',
          ja: 'たろう{君|くん}は{日|に}{本|ほん}{人|じん}です。'
        },
        {
          prompt: 'Anh Yamada là giáo viên. (dùng 先生)',
          ja: '{山|やま}{田|だ}さんは{先|せん}{生|せい}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Rất vui được gặp bạn. (lần đầu gặp)',
      ja: 'はじめまして。'
    },
    {
      prompt: 'Rất mong được giúp đỡ.',
      ja: 'どうぞよろしくお{願|ねが}いします。'
    },
    {
      prompt: 'Bạn tên là gì?',
      ja: 'お{名|な}{前|まえ}は{何|なん}ですか？'
    },
    {
      prompt: 'Xin lỗi, cho hỏi... (mở đầu lịch sự khi hỏi tên, tuổi, ...)',
      ja: '{失|しつ}{礼|れい}ですが。'
    },
    {
      prompt: 'Tôi đến từ Mỹ.',
      ja: 'アメリカから{来|き}ました。'
    },
    {
      prompt: 'Bạn đến từ đâu?',
      ja: 'どこから{来|き}ましたか？'
    },
    {
      prompt: 'Đây là anh Alex.',
      ja: 'こちらはアレックスさんです。'
    }
  ]
};
