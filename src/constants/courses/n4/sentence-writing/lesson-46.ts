import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson46SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-る/ている/た ところです',
      items: [
        {
          prompt: {
            en: 'Hello, is now a good time? ...Sorry, I am just about to go out.',
            vi: 'A lô, giờ nói chuyện được không? ...Xin lỗi, tôi đang chuẩn bị ra ngoài.'
          },
          ja: 'もしもし、{今|いま} いいですか。……すみません、{今|いま}から {出|で}かける ところです。'
        },
        {
          prompt: { en: 'The meeting is just about to start.', vi: 'Cuộc họp sắp bắt đầu.' },
          ja: '{今|いま} {会|かい}{議|ぎ}が {始|はじ}まる ところです。'
        },
        {
          prompt: {
            en: 'The bus is just about to leave. Hurry!',
            vi: 'Xe buýt sắp chạy rồi. Nhanh lên!'
          },
          ja: 'バスは {今|いま} {出|で}る ところですよ。{急|いそ}いで ください。'
        },
        {
          prompt: { en: 'I am baking bread right now.', vi: 'Bây giờ tôi đang nướng bánh mì.' },
          ja: '{今|いま} パンを {焼|や}いている ところです。'
        },
        {
          prompt: {
            en: 'I am on my way to you right now.',
            vi: 'Tôi đang trên đường tới chỗ anh.'
          },
          ja: '{今|いま} そちらへ {向|む}かっている ところです。'
        },
        {
          prompt: { en: 'My older brother has just come home.', vi: 'Anh trai tôi vừa mới về.' },
          ja: '{兄|あに}は たった{今|いま} {帰|かえ}って {来|き}た ところです。'
        },
        {
          prompt: { en: 'I am in the middle of making dinner.', vi: 'Tôi đang nấu bữa tối.' },
          ja: '{今|いま} {晩|ばん}ご{飯|はん}を {作|つく}っている ところです。'
        }
      ]
    },
    {
      pattern: 'V-た ばかり',
      items: [
        {
          prompt: {
            en: 'I just started university half a year ago.',
            vi: 'Tôi mới vào đại học được nửa năm.'
          },
          ja: '{半|はん}{年|とし}{前|まえ}に {大|だい}{学|がく}に {入|にゅう}{学|がく}した ばかりです。'
        },
        {
          prompt: {
            en: 'She has just graduated from university.',
            vi: 'Cô ấy vừa tốt nghiệp đại học.'
          },
          ja: '{彼|かの}{女|じょ}は {大|だい}{学|がく}を {卒|そつ}{業|ぎょう}した ばかりです。'
        },
        {
          prompt: {
            en: 'This bread is fresh out of the oven and still warm.',
            vi: 'Bánh mì này vừa nướng xong, vẫn còn ấm.'
          },
          ja: 'この パンは {焼|や}けた ばかりで、まだ {温|あたた}かいです。'
        },
        {
          prompt: {
            en: 'I have only just come to Japan, so I do not know anything yet.',
            vi: 'Tôi mới sang Nhật nên chưa biết gì cả.'
          },
          ja: '{日|に}{本|ほん}に {来|き}た ばかりなので、まだ {何|なに}も わかりません。'
        },
        {
          prompt: {
            en: 'I just bought this computer last week, yet it is already broken.',
            vi: 'Cái máy tính này mới mua tuần trước vậy mà đã hỏng.'
          },
          ja: 'この パソコンは {先|せん}{週|しゅう} {買|か}った ばかりなのに、もう {壊|こわ}れました。'
        }
      ]
    },
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} はずです',

      items: [
        {
          prompt: {
            en: 'Today is Sunday, so the office should be closed.',
            vi: 'Hôm nay là Chủ nhật nên chắc chắn công ty nghỉ.'
          },
          ja: '{今|きょ}{日|う}は {日|にち}{曜|よう}{日|び}だから、{会|かい}{社|しゃ}は {休|やす}みの はずです。'
        },
        {
          prompt: {
            en: 'Mr. Tanaka is supposed to come today.',
            vi: 'Anh Tanaka chắc chắn hôm nay sẽ đến.'
          },
          ja: '{田|た}{中|なか}さんは {今|きょ}{日|う} {来|く}る はずです。'
        },
        {
          prompt: { en: 'It should be your turn next.', vi: 'Lượt tiếp theo chắc là của anh đấy.' },
          ja: '{次|つぎ}は あなたの {番|ばん}の はずですよ。'
        },
        {
          prompt: {
            en: 'It is already five, so the person in charge should be here soon.',
            vi: 'Đã 5 giờ rồi nên chắc người phụ trách sắp đến.'
          },
          ja: 'もう 5{時|じ}ですから、{係|かかり}の {人|ひと}が {来|く}る はずです。'
        },
        {
          prompt: {
            en: 'I called them a moment ago, so they should be on their way here.',
            vi: 'Tôi vừa gọi điện rồi nên chắc họ đang trên đường tới đây.'
          },
          ja: 'さっき {電|でん}{話|わ}しましたから、こちらへ {向|む}かっている はずです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'I am sorry.', vi: 'Xin lỗi.' },
      ja: '{申|もう}し{訳|わけ}ありません。'
    },
    {
      prompt: { en: 'May I ask who is calling?', vi: 'Xin hỏi ai thế ạ?' },
      ja: 'どちら{様|さま}でしょうか。'
    },
    {
      prompt: { en: 'Sorry to keep you waiting.', vi: 'Xin lỗi đã bắt anh chị chờ lâu.' },
      ja: 'お{待|ま}たせしました。'
    },
    {
      prompt: { en: 'Is now a good time?', vi: 'Bây giờ có nói chuyện được không?' },
      ja: '{今|いま} いいですか。'
    }
  ]
};
