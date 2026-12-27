import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson11SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'ひとつ … とお / 〜にん / 〜だい / 〜まい / 〜かい',

      items: [
        {
          prompt: {
            vi: 'Cho tôi một quả táo.',
            en: 'Please give me one apple.'
          },
          ja: 'りんごを{一|ひと}つください。'
        },
        {
          prompt: {
            vi: 'Tôi đã mua hai quả quýt.',
            en: 'I bought two mandarin oranges.'
          },
          ja: 'みかんを{二|ふた}つ{買|か}いました。'
        },
        {
          prompt: {
            vi: 'Có ba cái bánh sandwich.',
            en: 'There are three sandwiches.'
          },
          ja: 'サンドイッチが{三|みっ}つあります。'
        },
        {
          prompt: {
            vi: 'Tôi đã ăn bốn cây kem.',
            en: 'I ate four ice creams.'
          },
          ja: 'アイスクリームを{四|よっ}つ{食|た}べました。'
        },
        {
          prompt: {
            vi: 'Trong lớp có 3 du học sinh. (dùng クラス)',
            en: 'There are three international students in the class. (use クラス)'
          },
          ja: 'クラスに{留|りゅう}{学|がく}{生|せい}が{３|さん}{人|にん}います。'
        },
        {
          prompt: {
            vi: 'Có hai cái máy tính. (dùng パソコン)',
            en: 'There are two computers. (use パソコン)'
          },
          ja: 'パソコンが{２|に}{台|だい}あります。'
        },
        {
          prompt: {
            vi: 'Cho tôi 5 con tem.',
            en: 'Please give me five stamps.'
          },
          ja: '{切|きっ}{手|て}を{５|ご}{枚|まい}ください。'
        },
        {
          prompt: {
            vi: 'Tôi đã đi Kyoto 3 lần. (viết ３回 ngay trước động từ)',
            en: 'I went to Kyoto three times. (write ３回 right before the verb)'
          },
          ja: '{京|きょう}{都|と}へ{３|さん}{回|かい}{行|い}きました。'
        }
      ]
    },
    {
      pattern: 'いくつ / {何|なん} + Counter',

      items: [
        {
          prompt: {
            vi: 'Có mấy quả táo? (dùng は)',
            en: 'How many apples are there? (use は)'
          },
          ja: 'りんごはいくつありますか？'
        },
        {
          prompt: {
            vi: 'Trong phòng họp có mấy người? (dùng 人が)',
            en: 'How many people are there in the meeting room? (use 人が)'
          },
          ja: '{会|かい}{議|ぎ}{室|しつ}に{人|ひと}が{何|なん}{人|にん}いますか？'
        },
        {
          prompt: {
            vi: 'Anh sẽ mua mấy con tem 80 yên?',
            en: 'How many 80-yen stamps will you buy?'
          },
          ja: '{８０|はちじゅう}{円|えん}の{切|きっ}{手|て}を{何|なん}{枚|まい}{買|か}いますか？'
        },
        {
          prompt: {
            vi: 'Anh có mấy anh chị em? ...3 người. (dùng です)',
            en: 'How many brothers and sisters do you have? ...Three. (use です)'
          },
          ja: '{兄|きょう}{弟|だい}は{何|なん}{人|にん}ですか？……{３|さん}{人|にん}です。'
        },
        {
          prompt: {
            vi: 'Văn phòng có mấy cái máy tính? (dùng パソコン, は)',
            en: 'How many computers are there in the office? (use パソコン, は)'
          },
          ja: '{事|じ}{務|む}{所|しょ}にパソコンは{何|なん}{台|だい}ありますか？'
        }
      ]
    },
    {
      pattern: 'どのくらい / 〜ぐらい / かかります',
      items: [
        {
          prompt: {
            vi: 'Đến ga mất bao lâu? ...Đi bộ khoảng 10 phút. (câu trả lời dùng です)',
            en: 'How long does it take to get to the station? ...About 10 minutes on foot. (use です in the answer)'
          },
          ja: '{駅|えき}までどのくらいかかりますか？……{歩|ある}いて{１０分|じゅっぷん}ぐらいです。'
        },
        {
          prompt: {
            vi: 'Từ Tokyo đến Osaka đi bằng tàu Shinkansen mất khoảng 3 tiếng.',
            en: 'It takes about three hours from Tokyo to Osaka by Shinkansen.'
          },
          ja: '{東|とう}{京|きょう}から{大|おお}{阪|さか}まで{新|しん}{幹|かん}{線|せん}で{３|さん}{時|じ}{間|かん}ぐらいかかります。'
        },
        {
          prompt: {
            vi: 'Thư gửi đường hàng không mất khoảng 5 ngày.',
            en: 'Airmail takes about five days.'
          },
          ja: '{航|こう}{空|くう}{便|びん}は{５日|いつか}ぐらいかかります。'
        },
        {
          prompt: {
            vi: 'Thư gửi đường biển mất khoảng một tháng.',
            en: 'Sea mail takes about one month.'
          },
          ja: '{船|ふな}{便|びん}は{１|いっ}か{月|げつ}ぐらいかかります。'
        }
      ]
    },
    {
      pattern: 'Period に Number {回|かい}',

      items: [
        {
          prompt: {
            vi: 'Mỗi tuần tôi đi thư viện 1 lần. (viết １回 ngay sau １週間に)',
            en: 'I go to the library once a week. (write １回 right after １週間に)'
          },
          ja: '{１週|いっしゅう}{間|かん}に{１回|いっかい}{図|と}{書|しょ}{館|かん}へ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Mỗi tuần tôi ăn cơm cà ri 3 lần. (dùng カレーライス, viết ３回 ngay sau １週間に)',
            en: 'I eat curry with rice three times a week. (use カレーライス, write ３回 right after １週間に)'
          },
          ja: '{１週|いっしゅう}{間|かん}に{３|さん}{回|かい}カレーライスを{食|た}べます。'
        },
        {
          prompt: {
            vi: 'Mỗi năm tôi đi nước ngoài 1 lần. (viết １回 ngay sau １年に)',
            en: 'I go abroad once a year. (write １回 right after １年に)'
          },
          ja: '{１|いち}{年|ねん}に{１回|いっかい}{外|がい}{国|こく}へ{行|い}きます。'
        },
        {
          prompt: {
            vi: 'Mỗi tháng tôi xem phim 2 lần. (viết ２回 ngay sau １か月に)',
            en: 'I watch movies twice a month. (write ２回 right after １か月に)'
          },
          ja: '{１|いっ}か{月|げつ}に{２|に}{回|かい}{映|えい}{画|が}を{見|み}ます。'
        },
        {
          prompt: {
            vi: 'Mỗi tuần tôi gọi điện cho bố mẹ 1 lần. (dùng かけます, viết １回 ngay sau １週間に)',
            en: 'I call my parents once a week. (use かけます, write １回 right after １週間に)'
          },
          ja: '{１週|いっしゅう}{間|かん}に{１回|いっかい}{両|りょう}{親|しん}に{電|でん}{話|わ}をかけます。'
        }
      ]
    },
    {
      pattern: 'N / Quantity だけ',
      items: [
        {
          prompt: {
            vi: 'Tôi chỉ có một em trai.',
            en: 'I have only one younger brother.'
          },
          ja: '{弟|おとうと}が{一|ひと}{人|り}だけいます。'
        },
        {
          prompt: {
            vi: 'Trong lớp này người nước ngoài chỉ có mình tôi. (dùng で)',
            en: 'In this class, the only foreigner is me. (use で)'
          },
          ja: 'このクラスで{外|がい}{国|こく}{人|じん}は{私|わたし}だけです。'
        },
        {
          prompt: {
            vi: 'Ngày nghỉ chỉ có chủ nhật. (dùng です)',
            en: 'My only day off is Sunday. (use です, start with 休みは)'
          },
          ja: '{休|やす}みは{日|にち}{曜|よう}{日|び}だけです。'
        },
        {
          prompt: {
            vi: 'Anh Alex chỉ có một người anh.',
            en: 'Alex has only one older brother.'
          },
          ja: 'アレックスさんはお{兄|にい}さんが{一|ひと}{人|り}だけいます。'
        },
        {
          prompt: {
            vi: 'Tiếng Nhật thì tôi chỉ hiểu một chút.',
            en: 'I understand only a little Japanese. (use は)'
          },
          ja: '{日|に}{本|ほん}{語|ご}は{少|すこ}しだけわかります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Cho tôi gửi bằng đường biển. (dùng お願いします)',
        en: 'By sea mail, please. (use お願いします)'
      },
      ja: '{船|ふな}{便|びん}でお{願|ねが}いします。'
    },
    {
      prompt: {
        vi: 'Vâng ạ. (nhân viên nói với khách, rất trang trọng)',
        en: 'Certainly. (said by staff to a customer, very formal)'
      },
      ja: 'かしこまりました。'
    },
    {
      prompt: {
        vi: 'Trời đẹp nhỉ. (dùng お天気)',
        en: "Nice weather, isn't it? (use お天気)"
      },
      ja: 'いいお{天|てん}{気|き}ですね。'
    },
    {
      prompt: {
        vi: 'Anh/Chị đi ra ngoài đấy à?',
        en: 'Are you going out?'
      },
      ja: 'お{出|で}かけですか？'
    },
    {
      prompt: {
        vi: 'Tôi ra ga một lát. (đáp khi được hỏi đi đâu đấy)',
        en: "I'm just going to the station. (reply when asked where you are going)"
      },
      ja: 'ちょっと{駅|えき}まで。'
    },
    {
      prompt: {
        vi: 'Anh/Chị đi nhé.',
        en: 'See you later. / Have a good day. (said by the person staying to the person leaving)'
      },
      ja: '{行|い}ってらっしゃい。'
    },
    {
      prompt: {
        vi: 'Tôi đi đây.',
        en: "I'm off. (said by the person leaving)"
      },
      ja: '{行|い}ってきます。'
    }
  ]
};
