import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson1SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N1 は N2 です',
      items: [
        {
          prompt: {
            vi: 'Tôi là sinh viên.',
            en: 'I am a student.'
          },
          ja: '{私|わたし}は{学|がく}{生|せい}です。'
        },
        {
          prompt: {
            vi: 'Anh Alex là nhân viên công ty.',
            en: 'Alex is a company employee.'
          },
          ja: 'アレックスさんは{会|かい}{社|しゃ}{員|いん}です。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 じゃありません',
      items: [
        {
          prompt: {
            vi: 'Tôi không phải là giáo viên. (dùng 教師)',
            en: 'I am not a teacher. (use 教師)'
          },
          ja: '{私|わたし}は{教|きょう}{師|し}じゃありません。'
        },
        {
          prompt: {
            vi: 'Người kia không phải là nhà nghiên cứu.',
            en: 'That person is not a researcher.'
          },
          ja: 'あの{人|ひと}は{研|けん}{究|きゅう}{者|しゃ}じゃありません。'
        }
      ]
    },
    {
      pattern: 'N1 は N2 ですか',
      items: [
        {
          prompt: {
            vi: 'Anh Wang là bác sĩ à? ...Vâng, anh ấy là bác sĩ.',
            en: 'Is Mr. Wang a doctor? ...Yes, he is a doctor.'
          },
          ja: 'ワンさんは{医|い}{者|しゃ}ですか？……はい、{医|い}{者|しゃ}です。'
        },
        {
          prompt: {
            vi: 'Chị Lin là giáo viên à? (dùng 先生) ...Không, không phải giáo viên. Chị ấy là nhà nghiên cứu.',
            en: 'Is Ms. Lin a teacher? (use 先生) ...No, she is not a teacher. She is a researcher.'
          },
          ja: 'リンさんは{先|せん}{生|せい}ですか？……いいえ、{先|せん}{生|せい}じゃありません。{研|けん}{究|きゅう}{者|しゃ}です。'
        }
      ]
    },
    {
      pattern: 'N も',
      items: [
        {
          prompt: {
            vi: 'Tôi cũng là sinh viên.',
            en: 'I am a student too.'
          },
          ja: '{私|わたし}も{学|がく}{生|せい}です。'
        },
        {
          prompt: {
            vi: 'Chị Lin cũng là nhà nghiên cứu.',
            en: 'Ms. Lin is a researcher too.'
          },
          ja: 'リンさんも{研|けん}{究|きゅう}{者|しゃ}です。'
        }
      ]
    },
    {
      pattern: 'N1 の N2',
      items: [
        {
          prompt: {
            vi: 'Tôi là sinh viên trường đại học Sakura.',
            en: 'I am a student at Sakura University.'
          },
          ja: '{私|わたし}はさくら{大|だい}{学|がく}の{学|がく}{生|せい}です。'
        },
        {
          prompt: {
            vi: 'Anh Suzuki là nhân viên IMC.',
            en: 'Mr. Suzuki is an employee of IMC.'
          },
          ja: '{鈴|すず}{木|き}さんは{IMC|アイエムシー}の{社|しゃ}{員|いん}です。'
        }
      ]
    },
    {
      pattern: 'N は だれ ですか',
      items: [
        {
          prompt: {
            vi: 'Người kia là ai?',
            en: 'Who is that person?'
          },
          ja: 'あの{人|ひと}はだれですか？'
        },
        {
          prompt: {
            vi: 'Vị kia là ai ạ? (lịch sự) ...Là anh Wang.',
            en: 'Who is that person? (polite) ...That is Mr. Wang.'
          },
          ja: 'あの{方|かた}はどなたですか？……ワンさんです。'
        }
      ]
    },
    {
      pattern: 'N は {何|なん}{歳|さい} ですか',

      items: [
        {
          prompt: {
            vi: 'Bé Taro mấy tuổi? (dùng くん) ...6 tuổi.',
            en: 'How old is Taro? (use くん) ...He is 6.'
          },
          ja: 'たろう{君|くん}は{何|なん}{歳|さい}ですか？……{６|ろく}{歳|さい}です。'
        },
        {
          prompt: {
            vi: 'Anh Miller bao nhiêu tuổi ạ? (lịch sự) ...28 tuổi.',
            en: 'How old is Mr. Miller? (polite) ...He is 28.'
          },
          ja: 'ミラーさんはおいくつですか？……{２８歳|にじゅうはっさい}です。'
        }
      ]
    },
    {
      pattern: '〜さん',
      items: [
        {
          prompt: {
            vi: 'Tôi là Alex. (không thêm さん vào tên mình)',
            en: 'I am Alex. (no さん after your own name)'
          },
          ja: '{私|わたし}はアレックスです。'
        },
        {
          prompt: {
            vi: 'Bé Yuki là người Nhật. (dùng ちゃん)',
            en: 'Yuki is Japanese. (a little girl, use ちゃん)'
          },
          ja: 'ゆきちゃんは{日|に}{本|ほん}{人|じん}です。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Rất vui được gặp anh/chị. (lần đầu gặp)',
        en: 'Nice to meet you. (when meeting for the first time)'
      },
      ja: 'はじめまして。'
    },
    {
      prompt: {
        vi: 'Rất mong được giúp đỡ. (nói sau khi tự giới thiệu)',
        en: 'I look forward to your support. (said after introducing yourself)'
      },
      ja: 'どうぞよろしくお{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Anh/Chị tên là gì?',
        en: 'What is your name?'
      },
      ja: 'お{名|な}{前|まえ}は{何|なん}ですか？'
    },
    {
      prompt: {
        vi: 'Xin lỗi, cho hỏi... (mở đầu lịch sự khi hỏi tên, tuổi, ...)',
        en: 'Excuse me, may I ask... (a polite opening before asking for a name, an age, ...)'
      },
      ja: '{失|しつ}{礼|れい}ですが。'
    },
    {
      prompt: {
        vi: 'Tôi đến từ Mỹ.',
        en: 'I am from the US. (use 来ました)'
      },
      ja: 'アメリカから{来|き}ました。'
    },
    {
      prompt: {
        vi: 'Anh/Chị đến từ đâu?',
        en: 'Where are you from?'
      },
      ja: 'どこから{来|き}ましたか？'
    },
    {
      prompt: {
        vi: 'Đây là anh Alex.',
        en: 'This is Alex.'
      },
      ja: 'こちらはアレックスさんです。'
    }
  ]
};
