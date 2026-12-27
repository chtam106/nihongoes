import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson47SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} そうです',

      items: [
        {
          prompt: {
            vi: 'Theo tin tức, tuần sau tổng thống sẽ đến Nhật.',
            en: 'According to the news, the president (of a country) is coming to Japan next week.'
          },
          ja: 'ニュースに よると、{大|だい}{統|とう}{領|りょう}が {来|らい}{週|しゅう} {日|に}{本|ほん}に {来|く}る そうです。'
        },
        {
          prompt: {
            vi: 'Nghe nói gần đây cô ấy đã đính hôn.',
            en: 'I hear she got engaged recently.'
          },
          ja: '{彼|かの}{女|じょ}は {最|さい}{近|きん} {婚|こん}{約|やく}した そうです。'
        },
        {
          prompt: {
            vi: 'Theo dự báo thời tiết, ngày mai trời sẽ mưa.',
            en: 'According to the weather forecast, it will rain tomorrow.'
          },
          ja: '{天|てん}{気|き}{予|よ}{報|ほう}に よると、あしたは {雨|あめ}が {降|ふ}る そうです。'
        },
        {
          prompt: {
            vi: 'Nghe nói thầy dạy khoa học đó rất nghiêm.',
            en: 'I hear that science teacher over there is very strict.'
          },
          ja: 'あの {科|か}{学|がく}の {先|せん}{生|せい}は とても {厳|きび}しい そうです。'
        },
        {
          prompt: {
            vi: 'Nghe nói quán ramen trước ga rất ngon.',
            en: 'I hear the ramen shop in front of the station is very good.'
          },
          ja: '{駅|えき}{前|まえ}の ラーメン{屋|や}は とても おいしい そうです。'
        },
        {
          prompt: {
            vi: 'Nghe nói hai người quen nhau ở đám cưới của một người bạn.',
            en: "I hear the two of them met at a friend's wedding."
          },
          ja: '{二|ふた}{人|り}は {友|とも}{達|だち}の {結|けっ}{婚|こん}{式|しき}で {知|し}り{合|あ}った そうです。'
        },
        {
          prompt: {
            vi: 'Nghe nói dân số thị trấn này từ nay sẽ giảm.',
            en: "I hear this town's population will go down from now on."
          },
          ja: 'この {町|まち}の {人|じん}{口|こう}は これから {減|へ}る そうです。'
        }
      ]
    },
    {
      pattern: 'N / Adj / V {普|ふ}{通|つう}{形|けい} ようです',

      items: [
        {
          prompt: {
            vi: 'Có vẻ như cô ấy có người yêu.',
            en: 'It seems she has found a boyfriend. (use どうも)'
          },
          ja: 'どうも {恋|こい}{人|びと}が できた ようです。'
        },
        {
          prompt: {
            vi: 'Hình như đối phương là một người nam ở công ty.',
            en: 'It seems her partner is a man from the office.'
          },
          ja: '{相|あい}{手|て}は {会|かい}{社|しゃ}の {男|だん}{性|せい}の ようです。'
        },
        {
          prompt: {
            vi: 'Phòng bên cạnh có vẻ không có ai.',
            en: 'It seems there is no one in the next room.'
          },
          ja: '{隣|となり}の {部|へ}{屋|や}は だれも いない ようです。'
        },
        {
          prompt: {
            vi: 'Bên ngoài có vẻ đang mưa.',
            en: 'It seems to be raining outside.'
          },
          ja: '{外|そと}は {雨|あめ}が {降|ふ}っている ようです。'
        },
        {
          prompt: {
            vi: 'Anh Tanaka có vẻ bị cảm rồi.',
            en: 'It seems Mr. Tanaka has caught a cold.'
          },
          ja: '{田|た}{中|なか}さんは {風|か}{邪|ぜ}を ひいた ようです。'
        },
        {
          prompt: {
            vi: 'Đường đông quá nhỉ. Hình như có tai nạn.',
            en: "The road is crowded, isn't it? It seems there was an accident."
          },
          ja: '{道|みち}が {込|こ}んでいますね。{事|じ}{故|こ}が あった ようです。'
        }
      ]
    },
    {
      pattern: 'N が します',
      items: [
        {
          prompt: {
            vi: 'Có mùi gì đó đang cháy.',
            en: "There's a smell of something burning."
          },
          ja: '{何|なに}か {燃|も}える においが します。'
        },
        {
          prompt: {
            vi: 'Bên ngoài có tiếng gió mạnh.',
            en: "There's a sound of strong wind outside."
          },
          ja: '{外|そと}で {強|つよ}い {風|かぜ}の {音|おと}が します。'
        },
        {
          prompt: {
            vi: 'Tôi nghe thấy xe cảnh sát và xe cấp cứu.',
            en: 'I can hear the sound of a police car and an ambulance.'
          },
          ja: 'パトカーと {救|きゅう}{急|きゅう}{車|しゃ}の {音|おと}が します。'
        },
        {
          prompt: {
            vi: 'Bông hoa này có mùi thơm.',
            en: 'This flower has a nice smell.'
          },
          ja: 'この {花|はな}は いい においが します。'
        },
        {
          prompt: {
            vi: 'Món canh này có vị lạ.',
            en: 'This soup has a strange taste.'
          },
          ja: 'この スープは {変|へん}な {味|あじ}が します。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Theo báo thì ngày mai trời mưa.',
        en: 'According to the newspaper, it will rain tomorrow.'
      },
      ja: '{新|しん}{聞|ぶん}に よると、あしたは {雨|あめ}が {降|ふ}る そうです。'
    },
    {
      prompt: {
        vi: 'Có vẻ như chị ấy mới có người yêu.',
        en: 'It seems she has a new boyfriend. (use どうも)'
      },
      ja: 'どうも {恋|こい}{人|びと}が できた ようです。'
    }
  ]
};
