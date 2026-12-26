import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson46SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-る/ている/た ところです',
      items: [
        {
          prompt: 'A lô, giờ nói chuyện được không? ...Xin lỗi, tôi đang chuẩn bị ra ngoài.',
          ja: 'もしもし、{今|いま} いいですか。……すみません、{今|いま}から {出|で}かける ところです。'
        },
        {
          prompt: 'Cuộc họp sắp bắt đầu.',
          ja: '{今|いま} {会|かい}{議|ぎ}が {始|はじ}まる ところです。'
        },
        {
          prompt: 'Xe buýt sắp chạy rồi. Nhanh lên!',
          ja: 'バスは {今|いま} {出|で}る ところですよ。{急|いそ}いで ください。'
        },
        {
          prompt: 'Bây giờ tôi đang nướng bánh mì.',
          ja: '{今|いま} パンを {焼|や}いている ところです。'
        },
        {
          prompt: 'Tôi đang trên đường tới chỗ anh.',
          ja: '{今|いま} そちらへ {向|む}かっている ところです。'
        },
        {
          prompt: 'Anh trai tôi vừa mới về.',
          ja: '{兄|あに}は たった{今|いま} {帰|かえ}って {来|き}た ところです。'
        },
        {
          prompt: 'Tôi đang nấu bữa tối.',
          ja: '{今|いま} {晩|ばん}ご{飯|はん}を {作|つく}っている ところです。'
        }
      ]
    },
    {
      pattern: 'V-た ばかり',
      items: [
        {
          prompt: 'Tôi mới vào đại học được nửa năm.',
          ja: '{半|はん}{年|とし}{前|まえ}に {大|だい}{学|がく}に {入|にゅう}{学|がく}した ばかりです。'
        },
        {
          prompt: 'Cô ấy vừa tốt nghiệp đại học.',
          ja: '{彼|かの}{女|じょ}は {大|だい}{学|がく}を {卒|そつ}{業|ぎょう}した ばかりです。'
        },
        {
          prompt: 'Bánh mì này vừa nướng xong, vẫn còn ấm.',
          ja: 'この パンは {焼|や}けた ばかりで、まだ {温|あたた}かいです。'
        },
        {
          prompt: 'Tôi mới sang Nhật nên chưa biết gì cả.',
          ja: '{日|に}{本|ほん}に {来|き}た ばかりなので、まだ {何|なに}も わかりません。'
        },
        {
          prompt: 'Cái máy tính này mới mua tuần trước vậy mà đã hỏng.',
          ja: 'この パソコンは {先|せん}{週|しゅう} {買|か}った ばかりなのに、もう {壊|こわ}れました。'
        }
      ]
    },
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} はずです',

      items: [
        {
          prompt: 'Hôm nay là chủ nhật nên chắc chắn công ty nghỉ.',
          ja: '{今日|きょう}は {日|にち}{曜|よう}{日|び}だから、{会|かい}{社|しゃ}は {休|やす}みの はずです。'
        },
        {
          prompt: 'Anh Tanaka chắc chắn hôm nay sẽ đến.',
          ja: '{田|た}{中|なか}さんは {今日|きょう} {来|く}る はずです。'
        },
        {
          prompt: 'Lượt tiếp theo chắc là của anh đấy.',
          ja: '{次|つぎ}は あなたの {番|ばん}の はずですよ。'
        },
        {
          prompt: 'Đã 5 giờ rồi nên chắc người phụ trách sắp đến.',
          ja: 'もう 5{時|じ}ですから、{係|かかり}の {人|ひと}が {来|く}る はずです。'
        },
        {
          prompt: 'Tôi vừa gọi điện rồi nên chắc họ đang trên đường tới đây.',
          ja: 'さっき {電|でん}{話|わ}しましたから、こちらへ {向|む}かっている はずです。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: 'Xin lỗi.',
      ja: '{申|もう}し{訳|わけ}ありません。'
    },
    {
      prompt: 'Xin hỏi ai thế ạ?',
      ja: 'どちら{様|さま}でしょうか。'
    },
    {
      prompt: 'Xin lỗi đã bắt anh chị chờ lâu.',
      ja: 'お{待|ま}たせしました。'
    },
    {
      prompt: 'Bây giờ có nói chuyện được không?',
      ja: '{今|いま} いいですか。'
    }
  ]
};
