import type { LessonSentenceWriting } from '@/types/course.ts';

export const n4Lesson41SentenceWriting: LessonSentenceWriting = {
  grammar: [
    {
      pattern: 'N を あげます / N を くれます / N を もらいます',
      items: [
        {
          prompt: { vi: 'Trưởng ban đã tặng tôi chiếc khăn tay nhân dịp sinh nhật.' },
          ja: '{課|か}{長|ちょう}が {誕|たん}{生|じょう}{日|び}に ハンカチを くださいました。'
        },
        {
          prompt: { vi: 'Tôi cho em trai mấy món đồ chơi cũ.' },
          ja: '{弟|おとうと}に {古|ふる}い おもちゃを やりました。'
        },
        {
          prompt: { vi: 'Tôi cho khỉ thức ăn.' },
          ja: '{猿|さる}に えさを やります。'
        },
        {
          prompt: { vi: 'Bạn tôi gửi cho tôi tấm bưu thiếp từ nơi du lịch.' },
          ja: '{友|とも}{達|だち}が {旅|りょ}{行|こう}{先|さき}から {絵|え}はがきを くれました。'
        },
        {
          prompt: { vi: 'Tôi cho anh Tanaka cái tua vít mà tôi không dùng.' },
          ja: '{田|た}{中|なか}さんに {使|つか}わない ドライバーを あげました。'
        },
        {
          prompt: { vi: 'Dịp Tết tôi được bà cho tiền mừng tuổi.' },
          ja: 'お{正|しょう}{月|がつ}に {祖|そ}{母|ぼ}から お{年|とし}{玉|だま}を いただきました。'
        },
        {
          prompt: { vi: 'Mẹ tặng tôi đôi tất tự tay đan.' },
          ja: '{母|はは}が {手|て}{作|づく}りの {靴|くつ}{下|した}を くれました。'
        },
        {
          prompt: { vi: 'Tôi tặng em gái đôi găng tay vào ngày sinh nhật.' },
          ja: '{妹|いもうと}の {誕|たん}{生|じょう}{日|び}に {手|て}{袋|ぶくろ}を あげました。'
        }
      ]
    },
    {
      pattern: '～て あげます / ～て もらいます / ～て くれます',
      items: [
        {
          prompt: { vi: 'Thầy sửa phát âm giúp tôi.' },
          ja: '{先|せん}{生|せい}が {発|はつ}{音|おん}を {直|なお}して くれます。'
        },
        {
          prompt: { vi: 'Bạn tôi dạy ngữ pháp cho tôi.' },
          ja: '{友|とも}{達|だち}が {文|ぶん}{法|ぽう}を {教|おし}えて くれます。'
        },
        {
          prompt: { vi: 'Tôi đọc sách tranh cho em gái.' },
          ja: '{私|わたし}は {妹|いもうと}に {絵|え}{本|ほん}を {読|よ}んで あげます。'
        },
        {
          prompt: { vi: 'Tôi được đàn anh chỉ cách làm việc.' },
          ja: '{先|せん}{輩|ぱい}に {仕|し}{事|ごと}の やり{方|かた}を {教|おし}えて もらいました。'
        },
        {
          prompt: { vi: 'Tôi đã dẫn người bị lạc đường ra tận ga.' },
          ja: '{道|みち}に {迷|まよ}った {人|ひと}を {駅|えき}まで {案|あん}{内|ない}して あげました。'
        },
        {
          prompt: { vi: 'Hồi nhỏ tôi hay được bà kể chuyện cổ tích.' },
          ja: '{子|こ}どもの とき、よく {祖|そ}{母|ぼ}に {昔|むかし}{話|ばなし}を して もらいました。'
        }
      ]
    },
    {
      pattern: '～て ください / ～ていただけませんか',
      items: [
        {
          prompt: { vi: 'Xin hãy nói đôi lời.' },
          ja: '{一|ひと}{言|こと} {言|い}って ください。'
        },
        {
          prompt: { vi: 'Anh/chị bật máy lạnh giúp được không?' },
          ja: '{冷|れい}{房|ぼう}を つけて いただけませんか。'
        },
        {
          prompt: { vi: 'Nếu có quyển sách nào hay thì cho tôi mượn nhé.' },
          ja: 'おもしろい {本|ほん}が あったら、{貸|か}して ください。'
        },
        {
          prompt: { vi: 'Anh có thể đến dự cuộc họp ngày mai được không?' },
          ja: 'あしたの {会|かい}{議|ぎ}に {来|き}て いただけませんか。'
        },
        {
          prompt: { vi: 'Hãy kiểm tra đồ bên trong hộp.' },
          ja: '{箱|はこ}の {中|なか}{身|み}を {確|たし}かめて ください。'
        },
        {
          prompt: { vi: 'Mỗi người lấy hai cái bánh nhé.' },
          ja: 'お{菓|か}{子|し}は {一|ひと}{人|り} {二|ふた}つずつ {取|と}って ください。'
        }
      ]
    },
    {
      pattern: 'N に V-て あげます (commemorative)',
      items: [
        {
          prompt: { vi: 'Tôi tặng đĩa làm quà cưới.' },
          ja: '{結|けっ}{婚|こん}の お{祝|いわ}いに {皿|さら}を あげます。'
        },
        {
          prompt: { vi: 'Tôi tặng hoa làm quà thăm bệnh.' },
          ja: '{入|にゅう}{院|いん}の お{見|み}{舞|ま}いに {花|はな}を あげます。'
        },
        {
          prompt: { vi: 'Tôi tặng ảnh làm quà cho cặp đôi.' },
          ja: '{二|ふた}{人|り}の {記|き}{念|ねん}に {写|しゃ}{真|しん}を あげます。'
        },
        {
          prompt: { vi: 'Tôi tặng bố cà vạt làm quà Ngày của Cha.' },
          ja: '{父|ちち}の {日|ひ}の プレゼントに ネクタイを あげました。'
        },
        {
          prompt: { vi: 'Cả lớp chụp ảnh chung làm kỷ niệm tốt nghiệp.' },
          ja: '{卒|そつ}{業|ぎょう}の {記|き}{念|ねん}に みんなで {写|しゃ}{真|しん}を {撮|と}りました。'
        },
        {
          prompt: { vi: 'Tôi gửi hoa để mừng sinh nhật mẹ.' },
          ja: '{母|はは}の {誕|たん}{生|じょう}{日|び}の お{祝|いわ}いに {花|はな}を {贈|おく}りました。'
        }
      ]
    }
  ],
  phrases: [
    {
      prompt: { vi: 'Chúc mừng đám cưới.' },
      ja: '{結|けっ}{婚|こん} おめでとう ございます。'
    },
    {
      prompt: { vi: 'Chúc hai người hạnh phúc.' },
      ja: 'どうぞ お{幸|しあわ}せに。'
    }
  ]
};
