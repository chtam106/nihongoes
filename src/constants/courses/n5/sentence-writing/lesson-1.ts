import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson1SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N1 は N2 です',
      items: [
        {
          prompt: { en: 'I am a student.', vi: 'Tôi là học sinh.' },
          ja: '{私|わたし}は {学|がく}{生|せい}です。'
        },
        {
          prompt: { en: 'Alex is a company employee.', vi: 'Anh Alex là nhân viên công ty.' },
          ja: 'アレックスさんは {会|かい}{社|しゃ}{員|いん}です。'
        },
        {
          prompt: { en: 'I am an engineer.', vi: 'Tôi là kỹ sư.' },
          ja: '{私|わたし}は エンジニアです。'
        },
        {
          prompt: { en: 'Mr. Wang is a doctor.', vi: 'Anh Wang là bác sĩ.' },
          ja: 'ワンさんは {医|い}{者|しゃ}です。'
        },
        {
          prompt: { en: 'Maria is a researcher.', vi: 'Maria là nhà nghiên cứu.' },
          ja: 'マリアさんは {研|けん}{究|きゅう}{者|しゃ}です。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 じゃありません',
      items: [
        {
          prompt: {
            en: 'I am not a teacher. (use 教師)',
            vi: 'Tôi không phải là giáo viên. (dùng 教師)'
          },
          ja: '{私|わたし}は {教|きょう}{師|し}じゃありません。'
        },
        {
          prompt: { en: 'I am not a doctor.', vi: 'Tôi không phải là bác sĩ.' },
          ja: '{私|わたし}は {医|い}{者|しゃ}じゃありません。'
        },
        {
          prompt: {
            en: 'That person is not a researcher.',
            vi: 'Người kia không phải là nhà nghiên cứu.'
          },
          ja: 'あの{人|ひと}は {研|けん}{究|きゅう}{者|しゃ}じゃありません。'
        },
        {
          prompt: { en: 'I am not a bank employee.', vi: 'Tôi không phải là nhân viên ngân hàng.' },
          ja: '{私|わたし}は {銀|ぎん}{行|こう}{員|いん}じゃありません。'
        },
        {
          prompt: {
            en: 'Alex is not a teacher. (use 先生)',
            vi: 'Anh Alex không phải là giáo viên. (dùng 先生)'
          },
          ja: 'アレックスさんは {先|せん}{生|せい}じゃありません。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 ですか',
      items: [
        {
          prompt: { en: 'Are you a student?', vi: 'Bạn là học sinh phải không?' },
          ja: 'あなたは {学|がく}{生|せい}ですか。'
        },
        {
          prompt: {
            en: 'Is Mr. Wang a doctor? ...Yes, he is.',
            vi: 'Anh Wang là bác sĩ à? ...Vâng, anh ấy là bác sĩ.'
          },
          ja: 'ワンさんは {医|い}{者|しゃ}ですか。……はい、{医|い}{者|しゃ}です。'
        },
        {
          prompt: {
            en: 'Is Maria a teacher? (use 先生) ...No, she is not a teacher. She is a researcher.',
            vi: 'Chị Maria là giáo viên à? (dùng 先生) ...Không, không phải giáo viên. Chị ấy là nhà nghiên cứu.'
          },
          ja: 'マリアさんは {先|せん}{生|せい}ですか。……いいえ、{先|せん}{生|せい}じゃありません。{研|けん}{究|きゅう}{者|しゃ}です。'
        },
        {
          prompt: {
            en: 'Is that person a teacher? (use 先生)',
            vi: 'Người kia là giáo viên phải không? (dùng 先生)'
          },
          ja: 'あの{人|ひと}は {先|せん}{生|せい}ですか。'
        },
        {
          prompt: {
            en: 'Is Alex a bank employee?',
            vi: 'Anh Alex là nhân viên ngân hàng phải không?'
          },
          ja: 'アレックスさんは {銀|ぎん}{行|こう}{員|いん}ですか。'
        }
      ]
    },
    {
      pattern: 'N も',
      items: [
        {
          prompt: { en: 'I am a student too.', vi: 'Tôi cũng là học sinh.' },
          ja: '{私|わたし}も {学|がく}{生|せい}です。'
        },
        {
          prompt: { en: 'We are students too.', vi: 'Chúng tôi cũng là học sinh.' },
          ja: '{私|わたし}たちも {学|がく}{生|せい}です。'
        },
        {
          prompt: { en: 'Alex is an engineer too.', vi: 'Anh Alex cũng là kỹ sư.' },
          ja: 'アレックスさんも エンジニアです。'
        },
        {
          prompt: { en: 'Maria is a researcher too.', vi: 'Chị Maria cũng là nhà nghiên cứu.' },
          ja: 'マリアさんも {研|けん}{究|きゅう}{者|しゃ}です。'
        },
        {
          prompt: {
            en: 'That person is a company employee too.',
            vi: 'Người kia cũng là nhân viên công ty.'
          },
          ja: 'あの{人|ひと}も {会|かい}{社|しゃ}{員|いん}です。'
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      items: [
        {
          prompt: {
            en: 'I am a student at Sakura University.',
            vi: 'Tôi là sinh viên trường đại học Sakura.'
          },
          ja: '{私|わたし}は さくら{大|だい}{学|がく}の {学|がく}{生|せい}です。'
        },
        {
          prompt: {
            en: 'That person is a doctor at the hospital.',
            vi: 'Người kia là bác sĩ ở bệnh viện.'
          },
          ja: 'あの{人|ひと}は {病|びょう}{院|いん}の {医|い}{者|しゃ}です。'
        },
        {
          prompt: {
            en: 'Mr. Wang is a doctor at Sakura Hospital.',
            vi: 'Anh Wang là bác sĩ của bệnh viện Sakura.'
          },
          ja: 'ワンさんは さくら{病|びょう}{院|いん}の {医|い}{者|しゃ}です。'
        },
        {
          prompt: { en: 'Yamada is an IMC employee.', vi: 'Anh Yamada là nhân viên IMC.' },
          ja: 'やまださんは IMCの {社|しゃ}{員|いん}です。'
        },
        {
          prompt: {
            en: 'That person is a university teacher. (use 先生)',
            vi: 'Người kia là giáo viên đại học. (dùng 先生)'
          },
          ja: 'あの{人|ひと}は {大|だい}{学|がく}の {先|せん}{生|せい}です。'
        }
      ]
    },
    {
      pattern: 'N は だれ ですか',
      items: [
        {
          prompt: { en: 'Who is that person?', vi: 'Người kia là ai?' },
          ja: 'あの{人|ひと}は だれですか。'
        },
        {
          prompt: { en: 'Who is that person? (polite)', vi: 'Vị kia là ai? (lịch sự)' },
          ja: 'あの{方|かた}は どなたですか。'
        },
        {
          prompt: { en: 'That person is Alex.', vi: 'Người kia là anh Alex.' },
          ja: 'あの{人|ひと}は アレックスさんです。'
        },
        {
          prompt: { en: 'That person is Professor Yamada.', vi: 'Vị kia là thầy Yamada.' },
          ja: 'あの{方|かた}は やまだ{先|せん}{生|せい}です。'
        },
        {
          prompt: {
            en: 'Who is that person? (polite) ...It is Mr. Wang.',
            vi: 'Vị kia là ai? (lịch sự) ...Là anh Wang.'
          },
          ja: 'あの{方|かた}は どなたですか。……ワンさんです。'
        }
      ]
    },
    {
      pattern: 'N は {何|なん}{歳|さい} ですか',

      items: [
        {
          prompt: { en: 'How old is Yuki?', vi: 'Bé Yuki bao nhiêu tuổi?' },
          ja: 'ゆきちゃんは {何|なん}{歳|さい}ですか。'
        },
        {
          prompt: { en: 'How old are you? (polite)', vi: 'Anh/chị bao nhiêu tuổi? (lịch sự)' },
          ja: 'おいくつですか。'
        },
        {
          prompt: {
            en: 'How old is Teresa? ...She is nine.',
            vi: 'Bé Teresa mấy tuổi? ...9 tuổi.'
          },
          ja: 'テレサちゃんは {何|なん}{歳|さい}ですか。……9{歳|さい}です。'
        },
        {
          prompt: {
            en: 'How old is Mr. Miller? (polite) ...He is 28.',
            vi: 'Anh Miller bao nhiêu tuổi ạ? (lịch sự) ...28 tuổi.'
          },
          ja: 'ミラーさんは おいくつですか。……28{歳|さい}です。'
        },
        {
          prompt: {
            en: 'How old is that person? (plain)',
            vi: 'Người kia bao nhiêu tuổi? (thường)'
          },
          ja: 'あの{人|ひと}は {何|なん}{歳|さい}ですか。'
        }
      ]
    },
    {
      pattern: '〜さん',
      items: [
        {
          prompt: { en: 'That person is Mr. Miller.', vi: 'Người kia là anh Miller.' },
          ja: 'あの{人|ひと}は ミラーさんです。'
        },
        {
          prompt: {
            en: 'I am Alex. (no さん on yourself)',
            vi: 'Tôi là Alex. (không dùng さん với mình)'
          },
          ja: '{私|わたし}は アレックスです。'
        },
        {
          prompt: { en: 'Yuki is Japanese. (a small child)', vi: 'Bé Yuki là người Nhật.' },
          ja: 'ゆきちゃんは {日|に}{本|ほん}{人|じん}です。'
        },
        {
          prompt: { en: 'Taro is Japanese. (use くん)', vi: 'Cậu Taro là người Nhật. (dùng くん)' },
          ja: 'たろう{君|くん}は {日|に}{本|ほん}{人|じん}です。'
        },
        {
          prompt: {
            en: 'Mr. Yamada is a teacher. (use 先生)',
            vi: 'Anh Yamada là giáo viên. (dùng 先生)'
          },
          ja: 'やまださんは {先|せん}{生|せい}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'How do you do? (first meeting)',
        vi: 'Rất hân hạnh được gặp bạn. (lần đầu gặp)'
      },
      ja: 'はじめまして。'
    },
    {
      prompt: {
        en: 'Nice to meet you; I look forward to your kindness.',
        vi: 'Rất mong được giúp đỡ.'
      },
      ja: 'どうぞ よろしくお{願|ねが}いします。'
    },
    {
      prompt: { en: 'What is your name?', vi: 'Bạn tên là gì?' },
      ja: 'お{名|な}{前|まえ}は{何|なん}ですか。'
    },
    {
      prompt: {
        en: 'Excuse me, but... (polite lead-in)',
        vi: 'Xin lỗi, cho hỏi... (mở đầu lịch sự)'
      },
      ja: '{失|しつ}{礼|れい}ですが。'
    },
    {
      prompt: { en: 'I came from America.', vi: 'Tôi đến từ Mỹ.' },
      ja: 'アメリカから きました。'
    },
    {
      prompt: { en: 'Where are you from?', vi: 'Bạn đến từ đâu?' },
      ja: 'どこから きましたか。'
    },
    {
      prompt: { en: 'This is Alex.', vi: 'Đây là anh Alex.' },
      ja: 'こちらは アレックスさんです。'
    }
  ]
};
