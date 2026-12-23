import type { LessonSentenceWriting } from '@/types/course.ts';

export const n5Lesson11SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'ひとつ … とお / 〜にん / 〜だい / 〜まい / 〜かい',

      items: [
        {
          prompt: { en: 'Please give me one apple.', vi: 'Cho tôi một quả táo.' },
          ja: 'りんごを {一|ひと}つ ください。'
        },
        {
          prompt: { en: 'I bought two mandarin oranges.', vi: 'Tôi đã mua hai quả quýt.' },
          ja: 'みかんを {二|ふた}つ {買|か}いました。'
        },
        {
          prompt: { en: 'There are three sandwiches.', vi: 'Có ba cái bánh sandwich.' },
          ja: 'サンドイッチが {三|みっ}つ あります。'
        },
        {
          prompt: { en: 'I ate four ice creams.', vi: 'Tôi đã ăn bốn cây kem.' },
          ja: 'アイスクリームを {四|よっ}つ {食|た}べました。'
        },
        {
          prompt: { en: 'There are three people in the class.', vi: 'Trong lớp có ba người.' },
          ja: 'クラスに 3{人|にん} います。'
        },
        {
          prompt: { en: 'There are two computers.', vi: 'Có hai máy tính.' },
          ja: 'パソコンが 2{台|だい} あります。'
        },
        {
          prompt: { en: 'Please give me five stamps.', vi: 'Cho tôi năm tem.' },
          ja: '{切|きっ}{手|て}を 5{枚|まい} ください。'
        },
        {
          prompt: { en: 'I go twice a week.', vi: 'Tôi đi hai lần một tuần.' },
          ja: '{一|いっ}{週|しゅう}{間|かん}に 2{回|かい} {行|い}きます。'
        }
      ]
    },
    {
      pattern: 'いくつ / {何|なん} + Counter',

      items: [
        {
          prompt: { en: 'How many apples are there?', vi: 'Có mấy quả táo?' },
          ja: 'りんごは いくつ ありますか。'
        },
        {
          prompt: { en: 'How many people are there?', vi: 'Có bao nhiêu người?' },
          ja: '{何|なん}{人|にん} いますか。'
        },
        {
          prompt: {
            en: 'How many 80-yen stamps are you buying?',
            vi: 'Anh mua mấy con tem 80 yên?'
          },
          ja: '80{円|えん}の {切|きっ}{手|て}を {何|なん}{枚|まい} {買|か}いますか。'
        },
        {
          prompt: {
            en: 'How many people are in your family? ...Four.',
            vi: 'Gia đình anh có mấy người? ...4 người.'
          },
          ja: 'ご{家|か}{族|ぞく}は {何|なん}{人|にん}ですか。……4{人|にん}です。'
        },
        {
          prompt: {
            en: 'How many computers are there in the office?',
            vi: 'Văn phòng có mấy cái máy tính?'
          },
          ja: '{事|じ}{務|む}{所|しょ}に パソコンは {何|なん}{台|だい} ありますか。'
        }
      ]
    },
    {
      pattern: 'どのくらい / 〜ぐらい / かかります',
      items: [
        {
          prompt: {
            en: 'How long does it take to the station? ...About ten minutes on foot.',
            vi: 'Đến ga mất bao lâu? ...Đi bộ khoảng 10 phút.'
          },
          ja: '{駅|えき}まで どのくらい かかりますか。……{歩|ある}いて 10{分|ぷん}ぐらいです。'
        },
        {
          prompt: {
            en: 'It takes about three hours from Tokyo to Osaka by shinkansen.',
            vi: 'Từ Tokyo đến Osaka đi Shinkansen mất khoảng 3 tiếng.'
          },
          ja: '{東|とう}{京|きょう}から {大|おお}{阪|さか}まで {新|しん}{幹|かん}{線|せん}で 3{時|じ}{間|かん}ぐらい かかります。'
        },
        {
          prompt: {
            en: 'Airmail takes about five days.',
            vi: 'Thư hàng không mất khoảng năm ngày.'
          },
          ja: '{航|こう}{空|くう}{便|びん}は {5日|いつか}ぐらい かかります。'
        },
        {
          prompt: {
            en: 'Surface mail takes about one month.',
            vi: 'Thư đường biển mất khoảng một tháng.'
          },
          ja: '{船|ふな}{便|びん}は 1か{月|げつ}ぐらい かかります。'
        }
      ]
    },
    {
      pattern: 'Period に Number {回|かい}',

      items: [
        {
          prompt: { en: 'I take a day off once a week.', vi: 'Tôi nghỉ một lần một tuần.' },
          ja: '{一|いっ}{週|しゅう}{間|かん}に 1{回|かい} {休|やす}みます。'
        },
        {
          prompt: { en: 'I eat curry three times a week.', vi: 'Tôi ăn cà ri ba lần một tuần.' },
          ja: '{一|いっ}{週|しゅう}{間|かん}に 3{回|かい} カレーライスを {食|た}べます。'
        },
        {
          prompt: {
            en: 'I go to a foreign country once a year.',
            vi: 'Tôi đi nước ngoài một lần một năm.'
          },
          ja: '{一|いち}{年|ねん}に 1{回|かい} {外|がい}{国|こく}へ {行|い}きます。'
        },
        {
          prompt: { en: 'I watch a movie twice a month.', vi: 'Một tháng tôi xem phim hai lần.' },
          ja: '{一|いっ}か{月|げつ}に 2{回|かい} {映|えい}{画|が}を {見|み}ます。'
        },
        {
          prompt: { en: 'I call my parents once a week.', vi: 'Tôi gọi bố mẹ một lần một tuần.' },
          ja: '{一|いっ}{週|しゅう}{間|かん}に 1{回|かい} {両|りょう}{親|しん}に {電|でん}{話|わ}します。'
        }
      ]
    },
    {
      pattern: 'N / Quantity だけ',
      items: [
        {
          prompt: { en: 'I have only one younger brother.', vi: 'Tôi chỉ có một em trai.' },
          ja: '{弟|おとうと}が {一|ひと}{人|り} だけ います。'
        },
        {
          prompt: {
            en: 'I am the only foreigner in this class.',
            vi: 'Trong lớp này người nước ngoài chỉ có mình tôi.'
          },
          ja: 'この クラスで {外|がい}{国|こく}{人|じん}は {私|わたし}だけです。'
        },
        {
          prompt: { en: 'My only day off is Sunday.', vi: 'Tôi chỉ được nghỉ mỗi Chủ nhật.' },
          ja: '{休|やす}みは {日|にち}{曜|よう}{日|び}だけです。'
        },
        {
          prompt: {
            en: 'Alex has only one older brother.',
            vi: 'Anh Alex chỉ có một người anh.'
          },
          ja: 'アレックスさんは お{兄|にい}さんが {一|ひと}{人|り} だけ います。'
        },
        {
          prompt: {
            en: 'I understand just a little Japanese.',
            vi: 'Tiếng Nhật thì tôi chỉ hiểu một chút.'
          },
          ja: '{日|に}{本|ほん}{語|ご}は {少|すこ}しだけ わかります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { en: 'Certainly. / Understood (polite).', vi: 'Vâng, tôi đã rõ ạ.' },
      ja: 'かしこまりました。'
    },
    {
      prompt: { en: 'Nice weather, is it not?', vi: 'Trời đẹp nhỉ.' },
      ja: 'いい お{天|てん}{気|き}ですね。'
    },
    {
      prompt: { en: 'Are you going out?', vi: 'Anh/Chị đi ra ngoài đấy à?' },
      ja: 'お{出|で}かけですか。'
    },
    {
      prompt: { en: 'Just to the station for a bit.', vi: 'Tôi đi đến ga một chút.' },
      ja: 'ちょっと {駅|えき}まで。'
    },
    {
      prompt: { en: 'See you. / Take care (to someone leaving).', vi: 'Anh/Chị đi nhé.' },
      ja: '{行|い}ってらっしゃい。'
    },
    {
      prompt: { en: 'I am off. / I will be back.', vi: 'Tôi đi đây.' },
      ja: '{行|い}ってきます。'
    }
  ]
};
