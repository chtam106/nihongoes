import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson46SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-dict / V-ている / V-た ＋ ところです',
      items: [
        {
          prompt: {
            vi: 'A lô, giờ nói chuyện được không? ...Xin lỗi, bây giờ tôi sắp ra ngoài.',
            en: "Hello, is now a good time? ...Sorry, I'm just about to go out."
          },
          ja: 'もしもし、{今|いま}いいですか？……すみません、{今|いま}から{出|で}かけるところです。'
        },
        {
          prompt: {
            vi: 'Anh trai tôi vừa mới về. (dùng ところ)',
            en: 'My older brother came home just now. (use ところ)'
          },
          ja: '{兄|あに}はたった{今|いま}{帰|かえ}って{来|き}たところです。'
        }
      ]
    },
    {
      pattern: 'V-た ばかり',
      items: [
        {
          prompt: {
            vi: 'Tôi mới vào đại học được nửa năm.',
            en: 'I just entered university half a year ago.'
          },
          ja: '{半|はん}{年|とし}{前|まえ}に{大|だい}{学|がく}に{入|にゅう}{学|がく}したばかりです。'
        },
        {
          prompt: {
            vi: 'Tôi mới sang Nhật nên chưa biết gì cả.',
            en: "I only just came to Japan, so I don't know anything yet."
          },
          ja: '{日|に}{本|ほん}に{来|き}たばかりなので、まだ{何|なに}もわかりません。'
        }
      ]
    },
    {
      pattern: 'Plain form ＋ はずです',

      items: [
        {
          prompt: {
            vi: 'Hôm nay là chủ nhật nên chắc chắn công ty nghỉ.',
            en: 'Today is Sunday, so the company should be closed.'
          },
          ja: '{今日|きょう}は{日|にち}{曜|よう}{日|び}だから、{会|かい}{社|しゃ}は{休|やす}みのはずです。'
        },
        {
          prompt: {
            vi: 'Đã 5 giờ rồi nên chắc chắn người phụ trách sắp đến.',
            en: "It's already 5 o'clock, so the person in charge should be here soon."
          },
          ja: 'もう{５|ご}{時|じ}ですから、もうすぐ{係|かかり}{員|いん}が{来|く}るはずです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Thành thật xin lỗi ạ. (rất trang trọng, thường nói với khách)',
        en: "I'm very sorry. (formal)"
      },
      ja: '{申|もう}し{訳|わけ}ありません。'
    },
    {
      prompt: {
        vi: 'Xin hỏi ai thế ạ? (rất lịch sự)',
        en: 'May I ask who this is? (very polite)'
      },
      ja: 'どちら{様|さま}でしょうか？'
    },
    {
      prompt: {
        vi: 'Xin lỗi đã bắt anh/chị chờ lâu.',
        en: 'Sorry to have kept you waiting.'
      },
      ja: 'お{待|ま}たせしました。'
    },
    {
      prompt: {
        vi: 'Bây giờ có nói chuyện được không?',
        en: 'Is now a good time?'
      },
      ja: '{今|いま}いいですか？'
    }
  ]
};
