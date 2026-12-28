import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson36SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-dict / V-ない ＋ ように、V',
      items: [
        {
          prompt: {
            vi: 'Tôi viết chữ to để người ngồi sau cũng nhìn thấy.',
            en: 'I write in big letters so that the people at the back can see too.'
          },
          ja: '{後|うし}ろの{人|ひと}にも{見|み}えるように、{大|おお}きい{字|じ}で{書|か}きます。'
        },
        {
          prompt: {
            vi: 'Tôi cho thức ăn vào tủ lạnh để không bị thiu.',
            en: "I put food in the refrigerator so that it doesn't go bad."
          },
          ja: '{食|た}べ{物|もの}が{腐|くさ}らないように、{冷|れい}{蔵|ぞう}{庫|こ}に{入|い}れます。'
        }
      ]
    },
    {
      pattern: 'V-dict ＋ ように なります',
      items: [
        {
          prompt: {
            vi: 'Cuối cùng tôi cũng đọc được báo tiếng Nhật.',
            en: 'I can finally read Japanese newspapers.'
          },
          ja: 'やっと{日|に}{本|ほん}{語|ご}の{新|しん}{聞|ぶん}が{読|よ}めるようになりました。'
        },
        {
          prompt: {
            vi: 'Con tôi đã chịu ăn rau rồi.',
            en: 'My child has started eating vegetables.'
          },
          ja: '{子|こ}どもが{野|や}{菜|さい}を{食|た}べるようになりました。'
        }
      ]
    },
    {
      pattern: 'V-dict / V-ない ＋ ように します',
      items: [
        {
          prompt: {
            vi: 'Hãy cố gắng đừng đến họp muộn.',
            en: 'Please try not to be late for the meeting.'
          },
          ja: '{会|かい}{議|ぎ}には{遅|おく}れないようにしてください。'
        },
        {
          prompt: {
            vi: 'Tôi cố gắng tiết kiệm tiền hàng tháng.',
            en: 'I try to save money every month.'
          },
          ja: '{毎|まい}{月|つき}、{貯|ちょ}{金|きん}するようにしています。'
        }
      ]
    },
    {
      pattern: 'い-adj-く / な-adj に ＋ V',
      items: [
        {
          prompt: {
            vi: 'Anh/Chị viết tên to lên nhé.',
            en: 'Please write your name in big letters.'
          },
          ja: '{名|な}{前|まえ}を{大|おお}きく{書|か}いてください。'
        },
        {
          prompt: {
            vi: 'Tôi đã dọn phòng sạch sẽ.',
            en: 'I cleaned my room until it was spotless.'
          },
          ja: '{部|へ}{屋|や}をきれいに{掃|そう}{除|じ}しました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/Chị có làm điều gì đặc biệt không ạ? (kính ngữ)',
        en: 'Do you do anything special? (respectful)'
      },
      ja: '{何|なに}か{特|とく}{別|べつ}なことをしていらっしゃいますか？'
    },
    {
      prompt: {
        vi: 'Anh/Chị chịu khó vận động cả đầu óc lẫn cơ thể nhỉ. (kính ngữ)',
        en: "You really keep both your mind and your body active, don't you? (respectful)"
      },
      ja: '{頭|あたま}と{体|からだ}をよく{使|つか}っていらっしゃるんですね。'
    },
    {
      prompt: {
        vi: 'Tôi cố gắng vận động mỗi ngày.',
        en: 'I make an effort to exercise every day.'
      },
      ja: '{毎|まい}{日|にち}{運|うん}{動|どう}するようにしています。'
    }
  ]
};
