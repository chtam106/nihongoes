import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson50SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'お/ご 〜 します (kenjougo I)',
      items: [
        {
          prompt: {
            vi: 'Trước hết, tôi sẽ giải thích lịch hôm nay.',
            en: "First, I will explain today's schedule. (humble)"
          },
          ja: '{初|はじ}めに、きょうの スケジュールを ご{説|せつ}{明|めい}します。'
        },
        {
          prompt: {
            vi: 'Tôi mang cà phê đến cho anh nhé?',
            en: 'Shall I bring you some coffee? (humble)'
          },
          ja: 'コーヒーを お{持|も}ち しましょうか。'
        }
      ]
    },
    {
      pattern: 'Special humble verbs',
      items: [
        {
          prompt: {
            vi: 'Ngày mai 3 giờ tôi sẽ đến chỗ anh.',
            en: 'I will visit your place at 3:00 tomorrow. (humble)'
          },
          ja: 'あした ３{時|じ}に そちらへ {伺|うかが}います。'
        },
        {
          prompt: {
            vi: 'Tôi xem tài liệu này được không ạ?',
            en: 'May I look at these materials? (humble)'
          },
          ja: 'この {資|し}{料|りょう}を {拝|はい}{見|けん}しても よろしいですか。'
        }
      ]
    },
    {
      pattern: 'Kenjougo II ({参|まい}る, {申|もう}す, いたす, おります)',

      items: [
        {
          prompt: {
            vi: 'Rất hân hạnh. Tôi tên là Tanaka.',
            en: 'Nice to meet you. My name is Tanaka. (humble)'
          },
          ja: '{初|はじ}めまして。{田|た}{中|なか}と {申|もう}します。'
        },
        {
          prompt: {
            vi: 'Bây giờ tôi xin đến công ty.',
            en: 'I am going to the office now. (humble)'
          },
          ja: 'これから {会|かい}{社|しゃ}へ {参|まい}ります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh chị có khỏe không ạ?',
        en: 'How are you? (respectful)'
      },
      ja: 'お{元|げん}{気|き}で いらっしゃいますか。'
    }
  ]
};
