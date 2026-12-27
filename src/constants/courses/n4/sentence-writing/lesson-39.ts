import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson39SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'Sentence から、Sentence',
      items: [
        {
          prompt: {
            vi: 'Không trả lời được câu hỏi trong bài kiểm tra nên tôi thất vọng.',
            en: "I couldn't answer the questions on the test, so I was disappointed. (use から)"
          },
          ja: 'テストの {問|もん}{題|だい}に {答|こた}えられなかったから、がっかりしました。'
        },
        {
          prompt: {
            vi: 'Vì có động đất nên tàu điện đang ngừng chạy.',
            en: 'There was an earthquake, so the trains are stopped. (use から)'
          },
          ja: '{地|じ}{震|しん}が あったから、{電|でん}{車|しゃ}が {止|と}まっています。'
        },
        {
          prompt: {
            vi: 'Đường vắng nên tôi đến sớm.',
            en: 'The roads were empty, so I arrived early. (use から)'
          },
          ja: '{道|みち}が すいていたから、{早|はや}く {着|つ}きました。'
        },
        {
          prompt: {
            vi: 'Cả nhà đều bình an nên tôi yên tâm.',
            en: 'Everyone in my family was safe, so I felt relieved. (use から)'
          },
          ja: '{家|か}{族|ぞく}が みんな {無|ぶ}{事|じ}だったから、{安|あん}{心|しん}しました。'
        },
        {
          prompt: {
            vi: 'Ngày nào cũng cãi nhau nên hai người đã ly hôn.',
            en: 'They quarreled every day, so the two of them got divorced. (use から)'
          },
          ja: '{毎|まい}{日|にち} けんかを していたから、{二|ふた}{人|り}は {離|り}{婚|こん}しました。'
        },
        {
          prompt: {
            vi: 'Tối nào cũng ăn muộn nên tôi đã lên cân.',
            en: 'I ate late every night, so I ended up gaining weight. (use から)'
          },
          ja: '{毎|まい}{晩|ばん} {遅|おそ}く {食|た}べたから、{太|ふと}って しまいました。'
        },
        {
          prompt: {
            vi: 'Ngày nào cũng đi bộ một tiếng nên tôi đã gầy đi một chút.',
            en: 'I walked for an hour every day, so I lost a little weight. (use から)'
          },
          ja: '{毎|まい}{日|にち} １{時|じ}{間|かん} {歩|ある}いたから、{少|すこ}し やせました。'
        },
        {
          prompt: {
            vi: 'Con chó tôi nuôi đã chết nên tôi rất buồn.',
            en: "My pet dog died, so I'm very sad. (use 飼う and から)"
          },
          ja: '{飼|か}っていた {犬|いぬ}が {死|し}んだから、とても {悲|かな}しいです。'
        }
      ]
    },
    {
      pattern: 'Sentence ので、Sentence',
      items: [
        {
          prompt: {
            vi: 'Thao tác phức tạp quá, anh chỉ tôi cách dùng được không?',
            en: 'The operation is complicated, so could you please show me how to use it? (very polite, use ので)'
          },
          ja: '{操|そう}{作|さ}が {複|ふく}{雑|ざつ}なので、{使|つか}い{方|かた}を {教|おし}えて いただけませんか。'
        },
        {
          prompt: {
            vi: 'Có nguy cơ sóng thần nên đừng đến gần bờ biển.',
            en: "There is a danger of a tsunami, so please don't go near the coast. (use ので)"
          },
          ja: '{津|つ}{波|なみ}の {危|き}{険|けん}が あるので、{海|かい}{岸|がん}に {近|ちか}づかないで ください。'
        },
        {
          prompt: {
            vi: 'Bão đến nên chuyến dã ngoại bị hủy.',
            en: 'A typhoon is coming, so the hike is canceled. (use ので)'
          },
          ja: '{台|たい}{風|ふう}が {来|く}る ので、ハイキングは {中|ちゅう}{止|し}です。'
        },
        {
          prompt: {
            vi: 'Đang có sấm sét nên đừng ra ngoài.',
            en: "It's thundering, so please don't go outside. (use ので)"
          },
          ja: '{雷|かみなり}が {鳴|な}っているので、{外|そと}に {出|で}ないで ください。'
        },
        {
          prompt: {
            vi: 'Đường đông nên tiền taxi bị đắt lên.',
            en: 'The roads were crowded, so the taxi fare got expensive. (use ので)'
          },
          ja: '{道|みち}が {込|こ}んでいたので、タクシー{代|だい}が {高|たか}く なりました。'
        },
        {
          prompt: {
            vi: 'Tôi bị đau đầu, tôi về sớm có được không?',
            en: 'I have a headache, so may I go home early? (use ので)'
          },
          ja: '{頭|あたま}が {痛|いた}いので、{早|はや}く {帰|かえ}っても いいですか。'
        }
      ]
    },
    {
      pattern: 'V-て / i-adj くて / na-adj で / N で',
      items: [
        {
          prompt: {
            vi: 'Được khen trước mặt mọi người nên tôi thấy ngượng.',
            en: 'I was praised in front of everyone, so I was embarrassed. (use the て form)'
          },
          ja: 'みんなの {前|まえ}で {褒|ほ}められて、{恥|は}ずかしかったです。'
        },
        {
          prompt: {
            vi: 'Bánh mì này cứng quá, không ăn được.',
            en: "This bread is so hard that I can't eat it."
          },
          ja: 'この パンは {硬|かた}くて {食|た}べられません。'
        },
        {
          prompt: {
            vi: 'Nghe tin đó tôi đã rất ngạc nhiên.',
            en: 'I was surprised to hear that news.'
          },
          ja: 'その ニュースを {聞|き}いて、びっくりしました。'
        },
        {
          prompt: {
            vi: 'Cái thùng vướng nên tôi không đi được.',
            en: "The box is in the way, so I can't walk. (use で)"
          },
          ja: '{箱|はこ}が {邪|じゃ}{魔|ま}で {歩|ある}けません。'
        },
        {
          prompt: {
            vi: 'Bên trong nhà ga phức tạp quá nên tôi bị lạc.',
            en: 'The inside of the station was complicated, so I got lost. (use で)'
          },
          ja: '{駅|えき}の {中|なか}が {複|ふく}{雑|ざつ}で、{道|みち}に {迷|まよ}いました。'
        },
        {
          prompt: {
            vi: 'Thi đỗ rồi, tôi vui lắm.',
            en: "I'm happy that I passed the exam."
          },
          ja: '{試|し}{験|けん}に {合|ごう}{格|かく}して、うれしいです。'
        },
        {
          prompt: {
            vi: 'Công việc bận quá nên tôi không đi dự tiệc được.',
            en: "I was busy with work, so I couldn't go to the party. (use the て form)"
          },
          ja: '{仕|し}{事|ごと}が {忙|いそが}しくて、パーティーに {行|い}けませんでした。'
        }
      ]
    },
    {
      pattern: '{途|と}{中|ちゅう}で',

      items: [
        {
          prompt: {
            vi: 'Trên đường đến công ty tôi đã va phải một chiếc xe đạp.',
            en: 'On my way here to the office, I crashed into a bicycle.'
          },
          ja: '{会|かい}{社|しゃ}へ {来|く}る {途|と}{中|ちゅう}で、{自|じ}{転|てん}{車|しゃ}に ぶつかりました。'
        },
        {
          prompt: {
            vi: 'Đang đi dạo thì trời đổ mưa.',
            en: 'It started to rain in the middle of my walk.'
          },
          ja: '{散|さん}{歩|ぽ}の {途|と}{中|ちゅう}で、{雨|あめ}が {降|ふ}って きました。'
        },
        {
          prompt: {
            vi: 'Trên đường đi dã ngoại tôi lạc.',
            en: 'I got lost in the middle of a hike.'
          },
          ja: 'ハイキングの {途|と}{中|ちゅう}で {道|みち}に {迷|まよ}いました。'
        },
        {
          prompt: {
            vi: 'Trên đường đến trường tôi đã thấy một vụ tai nạn.',
            en: 'On my way to school, I saw an accident.'
          },
          ja: '{学|がっ}{校|こう}へ {行|い}く {途|と}{中|ちゅう}で、{事|じ}{故|こ}を {見|み}ました。'
        },
        {
          prompt: {
            vi: 'Trên đường về tôi ghé siêu thị.',
            en: 'On my way home, I stopped by the supermarket.'
          },
          ja: '{帰|かえ}る {途|と}{中|ちゅう}で、スーパーに {寄|よ}りました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Xin lỗi tôi đến muộn.',
        en: "I'm sorry I'm late."
      },
      ja: '{遅|ち}{刻|こく}して すみません。'
    },
    {
      prompt: {
        vi: 'Anh/chị đã vất vả quá.',
        en: 'Thank you for your hard work. (to a coworker when the work is done)'
      },
      ja: 'お{疲|つか}れさまでした。'
    }
  ]
};
