import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson50SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'お／ご 〜 します (kenjougo I)',
      items: [
        {
          prompt: {
            vi: 'Trước hết, tôi sẽ giải thích lịch hôm nay. (khiêm nhường)',
            en: "First, I will explain today's schedule. (humble)"
          },
          ja: '{初|はじ}めに、きょうのスケジュールをご{説|せつ}{明|めい}します。'
        },
        {
          prompt: {
            vi: 'Tôi mang cà phê đến cho anh/chị nhé? (khiêm nhường)',
            en: 'Shall I bring you some coffee? (humble)'
          },
          ja: 'コーヒーをお{持|も}ちしましょうか？'
        }
      ]
    },
    {
      pattern: 'Special humble verbs',
      items: [
        {
          prompt: {
            vi: '3 giờ ngày mai tôi sẽ đến chỗ anh/chị ạ. (khiêm nhường)',
            en: 'I will visit your place at 3:00 tomorrow. (humble)'
          },
          ja: 'あした{３|さん}{時|じ}にそちらへ{伺|うかが}います。'
        },
        {
          prompt: {
            vi: 'Tôi xem tài liệu này được không ạ? (khiêm nhường)',
            en: 'May I look at these materials? (humble)'
          },
          ja: 'この{資|し}{料|りょう}を{拝|はい}{見|けん}してもよろしいですか？'
        }
      ]
    },
    {
      pattern: 'Kenjougo II ({参|まい}ります / {申|もう}します / いたします / おります)',

      items: [
        {
          prompt: {
            vi: 'Rất hân hạnh. Tôi tên là Tanaka. (khiêm nhường)',
            en: 'Nice to meet you. My name is Tanaka. (humble)'
          },
          ja: '{初|はじ}めまして。{田|た}{中|なか}と{申|もう}します。'
        },
        {
          prompt: {
            vi: 'Bây giờ tôi đến công ty đây ạ. (khiêm nhường)',
            en: 'I am going to the office now. (humble)'
          },
          ja: 'これから{会|かい}{社|しゃ}へ{参|まい}ります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/Chị có khỏe không ạ? (kính ngữ)',
        en: 'How are you? (respectful)'
      },
      ja: 'お{元|げん}{気|き}でいらっしゃいますか？'
    }
  ]
};
