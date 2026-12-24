import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson35SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'V-ば',
      items: [
        {
          prompt: { vi: 'Khi mùa xuân đến thì hoa nở.' },
          ja: '{春|はる}に なれば、{花|はな}が {咲|さ}きます。'
        },
        {
          prompt: { vi: 'Khi mùa thu đến thì lá đổi màu.' },
          ja: '{秋|あき}に なれば、{葉|は}の {色|いろ}が {変|か}わります。'
        },
        {
          prompt: { vi: 'Nếu trời đẹp thì có thể thấy hòn đảo ở phía bên kia.' },
          ja: '{天|てん}{気|き}が よければ、{向|む}こうに {島|しま}が {見|み}えます。'
        },
        {
          prompt: { vi: 'Nếu kéo cần gạt này thì máy sẽ dừng.' },
          ja: 'この レバーを {引|ひ}けば、{機|き}{械|かい}が {止|と}まります。'
        },
        {
          prompt: { vi: 'Nếu không có sự cho phép thì không thể lên tầng thượng.' },
          ja: '{許|きょ}{可|か}が なければ、{屋|おく}{上|じょう}へ {行|い}く ことは できません。'
        },
        {
          prompt: { vi: 'Nếu uống thuốc này thì sẽ khỏi ngay.' },
          ja: 'この {薬|くすり}を {飲|の}めば、すぐ {治|なお}ります。'
        }
      ]
    },
    {
      pattern: 'N なら',
      items: [
        {
          prompt: { vi: 'Nếu là leo núi thì đi bằng xe buýt đêm rất tiện.' },
          ja: '{山|やま}{登|のぼ}りなら、{夜|や}{行|こう}バスで {行|い}くのが {便|べん}{利|り}ですよ。'
        },
        {
          prompt: { vi: 'Nếu là khu trượt tuyết thì Hokkaido là hay nhất.' },
          ja: 'スキー{場|じょう}なら、{北|ほっ}{海|かい}{道|どう}が いいですよ。'
        },
        {
          prompt: { vi: 'Nếu là du lịch thì tốt nhất nên hỏi ở công ty du lịch.' },
          ja: '{旅|りょ}{行|こう}なら、{旅|りょ}{行|こう}{社|しゃ}で {聞|き}くのが いちばんです。'
        },
        {
          prompt: {
            vi: 'Nếu là lịch sử thì ở ngôi chùa trong khu phố có thể biết chuyện ngày xưa.'
          },
          ja: '{歴|れき}{史|し}なら、{近|きん}{所|じょ}の お{寺|てら}で {昔|むかし}の ことが わかります。'
        },
        {
          prompt: { vi: 'Nếu là du lịch nước ngoài thì khách sạn gần cảng rất tiện.' },
          ja: '{海|かい}{外|がい}{旅|りょ}{行|こう}なら、{港|みなと}の {近|ちか}くの ホテルが {便|べん}{利|り}です。'
        },
        {
          prompt: { vi: 'Ờ, tôi không biết. Nếu vậy thì hãy hỏi người biết rõ hơn.' },
          ja: 'さあ、わかりません。それなら、もっと {詳|くわ}しい {人|ひと}に {聞|き}いて ください。'
        },
        {
          prompt: { vi: 'Nếu cần thì hãy dùng thiết bị này.' },
          ja: '{必|ひつ}{要|よう}なら、この {設|せつ}{備|び}を {使|つか}って ください。'
        }
      ]
    },
    {
      pattern: '{疑|ぎ}{問|もん}{詞|し} + V-ば いいですか',

      items: [
        {
          prompt: { vi: 'Tôi muốn đánh dấu tròn. Nên bấm phím nào?' },
          ja: '{丸|まる}を {付|つ}けたいんですが、どの キーを {押|お}せば いいですか。'
        },
        {
          prompt: { vi: 'Nên nhập furigana ở đâu? Nhập phía trên tên.' },
          ja: 'ふりがなは どこに {入|にゅう}{力|りょく}すれば いいですか。……{名|な}{前|まえ}の {上|うえ}に {入|にゅう}{力|りょく}します。'
        },
        {
          prompt: { vi: 'Dây rèm cửa bị đứt rồi. Nên làm thế nào?' },
          ja: 'カーテンの ひもが {切|き}れました。どうすれば いいですか。'
        },
        {
          prompt: { vi: 'Nồi cơm điện bị hỏng. Nên hỏi ai?' },
          ja: '{炊|すい}{飯|はん}{器|き}が {壊|こわ}れたんですが、だれに {聞|き}けば いいですか。'
        },
        {
          prompt: { vi: 'Tôi muốn biết cách dùng đúng. Nên đọc gì?' },
          ja: '{正|ただ}しい {使|つか}い{方|かた}を {知|し}りたいんですが、{何|なに}を {読|よ}めば いいですか。'
        },
        {
          prompt: { vi: 'Nên click nút nào? Click vào nút tròn này.' },
          ja: 'どの ボタンを クリックすれば いいですか。……この {丸|まる}い ボタンを クリックします。'
        }
      ]
    },
    {
      pattern: '～ば ～ほど',
      items: [
        {
          prompt: { vi: 'Tục ngữ càng biết nhiều càng thấy thú vị.' },
          ja: '{諺|ことわざ}は {知|し}れば {知|し}るほど おもしろいです。'
        },
        {
          prompt: { vi: 'Tôi giao lưu với nhiều người. Càng giao lưu thì quan hệ càng sâu sắc.' },
          ja: 'いろいろな {人|ひと}と {交|まじ}わります。{交|まじ}われば {交|まじ}わるほど、{関|かん}{係|けい}が {深|ふか}く なります。'
        },
        {
          prompt: { vi: 'Tôi chơi thân với bạn cùng lớp. Càng nói chuyện càng vui.' },
          ja: 'クラスの {友|とも}{達|だち}と {仲|なか}よくします。{話|はな}せば {話|はな}すほど、{楽|たの}しく なります。'
        },
        {
          prompt: { vi: 'Càng có nhiều cơ hội thì tiếng Nhật càng giỏi.' },
          ja: '{機|き}{会|かい}が あれば あるほど、{日|に}{本|ほん}{語|ご}が {上|じょう}{手|ず}に なります。'
        },
        {
          prompt: {
            vi: 'Tôi đánh dấu tròn vào câu trả lời đúng. Càng học thì dấu tròn càng nhiều.'
          },
          ja: '{正|ただ}しい {答|こた}えに {丸|まる}を {付|つ}けます。{勉|べん}{強|きょう}すれば するほど、{丸|まる}が {増|ふ}えます。'
        },
        {
          prompt: { vi: 'Tiền càng tiêu càng ít đi, rồi sẽ khó khăn.' },
          ja: 'お{金|かね}は {使|つか}えば {使|つか}うほど {少|すく}なく なって、{困|こま}ります。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Anh/chị biết chỗ nào hay không?' },
      ja: 'いい {所|ところ}、{知|し}っていますか。'
    },
    {
      prompt: { vi: 'Nếu thế thì Kusatsu hoặc Shiga-Kogen hay đấy.' },
      ja: 'それなら、{草|くさ}{津|つ}か {志|し}{賀|が}{高|こう}{原|げん}が いいですよ。'
    },
    {
      prompt: { vi: 'Chúng ta dừng ở đây nhé.' },
      ja: 'これで おわりましょう。'
    }
  ]
};
