import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson11SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'ひとつ … とお / 〜にん / 〜だい / 〜まい / 〜かい',

      items: [
        {
          prompt: { vi: 'Cho tôi một quả táo.' },
          ja: 'りんごを {一|ひと}つ ください。'
        },
        {
          prompt: { vi: 'Tôi đã mua hai quả quýt.' },
          ja: 'みかんを {二|ふた}つ {買|か}いました。'
        },
        {
          prompt: { vi: 'Có ba cái bánh sandwich.' },
          ja: 'サンドイッチが {三|みっ}つ あります。'
        },
        {
          prompt: { vi: 'Tôi đã ăn bốn cây kem.' },
          ja: 'アイスクリームを {四|よっ}つ {食|た}べました。'
        },
        {
          prompt: { vi: 'Trong lớp có 3 du học sinh.' },
          ja: 'クラスに {留|りゅう}{学|がく}{生|せい}が 3{人|にん} います。'
        },
        {
          prompt: { vi: 'Có hai máy tính. (dùng パソコン)' },
          ja: 'パソコンが 2{台|だい} あります。'
        },
        {
          prompt: { vi: 'Cho tôi 5 con tem.' },
          ja: '{切|きっ}{手|て}を 5{枚|まい} ください。'
        },
        {
          prompt: { vi: 'Tôi đã đi Kyoto 3 lần.' },
          ja: '{京|きょう}{都|と}へ 3{回|かい} {行|い}きました。'
        }
      ]
    },
    {
      pattern: 'いくつ / {何|なん} + Counter',

      items: [
        {
          prompt: { vi: 'Có mấy quả táo? (dùng は)' },
          ja: 'りんごは いくつ ありますか。'
        },
        {
          prompt: { vi: 'Trong phòng họp có mấy người? (dùng 人が)' },
          ja: '{会|かい}{議|ぎ}{室|しつ}に {人|ひと}が {何|なん}{人|にん} いますか。'
        },
        {
          prompt: { vi: 'Anh mua mấy con tem 80 yen?' },
          ja: '80{円|えん}の {切|きっ}{手|て}を {何|なん}{枚|まい} {買|か}いますか。'
        },
        {
          prompt: { vi: 'Anh có mấy anh chị em? ...3 người. (dùng です)' },
          ja: '{兄|きょう}{弟|だい}は {何|なん}{人|にん}ですか。……3{人|にん}です。'
        },
        {
          prompt: { vi: 'Văn phòng có mấy cái máy tính? (dùng パソコン, は)' },
          ja: '{事|じ}{務|む}{所|しょ}に パソコンは {何|なん}{台|だい} ありますか。'
        }
      ]
    },
    {
      pattern: 'どのくらい / 〜ぐらい / かかります',
      items: [
        {
          prompt: { vi: 'Đến ga mất bao lâu? ...Đi bộ khoảng 10 phút.' },
          ja: '{駅|えき}まで どのくらい かかりますか。……{歩|ある}いて 10{分|ぷん}ぐらいです。'
        },
        {
          prompt: { vi: 'Từ Tokyo đến Osaka đi Shinkansen mất khoảng 3 tiếng.' },
          ja: '{東|とう}{京|きょう}から {大|おお}{阪|さか}まで {新|しん}{幹|かん}{線|せん}で 3{時|じ}{間|かん}ぐらい かかります。'
        },
        {
          prompt: { vi: 'Thư đường hàng không mất khoảng 5 ngày.' },
          ja: '{航|こう}{空|くう}{便|びん}は {5日|いつか}ぐらい かかります。'
        },
        {
          prompt: { vi: 'Thư đường biển mất khoảng một tháng.' },
          ja: '{船|ふな}{便|びん}は 1か{月|げつ}ぐらい かかります。'
        }
      ]
    },
    {
      pattern: 'Period に Number {回|かい}',

      items: [
        {
          prompt: { vi: 'Mỗi tuần tôi nghỉ 1 lần.' },
          ja: '1{週|しゅう}{間|かん}に 1{回|かい} {休|やす}みます。'
        },
        {
          prompt: {
            vi: 'Mỗi tuần tôi ăn cơm cà ri 3 lần. (dùng カレーライス, viết 3回 ngay sau 1週間に)'
          },
          ja: '1{週|しゅう}{間|かん}に 3{回|かい} カレーライスを {食|た}べます。'
        },
        {
          prompt: { vi: 'Mỗi năm tôi đi nước ngoài 1 lần. (viết 1回 ngay sau 1年に)' },
          ja: '1{年|ねん}に 1{回|かい} {外|がい}{国|こく}へ {行|い}きます。'
        },
        {
          prompt: { vi: 'Mỗi tháng tôi xem phim 2 lần. (viết 2回 ngay sau 1か月に)' },
          ja: '1か{月|げつ}に 2{回|かい} {映|えい}{画|が}を {見|み}ます。'
        },
        {
          prompt: {
            vi: 'Mỗi tuần tôi gọi điện cho bố mẹ 1 lần. (dùng かけます, viết 1回 ngay sau 1週間に)'
          },
          ja: '1{週|しゅう}{間|かん}に 1{回|かい} {両|りょう}{親|しん}に {電|でん}{話|わ}を かけます。'
        }
      ]
    },
    {
      pattern: 'N / Quantity だけ',
      items: [
        {
          prompt: { vi: 'Tôi chỉ có một em trai. (không dùng 私は)' },
          ja: '{弟|おとうと}が {一|ひと}{人|り} だけ います。'
        },
        {
          prompt: { vi: 'Trong lớp này người nước ngoài chỉ có mình tôi. (dùng で)' },
          ja: 'この クラスで {外|がい}{国|こく}{人|じん}は {私|わたし}だけです。'
        },
        {
          prompt: { vi: 'Ngày nghỉ của tôi chỉ có chủ nhật. (dùng です, không dùng 私の)' },
          ja: '{休|やす}みは {日|にち}{曜|よう}{日|び}だけです。'
        },
        {
          prompt: { vi: 'Anh Alex chỉ có một người anh.' },
          ja: 'アレックスさんは お{兄|にい}さんが {一|ひと}{人|り} だけ います。'
        },
        {
          prompt: { vi: 'Tiếng Nhật thì tôi chỉ hiểu một chút.' },
          ja: '{日|に}{本|ほん}{語|ご}は {少|すこ}しだけ わかります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Cho tôi gửi bằng đường biển. (dùng お願いします)' },
      ja: '{船|ふな}{便|びん}で お{願|ねが}いします。'
    },
    {
      prompt: { vi: 'Vâng, tôi đã rõ ạ.' },
      ja: 'かしこまりました。'
    },
    {
      prompt: { vi: 'Trời đẹp nhỉ. (dùng お天気)' },
      ja: 'いい お{天|てん}{気|き}ですね。'
    },
    {
      prompt: { vi: 'Anh/Chị đi ra ngoài đấy à?' },
      ja: 'お{出|で}かけですか。'
    },
    {
      prompt: { vi: 'Tôi ra ga một lát. (đáp khi được hỏi đi đâu đấy)' },
      ja: 'ちょっと {駅|えき}まで。'
    },
    {
      prompt: { vi: 'Anh/Chị đi nhé.' },
      ja: '{行|い}ってらっしゃい。'
    },
    {
      prompt: { vi: 'Tôi đi đây.' },
      ja: '{行|い}ってきます。'
    }
  ]
};
