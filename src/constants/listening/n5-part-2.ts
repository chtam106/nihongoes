import type { ListeningExercise } from '@/types/listening.ts';

/** More N5 listening exercises (see `n5.ts`), written by hand the same way. */
export const N5_LISTENING_PART_2: ListeningExercise[] = [
  {
    id: 'my-day',
    kind: 'monologue',
    title: { vi: 'Một ngày của tôi' },
    intro: { vi: 'Yuki làm việc ở tiệm bánh mì, kể về một ngày của mình.' },
    speakers: [{ id: 'yuki', name: 'ゆき', gender: 'female', voice: 14 }],
    lines: [
      {
        speakerId: 'yuki',
        ja: 'こんにちは。ゆきです。わたしは パンやで はたらいて います。',
        translation: { vi: 'Xin chào. Tôi là Yuki. Tôi làm việc ở một tiệm bánh mì.' }
      },
      {
        speakerId: 'yuki',
        ja: 'パンやの {朝|あさ}は とても はやいです。わたしは {毎|まい}{朝|あさ} {四|よ}{時|じ}に おきます。',
        translation: {
          vi: 'Buổi sáng ở tiệm bánh mì bắt đầu rất sớm. Sáng nào tôi cũng dậy lúc 4 giờ.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{四|よ}{時|じ}ですよ。まだ そとは くらいです。',
        translation: { vi: 'Tận 4 giờ sáng đấy. Bên ngoài trời vẫn còn tối.' }
      },
      {
        speakerId: 'yuki',
        ja: '{電|でん}{車|しゃ}は まだ ありませんから、じてんしゃで {店|みせ}へ {行|い}きます。',
        translation: { vi: 'Giờ đó chưa có tàu điện nên tôi đạp xe đến tiệm.' }
      },
      {
        speakerId: 'yuki',
        ja: '{五|ご}{時|じ}から パンを {作|つく}って、{七|しち}{時|じ}に {店|みせ}を あけます。',
        translation: { vi: 'Tôi làm bánh mì từ 5 giờ, rồi mở cửa tiệm lúc 7 giờ.' }
      },
      {
        speakerId: 'yuki',
        ja: '{朝|あさ}は お{客|きゃく}さんが {多|おお}いですから、とても いそがしいです。',
        translation: { vi: 'Buổi sáng đông khách nên tôi rất bận.' }
      },
      {
        speakerId: 'yuki',
        ja: 'いちばん にんきが ある パンは、カレーパンです。',
        translation: { vi: 'Loại bánh được ưa chuộng nhất là bánh mì cà ri.' }
      },
      {
        speakerId: 'yuki',
        ja: 'でも、わたしは チョコレートの パンが いちばん {好|す}きです。',
        translation: { vi: 'Nhưng tôi thì thích bánh mì sô cô la nhất.' }
      },
      {
        speakerId: 'yuki',
        ja: 'しごとは {午|ご}{後|ご} {二|に}{時|じ}に おわります。',
        translation: { vi: 'Công việc kết thúc lúc 2 giờ chiều.' }
      },
      {
        speakerId: 'yuki',
        ja: 'それから、{火|か}{曜|よう}{日|び}と {木|もく}{曜|よう}{日|び}は、{英|えい}{語|ご}の きょうしつへ {行|い}きます。',
        translation: { vi: 'Sau đó, thứ ba và thứ năm tôi đi học lớp tiếng Anh.' }
      },
      {
        speakerId: 'yuki',
        ja: '{来|らい}{年|ねん}、アメリカへ {行|い}って、アメリカの パンを {食|た}べたいですから。',
        translation: { vi: 'Vì sang năm tôi muốn đi Mỹ và ăn thử bánh mì Mỹ.' }
      },
      {
        speakerId: 'yuki',
        ja: 'よるは {九|く}{時|じ}に ねます。{九|く}{時|じ}は ちょっと はやいですか。',
        translation: { vi: 'Buổi tối tôi đi ngủ lúc 9 giờ. 9 giờ thì hơi sớm phải không?' }
      },
      {
        speakerId: 'yuki',
        ja: 'でも、わたしは この しごとが {大|だい}{好|す}きです。みなさんも、パンを {買|か}いに {来|き}て くださいね。',
        translation: { vi: 'Nhưng tôi rất thích công việc này. Mọi người cũng đến mua bánh nhé!' }
      }
    ],
    questions: [
      {
        id: 'my-day-1',
        prompt: 'ゆきさんは {毎|まい}{朝|あさ} {何|なん}{時|じ}に おきますか。',
        choices: ['{四|よ}{時|じ}', '{五|ご}{時|じ}', '{七|しち}{時|じ}', '{九|く}{時|じ}'],
        answer: 0
      },
      {
        id: 'my-day-2',
        prompt: 'ゆきさんは どうして じてんしゃで {行|い}きますか。',
        choices: [
          '{店|みせ}が {近|ちか}いから',
          '{電|でん}{車|しゃ}が {高|たか}いから',
          '{電|でん}{車|しゃ}が まだ ないから',
          'じてんしゃが {好|す}きだから'
        ],
        answer: 2
      },
      {
        id: 'my-day-3',
        prompt: 'ゆきさんが いちばん {好|す}きな パンは {何|なん}ですか。',
        choices: ['カレーパン', 'チョコレートの パン', 'アメリカの パン', 'たまごの パン'],
        answer: 1
      },
      {
        id: 'my-day-4',
        prompt: '{火|か}{曜|よう}{日|び}の しごとの あとで {何|なに}を しますか。',
        choices: [
          'パンを {買|か}います。',
          'アメリカへ {行|い}きます。',
          'すぐ ねます。',
          '{英|えい}{語|ご}を べんきょうします。'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'restaurant',
    kind: 'dialogue',
    title: { vi: 'Ở nhà hàng' },
    intro: { vi: 'Brown đến nhà hàng ăn trưa và gọi món với cô phục vụ.' },
    speakers: [
      { id: 'waitress', name: '{店|みせ}の {人|ひと}', gender: 'female', voice: 16 },
      { id: 'brown', name: 'ブラウン', gender: 'male', voice: 11 }
    ],
    lines: [
      {
        speakerId: 'waitress',
        ja: 'いらっしゃいませ。おひとりですか。',
        translation: { vi: 'Xin mời quý khách. Quý khách đi một mình ạ?' }
      },
      {
        speakerId: 'brown',
        ja: 'いいえ、ふたりです。{友|とも}だちが あとで {来|き}ます。',
        translation: { vi: 'Không, hai người ạ. Lát nữa bạn tôi sẽ đến.' }
      },
      {
        speakerId: 'waitress',
        ja: 'では、まどの ちかくの せきへ どうぞ。',
        translation: { vi: 'Vậy mời quý khách ngồi bàn gần cửa sổ.' }
      },
      {
        speakerId: 'brown',
        ja: 'ありがとうございます。あの、きょうの ランチは {何|なん}ですか。',
        translation: { vi: 'Cảm ơn cô. À, bữa trưa hôm nay có món gì ạ?' }
      },
      {
        speakerId: 'waitress',
        ja: 'さかなの ランチと、とりにくの ランチが あります。どちらも {九|きゅう}{百|ひゃく}{円|えん}です。',
        translation: { vi: 'Có suất cá và suất thịt gà ạ. Suất nào cũng 900 yên.' }
      },
      {
        speakerId: 'brown',
        ja: 'さかなは ちょっと……。とりにくの ランチを ください。',
        translation: { vi: 'Cá thì tôi hơi... Cho tôi suất thịt gà.' }
      },
      {
        speakerId: 'waitress',
        ja: 'はい。ごはんと パンと、どちらが いいですか。',
        translation: { vi: 'Vâng. Quý khách dùng cơm hay bánh mì ạ?' }
      },
      {
        speakerId: 'brown',
        ja: 'ごはんを お{願|ねが}いします。{大|おお}きい サイズは ありますか。',
        translation: { vi: 'Cho tôi cơm. Có suất lớn không ạ?' }
      },
      {
        speakerId: 'waitress',
        ja: 'はい、ありますよ。お{金|かね}は おなじです。',
        translation: { vi: 'Dạ có ạ. Giá vẫn như vậy.' }
      },
      {
        speakerId: 'brown',
        ja: 'えっ、ほんとうですか。じゃあ、{大|おお}きいのを お{願|ねが}いします。',
        translation: { vi: 'Ồ, thật ạ? Vậy cho tôi suất lớn.' }
      },
      {
        speakerId: 'waitress',
        ja: 'お{飲|の}み{物|もの}は いかがですか。コーヒーと こうちゃが あります。',
        translation: { vi: 'Quý khách dùng đồ uống gì ạ? Có cà phê và hồng trà.' }
      },
      {
        speakerId: 'brown',
        ja: 'つめたい コーヒーを ください。さとうは いりません。',
        translation: { vi: 'Cho tôi cà phê đá. Tôi không cần đường.' }
      },
      {
        speakerId: 'waitress',
        ja: 'コーヒーは {今|いま} もって {来|き}ましょうか。',
        translation: { vi: 'Tôi mang cà phê ra bây giờ nhé?' }
      },
      {
        speakerId: 'brown',
        ja: 'いいえ、{食|しょく}{事|じ}の あとで お{願|ねが}いします。',
        translation: { vi: 'Không, sau bữa ăn cô mang ra giúp tôi.' }
      },
      {
        speakerId: 'waitress',
        ja: 'わかりました。すこし お{待|ま}ち ください。',
        translation: { vi: 'Vâng ạ. Xin quý khách chờ một chút.' }
      }
    ],
    questions: [
      {
        id: 'restaurant-1',
        prompt: 'ブラウンさんは だれと {食|た}べますか。',
        choices: [
          'ひとりで {食|た}べます。',
          '{友|とも}だちと {食|た}べます。',
          'かぞくと {食|た}べます。',
          '{店|みせ}の {人|ひと}と {食|た}べます。'
        ],
        answer: 1
      },
      {
        id: 'restaurant-2',
        prompt: 'ブラウンさんは {何|なに}を {食|た}べますか。',
        choices: ['さかなと ごはん', 'さかなと パン', 'とりにくと ごはん', 'とりにくと パン'],
        answer: 2
      },
      {
        id: 'restaurant-3',
        prompt: 'ブラウンさんは {何|なに}を {飲|の}みますか。',
        choices: [
          'あたたかい コーヒー',
          'つめたい コーヒー',
          'あたたかい こうちゃ',
          'つめたい こうちゃ'
        ],
        answer: 1
      },
      {
        id: 'restaurant-4',
        prompt: '{飲|の}み{物|もの}は いつ {来|き}ますか。',
        choices: [
          '{今|いま} すぐ',
          'ごはんと いっしょに',
          '{友|とも}だちが {来|き}た とき',
          '{食|しょく}{事|じ}の あと'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'at-the-doctor',
    kind: 'dialogue',
    title: { vi: 'Đi khám bệnh' },
    intro: { vi: 'Lin thấy không khỏe nên đến gặp bác sĩ.' },
    speakers: [
      { id: 'doctor', name: 'いしゃ', gender: 'male', voice: 52 },
      { id: 'lin', name: 'リン', gender: 'female', voice: 54 }
    ],
    lines: [
      {
        speakerId: 'doctor',
        ja: 'リンさん、どうぞ。きょうは どう しましたか。',
        translation: { vi: 'Mời Lin vào. Hôm nay cô bị làm sao?' }
      },
      {
        speakerId: 'lin',
        ja: 'きのうの よるから、あたまが いたいです。',
        translation: { vi: 'Từ tối qua tôi bị đau đầu ạ.' }
      },
      {
        speakerId: 'doctor',
        ja: 'そうですか。ねつは ありますか。',
        translation: { vi: 'Vậy à. Cô có sốt không?' }
      },
      {
        speakerId: 'lin',
        ja: 'はい。{朝|あさ}、{三|さん}{十|じゅう}{八|はち}{度|ど} ありました。',
        translation: { vi: 'Có ạ. Sáng nay tôi sốt 38 độ.' }
      },
      {
        speakerId: 'doctor',
        ja: 'おなかは どうですか。いたいですか。',
        translation: { vi: 'Bụng thì sao? Có đau không?' }
      },
      {
        speakerId: 'lin',
        ja: 'いいえ、おなかは だいじょうぶです。でも、のどが すこし いたいです。',
        translation: { vi: 'Không, bụng tôi không sao. Nhưng họng thì hơi đau ạ.' }
      },
      {
        speakerId: 'doctor',
        ja: 'ちょっと {口|くち}を あけて ください。ああ、のどが {赤|あか}いですね。',
        translation: { vi: 'Cô há miệng ra nhé. À, họng đỏ rồi.' }
      },
      {
        speakerId: 'doctor',
        ja: 'かぜですね。くすりを {出|だ}します。',
        translation: { vi: 'Cô bị cảm rồi. Tôi sẽ kê thuốc.' }
      },
      {
        speakerId: 'lin',
        ja: 'くすりは いつ {飲|の}みますか。',
        translation: { vi: 'Thuốc thì uống khi nào ạ?' }
      },
      {
        speakerId: 'doctor',
        ja: '{一|いち}{日|にち}に {二|に}{回|かい}、{朝|あさ}と よる、ごはんの あとで {飲|の}んで ください。',
        translation: { vi: 'Mỗi ngày hai lần, sáng và tối, uống sau bữa ăn nhé.' }
      },
      {
        speakerId: 'lin',
        ja: 'はい。あのう、あした {学|がっ}{校|こう}へ {行|い}っても いいですか。',
        translation: { vi: 'Vâng. À, ngày mai tôi đi học được không ạ?' }
      },
      {
        speakerId: 'doctor',
        ja: 'いいえ、いけませんよ。あしたは うちで ゆっくり {休|やす}んで ください。',
        translation: { vi: 'Không được đâu. Ngày mai cô hãy nghỉ ngơi ở nhà.' }
      },
      {
        speakerId: 'lin',
        ja: 'えっ、でも、あしたは テストが あります。',
        translation: { vi: 'Ôi, nhưng ngày mai tôi có bài kiểm tra.' }
      },
      {
        speakerId: 'doctor',
        ja: '{先|せん}{生|せい}に {電|でん}{話|わ}を して ください。からだが いちばん たいせつですよ。',
        translation: { vi: 'Cô gọi điện cho giáo viên đi. Sức khỏe là quan trọng nhất đấy.' }
      },
      {
        speakerId: 'lin',
        ja: 'わかりました。ありがとうございました。',
        translation: { vi: 'Tôi hiểu rồi. Cảm ơn bác sĩ ạ.' }
      },
      {
        speakerId: 'doctor',
        ja: 'おだいじに。',
        translation: { vi: 'Chúc cô mau khỏe.' }
      }
    ],
    questions: [
      {
        id: 'at-the-doctor-1',
        prompt: 'リンさんは どこが いたいですか。',
        choices: ['あたまと おなか', 'あたまと のど', 'おなかと のど', 'あたまだけ'],
        answer: 1
      },
      {
        id: 'at-the-doctor-2',
        prompt: 'くすりは いつ {飲|の}みますか。',
        choices: [
          '{朝|あさ}と よるの ごはんの まえ',
          '{朝|あさ}と よるの ごはんの あと',
          '{朝|あさ}と ひるの ごはんの あと',
          'ねる まえだけ'
        ],
        answer: 1
      },
      {
        id: 'at-the-doctor-3',
        prompt: 'リンさんは あした {何|なに}を しますか。',
        choices: [
          '{学|がっ}{校|こう}で テストを します。',
          '{先|せん}{生|せい}に {会|あ}いに {行|い}きます。',
          'びょういんへ {行|い}きます。',
          'うちで {休|やす}みます。'
        ],
        answer: 3
      },
      {
        id: 'at-the-doctor-4',
        prompt: 'いしゃは {何|なに}が いちばん たいせつだと {言|い}いましたか。',
        choices: ['からだ', 'テスト', 'くすり', '{学|がっ}{校|こう}'],
        answer: 0
      }
    ]
  },
  {
    id: 'which-train',
    kind: 'directions',
    title: { vi: 'Đi tàu nào?' },
    intro: { vi: 'Maria muốn đi sở thú nên hỏi đường nhân viên nhà ga.' },
    speakers: [
      { id: 'maria', name: 'マリア', gender: 'female', voice: 2 },
      { id: 'staff', name: '{駅|えき}の {人|ひと}', gender: 'male', voice: 51 }
    ],
    lines: [
      {
        speakerId: 'maria',
        ja: 'あのう、すみません。どうぶつえんへ {行|い}きたいんですが……。',
        translation: { vi: 'À, xin lỗi anh. Tôi muốn đi sở thú ạ...' }
      },
      {
        speakerId: 'staff',
        ja: 'どうぶつえんですか。どうぶつえんは みどり{駅|えき}の ちかくですよ。',
        translation: { vi: 'Sở thú ạ? Sở thú ở gần ga Midori đấy.' }
      },
      {
        speakerId: 'maria',
        ja: 'みどり{駅|えき}まで、どの {電|でん}{車|しゃ}に のりますか。',
        translation: { vi: 'Đến ga Midori thì đi tàu nào ạ?' }
      },
      {
        speakerId: 'staff',
        ja: '{二|に}{番|ばん}せんの あおい {電|でん}{車|しゃ}に のって ください。',
        translation: { vi: 'Chị lên tàu màu xanh ở đường ray số 2 nhé.' }
      },
      {
        speakerId: 'maria',
        ja: '{二|に}{番|ばん}せんですね。{赤|あか}い {電|でん}{車|しゃ}も みどり{駅|えき}に とまりますか。',
        translation: { vi: 'Đường ray số 2 ạ. Tàu màu đỏ cũng dừng ở ga Midori chứ ạ?' }
      },
      {
        speakerId: 'staff',
        ja: 'いいえ、とまりません！{赤|あか}い {電|でん}{車|しゃ}は きゅうこうですから、{気|き}を つけて ください。',
        translation: { vi: 'Không, không dừng đâu! Tàu màu đỏ là tàu nhanh nên chị chú ý nhé.' }
      },
      {
        speakerId: 'maria',
        ja: 'わかりました。みどり{駅|えき}は いくつ{目|め}ですか。',
        translation: { vi: 'Tôi hiểu rồi. Ga Midori là ga thứ mấy ạ?' }
      },
      {
        speakerId: 'staff',
        ja: 'ここから {四|よっ}つ{目|め}です。{十|じゅう}{五|ご}{分|ふん}ぐらいですよ。',
        translation: { vi: 'Ga thứ tư tính từ đây. Khoảng 15 phút thôi.' }
      },
      {
        speakerId: 'maria',
        ja: '{駅|えき}から どうぶつえんまで、{歩|ある}いて {行|い}く ことが できますか。',
        translation: { vi: 'Từ ga có đi bộ đến sở thú được không ạ?' }
      },
      {
        speakerId: 'staff',
        ja: 'ええ、{北|きた}{口|ぐち}を {出|で}て、{三|さん}{分|ぷん}ぐらいです。',
        translation: { vi: 'Được chứ, ra cửa bắc rồi đi khoảng 3 phút.' }
      },
      {
        speakerId: 'maria',
        ja: '{近|ちか}いですね！きっぷは いくらですか。',
        translation: { vi: 'Gần nhỉ! Vé bao nhiêu tiền ạ?' }
      },
      {
        speakerId: 'staff',
        ja: '{二|に}{百|ひゃく}{四|よん}{十|じゅう}{円|えん}です。あ、つぎの {電|でん}{車|しゃ}は {五|ご}{分|ふん}あとですよ。',
        translation: { vi: '240 yên ạ. À, 5 phút nữa có chuyến tiếp theo đấy.' }
      },
      {
        speakerId: 'maria',
        ja: 'えっ、{五|ご}{分|ふん}あと！いそぎます。ありがとうございました！',
        translation: { vi: 'Ôi, 5 phút nữa ạ! Tôi phải nhanh lên. Cảm ơn anh!' }
      },
      {
        speakerId: 'staff',
        ja: 'いってらっしゃい。',
        translation: { vi: 'Chị đi vui vẻ nhé.' }
      }
    ],
    questions: [
      {
        id: 'which-train-1',
        prompt: 'マリアさんは どの {電|でん}{車|しゃ}に のりますか。',
        choices: [
          '{一|いち}{番|ばん}せんの あおい {電|でん}{車|しゃ}',
          '{一|いち}{番|ばん}せんの {赤|あか}い {電|でん}{車|しゃ}',
          '{二|に}{番|ばん}せんの あおい {電|でん}{車|しゃ}',
          '{二|に}{番|ばん}せんの {赤|あか}い {電|でん}{車|しゃ}'
        ],
        answer: 2
      },
      {
        id: 'which-train-2',
        prompt: 'どうして {赤|あか}い {電|でん}{車|しゃ}は だめですか。',
        choices: [
          '{高|たか}いから',
          'みどり{駅|えき}に とまらないから',
          '{人|ひと}が {多|おお}いから',
          'もう {出|で}たから'
        ],
        answer: 1
      },
      {
        id: 'which-train-3',
        prompt: 'みどり{駅|えき}まで {電|でん}{車|しゃ}で どのぐらい かかりますか。',
        choices: [
          '{三|さん}{分|ぷん}ぐらい',
          '{四|よん}{分|ぷん}ぐらい',
          '{五|ご}{分|ふん}ぐらい',
          '{十|じゅう}{五|ご}{分|ふん}ぐらい'
        ],
        answer: 3
      },
      {
        id: 'which-train-4',
        prompt: 'みどり{駅|えき}から どうぶつえんまで どうやって {行|い}きますか。',
        choices: [
          '{歩|ある}いて {行|い}きます。',
          'バスで {行|い}きます。',
          'タクシーで {行|い}きます。',
          'じてんしゃで {行|い}きます。'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'lost-cat-story',
    kind: 'story',
    title: { vi: 'Chú mèo đi lạc' },
    intro: { vi: 'Momo, chú mèo của Ken, biến mất. Câu chuyện kể về lần Ken đi tìm Momo.' },
    speakers: [
      { id: 'narrator', name: 'ナレーター', gender: 'female', voice: 31 },
      { id: 'ken', name: 'けん', gender: 'male', voice: 12 },
      { id: 'grandma', name: 'おばあさん', gender: 'female', voice: 109 }
    ],
    lines: [
      {
        speakerId: 'narrator',
        ja: 'けんくんの うちには、モモと いう {白|しろ}い ねこが いました。',
        translation: { vi: 'Nhà Ken có một chú mèo trắng tên là Momo.' }
      },
      {
        speakerId: 'narrator',
        ja: 'ある {日|ひ}、けんくんが {学|がっ}{校|こう}から {帰|かえ}ると、モモが いませんでした。',
        translation: { vi: 'Một hôm, khi Ken đi học về thì không thấy Momo đâu.' }
      },
      {
        speakerId: 'ken',
        ja: 'モモ！モモ！どこに いるの？',
        translation: { vi: 'Momo! Momo! Mày ở đâu thế?' }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは へやの {中|なか}を さがしました。ベッドの {下|した}も {見|み}ました。',
        translation: { vi: 'Ken tìm trong phòng. Cậu nhìn cả dưới gầm giường.' }
      },
      {
        speakerId: 'narrator',
        ja: 'でも、モモは いませんでした。まどが すこし あいて いました。',
        translation: { vi: 'Nhưng không có Momo. Cửa sổ đang hé mở.' }
      },
      {
        speakerId: 'ken',
        ja: 'あっ、まどから そとへ {出|で}たんだ！',
        translation: { vi: 'A, nó ra ngoài qua cửa sổ rồi!' }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは すぐ そとへ {出|で}て、こうえんへ {行|い}きました。',
        translation: { vi: 'Ken lập tức chạy ra ngoài, đến công viên.' }
      },
      {
        speakerId: 'narrator',
        ja: 'こうえんの いすに、おばあさんが ひとり すわって いました。',
        translation: { vi: 'Trên ghế ở công viên có một bà cụ đang ngồi một mình.' }
      },
      {
        speakerId: 'ken',
        ja: 'すみません、{白|しろ}い ねこを {見|み}ませんでしたか。',
        translation: { vi: 'Bà ơi, bà có thấy con mèo trắng nào không ạ?' }
      },
      {
        speakerId: 'grandma',
        ja: '{白|しろ}い ねこ？ああ、{見|み}ましたよ。さかなやの {前|まえ}に いましたよ。',
        translation: { vi: 'Mèo trắng à? À, bà có thấy. Nó ở trước hàng cá đấy.' }
      },
      {
        speakerId: 'ken',
        ja: 'ほんとうですか！ありがとうございます！',
        translation: { vi: 'Thật ạ! Cháu cảm ơn bà!' }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは さかなやまで {走|はし}りました。',
        translation: { vi: 'Ken chạy một mạch đến hàng cá.' }
      },
      {
        speakerId: 'narrator',
        ja: 'モモは {店|みせ}の {前|まえ}で、おいしい さかなを {食|た}べて いました。',
        translation: { vi: 'Momo đang ngồi trước cửa hàng, ăn một con cá ngon lành.' }
      },
      {
        speakerId: 'ken',
        ja: 'モモ！よかった！もう、びっくりしたよ。',
        translation: { vi: 'Momo! May quá! Mày làm tao hết hồn đấy.' }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは さかなの お{金|かね}を はらって、モモと いっしょに うちへ {帰|かえ}りました。',
        translation: { vi: 'Ken trả tiền cá rồi cùng Momo về nhà.' }
      },
      {
        speakerId: 'narrator',
        ja: 'それから、けんくんは {出|で}かける とき、いつも まどを しめます。',
        translation: { vi: 'Từ đó, mỗi khi ra khỏi nhà, Ken luôn đóng cửa sổ.' }
      }
    ],
    questions: [
      {
        id: 'lost-cat-story-1',
        prompt: 'モモは どこから そとへ {出|で}ましたか。',
        choices: ['まど', 'げんかん', '{店|みせ}の ドア', '{学|がっ}{校|こう}の {門|もん}'],
        answer: 0
      },
      {
        id: 'lost-cat-story-2',
        prompt: 'おばあさんは どこに いましたか。',
        choices: ['さかなや', 'けんくんの うち', 'こうえん', '{学|がっ}{校|こう}'],
        answer: 2
      },
      {
        id: 'lost-cat-story-3',
        prompt: 'けんくんが モモを {見|み}つけた とき、モモは {何|なに}を して いましたか。',
        choices: [
          'ねて いました。',
          '{走|はし}って いました。',
          'おばあさんと あそんで いました。',
          'さかなを {食|た}べて いました。'
        ],
        answer: 3
      },
      {
        id: 'lost-cat-story-4',
        prompt: 'けんくんは {今|いま}、{出|で}かける とき {何|なに}を しますか。',
        choices: [
          'モモと いっしょに {行|い}きます。',
          'まどを しめます。',
          'さかなを {買|か}います。',
          'まどを あけます。'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'weather-forecast',
    kind: 'announcement',
    title: { vi: 'Dự báo thời tiết' },
    intro: { vi: 'Đài phát thanh đưa tin thời tiết ngày mai và cuối tuần.' },
    speakers: [{ id: 'announcer', name: 'アナウンサー', gender: 'female', voice: 107 }],
    lines: [
      {
        speakerId: 'announcer',
        ja: 'みなさん、おはようございます。{天|てん}{気|き}の {時|じ}{間|かん}です。',
        translation: { vi: 'Chào buổi sáng quý vị. Đã đến giờ của bản tin thời tiết.' }
      },
      {
        speakerId: 'announcer',
        ja: 'きょうは {木|もく}{曜|よう}{日|び}です。{今|いま}、{東|とう}{京|きょう}は とても いい {天|てん}{気|き}ですね。',
        translation: { vi: 'Hôm nay là thứ năm. Hiện giờ ở Tokyo trời rất đẹp.' }
      },
      {
        speakerId: 'announcer',
        ja: 'でも、{午|ご}{後|ご}から くもります。よるは {雨|あめ}が {降|ふ}りますよ。',
        translation: { vi: 'Nhưng từ chiều trời sẽ nhiều mây, và buổi tối sẽ có mưa.' }
      },
      {
        speakerId: 'announcer',
        ja: '{帰|かえ}りが おそい {人|ひと}は、かさを {持|も}って {行|い}って ください。',
        translation: { vi: 'Những ai về muộn hãy mang theo ô.' }
      },
      {
        speakerId: 'announcer',
        ja: 'あしたの {金|きん}{曜|よう}{日|び}は、{一|いち}{日|にち} {雨|あめ}でしょう。',
        translation: { vi: 'Ngày mai, thứ sáu, trời mưa cả ngày.' }
      },
      {
        speakerId: 'announcer',
        ja: 'かぜも つよいです。きょうより ずっと さむいですから、コートを {着|き}て ください。',
        translation: {
          vi: 'Gió cũng mạnh. Trời lạnh hơn hôm nay nhiều nên quý vị hãy mặc áo khoác.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'では、{週|しゅう}{末|まつ}は どうでしょうか。',
        translation: { vi: 'Vậy cuối tuần thì sao?' }
      },
      {
        speakerId: 'announcer',
        ja: '{土|ど}{曜|よう}{日|び}の {朝|あさ}、{雨|あめ}は やみます。でも、まだ くもって います。',
        translation: { vi: 'Sáng thứ bảy mưa sẽ tạnh, nhưng trời vẫn còn nhiều mây.' }
      },
      {
        speakerId: 'announcer',
        ja: '{日|にち}{曜|よう}{日|び}は {朝|あさ}から はれます！あたたかい {一|いち}{日|にち}に なるでしょう。',
        translation: { vi: 'Chủ nhật trời nắng ngay từ sáng! Đó sẽ là một ngày ấm áp.' }
      },
      {
        speakerId: 'announcer',
        ja: 'せんたくや さんぽは、{日|にち}{曜|よう}{日|び}が いちばん いいですね。',
        translation: { vi: 'Giặt giũ hay đi dạo thì chủ nhật là hợp nhất.' }
      },
      {
        speakerId: 'announcer',
        ja: 'こうえんの さくらも、とても きれいですよ。',
        translation: { vi: 'Hoa anh đào trong công viên cũng rất đẹp đấy.' }
      },
      {
        speakerId: 'announcer',
        ja: 'では、みなさん、いってらっしゃい！',
        translation: { vi: 'Vậy chúc quý vị một ngày tốt lành!' }
      }
    ],
    questions: [
      {
        id: 'weather-forecast-1',
        prompt: 'きょうの よるは どんな {天|てん}{気|き}ですか。',
        choices: [
          'いい {天|てん}{気|き}です。',
          'くもりです。',
          '{雨|あめ}です。',
          '{雪|ゆき}です。'
        ],
        answer: 2
      },
      {
        id: 'weather-forecast-2',
        prompt: 'あしたは きょうと くらべて どうですか。',
        choices: [
          'きょうより さむいです。',
          'きょうより あたたかいです。',
          'きょうと おなじです。',
          'きょうより かぜが よわいです。'
        ],
        answer: 0
      },
      {
        id: 'weather-forecast-3',
        prompt: '{雨|あめ}は いつ やみますか。',
        choices: [
          'きょうの よる',
          'あしたの {午|ご}{後|ご}',
          '{土|ど}{曜|よう}{日|び}の {朝|あさ}',
          '{日|にち}{曜|よう}{日|び}の {朝|あさ}'
        ],
        answer: 2
      },
      {
        id: 'weather-forecast-4',
        prompt: 'さんぽは いつが いちばん いいですか。',
        choices: [
          'きょう',
          '{金|きん}{曜|よう}{日|び}',
          '{土|ど}{曜|よう}{日|び}',
          '{日|にち}{曜|よう}{日|び}'
        ],
        answer: 3
      }
    ]
  }
];
