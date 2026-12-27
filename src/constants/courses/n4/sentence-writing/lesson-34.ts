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
            vi: 'Gập giấy theo đường kẻ.',
            en: 'I fold the paper along the line.'
          },
          ja: '{線|せん}の とおりに、{紙|かみ}を {折|お}ります。'
        },
        {
          prompt: {
            vi: 'Làm theo mũi tên trên hình.',
            en: 'I move forward, following the arrow in the diagram. (use 進む)'
          },
          ja: '{図|ず}の {矢|や}{印|じるし}の とおりに、{進|すす}みます。'
        },
        {
          prompt: {
            vi: 'Tôi đánh răng đúng như nha sĩ đã chỉ.',
            en: 'I brush my teeth just as I learned from the dentist.'
          },
          ja: '{歯|は}{医|い}{者|しゃ}さんに {習|なら}った とおりに、{歯|は}を {磨|みが}いています。'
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
        },
        {
          prompt: {
            vi: 'Xem phim xong chúng tôi ăn ở nhà hàng.',
            en: 'After watching a movie, we had a meal at a restaurant.'
          },
          ja: '{映|えい}{画|が}を {見|み}た あとで、レストランで {食|しょく}{事|じ}しました。'
        },
        {
          prompt: {
            vi: 'Cắt rau xong thì cho vào nồi.',
            en: 'After cutting the vegetables, I put them in the pot.'
          },
          ja: '{野|や}{菜|さい}を {切|き}った あとで、なべに {入|い}れます。'
        },
        {
          prompt: {
            vi: 'Nghe giải thích xong rồi hãy đặt câu hỏi.',
            en: 'Please ask questions after you listen to the explanation.'
          },
          ja: '{説|せつ}{明|めい}を {聞|き}いた あとで、{質|しつ}{問|もん}して ください。'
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
        },
        {
          prompt: {
            vi: 'Tôi đặt trứng lên trên cơm rồi ăn.',
            en: 'I put an egg on top of the rice and eat it.'
          },
          ja: 'ご{飯|はん}の {上|うえ}に {卵|たまご}を {載|の}せて {食|た}べます。'
        },
        {
          prompt: {
            vi: 'Tôi cho gia vị trước rồi om.',
            en: 'I put in the seasoning first and then simmer it.'
          },
          ja: '{先|さき}に {調|ちょう}{味|み}{料|りょう}を {入|い}れて {煮|に}ます。'
        },
        {
          prompt: {
            vi: 'Cắt hành tây rồi cho vào nồi.',
            en: 'I cut the onion and put it in the pot.'
          },
          ja: '{玉|たま}ねぎを {切|き}って、なべに {入|い}れます。'
        }
      ]
    },
    {
      pattern: 'V-ないで ＋ V',
      items: [
        {
          prompt: {
            vi: 'Món sushi này hãy ăn mà không chấm xì dầu.',
            en: 'Please eat this sushi without dipping it in soy sauce.'
          },
          ja: 'この すしは しょうゆを つけないで {食|た}べて ください。'
        },
        {
          prompt: {
            vi: 'Tôi lỡ ra ngoài mà không mang ô.',
            en: 'I accidentally went out without taking an umbrella. (use 〜てしまう)'
          },
          ja: '{傘|かさ}を {持|も}たないで {出|で}かけて しまいました。'
        },
        {
          prompt: {
            vi: 'Thử đọc câu này mà không dùng từ điển xem.',
            en: 'Please try reading this sentence without using a dictionary.'
          },
          ja: '{辞|じ}{書|しょ}を {使|つか}わないで、この {文|ぶん}を {読|よ}んで みて ください。'
        },
        {
          prompt: {
            vi: 'Vỏ rau đừng vứt đi, dùng để nấu canh.',
            en: "I don't throw away the vegetable peels but use them in soup."
          },
          ja: '{野|や}{菜|さい}の {皮|かわ}は {捨|す}てないで、スープに {使|つか}います。'
        },
        {
          prompt: {
            vi: 'Tôi đi làm mà không ăn sáng.',
            en: 'I went to work without eating breakfast.'
          },
          ja: '{朝|あさ}ご{飯|はん}を {食|た}べないで {会|かい}{社|しゃ}へ {行|い}きました。'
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
