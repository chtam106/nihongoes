import type { ListeningExercise, ListeningSpeaker } from '@/types/listening.ts';
import { spokenDrill, talkDrill } from './jlpt-drill.ts';

/** Everyday voices of the short talks. */
const SPEAKERS: ListeningSpeaker[] = [
  { id: 'f', name: '{女|おんな}の {人|ひと}', gender: 'female', voice: 16 },
  { id: 'm', name: '{男|おとこ}の {人|ひと}', gender: 'male', voice: 52 },
  { id: 'f2', name: '{女|おんな}の {人|ひと}', gender: 'female', voice: 14 },
  { id: 'm2', name: '{男|おとこ}の {人|ひと}', gender: 'male', voice: 13 }
];

/** The four listening question types of the real N5 paper (もんだい1-4), one exercise each. */
export const N5_LISTENING_JLPT: ListeningExercise[] = [
  talkDrill(
    'taskListening',
    {
      id: 'jlpt-task',
      title: { vi: 'もんだい1: Chọn việc cần làm' },
      intro: { vi: 'Nghe câu hỏi trước rồi nghe hội thoại, tìm việc người nói sẽ làm.' },
      instruction: [
        'もんだい{一|いち}では、はじめに しつもんを {聞|き}いて ください。それから {話|はなし}を {聞|き}いて、{一|いち}から {四|よん}の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
        'Ở phần 1, trước tiên hãy nghe câu hỏi. Sau đó nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4.'
      ],
      speakers: SPEAKERS
    },
    [
      {
        scene: [
          '{男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が {話|はな}して います。',
          'Người đàn ông và người phụ nữ đang nói chuyện.'
        ],
        question: [
          '{女|おんな}の {人|ひと}は これから {何|なに}を {買|か}いますか。',
          'Bây giờ người phụ nữ sẽ mua gì?'
        ],
        talk: [
          [
            'f2',
            'スーパーへ {行|い}きます。{何|なに}か いりますか。',
            'Em đi siêu thị đây. Anh có cần gì không?'
          ],
          ['m', 'じゃあ、ぎゅうにゅうを お{願|ねが}いします。', 'Vậy mua giúp anh sữa bò.'],
          ['f2', 'たまごは ありますか。', 'Trứng còn không?'],
          ['m', 'たまごは まだ ありますよ。', 'Trứng thì vẫn còn.']
        ],
        choices: ['ぎゅうにゅう', 'たまご', 'ぎゅうにゅうと たまご', 'パン'],
        answer: 0
      },
      {
        scene: [
          '{学|がっ}{校|こう}で {女|おんな}の {学|がく}{生|せい}と {先|せん}{生|せい}が {話|はな}して います。',
          'Ở trường, học sinh nữ và giáo viên đang nói chuyện.'
        ],
        question: [
          '{学|がく}{生|せい}は あした {何|なに}を もって {来|き}ますか。',
          'Ngày mai học sinh mang gì đến?'
        ],
        talk: [
          [
            'f2',
            '{先|せん}{生|せい}、あしたは プールですね。タオルは いりますか。',
            'Thầy ơi, mai học bơi nhỉ. Có cần khăn tắm không ạ?'
          ],
          [
            'm',
            'タオルは {学|がっ}{校|こう}に ありますから、だいじょうぶです。ぼうしを もって {来|き}て ください。',
            'Khăn thì trường có nên không cần đâu. Em mang mũ bơi đến nhé.'
          ],
          ['f2', '{飲|の}み{物|もの}も もって {来|き}ますか。', 'Em có mang cả đồ uống không ạ?'],
          [
            'm',
            'いいえ、{水|みず}は {学|がっ}{校|こう}で {飲|の}む ことが できますよ。',
            'Không cần, nước thì em uống ở trường được mà.'
          ]
        ],
        choices: ['タオル', '{飲|の}み{物|もの}', 'ぼうし', 'タオルと ぼうし'],
        answer: 2
      },
      {
        scene: [
          '{学|がっ}{校|こう}で {先|せん}{生|せい}が {話|はな}して います。',
          'Ở trường, giáo viên đang nói.'
        ],
        question: [
          '{学|がく}{生|せい}は あした {何|なん}{時|じ}に {学|がっ}{校|こう}へ {来|き}ますか。',
          'Ngày mai học sinh đến trường lúc mấy giờ?'
        ],
        talk: [
          [
            'f2',
            'みなさん、あしたは テストですね。テストは {九|く}{時|じ}{半|はん}に はじまります。',
            'Các em, ngày mai kiểm tra rồi nhỉ. Bài kiểm tra bắt đầu lúc 9 giờ rưỡi.'
          ],
          [
            'f2',
            'いつもは {八|はち}{時|じ}{半|はん}に {来|き}ますが、あしたは {九|く}{時|じ}に {来|き}て ください。',
            'Mọi khi các em đến lúc 8 giờ rưỡi, nhưng ngày mai hãy đến lúc 9 giờ.'
          ],
          [
            'f2',
            'テストは {十|じゅう}{時|じ}{半|はん}に おわります。',
            'Bài kiểm tra kết thúc lúc 10 giờ rưỡi.'
          ]
        ],
        choices: [
          '{八|はち}{時|じ}{半|はん}',
          '{九|く}{時|じ}',
          '{九|く}{時|じ}{半|はん}',
          '{十|じゅう}{時|じ}{半|はん}'
        ],
        choicePictures: [
          { kind: 'clock', hour: 8, minute: 30 },
          { kind: 'clock', hour: 9, minute: 0 },
          { kind: 'clock', hour: 9, minute: 30 },
          { kind: 'clock', hour: 10, minute: 30 }
        ],
        answer: 1
      },
      {
        scene: [
          'きょうしつで {女|おんな}の {学|がく}{生|せい}と {男|おとこ}の {学|がく}{生|せい}が {話|はな}して います。',
          'Trong lớp, một học sinh nữ và một học sinh nam đang nói chuyện.'
        ],
        question: ['しゅくだいは {何|なん}ページですか。', 'Bài tập về nhà ở trang mấy?'],
        talk: [
          [
            'm2',
            'きょうの しゅくだいは {十|じゅう}{二|に}ページと {十|じゅう}{三|さん}ページですね。',
            'Bài tập hôm nay là trang 12 và trang 13 nhỉ?'
          ],
          [
            'f',
            'いいえ、{十|じゅう}{二|に}ページは きょう クラスで しましたよ。',
            'Không, trang 12 hôm nay mình làm trên lớp rồi mà.'
          ],
          [
            'm2',
            'あ、そうですね。じゃあ、{十|じゅう}{三|さん}ページだけですか。',
            'À, đúng rồi. Vậy chỉ trang 13 thôi à?'
          ],
          [
            'f',
            'ええ。{十|じゅう}{四|よん}ページは あした クラスで します。',
            'Ừ. Trang 14 thì mai làm trên lớp.'
          ]
        ],
        choices: [
          '{十|じゅう}{二|に}ページ',
          '{十|じゅう}{三|さん}ページ',
          '{十|じゅう}{二|に}ページと {十|じゅう}{三|さん}ページ',
          '{十|じゅう}{四|よん}ページ'
        ],
        answer: 1
      },
      {
        scene: [
          'としょかんで {男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が {話|はな}して います。',
          'Ở thư viện, người đàn ông và người phụ nữ đang nói chuyện.'
        ],
        question: [
          '{男|おとこ}の {人|ひと}は {何|なん}{日|にち}までに {本|ほん}を かえしますか。',
          'Người đàn ông phải trả sách trước ngày mấy?'
        ],
        talk: [
          [
            'm2',
            'この {本|ほん}を かりたいです。{何|なん}{日|にち}までですか。',
            'Tôi muốn mượn cuốn sách này. Mượn được đến ngày mấy?'
          ],
          [
            'f',
            '{二|に}{週|しゅう}{間|かん}ですから、{十|じゅう}{八|はち}{日|にち}までです。',
            'Mượn được hai tuần nên là đến ngày 18.'
          ],
          [
            'm2',
            'うーん、{十|じゅう}{八|はち}{日|にち}から りょこうに {行|い}きます。',
            'Ừm, từ ngày 18 tôi đi du lịch.'
          ],
          [
            'f',
            'じゃあ、{十|じゅう}{七|しち}{日|にち}までに お{願|ねが}いします。{十|じゅう}{六|ろく}{日|にち}は {休|やす}みですから、{気|き}を つけて ください。',
            'Vậy anh trả trước hết ngày 17 nhé. Ngày 16 thư viện nghỉ nên anh lưu ý.'
          ]
        ],
        choices: [
          '{十|じゅう}{四|よっ}{日|か}',
          '{十|じゅう}{六|ろく}{日|にち}',
          '{十|じゅう}{七|しち}{日|にち}',
          '{十|じゅう}{八|はち}{日|にち}'
        ],
        answer: 2
      },
      {
        scene: [
          'うちで {女|おんな}の {人|ひと}と {男|おとこ}の {人|ひと}が {話|はな}して います。',
          'Ở nhà, người phụ nữ và người đàn ông đang nói chuyện.'
        ],
        question: [
          '{男|おとこ}の {人|ひと}は はじめに {何|なに}を しますか。',
          'Người đàn ông làm gì trước tiên?'
        ],
        talk: [
          [
            'f',
            'もうすぐ {友|とも}だちが {来|き}ますね。へやを そうじして ください。',
            'Bạn bè sắp đến rồi. Anh dọn phòng đi nhé.'
          ],
          [
            'm',
            'はい。{飲|の}み{物|もの}も {買|か}いに {行|い}きましょうか。',
            'Ừ. Anh đi mua cả đồ uống nhé?'
          ],
          [
            'f',
            'ええ、そうじの あとで お{願|ねが}いします。あ、まって。その まえに、まどを あけて ください。',
            'Vâng, dọn xong thì anh đi giúp em. À khoan. Trước đó anh mở cửa sổ đã.'
          ],
          ['m', 'わかりました。まどですね。', 'Được rồi. Cửa sổ nhỉ.'],
          ['f', 'わたしは りょうりを {作|つく}ります。', 'Còn em thì nấu ăn.']
        ],
        choices: [
          'へやを そうじします。',
          '{飲|の}み{物|もの}を {買|か}います。',
          'まどを あけます。',
          'りょうりを {作|つく}ります。'
        ],
        answer: 2
      }
    ]
  ),
  talkDrill(
    'pointListening',
    {
      id: 'jlpt-point',
      title: { vi: 'もんだい2: Nghe bắt ý chính' },
      intro: {
        vi: 'Sau câu hỏi có 10 giây để đọc lựa chọn, rồi nghe hội thoại để bắt đúng ý được hỏi.'
      },
      instruction: [
        'もんだい{二|に}では、はじめに しつもんを {聞|き}いて ください。それから {話|はなし}を {聞|き}いて、{一|いち}から {四|よん}の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
        'Ở phần 2, trước tiên hãy nghe câu hỏi. Sau đó nghe hội thoại và chọn một đáp án đúng nhất từ 1 đến 4.'
      ],
      speakers: SPEAKERS
    },
    [
      {
        scene: [
          '{女|おんな}の {人|ひと}と {男|おとこ}の {人|ひと}が {話|はな}して います。',
          'Người phụ nữ và người đàn ông đang nói chuyện.'
        ],
        question: [
          '{男|おとこ}の {人|ひと}は {何|なん}で {会|かい}{社|しゃ}へ {行|い}きますか。',
          'Người đàn ông đi làm bằng gì?'
        ],
        talk: [
          [
            'f',
            '{毎|まい}{朝|あさ} バスで {会|かい}{社|しゃ}へ {行|い}きますか。',
            'Sáng nào anh cũng đi làm bằng xe buýt à?'
          ],
          [
            'm2',
            'いいえ、まえは バスでしたが、{今|いま}は じてんしゃです。',
            'Không, trước đây là xe buýt, còn bây giờ tôi đi xe đạp.'
          ],
          ['f', 'へえ、いいですね。', 'Ồ, hay nhỉ.']
        ],
        choices: ['{電|でん}{車|しゃ}', 'バス', 'じてんしゃ', '{車|くるま}'],
        answer: 2
      },
      {
        scene: [
          '{男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が {話|はな}して います。',
          'Người đàn ông và người phụ nữ đang nói chuyện.'
        ],
        question: [
          '{女|おんな}の {人|ひと}は どうして {新|あたら}しい アパートが {好|す}きですか。',
          'Vì sao người phụ nữ thích căn hộ mới?'
        ],
        talk: [
          [
            'm',
            '{新|あたら}しい アパートは どうですか。{駅|えき}から {近|ちか}いですか。',
            'Căn hộ mới thế nào? Có gần ga không?'
          ],
          [
            'f',
            'いいえ、ちょっと {遠|とお}いです。{歩|ある}いて {二|に}{十|じゅっ}{分|ぷん} かかります。',
            'Không, hơi xa. Đi bộ mất 20 phút.'
          ],
          ['m', 'そうですか。じゃあ、{安|やす}いですか。', 'Vậy à. Thế có rẻ không?'],
          [
            'f',
            'いいえ、{安|やす}く ないです。へやも {小|ちい}さいです。でも、とても しずかですから、{好|す}きです。',
            'Không, không rẻ đâu. Phòng cũng nhỏ. Nhưng rất yên tĩnh nên tôi thích.'
          ]
        ],
        choices: [
          '{駅|えき}から {近|ちか}いから',
          '{安|やす}いから',
          'へやが {大|おお}きいから',
          'しずかだから'
        ],
        answer: 3
      },
      {
        scene: ['{女|おんな}の {人|ひと}が {話|はな}して います。', 'Người phụ nữ đang nói.'],
        question: [
          '{女|おんな}の {人|ひと}は きのうの よる {何|なに}を {食|た}べましたか。',
          'Tối qua người phụ nữ đã ăn gì?'
        ],
        talk: [
          [
            'f2',
            'きのうの よるは、{友|とも}だちと すしを {食|た}べに {行|い}きました。',
            'Tối qua tôi đi ăn sushi với một người bạn.'
          ],
          ['f2', 'でも、{店|みせ}は {休|やす}みでした。', 'Nhưng quán lại nghỉ.'],
          [
            'f2',
            'となりの ラーメンやは {人|ひと}が とても {多|おお}かったです。',
            'Quán ramen bên cạnh thì đông khách quá.'
          ],
          [
            'f2',
            'それで、うちへ {帰|かえ}って、カレーを {作|つく}って {食|た}べました。おいしかったですよ。',
            'Thế là chúng tôi về nhà nấu cà ri ăn. Ngon lắm.'
          ]
        ],
        choices: ['すし', 'ラーメン', 'カレー', '{何|なに}も {食|た}べませんでした。'],
        answer: 2
      },
      {
        scene: [
          '{女|おんな}の {人|ひと}と {男|おとこ}の {人|ひと}が {話|はな}して います。',
          'Người phụ nữ và người đàn ông đang nói chuyện.'
        ],
        question: [
          '{男|おとこ}の {人|ひと}の しごとの {休|やす}みは いつですか。',
          'Người đàn ông được nghỉ làm khi nào?'
        ],
        talk: [
          [
            'f',
            '{土|ど}{曜|よう}{日|び}と {日|にち}{曜|よう}{日|び}は {休|やす}みですか。',
            'Thứ Bảy và Chủ Nhật anh được nghỉ à?'
          ],
          [
            'm2',
            'いいえ、わたしは レストランで はたらいて いますから、{土|ど}{曜|よう}{日|び}と {日|にち}{曜|よう}{日|び}は いちばん いそがしいです。',
            'Không, tôi làm ở nhà hàng nên thứ Bảy và Chủ Nhật là bận nhất.'
          ],
          [
            'f',
            'じゃあ、{休|やす}みは いつですか。{月|げつ}{曜|よう}{日|び}ですか。',
            'Vậy anh nghỉ khi nào? Thứ Hai à?'
          ],
          [
            'm2',
            '{月|げつ}{曜|よう}{日|び}は はたらきます。{火|か}{曜|よう}{日|び}と {水|すい}{曜|よう}{日|び}が {休|やす}みです。',
            'Thứ Hai tôi đi làm. Tôi nghỉ thứ Ba và thứ Tư.'
          ]
        ],
        choices: [
          '{土|ど}{曜|よう}{日|び}と {日|にち}{曜|よう}{日|び}',
          '{月|げつ}{曜|よう}{日|び}',
          '{火|か}{曜|よう}{日|び}と {水|すい}{曜|よう}{日|び}',
          '{月|げつ}{曜|よう}{日|び}と {火|か}{曜|よう}{日|び}'
        ],
        answer: 2
      },
      {
        scene: [
          '{男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が しゃしんを {見|み}て います。',
          'Người đàn ông và người phụ nữ đang xem ảnh.'
        ],
        question: [
          '{女|おんな}の {人|ひと}の おにいさんは どの {人|ひと}ですか。',
          'Anh trai của người phụ nữ là người nào?'
        ],
        talk: [
          [
            'm',
            'これ、かぞくの しゃしんですか。この めがねの {人|ひと}は おにいさんですか。',
            'Đây là ảnh gia đình à? Người đeo kính này là anh trai cô à?'
          ],
          ['f2', 'いいえ、それは おとうとです。', 'Không, đó là em trai tôi.'],
          ['m', 'えっ、おとうとさん？{背|せ}が {高|たか}いですね。', 'Ồ, em trai à? Cao nhỉ.'],
          [
            'f2',
            'ええ。あには こちらの、ぼうしの {人|ひと}です。となりで すわって いるのは {父|ちち}です。',
            'Vâng. Anh trai tôi là người đội mũ ở bên này. Người ngồi bên cạnh là bố tôi.'
          ]
        ],
        choices: [
          'めがねの {人|ひと}',
          'ぼうしの {人|ひと}',
          '{背|せ}が {高|たか}い {人|ひと}',
          'すわって いる {人|ひと}'
        ],
        answer: 1
      },
      {
        scene: [
          '{店|みせ}で {女|おんな}の {人|ひと}と {店|みせ}の {人|ひと}が {話|はな}して います。',
          'Trong cửa hàng, người phụ nữ và nhân viên đang nói chuyện.'
        ],
        question: [
          '{女|おんな}の {人|ひと}は どの かばんを {買|か}いますか。',
          'Người phụ nữ mua chiếc túi nào?'
        ],
        talk: [
          [
            'f',
            'すみません、その {赤|あか}い かばんを {見|み}せて ください。',
            'Xin lỗi, cho tôi xem cái túi màu đỏ kia.'
          ],
          [
            'm2',
            'はい、どうぞ。{大|おお}きいのと {小|ちい}さいのが あります。',
            'Vâng, mời chị. Có cái lớn và cái nhỏ ạ.'
          ],
          [
            'f',
            '{大|おお}きいのが いいですね。でも、{赤|あか}は ちょっと……。{黒|くろ}いのは ありますか。',
            'Tôi thích cái lớn. Nhưng màu đỏ thì hơi... Có màu đen không?'
          ],
          [
            'm2',
            '{黒|くろ}いのは {小|ちい}さいのだけです。',
            'Màu đen thì chỉ còn cái nhỏ thôi ạ.'
          ],
          [
            'f',
            'うーん、{小|ちい}さいのは つかいませんから、じゃあ、{赤|あか}いのを ください。',
            'Ừm, cái nhỏ thì tôi không dùng, vậy cho tôi cái màu đỏ.'
          ]
        ],
        choices: [
          '{赤|あか}くて {大|おお}きい かばん',
          '{赤|あか}くて {小|ちい}さい かばん',
          '{黒|くろ}くて {大|おお}きい かばん',
          '{黒|くろ}くて {小|ちい}さい かばん'
        ],
        answer: 0
      }
    ]
  ),
  spokenDrill(
    'utteranceListening',
    {
      id: 'jlpt-utterance',
      title: { vi: 'もんだい3: Chọn câu nên nói' },
      intro: { vi: 'Đọc tình huống rồi chọn câu nên nói. Ba lựa chọn chỉ được đọc, không in.' },
      instruction: [
        'もんだい{三|さん}では、ばめんの せつめいを {読|よ}みながら しつもんを {聞|き}いて ください。{一|いち}から {三|さん}の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
        'Ở phần 3, hãy vừa đọc phần mô tả tình huống vừa nghe câu hỏi. Chọn một đáp án đúng nhất từ 1 đến 3.'
      ],
      speakers: SPEAKERS
    },
    [
      {
        situation: [
          '{友|とも}だちに プレゼントを もらいました。',
          'Bạn được một người bạn tặng quà.'
        ],
        replyBy: 'f',
        choices: [
          ['どういたしまして。', 'Không có gì.'],
          ['ありがとうございます。', 'Cảm ơn bạn.'],
          ['ごめんなさい。', 'Xin lỗi bạn.']
        ],
        answer: 1
      },
      {
        situation: ['{友|とも}だちの うちに {入|はい}ります。', 'Bạn bước vào nhà một người bạn.'],
        replyBy: 'm',
        choices: [
          ['いらっしゃいませ。', 'Xin mời quý khách.'],
          ['おじゃまします。', 'Tôi xin phép vào nhà.'],
          ['おまたせしました。', 'Xin lỗi đã để bạn đợi.']
        ],
        answer: 1
      },
      {
        situation: [
          '{電|でん}{車|しゃ}で、おばあさんが {立|た}って います。',
          'Trên tàu điện, có một bà cụ đang đứng.'
        ],
        replyBy: 'f2',
        choices: [
          ['どうぞ、すわって ください。', 'Mời bà ngồi ạ.'],
          ['すわっても いいですか。', 'Tôi ngồi được không ạ?'],
          ['すわらないで ください。', 'Xin đừng ngồi ạ.']
        ],
        answer: 0
      },
      {
        situation: [
          '{道|みち}が わかりません。{駅|えき}へ {行|い}きたいです。',
          'Bạn không biết đường. Bạn muốn đến nhà ga.'
        ],
        replyBy: 'm2',
        choices: [
          ['{駅|えき}は {何|なん}{時|じ}ですか。', 'Nhà ga là mấy giờ ạ?'],
          ['{駅|えき}へ {行|い}きましたか。', 'Anh đã đến nhà ga chưa?'],
          ['すみません、{駅|えき}は どこですか。', 'Xin lỗi, nhà ga ở đâu ạ?']
        ],
        answer: 2
      },
      {
        situation: [
          '{先|せん}{生|せい}の {話|はなし}が よく {聞|き}こえませんでした。',
          'Bạn không nghe rõ lời giáo viên nói.'
        ],
        replyBy: 'f',
        choices: [
          ['もう いちど {言|い}いましょうか。', 'Em nói lại một lần nữa nhé?'],
          ['もう いちど お{願|ねが}いします。', 'Xin cô nói lại một lần nữa ạ.'],
          ['もう いちど {聞|き}いて ください。', 'Xin cô nghe lại một lần nữa.']
        ],
        answer: 1
      },
      {
        situation: [
          'しごとが おわりました。{先|さき}に うちへ {帰|かえ}ります。',
          'Bạn đã xong việc và về nhà trước mọi người.'
        ],
        replyBy: 'm',
        choices: [
          ['お{先|さき}に しつれいします。', 'Tôi xin phép về trước ạ.'],
          ['いって らっしゃい。', 'Anh đi nhé.'],
          ['おだいじに。', 'Chúc mau khỏe.']
        ],
        answer: 0
      }
    ]
  ),
  spokenDrill(
    'quickResponse',
    {
      id: 'jlpt-response',
      title: { vi: 'もんだい4: Đáp lại nhanh' },
      intro: { vi: 'Nghe một câu ngắn rồi chọn câu đáp lại phù hợp. Không có gì in trên đề.' },
      instruction: [
        'もんだい{四|よん}は、えなどが ありません。{文|ぶん}を {聞|き}いて、{一|いち}から {三|さん}の {中|なか}から、いちばん いい ものを {一|ひと}つ えらんで ください。',
        'Phần 4 không có tranh. Hãy nghe câu nói và chọn một đáp án đúng nhất từ 1 đến 3.'
      ],
      speakers: SPEAKERS
    },
    [
      {
        remark: ['m', 'おなまえは {何|なん}ですか。', 'Tên cô là gì?'],
        replyBy: 'f',
        choices: [
          ['{学|がく}{生|せい}です。', 'Tôi là sinh viên.'],
          ['{二|に}{十|じゅっ}さいです。', 'Tôi 20 tuổi.'],
          ['マリアです。', 'Tôi là Maria.']
        ],
        answer: 2
      },
      {
        remark: ['f', 'だれと えいがを {見|み}ましたか。', 'Anh đã xem phim với ai?'],
        replyBy: 'm',
        choices: [
          ['えいがかんで {見|み}ました。', 'Tôi xem ở rạp.'],
          ['いもうとと {見|み}ました。', 'Tôi xem với em gái.'],
          ['きのう {見|み}ました。', 'Tôi xem hôm qua.']
        ],
        answer: 1
      },
      {
        remark: [
          'f2',
          'ちょっと あついですね。まどを あけましょうか。',
          'Hơi nóng nhỉ. Để tôi mở cửa sổ nhé?'
        ],
        replyBy: 'm2',
        choices: [
          ['ええ、お{願|ねが}いします。', 'Vâng, nhờ chị.'],
          ['いいえ、まどじゃ ありません。', 'Không, không phải cửa sổ.'],
          ['はい、あつく ないです。', 'Vâng, không nóng.']
        ],
        answer: 0
      },
      {
        remark: ['f2', 'この かさは あなたのですか。', 'Cái ô này là của anh à?'],
        replyBy: 'm2',
        choices: [
          ['はい、かさです。', 'Vâng, đó là cái ô.'],
          ['いいえ、{雨|あめ}じゃ ありません。', 'Không, không phải mưa.'],
          ['いいえ、{田|た}{中|なか}さんのです。', 'Không, của anh Tanaka.']
        ],
        answer: 2
      },
      {
        remark: [
          'm',
          'ここで しゃしんを とっても いいですか。',
          'Tôi chụp ảnh ở đây được không ạ?'
        ],
        replyBy: 'f',
        choices: [
          ['はい、とりました。', 'Vâng, tôi chụp rồi.'],
          ['すみません、ここでは ちょっと……。', 'Xin lỗi, ở đây thì hơi...'],
          ['いいえ、いい しゃしんです。', 'Không, ảnh đẹp đấy.']
        ],
        answer: 1
      },
      {
        remark: ['f', 'お{国|くに}は どちらですか。', 'Anh là người nước nào?'],
        replyBy: 'm2',
        choices: [
          ['あちらです。', 'Ở đằng kia ạ.'],
          ['{来|らい}{月|げつ} {帰|かえ}ります。', 'Tháng sau tôi về.'],
          ['ベトナムです。', 'Việt Nam ạ.']
        ],
        answer: 2
      },
      {
        remark: [
          'f',
          '{日|に}{本|ほん}{語|ご}の テストは むずかしかったですか。',
          'Bài kiểm tra tiếng Nhật có khó không?'
        ],
        replyBy: 'm',
        choices: [
          ['いいえ、かんたんでした。', 'Không, dễ thôi.'],
          ['いいえ、{日|に}{本|ほん}{語|ご}じゃ ありません。', 'Không, không phải tiếng Nhật.'],
          ['はい、テストを します。', 'Vâng, tôi sẽ làm bài kiểm tra.']
        ],
        answer: 0
      }
    ]
  )
];
