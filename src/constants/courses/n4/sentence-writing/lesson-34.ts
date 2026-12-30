import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson34SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N の／V-た とおりに、V',
      items: [
        {
          prompt: {
            vi: 'Tôi lắp đồ nội thất theo sách hướng dẫn.',
            en: 'I assemble the furniture according to the instruction manual.'
          },
          ja: '{説|せつ}{明|めい}{書|しょ}のとおりに、{家|か}{具|ぐ}を{組|く}み{立|た}てます。'
        },
        {
          prompt: {
            vi: 'Anh/Chị hãy làm đúng như tôi vừa làm.',
            en: 'Please do it exactly as I did.'
          },
          ja: '{私|わたし}がやったとおりに、やってください。'
        }
      ]
    },
    {
      pattern: 'N の／V-た あとで、V',
      items: [
        {
          prompt: {
            vi: 'Sau giờ làm đi uống cùng nhau không?',
            en: 'Would you like to go for a drink together after work?'
          },
          ja: '{仕|し}{事|ごと}のあとで、いっしょに{飲|の}みに{行|い}きませんか？'
        },
        {
          prompt: {
            vi: 'Ăn tối xong tôi đi dạo.',
            en: 'I take a walk after eating dinner.'
          },
          ja: '{晩|ばん}ご{飯|はん}を{食|た}べたあとで、{散|さん}{歩|ぽ}します。'
        }
      ]
    },
    {
      pattern: 'V-て ＋ V',
      items: [
        {
          prompt: {
            vi: 'Hãy chấm xì dầu hoặc nước sốt rồi ăn.',
            en: 'Please eat it dipped in soy sauce or sauce.'
          },
          ja: 'しょうゆかソースをつけて{食|た}べてください。'
        },
        {
          prompt: {
            vi: 'Tôi thắt dây an toàn khi lái xe.',
            en: 'I drive with my seat belt on.'
          },
          ja: 'シートベルトをして{運|うん}{転|てん}します。'
        }
      ]
    },
    {
      pattern: 'V-ないで ＋ V',
      items: [
        {
          prompt: {
            vi: 'Tôi lỡ ra ngoài mà không mang ô. (dùng ～てしまう)',
            en: 'I accidentally went out without taking an umbrella. (use ～てしまう)'
          },
          ja: '{傘|かさ}を{持|も}たないで{出|で}かけてしまいました。'
        },
        {
          prompt: {
            vi: 'Tôi không đi xe buýt mà đi bộ đến ga.',
            en: 'I walk to the station instead of taking the bus.'
          },
          ja: 'バスに{乗|の}らないで、{駅|えき}まで{歩|ある}いて{行|い}きます。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Như thế này có được không?',
        en: 'Is this all right?'
      },
      ja: 'これでいいですか？'
    },
    {
      prompt: {
        vi: 'Như thế nào ạ? (lịch sự)',
        en: 'How is it? (polite)'
      },
      ja: 'いかがですか？'
    }
  ]
};
