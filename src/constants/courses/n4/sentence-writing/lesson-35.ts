import type { Bilingual } from '@/i18n/bilingual.ts';
import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson35SentenceWriting: LessonSentenceWriting<Bilingual> = {
  grammar: [
    {
      pattern: 'V-ば',
      items: [
        {
          prompt: {
            vi: 'Khi mùa xuân đến thì hoa nở.',
            en: 'When spring comes, the flowers bloom.'
          },
          ja: '{春|はる}に なれば、{花|はな}が {咲|さ}きます。'
        },
        {
          prompt: {
            vi: 'Khi mùa thu đến thì lá đổi màu.',
            en: 'When fall comes, the color of the leaves changes.'
          },
          ja: '{秋|あき}に なれば、{葉|は}の {色|いろ}が {変|か}わります。'
        },
        {
          prompt: {
            vi: 'Nếu trời đẹp thì có thể thấy hòn đảo ở phía bên kia.',
            en: 'If the weather is good, you can see an island over there.'
          },
          ja: '{天|てん}{気|き}が よければ、{向|む}こうに {島|しま}が {見|み}えます。'
        },
        {
          prompt: {
            vi: 'Nếu kéo cần gạt này thì máy sẽ dừng.',
            en: 'If you pull this lever, the machine stops.'
          },
          ja: 'この レバーを {引|ひ}けば、{機|き}{械|かい}が {止|と}まります。'
        },
        {
          prompt: {
            vi: 'Nếu không có sự cho phép thì không thể lên tầng thượng.',
            en: "If you don't have permission, you can't go to the rooftop."
          },
          ja: '{許|きょ}{可|か}が なければ、{屋|おく}{上|じょう}へ {行|い}く ことは できません。'
        },
        {
          prompt: {
            vi: 'Nếu uống thuốc này thì sẽ khỏi ngay.',
            en: "If you take this medicine, you'll get better right away."
          },
          ja: 'この {薬|くすり}を {飲|の}めば、すぐ {治|なお}ります。'
        }
      ]
    },
    {
      pattern: 'N なら',
      items: [
        {
          prompt: {
            vi: 'Nếu là leo núi thì đi bằng xe buýt đêm rất tiện.',
            en: "If it's mountain climbing, going by overnight bus is convenient."
          },
          ja: '{山|やま}{登|のぼ}りなら、{夜|や}{行|こう}バスで {行|い}くのが {便|べん}{利|り}ですよ。'
        },
        {
          prompt: {
            vi: 'Nếu là khu trượt tuyết thì Hokkaido là hay nhất.',
            en: "If it's a ski resort you want, Hokkaido is good."
          },
          ja: 'スキー{場|じょう}なら、{北|ほっ}{海|かい}{道|どう}が いいですよ。'
        },
        {
          prompt: {
            vi: 'Nếu là du lịch thì tốt nhất nên hỏi ở công ty du lịch.',
            en: "If it's travel, asking at a travel agency is best."
          },
          ja: '{旅|りょ}{行|こう}なら、{旅|りょ}{行|こう}{社|しゃ}で {聞|き}くのが いちばんです。'
        },
        {
          prompt: {
            vi: 'Nếu là lịch sử thì ở ngôi chùa trong khu phố có thể biết chuyện ngày xưa.',
            en: "If it's history, you can learn about the old days at the temple in the neighborhood."
          },
          ja: '{歴|れき}{史|し}なら、{近|きん}{所|じょ}の お{寺|てら}で {昔|むかし}の ことが わかります。'
        },
        {
          prompt: {
            vi: 'Nếu là du lịch nước ngoài thì khách sạn gần cảng rất tiện.',
            en: "If it's an overseas trip, a hotel near the port is convenient."
          },
          ja: '{海|かい}{外|がい}{旅|りょ}{行|こう}なら、{港|みなと}の {近|ちか}くの ホテルが {便|べん}{利|り}です。'
        },
        {
          prompt: {
            vi: 'Ờ, tôi không biết. Nếu vậy thì hãy hỏi người biết rõ hơn.',
            en: "Well, I don't know. In that case, please ask someone who knows more about it. (use 詳しい)"
          },
          ja: 'さあ、わかりません。それなら、もっと {詳|くわ}しい {人|ひと}に {聞|き}いて ください。'
        },
        {
          prompt: {
            vi: 'Nếu cần thì hãy dùng thiết bị này.',
            en: 'If necessary, please use this equipment.'
          },
          ja: '{必|ひつ}{要|よう}なら、この {設|せつ}{備|び}を {使|つか}って ください。'
        }
      ]
    },
    {
      pattern: '{疑|ぎ}{問|もん}{詞|し} + V-ば いいですか',

      items: [
        {
          prompt: {
            vi: 'Tôi muốn đánh dấu tròn. Nên bấm phím nào?',
            en: 'I want to mark it with a circle. Which key should I press?'
          },
          ja: '{丸|まる}を {付|つ}けたいんですが、どの キーを {押|お}せば いいですか。'
        },
        {
          prompt: {
            vi: 'Nên nhập furigana ở đâu? Nhập phía trên tên.',
            en: 'Where should I enter the furigana? You enter it above the name.'
          },
          ja: 'ふりがなは どこに {入|にゅう}{力|りょく}すれば いいですか。……{名|な}{前|まえ}の {上|うえ}に {入|にゅう}{力|りょく}します。'
        },
        {
          prompt: {
            vi: 'Dây rèm cửa bị đứt rồi. Nên làm thế nào?',
            en: 'The curtain cord broke. What should I do?'
          },
          ja: 'カーテンの ひもが {切|き}れました。どうすれば いいですか。'
        },
        {
          prompt: {
            vi: 'Nồi cơm điện bị hỏng. Nên hỏi ai?',
            en: 'The rice cooker is broken. Who should I ask?'
          },
          ja: '{炊|すい}{飯|はん}{器|き}が {壊|こわ}れたんですが、だれに {聞|き}けば いいですか。'
        },
        {
          prompt: {
            vi: 'Tôi muốn biết cách dùng đúng. Nên đọc gì?',
            en: 'I want to know the correct way to use it. What should I read?'
          },
          ja: '{正|ただ}しい {使|つか}い{方|かた}を {知|し}りたいんですが、{何|なに}を {読|よ}めば いいですか。'
        },
        {
          prompt: {
            vi: 'Nên click nút nào? Click vào nút tròn này.',
            en: 'Which button should I click? You click this round button.'
          },
          ja: 'どの ボタンを クリックすれば いいですか。……この {丸|まる}い ボタンを クリックします。'
        }
      ]
    },
    {
      pattern: '～ば ～ほど',
      items: [
        {
          prompt: {
            vi: 'Tục ngữ càng biết nhiều càng thấy thú vị.',
            en: 'The more you know about proverbs, the more interesting they are.'
          },
          ja: '{諺|ことわざ}は {知|し}れば {知|し}るほど おもしろいです。'
        },
        {
          prompt: {
            vi: 'Tôi giao lưu với nhiều người. Càng giao lưu thì quan hệ càng sâu sắc.',
            en: 'I mix with all kinds of people. The more we mix, the deeper our relationships become.'
          },
          ja: 'いろいろな {人|ひと}と {交|まじ}わります。{交|まじ}われば {交|まじ}わるほど、{関|かん}{係|けい}が {深|ふか}く なります。'
        },
        {
          prompt: {
            vi: 'Tôi chơi thân với bạn cùng lớp. Càng nói chuyện càng vui.',
            en: "I'm good friends with my classmates. The more we talk, the more fun it gets."
          },
          ja: 'クラスの {友|とも}{達|だち}と {仲|なか}よくします。{話|はな}せば {話|はな}すほど、{楽|たの}しく なります。'
        },
        {
          prompt: {
            vi: 'Càng có nhiều cơ hội thì tiếng Nhật càng giỏi.',
            en: 'The more chances you have, the better your Japanese gets.'
          },
          ja: '{機|き}{会|かい}が あれば あるほど、{日|に}{本|ほん}{語|ご}が {上|じょう}{手|ず}に なります。'
        },
        {
          prompt: {
            vi: 'Tôi đánh dấu tròn vào câu trả lời đúng. Càng học thì dấu tròn càng nhiều.',
            en: 'I mark the correct answers with circles. The more I study, the more circles there are.'
          },
          ja: '{正|ただ}しい {答|こた}えに {丸|まる}を {付|つ}けます。{勉|べん}{強|きょう}すれば するほど、{丸|まる}が {増|ふ}えます。'
        },
        {
          prompt: {
            vi: 'Tiền càng tiêu càng ít đi, rồi sẽ khó khăn.',
            en: "The more money you spend, the less you have, and then you're in trouble."
          },
          ja: 'お{金|かね}は {使|つか}えば {使|つか}うほど {少|すく}なく なって、{困|こま}ります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: {
        vi: 'Anh/chị biết chỗ nào hay không?',
        en: 'Do you know a good place?'
      },
      ja: 'いい {所|ところ}、{知|し}っていますか。'
    },
    {
      prompt: {
        vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy.',
        en: 'In that case, Kusatsu or Shiga-Kogen would be good.'
      },
      ja: 'それなら、{草|くさ}{津|つ}か {志|し}{賀|が}{高|こう}{原|げん}が いいですよ。'
    },
    {
      prompt: {
        vi: 'Chúng ta dừng ở đây nhé.',
        en: "Let's finish here."
      },
      ja: 'これで おわりましょう。'
    }
  ]
};
