import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson34SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'N の／V-た とおりに、V',
      items: [
        {
          prompt: {
            vi: 'Lắp đồ nội thất theo sách hướng dẫn.',
            en: 'I assemble the furniture according to the instruction manual.'
          },
          ja: '{説|せつ}{明|めい}{書|しょ}の とおりに、{家|か}{具|ぐ}を {組|く}み{立|た}てます。'
        },
        {
          prompt: {
            vi: 'Anh thử làm đúng như tôi vừa làm xem.',
            en: 'Please try doing it exactly as I did.'
          },
          ja: '{私|わたし}が やった とおりに、やって みて ください。'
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
          ja: '{仕|し}{事|ごと}の あとで、いっしょに {飲|の}みに {行|い}きませんか。'
        },
        {
          prompt: {
            vi: 'Ăn tối xong tôi đi dạo.',
            en: 'I take a walk after eating dinner.'
          },
          ja: '{晩|ばん}ご{飯|はん}を {食|た}べた あとで、{散|さん}{歩|ぽ}します。'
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
          ja: 'しょうゆか ソースを つけて {食|た}べて ください。'
        },
        {
          prompt: {
            vi: 'Tôi thắt dây an toàn rồi lái.',
            en: 'I drive with my seat belt on.'
          },
          ja: 'シートベルトを して {運|うん}{転|てん}します。'
        }
      ]
    },
    {
      pattern: 'V-ないで ＋ V',
      items: [
        {
          prompt: {
            vi: 'Tôi lỡ ra ngoài mà không mang ô.',
            en: 'I accidentally went out without taking an umbrella. (use 〜てしまう)'
          },
          ja: '{傘|かさ}を {持|も}たないで {出|で}かけて しまいました。'
        },
        {
          prompt: {
            vi: 'Vỏ rau đừng vứt đi, dùng để nấu canh.',
            en: "I don't throw away the vegetable peels but use them in soup."
          },
          ja: '{野|や}{菜|さい}の {皮|かわ}は {捨|す}てないで、スープに {使|つか}います。'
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
      ja: 'これで いいですか。'
    },
    {
      prompt: {
        vi: 'Như thế nào ạ?',
        en: 'How is it? (polite)'
      },
      ja: 'いかがですか。'
    }
  ]
};
