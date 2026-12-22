import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson37SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N1 に N2 が V-passive',
      items: [
        {
          prompt: {
            en: 'I was praised by the teacher.',
            vi: 'Tôi được giáo viên khen.'
          },
          ja: '{先|せん}{生|せい}に {褒|ほ}められました。'
        },
        {
          prompt: {
            en: 'I was scolded by my father.',
            vi: 'Tôi bị bố mắng.'
          },
          ja: '{父|ちち}に しかられました。'
        },
        {
          prompt: {
            en: 'I was invited to a date by a friend.',
            vi: 'Tôi được bạn rủ đi hẹn hò.'
          },
          ja: '{友|とも}だちに デートに {誘|さそ}われました。'
        },
        {
          prompt: {
            en: "I was invited to a friend's wedding.",
            vi: 'Tôi được mời dự đám cưới của bạn.'
          },
          ja: '{友|とも}だちの {結|けっ}{婚|こん}{式|しき}に {招|しょう}{待|たい}されました。'
        },
        {
          prompt: { en: 'My mother asked me to do the shopping.', vi: 'Tôi bị mẹ nhờ đi mua đồ.' },
          ja: '{母|はは}に {買|か}い{物|もの}を {頼|たの}まれました。'
        },
        {
          prompt: {
            en: 'I rode my bike on the sidewalk and got warned by a police officer.',
            vi: 'Tôi đạp xe trên vỉa hè và bị cảnh sát nhắc nhở.'
          },
          ja: '{自|じ}{転|てん}{車|しゃ}で {歩|ほ}{道|どう}を {走|はし}って、{警|けい}{官|かん}に {注|ちゅう}{意|い}されました。'
        }
      ]
    },
    {
      pattern: 'N1 に N2 を V-passive',
      items: [
        {
          prompt: {
            en: 'A thief stole my bag (on me).',
            vi: 'Kẻ trộm lấy cắp túi của tôi.'
          },
          ja: '{泥|どろ}{棒|ぼう}に かばんを {取|と}られました。'
        },
        {
          prompt: {
            en: 'Someone stepped on my foot.',
            vi: 'Ai đó dẫm vào chân tôi.'
          },
          ja: 'だれかに {足|あし}を {踏|ふ}まれました。'
        },
        {
          prompt: {
            en: 'My younger brother broke my phone (on me).',
            vi: 'Em trai làm hỏng điện thoại của tôi.'
          },
          ja: '{弟|おとうと}に {携|けい}{帯|たい}を {壊|こわ}されました。'
        },
        {
          prompt: {
            en: 'A child made my shirt dirty.',
            vi: 'Một trẻ làm bẩn áo tôi.'
          },
          ja: '{子|こ}どもに シャツを {汚|よご}されました。'
        },
        {
          prompt: {
            en: 'A mouse chewed my bread (on me).',
            vi: 'Chuột ăn mất bánh mì của tôi.'
          },
          ja: '{鼠|ねずみ}に パンを {食|た}べられました。'
        }
      ]
    },
    {
      pattern: 'N が V-passive (event)',
      items: [
        {
          prompt: {
            en: 'An international conference will be held in Tokyo next year.',
            vi: 'Năm sau một hội nghị quốc tế sẽ được tổ chức ở Tokyo.'
          },
          ja: '{来|らい}{年|ねん} {東|とう}{京|きょう}で {国|こく}{際|さい}{会|かい}{議|ぎ}が {行|おこな}われます。'
        },
        {
          prompt: {
            en: 'Rice is exported from this country.',
            vi: 'Gạo được xuất khẩu từ nước này.'
          },
          ja: 'この {国|くに}から {米|こめ}が {輸|ゆ}{出|しゅつ}されます。'
        },
        {
          prompt: {
            en: 'Oil is imported into Japan.',
            vi: 'Dầu mỏ được nhập khẩu vào Nhật.'
          },
          ja: '{日|に}{本|ほん}へ {石|せき}{油|ゆ}が {輸|ゆ}{入|にゅう}されます。'
        },
        {
          prompt: {
            en: 'This book was translated into what language?',
            vi: 'Cuốn sách này được dịch sang tiếng gì?'
          },
          ja: 'この {本|ほん}は {何|なに}{語|ご}に {翻|ほん}{訳|やく}されましたか。'
        },
        {
          prompt: {
            en: 'Instant noodles were invented in the 20th century.',
            vi: 'Mì ăn liền được phát minh vào thế kỷ 20.'
          },
          ja: 'インスタントラーメンは 20{世|せい}{紀|き}に {発|はつ}{明|めい}されました。'
        },
        {
          prompt: {
            en: 'A new star has been discovered.',
            vi: 'Một ngôi sao mới đã được phát hiện.'
          },
          ja: '{新|あたら}しい {星|ほし}が {発|はっ}{見|けん}されました。'
        },
        {
          prompt: {
            en: 'Horyuji was built in the 7th century.',
            vi: 'Chùa Horyuji được xây vào thế kỷ 7.'
          },
          ja: '{法|ほう}{隆|りゅう}{寺|じ}は 7{世|せい}{紀|き}に {建|た}てられました。'
        },
        {
          prompt: {
            en: 'A summer festival is held at this temple every year.',
            vi: 'Ở ngôi chùa này năm nào cũng tổ chức lễ hội mùa hè.'
          },
          ja: 'この お{寺|てら}では {毎|まい}{年|とし} {夏|なつ}{祭|まつ}りが {開|ひら}かれます。'
        }
      ]
    },
    {
      pattern: 'N から / N で {作|つく}ります',

      items: [
        {
          prompt: {
            en: 'Beer is made from barley.',
            vi: 'Bia được làm từ lúa mạch.'
          },
          ja: 'ビールは {麦|むぎ}から {作|つく}ります。'
        },
        {
          prompt: {
            en: 'This snack is made from rice.',
            vi: 'Món ăn vặt này làm từ gạo.'
          },
          ja: 'この お{菓|か}{子|し}は {米|こめ}から {作|つく}ります。'
        },
        {
          prompt: { en: 'Plastic is made from oil.', vi: 'Nhựa được làm từ dầu mỏ.' },
          ja: 'プラスチックは {石|せき}{油|ゆ}から {作|つく}ります。'
        },
        {
          prompt: {
            en: 'This ring is made of real gold.',
            vi: 'Chiếc nhẫn này làm bằng vàng thật.'
          },
          ja: 'この {指|ゆび}{輪|わ}は {本|ほん}{物|もの}の {金|きん}で {作|つく}りました。'
        },
        {
          prompt: {
            en: 'Japanese houses long ago were made of wood and paper.',
            vi: 'Nhà Nhật ngày xưa được làm bằng gỗ và giấy.'
          },
          ja: '{昔|むかし}の {日|に}{本|ほん}の {家|いえ}は {木|き}と {紙|かみ}で {作|つく}りました。'
        }
      ]
    },
    {
      pattern:
        'N の {中|なか} / {外|そと} / {上|うえ} / {下|した} / {前|まえ} / {後|うし}ろ / {右|みぎ} / {左|ひだり}',

      items: [
        {
          prompt: {
            en: 'There is a beautiful pond in front of the temple.',
            vi: 'Có một hồ đẹp trước chùa.'
          },
          ja: 'お{寺|てら}の {前|まえ}に {美|うつく}しい {池|いけ}が あります。'
        },
        {
          prompt: {
            en: 'An explanation of the temple is written on the left of the gate.',
            vi: 'Bên trái cổng có ghi lời giới thiệu về ngôi chùa.'
          },
          ja: '{門|もん}の {左|ひだり}に お{寺|てら}の {説|せつ}{明|めい}が {書|か}いて あります。'
        },
        {
          prompt: {
            en: 'Please wait outside the hall.',
            vi: 'Hãy đợi bên ngoài hội trường.'
          },
          ja: '{会|かい}{場|じょう}の {外|そと}で {待|ま}って ください。'
        },
        {
          prompt: { en: 'The key is on the desk.', vi: 'Chìa khóa ở trên bàn đấy.' },
          ja: '{鍵|かぎ}は {机|つくえ}の {上|うえ}に ありますよ。'
        },
        {
          prompt: {
            en: 'The cat is hiding under the bed.',
            vi: 'Con mèo đang trốn dưới gầm giường.'
          },
          ja: 'ベッドの {下|した}に {猫|ねこ}が {隠|かく}れています。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        en: 'It is beautiful, is it not?',
        vi: 'Đẹp quá nhỉ.'
      },
      ja: 'きれいですね。'
    },
    {
      prompt: {
        en: 'Can we go inside?',
        vi: 'Có vào được bên trong không?'
      },
      ja: '{中|なか}に {入|はい}れますか。'
    }
  ]
};
