import type { ListeningExercise } from '@/types/listening.ts';

/** More N5 listening exercises (see `n5.ts`): everyday conversations, written by hand the same way. */
export const N5_LISTENING_DAILY: ListeningExercise[] = [
  {
    id: 'new-neighbor',
    kind: 'dialogue',
    title: { vi: 'Người hàng xóm mới' },
    intro: { vi: 'Nguyen vừa chuyển đến nên sang chào người hàng xóm Sato.' },
    speakers: [
      { id: 'nguyen', name: 'グエン', gender: 'male', voice: 12 },
      { id: 'sato', name: '{佐|さ}{藤|とう}', gender: 'female', voice: 109 }
    ],
    lines: [
      {
        speakerId: 'nguyen',
        ja: 'はじめまして。きのう となりの へやに {来|き}ました、グエンです。',
        translation: {
          vi: 'Chào bác ạ. Cháu là Nguyen, hôm qua cháu mới chuyển đến phòng bên cạnh.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'あら、はじめまして。{佐|さ}{藤|とう}です。どうぞ よろしく。',
        translation: { vi: 'Ồ, chào cháu. Bác là Sato. Rất vui được làm quen.' }
      },
      {
        speakerId: 'nguyen',
        ja: 'これ、{国|くに}の コーヒーです。どうぞ。',
        translation: { vi: 'Đây là cà phê của nước cháu. Cháu biếu bác ạ.' }
      },
      {
        speakerId: 'sato',
        ja: 'まあ、ありがとうございます！コーヒーは {大|だい}{好|す}きですよ。お{国|くに}は どちらですか。',
        translation: { vi: 'Ôi, cảm ơn cháu! Bác thích cà phê lắm. Cháu là người nước nào?' }
      },
      {
        speakerId: 'nguyen',
        ja: 'ベトナムです。{日|に}{本|ほん}へは {半|はん}{年|とし}まえに {来|き}ました。',
        translation: { vi: 'Cháu là người Việt Nam. Cháu đến Nhật được nửa năm rồi ạ.' }
      },
      {
        speakerId: 'sato',
        ja: 'そうですか。{日|に}{本|ほん}{語|ご}が じょうずですね。{学|がく}{生|せい}さんですか。',
        translation: { vi: 'Vậy à. Cháu giỏi tiếng Nhật nhỉ. Cháu là sinh viên à?' }
      },
      {
        speakerId: 'nguyen',
        ja: 'いいえ、{会|かい}{社|しゃ}いんです。{駅|えき}の {近|ちか}くの {会|かい}{社|しゃ}で はたらいて います。',
        translation: {
          vi: 'Không ạ, cháu là nhân viên công ty. Cháu làm ở một công ty gần nhà ga.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'そうですか。この アパートは ふるいですが、しずかで いいですよ。',
        translation: { vi: 'Vậy à. Khu nhà này cũ nhưng yên tĩnh, ở thích lắm.' }
      },
      {
        speakerId: 'nguyen',
        ja: 'よかったです。あの、この {近|ちか}くに {安|やす}い スーパーは ありますか。',
        translation: { vi: 'May quá ạ. Bác ơi, gần đây có siêu thị nào rẻ không ạ?' }
      },
      {
        speakerId: 'sato',
        ja: 'ありますよ。こうえんの {後|うし}ろに {小|ちい}さい スーパーが あります。よる {十|じゅう}{時|じ}まで あいて います。',
        translation: {
          vi: 'Có chứ. Phía sau công viên có một siêu thị nhỏ. Mở cửa đến 10 giờ tối.'
        }
      },
      {
        speakerId: 'nguyen',
        ja: '{十|じゅう}{時|じ}まで！それは べんりですね。',
        translation: { vi: 'Đến tận 10 giờ ạ! Tiện quá.' }
      },
      {
        speakerId: 'sato',
        ja: 'でも、{水|すい}{曜|よう}{日|び}は {休|やす}みですから、{気|き}を つけて くださいね。',
        translation: { vi: 'Nhưng thứ tư họ nghỉ nên cháu nhớ nhé.' }
      },
      {
        speakerId: 'nguyen',
        ja: 'わかりました。いろいろ ありがとうございます。',
        translation: { vi: 'Vâng ạ. Cháu cảm ơn bác nhiều.' }
      },
      {
        speakerId: 'sato',
        ja: 'こまった ときは、いつでも {言|い}って くださいね。',
        translation: { vi: 'Khi nào gặp khó khăn thì cứ nói với bác nhé.' }
      }
    ],
    questions: [
      {
        id: 'new-neighbor-1',
        prompt: 'グエンさんは {佐|さ}{藤|とう}さんに {何|なに}を あげましたか。',
        choices: ['お{茶|ちゃ}', 'コーヒー', 'おかし', '{花|はな}'],
        answer: 1
      },
      {
        id: 'new-neighbor-2',
        prompt: 'グエンさんは いつ {日|に}{本|ほん}へ {来|き}ましたか。',
        choices: [
          'きのう',
          '{先|せん}{月|げつ}',
          '{半|はん}{年|とし}まえ',
          '{一|いち}{年|ねん}まえ'
        ],
        answer: 2
      },
      {
        id: 'new-neighbor-3',
        prompt: 'グエンさんは どこで はたらいて いますか。',
        choices: [
          '{駅|えき}の {近|ちか}くの {会|かい}{社|しゃ}',
          'こうえんの {後|うし}ろの スーパー',
          '{日|に}{本|ほん}{語|ご}{学|がっ}{校|こう}',
          'きっさてん'
        ],
        answer: 0
      },
      {
        id: 'new-neighbor-4',
        prompt: 'スーパーは どこに ありますか。',
        choices: [
          '{駅|えき}の {前|まえ}',
          'アパートの となり',
          '{会|かい}{社|しゃ}の {近|ちか}く',
          'こうえんの {後|うし}ろ'
        ],
        answer: 3
      },
      {
        id: 'new-neighbor-5',
        prompt: 'スーパーの {休|やす}みは {何|なん}{曜|よう}{日|び}ですか。',
        choices: [
          '{月|げつ}{曜|よう}{日|び}',
          '{火|か}{曜|よう}{日|び}',
          '{水|すい}{曜|よう}{日|び}',
          '{日|にち}{曜|よう}{日|び}'
        ],
        answer: 2
      }
    ]
  },
  {
    id: 'garbage-day',
    kind: 'dialogue',
    title: { vi: 'Ngày đổ rác' },
    intro: { vi: 'Lisa mang rác đi đổ thì gặp bác chủ nhà.' },
    speakers: [
      { id: 'lisa', name: 'リサ', gender: 'female', voice: 2 },
      { id: 'owner', name: '{大|おお}やさん', gender: 'male', voice: 53 }
    ],
    lines: [
      {
        speakerId: 'owner',
        ja: 'あ、リサさん、おはようございます。それは ごみですか。',
        translation: { vi: 'A, chào Lisa. Đó là rác hả cháu?' }
      },
      {
        speakerId: 'lisa',
        ja: 'おはようございます。はい、びんと かんです。',
        translation: { vi: 'Cháu chào bác. Vâng, chai lọ và lon ạ.' }
      },
      {
        speakerId: 'owner',
        ja: 'すみません、きょうは びんと かんの {日|ひ}じゃ ありませんよ。',
        translation: { vi: 'Tiếc quá, hôm nay không phải ngày đổ chai lọ và lon đâu.' }
      },
      {
        speakerId: 'lisa',
        ja: 'えっ、ちがいますか。きょうは {火|か}{曜|よう}{日|び}ですよね。',
        translation: { vi: 'Ơ, không phải ạ? Hôm nay là thứ ba mà bác nhỉ?' }
      },
      {
        speakerId: 'owner',
        ja: 'ええ。{火|か}{曜|よう}{日|び}と {金|きん}{曜|よう}{日|び}は、もえる ごみの {日|ひ}です。びんと かんは {木|もく}{曜|よう}{日|び}です。',
        translation: {
          vi: 'Ừ. Thứ ba và thứ sáu là ngày đổ rác cháy được. Chai lọ và lon là thứ năm.'
        }
      },
      {
        speakerId: 'lisa',
        ja: 'もえる ごみは、どんな ごみですか。',
        translation: { vi: 'Rác cháy được là loại rác nào ạ?' }
      },
      {
        speakerId: 'owner',
        ja: '{食|た}べ{物|もの}や かみの ごみですよ。',
        translation: { vi: 'Là rác thức ăn, giấy các thứ đó cháu.' }
      },
      {
        speakerId: 'lisa',
        ja: 'ああ、わかりました。じゃあ、びんと かんは へやに もって {帰|かえ}ります。',
        translation: { vi: 'À, cháu hiểu rồi. Vậy cháu mang chai lọ và lon về phòng ạ.' }
      },
      {
        speakerId: 'owner',
        ja: 'お{願|ねが}いします。それから、ごみは {朝|あさ} {八|はち}{時|じ}までに {出|だ}して くださいね。',
        translation: { vi: 'Nhờ cháu nhé. Với lại, cháu nhớ đổ rác trước 8 giờ sáng nhé.' }
      },
      {
        speakerId: 'lisa',
        ja: '{八|はち}{時|じ}までですね。まえの {日|ひ}の よるに {出|だ}しても いいですか。',
        translation: { vi: 'Trước 8 giờ ạ. Cháu đổ từ tối hôm trước được không ạ?' }
      },
      {
        speakerId: 'owner',
        ja: 'いいえ、よるは だめです。ねこが {来|き}ますから。',
        translation: { vi: 'Không, buổi tối thì không được. Mèo hay đến lắm.' }
      },
      {
        speakerId: 'lisa',
        ja: 'ねこですか！わかりました。{朝|あさ} {出|だ}します。',
        translation: { vi: 'Mèo ạ! Cháu hiểu rồi. Cháu sẽ đổ vào buổi sáng.' }
      },
      {
        speakerId: 'owner',
        ja: 'あとで ごみの カレンダーを あげますね。{英|えい}{語|ご}のも ありますよ。',
        translation: { vi: 'Lát nữa bác đưa cháu lịch đổ rác nhé. Có cả bản tiếng Anh đấy.' }
      },
      {
        speakerId: 'lisa',
        ja: 'わあ、うれしいです。ありがとうございます！',
        translation: { vi: 'Ôi, vui quá. Cháu cảm ơn bác!' }
      }
    ],
    questions: [
      {
        id: 'garbage-day-1',
        prompt: 'きょうは {何|なん}{曜|よう}{日|び}ですか。',
        choices: [
          '{火|か}{曜|よう}{日|び}',
          '{水|すい}{曜|よう}{日|び}',
          '{木|もく}{曜|よう}{日|び}',
          '{金|きん}{曜|よう}{日|び}'
        ],
        answer: 0
      },
      {
        id: 'garbage-day-2',
        prompt: 'びんと かんの {日|ひ}は {何|なん}{曜|よう}{日|び}ですか。',
        choices: [
          '{月|げつ}{曜|よう}{日|び}',
          '{火|か}{曜|よう}{日|び}',
          '{木|もく}{曜|よう}{日|び}',
          '{金|きん}{曜|よう}{日|び}'
        ],
        answer: 2
      },
      {
        id: 'garbage-day-3',
        prompt: 'ごみは いつ {出|だ}しますか。',
        choices: [
          'まえの {日|ひ}の よる',
          '{朝|あさ} {八|はち}{時|じ}まで',
          '{昼|ひる} {十|じゅう}{二|に}{時|じ}まで',
          'いつでも いいです'
        ],
        answer: 1
      },
      {
        id: 'garbage-day-4',
        prompt: 'どうして よるに ごみを {出|だ}しては いけませんか。',
        choices: [
          'くらいから',
          'うるさいから',
          '{雨|あめ}が {降|ふ}るから',
          'ねこが {来|く}るから'
        ],
        answer: 3
      },
      {
        id: 'garbage-day-5',
        prompt: '{大|おお}やさんは あとで {何|なに}を あげますか。',
        choices: [
          'ねこの しゃしん',
          'ごみの カレンダー',
          '{英|えい}{語|ご}の {本|ほん}',
          'びんと かん'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'greengrocer',
    kind: 'dialogue',
    title: { vi: 'Ở cửa hàng rau' },
    intro: { vi: 'Ono đi mua đồ nấu bữa tối ở cửa hàng rau.' },
    speakers: [
      { id: 'ono', name: '{小|お}の', gender: 'female', voice: 107 },
      { id: 'clerk', name: '{店|みせ}の {人|ひと}', gender: 'male', voice: 51 }
    ],
    lines: [
      {
        speakerId: 'clerk',
        ja: 'いらっしゃい！きょうは トマトが {安|やす}いですよ！',
        translation: { vi: 'Mời chị vào! Hôm nay cà chua rẻ lắm!' }
      },
      {
        speakerId: 'ono',
        ja: 'わあ、{赤|あか}くて きれいですね。いくらですか。',
        translation: { vi: 'Ôi, đỏ đẹp quá. Bao nhiêu tiền vậy anh?' }
      },
      {
        speakerId: 'clerk',
        ja: '{六|むっ}つで {三|さん}{百|びゃく}{円|えん}です。きのうは {四|よん}{百|ひゃく}{円|えん}でしたよ。',
        translation: { vi: '6 quả 300 yên. Hôm qua là 400 yên đấy.' }
      },
      {
        speakerId: 'ono',
        ja: 'じゃあ、トマトを ください。それから、じゃがいもは ありますか。',
        translation: { vi: 'Vậy bán cho tôi cà chua nhé. Còn khoai tây có không anh?' }
      },
      {
        speakerId: 'clerk',
        ja: 'ごめんなさい、じゃがいもは もう ありません。{朝|あさ}、ぜんぶ なくなりました。',
        translation: { vi: 'Xin lỗi chị, khoai tây hết mất rồi. Hết sạch từ sáng nay.' }
      },
      {
        speakerId: 'ono',
        ja: 'そうですか。こまりました。こんや、カレーを {作|つく}りたいんですが……。',
        translation: { vi: 'Vậy à. Gay quá. Tối nay tôi định nấu cà ri...' }
      },
      {
        speakerId: 'clerk',
        ja: 'カレーですか。じゃあ、かぼちゃは どうですか。かぼちゃの カレーも おいしいですよ。',
        translation: { vi: 'Cà ri à. Vậy bí đỏ thì sao? Cà ri bí đỏ cũng ngon lắm.' }
      },
      {
        speakerId: 'ono',
        ja: 'かぼちゃの カレー？{食|た}べた ことが ありません。',
        translation: { vi: 'Cà ri bí đỏ? Tôi chưa ăn bao giờ.' }
      },
      {
        speakerId: 'clerk',
        ja: 'あまくて、{子|こ}どもも {大|だい}{好|す}きですよ。',
        translation: { vi: 'Vị ngọt, trẻ con cũng thích lắm.' }
      },
      {
        speakerId: 'ono',
        ja: 'じゃあ、{作|つく}って みます。{小|ちい}さいのを {一|ひと}つ ください。',
        translation: { vi: 'Vậy tôi nấu thử xem. Bán cho tôi một quả nhỏ.' }
      },
      {
        speakerId: 'clerk',
        ja: 'はい、かぼちゃは {二|に}{百|ひゃく}{円|えん}です。ぜんぶで {五|ご}{百|ひゃく}{円|えん}ですね。',
        translation: { vi: 'Vâng, bí đỏ 200 yên. Tất cả là 500 yên.' }
      },
      {
        speakerId: 'ono',
        ja: 'はい、{千|せん}{円|えん}で お{願|ねが}いします。',
        translation: { vi: 'Vâng, tôi gửi 1.000 yên.' }
      },
      {
        speakerId: 'clerk',
        ja: '{五|ご}{百|ひゃく}{円|えん}の おつりです。あ、これ、バナナも {一|いっ}{本|ぽん} どうぞ！',
        translation: { vi: 'Trả lại chị 500 yên. À, tặng chị thêm một quả chuối này!' }
      },
      {
        speakerId: 'ono',
        ja: 'えっ、いいんですか。ありがとうございます！',
        translation: { vi: 'Ơ, được ạ? Cảm ơn anh!' }
      }
    ],
    questions: [
      {
        id: 'greengrocer-1',
        prompt: 'きょう トマトは {六|むっ}つで いくらですか。',
        choices: [
          '{二|に}{百|ひゃく}{円|えん}',
          '{三|さん}{百|びゃく}{円|えん}',
          '{四|よん}{百|ひゃく}{円|えん}',
          '{五|ご}{百|ひゃく}{円|えん}'
        ],
        answer: 1
      },
      {
        id: 'greengrocer-2',
        prompt: '{小|お}のさんは どうして こまりましたか。',
        choices: [
          'トマトが {高|たか}かったから',
          'お{金|かね}が なかったから',
          'じゃがいもが なかったから',
          '{店|みせ}が {休|やす}みだったから'
        ],
        answer: 2
      },
      {
        id: 'greengrocer-3',
        prompt: '{小|お}のさんは こんや {何|なに}を {作|つく}りますか。',
        choices: ['かぼちゃの カレー', 'じゃがいもの カレー', 'トマトの サラダ', 'バナナの ケーキ'],
        answer: 0
      },
      {
        id: 'greengrocer-4',
        prompt: 'ぜんぶで いくらでしたか。',
        choices: [
          '{三|さん}{百|びゃく}{円|えん}',
          '{四|よん}{百|ひゃく}{円|えん}',
          '{五|ご}{百|ひゃく}{円|えん}',
          '{千|せん}{円|えん}'
        ],
        answer: 2
      },
      {
        id: 'greengrocer-5',
        prompt: '{店|みせ}の {人|ひと}は {何|なに}を あげましたか。',
        choices: ['トマト', 'りんご', 'かぼちゃ', 'バナナ'],
        answer: 3
      }
    ]
  },
  {
    id: 'busy-morning',
    kind: 'dialogue',
    title: { vi: 'Buổi sáng vội vàng' },
    intro: { vi: 'Takeru ngủ quên đúng hôm có trận đấu, mẹ phải gọi dậy.' },
    speakers: [
      { id: 'mother', name: 'お{母|かあ}さん', gender: 'female', voice: 14 },
      { id: 'takeru', name: 'たける', gender: 'male', voice: 12 }
    ],
    lines: [
      {
        speakerId: 'mother',
        ja: 'たける、もう {七|しち}{時|じ}{半|はん}ですよ！おきて ください！',
        translation: { vi: 'Takeru, 7 giờ rưỡi rồi đấy! Dậy đi con!' }
      },
      {
        speakerId: 'takeru',
        ja: 'うーん……。お{母|かあ}さん、あと {五|ご}{分|ふん}……。',
        translation: { vi: 'Ưm... Mẹ ơi, 5 phút nữa thôi...' }
      },
      {
        speakerId: 'mother',
        ja: 'だめです！きょうは サッカーの しあいですよ。',
        translation: { vi: 'Không được! Hôm nay có trận bóng đá đấy.' }
      },
      {
        speakerId: 'takeru',
        ja: 'あっ、そうだ！しあいだ！{八|はち}{時|じ}の バスに のります！',
        translation: { vi: 'A, đúng rồi! Trận đấu! Con phải đi xe buýt lúc 8 giờ!' }
      },
      {
        speakerId: 'mother',
        ja: 'はやく かおを あらって、{朝|あさ}ごはんを {食|た}べて ください。',
        translation: { vi: 'Mau rửa mặt rồi ăn sáng đi con.' }
      },
      {
        speakerId: 'takeru',
        ja: '{朝|あさ}ごはんは いらない！{時|じ}{間|かん}が ないよ。',
        translation: { vi: 'Con không ăn sáng đâu! Không có thời gian.' }
      },
      {
        speakerId: 'mother',
        ja: '{何|なに}も {食|た}べないで、サッカーを しますか。パンを もって {行|い}って ください。',
        translation: { vi: 'Không ăn gì mà đi đá bóng à? Cầm bánh mì theo đi.' }
      },
      {
        speakerId: 'takeru',
        ja: 'じゃあ、バスの {中|なか}で {食|た}べる。お{母|かあ}さん、ぼくの くつは どこ？',
        translation: { vi: 'Vậy con ăn trên xe buýt. Mẹ ơi, giày của con đâu?' }
      },
      {
        speakerId: 'mother',
        ja: 'げんかんに ありますよ。きのう、お{父|とう}さんが あらいました。',
        translation: { vi: 'Ở cửa ra vào ấy. Hôm qua bố giặt cho con rồi.' }
      },
      {
        speakerId: 'takeru',
        ja: 'えっ、お{父|とう}さんが？わあ、きれい！',
        translation: { vi: 'Ơ, bố giặt ạ? Oa, sạch quá!' }
      },
      {
        speakerId: 'mother',
        ja: 'しあいは {何|なん}{時|じ}に おわりますか。',
        translation: { vi: 'Trận đấu mấy giờ xong hả con?' }
      },
      {
        speakerId: 'takeru',
        ja: '{十|じゅう}{二|に}{時|じ}。{昼|ひる}ごはんは {友|とも}だちと ハンバーガーを {食|た}べる！',
        translation: { vi: '12 giờ ạ. Bữa trưa con ăn hamburger với bạn!' }
      },
      {
        speakerId: 'mother',
        ja: 'わかりました。{五|ご}{時|じ}までに {帰|かえ}って くださいね。',
        translation: { vi: 'Được rồi. Con về trước 5 giờ nhé.' }
      },
      {
        speakerId: 'takeru',
        ja: 'はーい！いってきます！',
        translation: { vi: 'Vâng ạ! Con đi đây!' }
      }
    ],
    questions: [
      {
        id: 'busy-morning-1',
        prompt: 'たけるくんは きょう {何|なに}を しますか。',
        choices: [
          'テスト',
          'サッカーの しあい',
          '{友|とも}だちの たんじょうびパーティー',
          'りょこう'
        ],
        answer: 1
      },
      {
        id: 'busy-morning-2',
        prompt: 'たけるくんは どこで {朝|あさ}ごはんを {食|た}べますか。',
        choices: ['うち', '{学|がっ}{校|こう}', '{友|とも}だちの うち', 'バスの {中|なか}'],
        answer: 3
      },
      {
        id: 'busy-morning-3',
        prompt: 'だれが くつを あらいましたか。',
        choices: ['たけるくん', 'お{母|かあ}さん', 'お{父|とう}さん', '{友|とも}だち'],
        answer: 2
      },
      {
        id: 'busy-morning-4',
        prompt: 'たけるくんは {昼|ひる}ごはんに {何|なに}を {食|た}べますか。',
        choices: ['ハンバーガー', 'パン', 'カレー', 'おべんとう'],
        answer: 0
      },
      {
        id: 'busy-morning-5',
        prompt: 'たけるくんは {何|なん}{時|じ}までに {帰|かえ}りますか。',
        choices: [
          '{十|じゅう}{二|に}{時|じ}',
          '{一|いち}{時|じ}',
          '{五|ご}{時|じ}',
          '{八|はち}{時|じ}'
        ],
        answer: 2
      }
    ]
  },
  {
    id: 'hair-salon',
    kind: 'dialogue',
    title: { vi: 'Ở tiệm làm tóc' },
    intro: { vi: 'Nakayama muốn đổi kiểu tóc trước khi bắt đầu công việc mới.' },
    speakers: [
      { id: 'nakayama', name: '{中|なか}{山|やま}', gender: 'female', voice: 8 },
      { id: 'stylist', name: 'びようし', gender: 'male', voice: 13 }
    ],
    lines: [
      {
        speakerId: 'stylist',
        ja: 'いらっしゃいませ。{三|さん}{時|じ}の よやくの {中|なか}{山|やま}さんですね。',
        translation: { vi: 'Kính chào quý khách. Chị là Nakayama, hẹn lúc 3 giờ đúng không ạ?' }
      },
      {
        speakerId: 'nakayama',
        ja: 'はい。よろしく お{願|ねが}いします。',
        translation: { vi: 'Vâng. Nhờ anh nhé.' }
      },
      {
        speakerId: 'stylist',
        ja: 'きょうは どんな かみに しますか。',
        translation: { vi: 'Hôm nay chị muốn làm kiểu tóc thế nào?' }
      },
      {
        speakerId: 'nakayama',
        ja: 'みじかく きりたいです。なつは とても あついですから。',
        translation: { vi: 'Tôi muốn cắt ngắn. Mùa hè nóng quá mà.' }
      },
      {
        speakerId: 'stylist',
        ja: 'いいですね。どのくらい きりましょうか。',
        translation: { vi: 'Hay đấy ạ. Tôi cắt khoảng bao nhiêu thì được?' }
      },
      {
        speakerId: 'nakayama',
        ja: '{十|じゅっ}センチぐらい きって ください。',
        translation: { vi: 'Anh cắt khoảng 10 cm nhé.' }
      },
      {
        speakerId: 'stylist',
        ja: 'えっ、{十|じゅっ}センチも！だいじょうぶですか。',
        translation: { vi: 'Ơ, tận 10 cm! Có ổn không ạ?' }
      },
      {
        speakerId: 'nakayama',
        ja: 'はい！{来|らい}{月|げつ}から {新|あたら}しい しごとが はじまりますから。',
        translation: { vi: 'Vâng! Tháng sau tôi bắt đầu công việc mới mà.' }
      },
      {
        speakerId: 'stylist',
        ja: 'それは おめでとうございます！どんな しごとですか。',
        translation: { vi: 'Chúc mừng chị! Công việc gì vậy ạ?' }
      },
      {
        speakerId: 'nakayama',
        ja: 'ようちえんの {先|せん}{生|せい}です。{子|こ}どもが {大|だい}{好|す}きですから、とても うれしいです。',
        translation: { vi: 'Giáo viên mẫu giáo. Tôi rất thích trẻ con nên vui lắm.' }
      },
      {
        speakerId: 'stylist',
        ja: 'わあ、いいですね！……はい、できましたよ。どうですか。',
        translation: { vi: 'Ôi, tuyệt quá! ... Vâng, xong rồi đây. Chị thấy thế nào?' }
      },
      {
        speakerId: 'nakayama',
        ja: 'わあ、かるい！とても いいです。',
        translation: { vi: 'Oa, nhẹ đầu quá! Đẹp lắm.' }
      },
      {
        speakerId: 'stylist',
        ja: 'ありがとうございます。きょうは {四|よん}{千|せん}{円|えん}です。',
        translation: { vi: 'Cảm ơn chị. Hôm nay hết 4.000 yên ạ.' }
      },
      {
        speakerId: 'nakayama',
        ja: 'はい。ありがとうございました。また {来|き}ますね！',
        translation: { vi: 'Vâng. Cảm ơn anh. Tôi sẽ lại đến nhé!' }
      }
    ],
    questions: [
      {
        id: 'hair-salon-1',
        prompt: 'よやくは {何|なん}{時|じ}でしたか。',
        choices: ['{二|に}{時|じ}', '{三|さん}{時|じ}', '{四|よ}{時|じ}', '{五|ご}{時|じ}'],
        answer: 1
      },
      {
        id: 'hair-salon-2',
        prompt: 'かみを どのくらい きりましたか。',
        choices: [
          '{三|さん}センチぐらい',
          '{五|ご}センチぐらい',
          '{七|なな}センチぐらい',
          '{十|じゅっ}センチぐらい'
        ],
        answer: 3
      },
      {
        id: 'hair-salon-3',
        prompt: '{中|なか}{山|やま}さんの {新|あたら}しい しごとは {何|なん}ですか。',
        choices: ['ようちえんの {先|せん}{生|せい}', 'びようし', '{店|みせ}の {人|ひと}', 'いしゃ'],
        answer: 0
      },
      {
        id: 'hair-salon-4',
        prompt: '{新|あたら}しい しごとは いつから ですか。',
        choices: ['あした', '{来|らい}{週|しゅう}', '{来|らい}{月|げつ}', '{来|らい}{年|ねん}'],
        answer: 2
      },
      {
        id: 'hair-salon-5',
        prompt: 'ぜんぶで いくらでしたか。',
        choices: [
          '{三|さん}{千|ぜん}{円|えん}',
          '{四|よん}{千|せん}{円|えん}',
          '{五|ご}{千|せん}{円|えん}',
          '{八|はっ}{千|せん}{円|えん}'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'post-office',
    kind: 'dialogue',
    title: { vi: 'Ở bưu điện' },
    intro: { vi: 'Ali gửi quà sinh nhật cho mẹ ở Indonesia.' },
    speakers: [
      { id: 'ali', name: 'アリ', gender: 'male', voice: 11 },
      { id: 'clerk', name: 'ゆうびんきょくの {人|ひと}', gender: 'female', voice: 54 }
    ],
    lines: [
      {
        speakerId: 'clerk',
        ja: 'つぎの かた、どうぞ。',
        translation: { vi: 'Mời người tiếp theo ạ.' }
      },
      {
        speakerId: 'ali',
        ja: 'この にもつを インドネシアへ おくりたいです。',
        translation: { vi: 'Tôi muốn gửi bưu kiện này đi Indonesia.' }
      },
      {
        speakerId: 'clerk',
        ja: 'はい。{中|なか}に {何|なに}が ありますか。',
        translation: { vi: 'Vâng. Bên trong có gì ạ?' }
      },
      {
        speakerId: 'ali',
        ja: 'ふくと おかしです。{母|はは}の たんじょうびの プレゼントです。',
        translation: { vi: 'Quần áo và bánh kẹo. Quà sinh nhật cho mẹ tôi.' }
      },
      {
        speakerId: 'clerk',
        ja: 'そうですか。ふなびんと こうくうびんと、どちらが いいですか。',
        translation: { vi: 'Vậy ạ. Anh muốn gửi đường biển hay đường hàng không?' }
      },
      {
        speakerId: 'ali',
        ja: 'ふなびんは どのくらい かかりますか。',
        translation: { vi: 'Đường biển thì mất bao lâu?' }
      },
      {
        speakerId: 'clerk',
        ja: 'ふなびんは {一|いっ}か{月|げつ}ぐらい、こうくうびんは {一|いっ}{週|しゅう}{間|かん}ぐらいです。',
        translation: { vi: 'Đường biển khoảng một tháng, đường hàng không khoảng một tuần.' }
      },
      {
        speakerId: 'ali',
        ja: '{母|はは}の たんじょうびは さらいしゅうですから、こうくうびんで お{願|ねが}いします。',
        translation: { vi: 'Sinh nhật mẹ tôi là tuần sau nữa nên cho tôi gửi đường hàng không.' }
      },
      {
        speakerId: 'clerk',
        ja: 'わかりました。こうくうびんは {三|さん}{千|ぜん}{五|ご}{百|ひゃく}{円|えん}です。',
        translation: { vi: 'Vâng ạ. Đường hàng không là 3.500 yên.' }
      },
      {
        speakerId: 'ali',
        ja: 'はい。あ、それから、きってを {五|ご}まい ください。',
        translation: { vi: 'Vâng. À, cho tôi thêm 5 con tem nữa.' }
      },
      {
        speakerId: 'clerk',
        ja: 'きってですね。かわいい {花|はな}の きってが ありますよ。',
        translation: { vi: 'Tem ạ. Có loại tem hình hoa xinh lắm.' }
      },
      {
        speakerId: 'ali',
        ja: 'わあ、いいですね。それを お{願|ねが}いします。',
        translation: { vi: 'Ồ, đẹp nhỉ. Cho tôi loại đó.' }
      },
      {
        speakerId: 'clerk',
        ja: 'では、この かみに {名|な}{前|まえ}と じゅうしょを {書|か}いて ください。',
        translation: { vi: 'Vậy anh viết tên và địa chỉ vào tờ giấy này giúp nhé.' }
      },
      {
        speakerId: 'ali',
        ja: 'はい。{英|えい}{語|ご}で {書|か}いても いいですか。',
        translation: { vi: 'Vâng. Tôi viết bằng tiếng Anh được không?' }
      },
      {
        speakerId: 'clerk',
        ja: 'ええ、いいですよ。すてきな プレゼントですね！',
        translation: { vi: 'Vâng, được ạ. Món quà dễ thương quá!' }
      }
    ],
    questions: [
      {
        id: 'post-office-1',
        prompt: 'アリさんは だれに にもつを おくりますか。',
        choices: ['{友|とも}だち', 'お{父|とう}さん', 'お{母|かあ}さん', 'いもうとさん'],
        answer: 2
      },
      {
        id: 'post-office-2',
        prompt: 'にもつの {中|なか}に {何|なに}が ありますか。',
        choices: [
          'ふくと {本|ほん}',
          'ふくと おかし',
          'おかしと お{茶|ちゃ}',
          '{本|ほん}と きって'
        ],
        answer: 1
      },
      {
        id: 'post-office-3',
        prompt: 'アリさんは どうして こうくうびんで おくりますか。',
        choices: [
          'ふなびんより {安|やす}いから',
          'にもつが {大|おお}きいから',
          'ふなびんが ないから',
          'たんじょうびが さらいしゅうだから'
        ],
        answer: 3
      },
      {
        id: 'post-office-4',
        prompt: 'こうくうびんは いくらですか。',
        choices: [
          '{三|さん}{千|ぜん}{五|ご}{百|ひゃく}{円|えん}',
          '{三|さん}{千|ぜん}{円|えん}',
          '{二|に}{千|せん}{五|ご}{百|ひゃく}{円|えん}',
          '{五|ご}{千|せん}{円|えん}'
        ],
        answer: 0
      },
      {
        id: 'post-office-5',
        prompt: 'アリさんは どんな きってを {買|か}いましたか。',
        choices: [
          '{犬|いぬ}の きって',
          '{山|やま}の きって',
          '{花|はな}の きって',
          '{電|でん}{車|しゃ}の きって'
        ],
        answer: 2
      }
    ]
  },
  {
    id: 'cooking-together',
    kind: 'dialogue',
    title: { vi: 'Cùng nhau nấu ăn' },
    intro: { vi: 'Nana dạy Carlos làm okonomiyaki, món bánh xèo kiểu Nhật.' },
    speakers: [
      { id: 'nana', name: 'ナナ', gender: 'female', voice: 20 },
      { id: 'carlos', name: 'カルロス', gender: 'male', voice: 52 }
    ],
    lines: [
      {
        speakerId: 'carlos',
        ja: 'ナナさん、きょうは おこのみやきを おしえて ください！',
        translation: { vi: 'Nana ơi, hôm nay dạy tôi làm okonomiyaki nhé!' }
      },
      {
        speakerId: 'nana',
        ja: 'いいですよ。かんたんですから、いっしょに {作|つく}りましょう。',
        translation: { vi: 'Được chứ. Dễ lắm, mình cùng làm nhé.' }
      },
      {
        speakerId: 'carlos',
        ja: 'さいしょに {何|なに}を しますか。',
        translation: { vi: 'Đầu tiên mình làm gì?' }
      },
      {
        speakerId: 'nana',
        ja: 'さいしょに {手|て}を あらいましょう。それから、キャベツを きります。',
        translation: { vi: 'Đầu tiên mình rửa tay đã. Sau đó cắt bắp cải.' }
      },
      {
        speakerId: 'carlos',
        ja: 'はい。……このぐらいで いいですか。',
        translation: { vi: 'Vâng. ... Cỡ này được chưa?' }
      },
      {
        speakerId: 'nana',
        ja: 'もう すこし {小|ちい}さく お{願|ねが}いします。……わあ、はやい！じょうずですね！',
        translation: { vi: 'Nhỏ hơn một chút nữa nhé. ... Oa, nhanh quá! Anh khéo tay thật!' }
      },
      {
        speakerId: 'carlos',
        ja: '{国|くに}では レストランで はたらいて いましたから。',
        translation: { vi: 'Hồi ở nước tôi, tôi làm ở nhà hàng mà.' }
      },
      {
        speakerId: 'nana',
        ja: 'えっ、ほんとうですか！しりませんでした。',
        translation: { vi: 'Ơ, thật à! Tôi không biết đấy.' }
      },
      {
        speakerId: 'carlos',
        ja: 'でも、{日|に}{本|ほん}の りょうりは はじめてです。にくも {入|い}れますか。',
        translation: { vi: 'Nhưng món Nhật thì đây là lần đầu. Mình có cho thịt vào không?' }
      },
      {
        speakerId: 'nana',
        ja: 'わたしは にくを {食|た}べませんから、えびを {入|い}れます。えびは だいじょうぶですか。',
        translation: { vi: 'Tôi không ăn thịt nên sẽ cho tôm. Anh ăn tôm được không?' }
      },
      {
        speakerId: 'carlos',
        ja: 'はい、{大|だい}{好|す}きです！……わあ、いい においですね。',
        translation: { vi: 'Được, tôi thích lắm! ... Oa, thơm quá.' }
      },
      {
        speakerId: 'nana',
        ja: 'はい、できました！あついですから、{気|き}を つけて くださいね。',
        translation: { vi: 'Rồi, xong rồi! Nóng đấy nên anh cẩn thận nhé.' }
      },
      {
        speakerId: 'carlos',
        ja: 'うーん、おいしい！ナナさん、{来|らい}{週|しゅう}は わたしが {国|くに}の りょうりを {作|つく}りますね。',
        translation: { vi: 'Ưm, ngon quá! Nana này, tuần sau tôi sẽ nấu món của nước tôi nhé.' }
      },
      {
        speakerId: 'nana',
        ja: 'わあ、たのしみです！',
        translation: { vi: 'Oa, háo hức quá!' }
      }
    ],
    questions: [
      {
        id: 'cooking-together-1',
        prompt: 'ふたりは さいしょに {何|なに}を しましたか。',
        choices: [
          '{手|て}を あらいました。',
          'キャベツを きりました。',
          '{買|か}い{物|もの}に {行|い}きました。',
          'えびを {入|い}れました。'
        ],
        answer: 0
      },
      {
        id: 'cooking-together-2',
        prompt: 'カルロスさんは {国|くに}で どこで はたらいて いましたか。',
        choices: ['{学|がっ}{校|こう}', 'スーパー', 'レストラン', 'びょういん'],
        answer: 2
      },
      {
        id: 'cooking-together-3',
        prompt: 'おこのみやきに {何|なに}を {入|い}れましたか。',
        choices: ['にく', 'えび', 'さかな', 'チーズ'],
        answer: 1
      },
      {
        id: 'cooking-together-4',
        prompt: 'どうして にくを {入|い}れませんでしたか。',
        choices: [
          'にくが {高|たか}いから',
          'カルロスさんが きらいだから',
          '{買|か}う {時|じ}{間|かん}が なかったから',
          'ナナさんが {食|た}べないから'
        ],
        answer: 3
      },
      {
        id: 'cooking-together-5',
        prompt: '{来|らい}{週|しゅう} {何|なに}を しますか。',
        choices: [
          'レストランへ {行|い}きます。',
          'カルロスさんが りょうりを {作|つく}ります。',
          'ナナさんが カレーを {作|つく}ります。',
          'また おこのみやきを {作|つく}ります。'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'apartment-hunting',
    kind: 'dialogue',
    title: { vi: 'Tìm nhà thuê' },
    intro: { vi: 'Sophia đi tìm phòng để thuê từ mùa xuân.' },
    speakers: [
      { id: 'sophia', name: 'ソフィア', gender: 'female', voice: 46 },
      { id: 'agent', name: '{店|みせ}の {人|ひと}', gender: 'male', voice: 21 }
    ],
    lines: [
      {
        speakerId: 'agent',
        ja: 'いらっしゃいませ。どんな へやが いいですか。',
        translation: { vi: 'Kính chào quý khách. Chị muốn tìm phòng thế nào ạ?' }
      },
      {
        speakerId: 'sophia',
        ja: '{大|だい}{学|がく}の {近|ちか}くで、{安|やす}い へやが いいです。',
        translation: { vi: 'Tôi muốn phòng rẻ, gần trường đại học.' }
      },
      {
        speakerId: 'agent',
        ja: 'この へやは どうですか。{大|だい}{学|がく}まで {歩|ある}いて {五|ご}{分|ふん}です。',
        translation: { vi: 'Phòng này thì sao ạ? Đi bộ đến trường mất 5 phút.' }
      },
      {
        speakerId: 'sophia',
        ja: '{近|ちか}いですね！{一|いっ}か{月|げつ} いくらですか。',
        translation: { vi: 'Gần nhỉ! Một tháng bao nhiêu tiền ạ?' }
      },
      {
        speakerId: 'agent',
        ja: '{七|なな}{万|まん}{円|えん}です。',
        translation: { vi: '70.000 yên ạ.' }
      },
      {
        speakerId: 'sophia',
        ja: '{七|なな}{万|まん}{円|えん}は ちょっと {高|たか}いです。{五|ご}{万|まん}{円|えん}ぐらいの へやは ありませんか。',
        translation: { vi: '70.000 yên thì hơi đắt. Có phòng nào khoảng 50.000 yên không ạ?' }
      },
      {
        speakerId: 'agent',
        ja: 'では、こちらは どうですか。{五|ご}{万|まん}{円|えん}です。でも、{大|だい}{学|がく}まで じてんしゃで {十|じゅう}{五|ご}{分|ふん} かかります。',
        translation: {
          vi: 'Vậy phòng này thì sao ạ? 50.000 yên. Nhưng đi xe đạp đến trường mất 15 phút.'
        }
      },
      {
        speakerId: 'sophia',
        ja: 'じてんしゃが ありますから、だいじょうぶです。おふろは ありますか。',
        translation: { vi: 'Tôi có xe đạp nên không sao. Có bồn tắm không ạ?' }
      },
      {
        speakerId: 'agent',
        ja: 'ええ、ありますよ。エアコンも あります。でも、れいぞうこは ありません。',
        translation: { vi: 'Có chứ ạ. Có cả điều hòa nữa. Nhưng không có tủ lạnh.' }
      },
      {
        speakerId: 'sophia',
        ja: 'れいぞうこは {友|とも}だちに もらいますから、いいです。{何|なん}{階|がい}ですか。',
        translation: { vi: 'Tủ lạnh thì bạn tôi cho nên không cần đâu ạ. Phòng ở tầng mấy ạ?' }
      },
      {
        speakerId: 'agent',
        ja: '{三|さん}{階|がい}です。まどが {大|おお}きくて、とても あかるいですよ。',
        translation: { vi: 'Tầng 3 ạ. Cửa sổ to nên sáng lắm.' }
      },
      {
        speakerId: 'sophia',
        ja: 'いいですね！へやを {見|み}ても いいですか。',
        translation: { vi: 'Hay quá! Tôi xem phòng được không ạ?' }
      },
      {
        speakerId: 'agent',
        ja: 'はい。{今|いま}から いっしょに {行|い}きましょう。',
        translation: { vi: 'Vâng. Mình đi xem luôn bây giờ nhé.' }
      },
      {
        speakerId: 'sophia',
        ja: 'わあ、ありがとうございます。お{願|ねが}いします！',
        translation: { vi: 'Ôi, cảm ơn anh. Nhờ anh nhé!' }
      }
    ],
    questions: [
      {
        id: 'apartment-hunting-1',
        prompt: 'ソフィアさんは どんな へやが いいですか。',
        choices: [
          '{駅|えき}の {近|ちか}くの {新|あたら}しい へや',
          '{大|だい}{学|がく}の {近|ちか}くの {安|やす}い へや',
          '{会|かい}{社|しゃ}の {近|ちか}くの {大|おお}きい へや',
          'しずかで {広|ひろ}い へや'
        ],
        answer: 1
      },
      {
        id: 'apartment-hunting-2',
        prompt: '{一|ひと}つ{目|め}の へやは どうして だめですか。',
        choices: ['{遠|とお}いから', '{小|ちい}さいから', 'くらいから', '{高|たか}いから'],
        answer: 3
      },
      {
        id: 'apartment-hunting-3',
        prompt: '{二|ふた}つ{目|め}の へやから {大|だい}{学|がく}まで どのくらいですか。',
        choices: [
          '{歩|ある}いて {五|ご}{分|ふん}',
          '{歩|ある}いて {十|じゅう}{五|ご}{分|ふん}',
          'じてんしゃで {十|じゅう}{五|ご}{分|ふん}',
          'バスで {五|ご}{分|ふん}'
        ],
        answer: 2
      },
      {
        id: 'apartment-hunting-4',
        prompt: '{二|ふた}つ{目|め}の へやに {何|なに}が ありませんか。',
        choices: ['れいぞうこ', 'エアコン', 'おふろ', 'まど'],
        answer: 0
      },
      {
        id: 'apartment-hunting-5',
        prompt: 'ふたりは これから {何|なに}を しますか。',
        choices: [
          'じてんしゃを {買|か}います。',
          '{大|だい}{学|がく}へ {行|い}きます。',
          'へやを {見|み}に {行|い}きます。',
          '{友|とも}だちに {会|あ}います。'
        ],
        answer: 2
      }
    ]
  },
  {
    id: 'taxi-ride',
    kind: 'dialogue',
    title: { vi: 'Trên taxi' },
    intro: { vi: 'Emma đi taxi ra sân bay để về nước.' },
    speakers: [
      { id: 'emma', name: 'エマ', gender: 'female', voice: 16 },
      { id: 'driver', name: 'うんてんしゅ', gender: 'male', voice: 53 }
    ],
    lines: [
      {
        speakerId: 'driver',
        ja: 'こんにちは。どちらまで {行|い}きますか。',
        translation: { vi: 'Xin chào. Cháu đi đâu?' }
      },
      {
        speakerId: 'emma',
        ja: 'くうこうまで お{願|ねが}いします。',
        translation: { vi: 'Bác cho cháu ra sân bay ạ.' }
      },
      {
        speakerId: 'driver',
        ja: 'はい、くうこうですね。ひこうきは {何|なん}{時|じ}ですか。',
        translation: { vi: 'Ừ, sân bay nhé. Chuyến bay mấy giờ vậy cháu?' }
      },
      {
        speakerId: 'emma',
        ja: '{四|よ}{時|じ}です。{二|に}{時|じ}{半|はん}までに くうこうへ {行|い}きたいです。',
        translation: { vi: '4 giờ ạ. Cháu muốn đến sân bay trước 2 giờ rưỡi.' }
      },
      {
        speakerId: 'driver',
        ja: '{今|いま} {一|いち}{時|じ}{半|はん}ですから、だいじょうぶですよ。{四|よん}{十|じゅっ}{分|ぷん}ぐらいです。',
        translation: { vi: 'Bây giờ là 1 giờ rưỡi nên kịp thôi. Mất khoảng 40 phút.' }
      },
      {
        speakerId: 'emma',
        ja: 'よかったです。にもつが {三|みっ}つ ありますから、{電|でん}{車|しゃ}は たいへんです。',
        translation: { vi: 'May quá. Cháu có 3 kiện hành lý nên đi tàu vất vả lắm.' }
      },
      {
        speakerId: 'driver',
        ja: '{大|おお}きい にもつですね。りょこうですか。',
        translation: { vi: 'Hành lý to nhỉ. Cháu đi du lịch à?' }
      },
      {
        speakerId: 'emma',
        ja: 'いいえ、{国|くに}へ {帰|かえ}ります。{日|に}{本|ほん}の {大|だい}{学|がく}で {四|よ}{年|ねん} べんきょうしました。',
        translation: { vi: 'Không ạ, cháu về nước. Cháu học đại học ở Nhật 4 năm rồi.' }
      },
      {
        speakerId: 'driver',
        ja: '{四|よ}{年|ねん}ですか！{長|なが}いですね。{日|に}{本|ほん}は どうでしたか。',
        translation: { vi: '4 năm cơ à! Lâu nhỉ. Cháu thấy Nhật Bản thế nào?' }
      },
      {
        speakerId: 'emma',
        ja: 'たのしかったです！でも、ふゆは とても さむかったです。わたしの {国|くに}は いつも あたたかいですから。',
        translation: { vi: 'Vui lắm ạ! Nhưng mùa đông lạnh ghê. Nước cháu lúc nào cũng ấm mà.' }
      },
      {
        speakerId: 'driver',
        ja: 'そうですか。{国|くに}へ {帰|かえ}って、{何|なに}を しますか。',
        translation: { vi: 'Vậy à. Về nước rồi cháu làm gì?' }
      },
      {
        speakerId: 'emma',
        ja: '{日|に}{本|ほん}{語|ご}の {先|せん}{生|せい}に なりたいです。',
        translation: { vi: 'Cháu muốn làm giáo viên tiếng Nhật.' }
      },
      {
        speakerId: 'driver',
        ja: 'それは いいですね！……はい、くうこうですよ。{七|なな}{千|せん}{二|に}{百|ひゃく}{円|えん}です。',
        translation: { vi: 'Hay quá! ... Rồi, đến sân bay rồi đây. Của cháu 7.200 yên.' }
      },
      {
        speakerId: 'emma',
        ja: 'ありがとうございました。どうぞ お{元|げん}{気|き}で！',
        translation: { vi: 'Cháu cảm ơn bác. Bác giữ gìn sức khỏe nhé!' }
      }
    ],
    questions: [
      {
        id: 'taxi-ride-1',
        prompt: 'ひこうきは {何|なん}{時|じ}ですか。',
        choices: [
          '{一|いち}{時|じ}{半|はん}',
          '{二|に}{時|じ}{半|はん}',
          '{三|さん}{時|じ}',
          '{四|よ}{時|じ}'
        ],
        answer: 3
      },
      {
        id: 'taxi-ride-2',
        prompt: 'エマさんは どうして タクシーに のりましたか。',
        choices: [
          'タクシーが {安|やす}いから',
          'にもつが {多|おお}いから',
          '{電|でん}{車|しゃ}が とまったから',
          '{雨|あめ}が {降|ふ}って いるから'
        ],
        answer: 1
      },
      {
        id: 'taxi-ride-3',
        prompt: 'エマさんは {日|に}{本|ほん}で {何|なん}{年|ねん} べんきょうしましたか。',
        choices: ['{二|に}{年|ねん}', '{三|さん}{年|ねん}', '{四|よ}{年|ねん}', '{五|ご}{年|ねん}'],
        answer: 2
      },
      {
        id: 'taxi-ride-4',
        prompt: '{日|に}{本|ほん}の ふゆは どうでしたか。',
        choices: [
          'さむかったです。',
          'あたたかかったです。',
          'みじかかったです。',
          'すずしかったです。'
        ],
        answer: 0
      },
      {
        id: 'taxi-ride-5',
        prompt: 'エマさんは {何|なに}に なりたいですか。',
        choices: [
          'いしゃ',
          '{日|に}{本|ほん}{語|ご}の {先|せん}{生|せい}',
          'うんてんしゅ',
          '{会|かい}{社|しゃ}いん'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'dog-walk',
    kind: 'dialogue',
    title: { vi: 'Dắt chó đi dạo' },
    intro: { vi: 'Hayashi và Ishikawa gặp nhau ở công viên khi dắt chó đi dạo.' },
    speakers: [
      { id: 'hayashi', name: '{林|はやし}', gender: 'female', voice: 14 },
      { id: 'ishikawa', name: '{石|いし}{川|かわ}', gender: 'male', voice: 11 }
    ],
    lines: [
      {
        speakerId: 'hayashi',
        ja: 'こんにちは。かわいい {犬|いぬ}ですね！{名|な}{前|まえ}は {何|なん}ですか。',
        translation: { vi: 'Xin chào. Chú chó dễ thương quá! Tên là gì vậy?' }
      },
      {
        speakerId: 'ishikawa',
        ja: 'こんにちは。モカです。',
        translation: { vi: 'Xin chào. Tên là Mocha.' }
      },
      {
        speakerId: 'hayashi',
        ja: 'モカちゃん、こんにちは！{何|なん}さいですか。',
        translation: { vi: 'Chào Mocha nhé! Bé mấy tuổi rồi?' }
      },
      {
        speakerId: 'ishikawa',
        ja: 'まだ {一|いっ}さいです。とても {元|げん}{気|き}ですよ。',
        translation: { vi: 'Mới 1 tuổi thôi. Nghịch lắm.' }
      },
      {
        speakerId: 'hayashi',
        ja: 'うちの {犬|いぬ}は クロです。もう {十|じゅっ}さいですから、あまり {走|はし}りません。',
        translation: { vi: 'Chó nhà tôi tên là Kuro. Nó 10 tuổi rồi nên ít chạy lắm.' }
      },
      {
        speakerId: 'ishikawa',
        ja: 'でも、とても やさしい {犬|いぬ}ですね。よく この こうえんに {来|き}ますか。',
        translation: { vi: 'Nhưng nó hiền thật đấy. Bạn hay đến công viên này không?' }
      },
      {
        speakerId: 'hayashi',
        ja: 'ええ、{毎|まい}{日|にち} {来|き}ます。いつもは {朝|あさ}ですが、きょうは しごとが {休|やす}みですから、{午|ご}{後|ご}に {来|き}ました。',
        translation: {
          vi: 'Có, ngày nào tôi cũng đến. Mọi khi là buổi sáng, nhưng hôm nay được nghỉ làm nên tôi đến buổi chiều.'
        }
      },
      {
        speakerId: 'ishikawa',
        ja: 'ぼくは {先|せん}{週|しゅう} ひっこしました。この こうえんは はじめてです。',
        translation: { vi: 'Tôi mới chuyển nhà tuần trước. Đây là lần đầu tôi đến công viên này.' }
      },
      {
        speakerId: 'hayashi',
        ja: 'そうですか。{川|かわ}の むこうに、もっと {大|おお}きい こうえんが ありますよ。',
        translation: { vi: 'Vậy à. Bên kia sông có một công viên to hơn đấy.' }
      },
      {
        speakerId: 'ishikawa',
        ja: 'えっ、{犬|いぬ}も いっしょに {入|はい}る ことが できますか。',
        translation: { vi: 'Ồ, chó cũng vào cùng được à?' }
      },
      {
        speakerId: 'hayashi',
        ja: 'はい。{犬|いぬ}の プールも ありますよ！',
        translation: { vi: 'Được. Còn có cả bể bơi cho chó nữa!' }
      },
      {
        speakerId: 'ishikawa',
        ja: '{犬|いぬ}の プール？それは いいですね！モカは {水|みず}が {大|だい}{好|す}きです。',
        translation: { vi: 'Bể bơi cho chó? Hay quá! Mocha thích nước lắm.' }
      },
      {
        speakerId: 'hayashi',
        ja: 'じゃあ、{日|にち}{曜|よう}{日|び}に いっしょに {行|い}きませんか。',
        translation: { vi: 'Vậy chủ nhật mình đi cùng nhau không?' }
      },
      {
        speakerId: 'ishikawa',
        ja: 'はい、{行|い}きましょう！モカ、よかったね！',
        translation: { vi: 'Vâng, đi chứ! Thích nhé, Mocha!' }
      }
    ],
    questions: [
      {
        id: 'dog-walk-1',
        prompt: 'モカは {何|なん}さいですか。',
        choices: ['{一|いっ}さい', '{二|に}さい', '{五|ご}さい', '{十|じゅっ}さい'],
        answer: 0
      },
      {
        id: 'dog-walk-2',
        prompt: 'クロは どんな {犬|いぬ}ですか。',
        choices: [
          '{小|ちい}さくて、よく {走|はし}る {犬|いぬ}',
          '{水|みず}が {好|す}きな {犬|いぬ}',
          'やさしくて、あまり {走|はし}らない {犬|いぬ}',
          '{白|しろ}くて {大|おお}きい {犬|いぬ}'
        ],
        answer: 2
      },
      {
        id: 'dog-walk-3',
        prompt: '{林|はやし}さんは きょう どうして {午|ご}{後|ご}に {来|き}ましたか。',
        choices: [
          '{朝|あさ}は {雨|あめ}だったから',
          'しごとが {休|やす}みだから',
          '{朝|あさ} おそく おきたから',
          '{友|とも}だちに {会|あ}うから'
        ],
        answer: 1
      },
      {
        id: 'dog-walk-4',
        prompt: '{石|いし}{川|かわ}さんは いつ ひっこしましたか。',
        choices: ['きのう', '{今|こん}{週|しゅう}', '{先|せん}{月|げつ}', '{先|せん}{週|しゅう}'],
        answer: 3
      },
      {
        id: 'dog-walk-5',
        prompt: 'ふたりは {日|にち}{曜|よう}{日|び}に どこへ {行|い}きますか。',
        choices: [
          '{川|かわ}の むこうの こうえん',
          '{石|いし}{川|かわ}さんの うち',
          '{駅|えき}の {前|まえ}の きっさてん',
          'どうぶつえん'
        ],
        answer: 0
      }
    ]
  }
];
