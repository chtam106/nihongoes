import type { ListeningExercise } from '@/types/listening.ts';

/** N5 listening exercises 10-18 (see `n5.ts`), written by hand the same way. */
export const N5_LISTENING_PART_2: ListeningExercise[] = [
  {
    id: 'my-day',
    kind: 'monologue',
    title: { en: 'My day', vi: 'Một ngày của tôi' },
    intro: {
      en: 'Yuki, who works at a bakery, talks about her day.',
      vi: 'Yuki làm việc ở tiệm bánh mì, kể về một ngày của mình.'
    },
    speakers: [{ id: 'yuki', name: 'ゆき', gender: 'female', voice: 14 }],
    lines: [
      {
        speakerId: 'yuki',
        ja: 'こんにちは。ゆきです。わたしは パンやで はたらいて います。',
        translation: {
          en: 'Hello. I am Yuki. I work at a bakery.',
          vi: 'Xin chào. Tôi là Yuki. Tôi làm việc ở một tiệm bánh mì.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'パンやの {朝|あさ}は とても はやいです。わたしは {毎|まい}{朝|あさ} {四|よ}{時|じ}に おきます。',
        translation: {
          en: 'Mornings at a bakery are very early. I get up at four every morning.',
          vi: 'Buổi sáng ở tiệm bánh mì bắt đầu rất sớm. Sáng nào tôi cũng dậy lúc 4 giờ.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{四|よ}{時|じ}ですよ。まだ そとは くらいです。',
        translation: {
          en: 'Four! It is still dark outside.',
          vi: 'Tận 4 giờ sáng đấy. Bên ngoài trời vẫn còn tối.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{電|でん}{車|しゃ}は まだ ありませんから、じてんしゃで {店|みせ}へ {行|い}きます。',
        translation: {
          en: 'There are no trains yet, so I go to the shop by bicycle.',
          vi: 'Giờ đó chưa có tàu điện nên tôi đạp xe đến tiệm.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{五|ご}{時|じ}から パンを {作|つく}って、{七|しち}{時|じ}に {店|みせ}を あけます。',
        translation: {
          en: 'I make bread from five and open the shop at seven.',
          vi: 'Tôi làm bánh mì từ 5 giờ, rồi mở cửa tiệm lúc 7 giờ.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{朝|あさ}は お{客|きゃく}さんが {多|おお}いですから、とても いそがしいです。',
        translation: {
          en: 'There are many customers in the morning, so I am very busy.',
          vi: 'Buổi sáng đông khách nên tôi rất bận.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'いちばん にんきが ある パンは、カレーパンです。',
        translation: {
          en: 'The most popular bread is the curry bread.',
          vi: 'Loại bánh được ưa chuộng nhất là bánh mì cà ri.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'でも、わたしは チョコレートの パンが いちばん {好|す}きです。',
        translation: {
          en: 'But I like the chocolate bread best.',
          vi: 'Nhưng tôi thì thích bánh mì sô cô la nhất.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'しごとは {午|ご}{後|ご} {二|に}{時|じ}に おわります。',
        translation: {
          en: 'Work finishes at two in the afternoon.',
          vi: 'Công việc kết thúc lúc 2 giờ chiều.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'それから、{火|か}{曜|よう}{日|び}と {木|もく}{曜|よう}{日|び}は、{英|えい}{語|ご}の きょうしつへ {行|い}きます。',
        translation: {
          en: 'After that, on Tuesdays and Thursdays, I go to an English class.',
          vi: 'Sau đó, thứ Ba và thứ Năm tôi đi học lớp tiếng Anh.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{来|らい}{年|ねん}、アメリカへ {行|い}って、アメリカの パンを {食|た}べたいですから。',
        translation: {
          en: 'That is because next year I want to go to America and eat American bread.',
          vi: 'Vì sang năm tôi muốn đi Mỹ và ăn thử bánh mì Mỹ.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'よるは {九|く}{時|じ}に ねます。{九|く}{時|じ}は ちょっと はやいですか。',
        translation: {
          en: 'At night I go to bed at nine. Is nine a bit early?',
          vi: 'Buổi tối tôi đi ngủ lúc 9 giờ. 9 giờ thì hơi sớm phải không?'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'でも、わたしは この しごとが {大|だい}{好|す}きです。みなさんも、パンを {買|か}いに {来|き}て くださいね。',
        translation: {
          en: 'But I love this job. Please come and buy some bread too!',
          vi: 'Nhưng tôi rất thích công việc này. Mọi người cũng đến mua bánh nhé!'
        }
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
    title: { en: 'At a restaurant', vi: 'Ở nhà hàng' },
    intro: {
      en: 'Brown has come to a restaurant for lunch and orders from the waitress.',
      vi: 'Brown đến nhà hàng ăn trưa và gọi món với cô phục vụ.'
    },
    speakers: [
      { id: 'waitress', name: '{店|みせ}の {人|ひと}', gender: 'female', voice: 16 },
      { id: 'brown', name: 'ブラウン', gender: 'male', voice: 11 }
    ],
    lines: [
      {
        speakerId: 'waitress',
        ja: 'いらっしゃいませ。おひとりですか。',
        translation: {
          en: 'Welcome. Just yourself?',
          vi: 'Xin mời quý khách. Quý khách đi một mình ạ?'
        }
      },
      {
        speakerId: 'brown',
        ja: 'いいえ、ふたりです。{友|とも}だちが あとで {来|き}ます。',
        translation: {
          en: 'No, two. My friend is coming later.',
          vi: 'Không, hai người ạ. Lát nữa bạn tôi sẽ đến.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'では、まどの ちかくの せきへ どうぞ。',
        translation: {
          en: 'Then please take the table near the window.',
          vi: 'Vậy mời quý khách ngồi bàn gần cửa sổ.'
        }
      },
      {
        speakerId: 'brown',
        ja: 'ありがとうございます。あの、きょうの ランチは {何|なん}ですか。',
        translation: {
          en: "Thank you. Um, what is today's lunch?",
          vi: 'Cảm ơn cô. À, bữa trưa hôm nay có món gì ạ?'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'さかなの ランチと、とりにくの ランチが あります。どちらも {九|きゅう}{百|ひゃく}{円|えん}です。',
        translation: {
          en: 'There is a fish lunch and a chicken lunch. Both are 900 yen.',
          vi: 'Có suất cá và suất thịt gà ạ. Suất nào cũng 900 yên.'
        }
      },
      {
        speakerId: 'brown',
        ja: 'さかなは ちょっと……。とりにくの ランチを ください。',
        translation: {
          en: 'Fish is not really... The chicken lunch, please.',
          vi: 'Cá thì tôi hơi... Cho tôi suất thịt gà.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'はい。ごはんと パンと、どちらが いいですか。',
        translation: {
          en: 'Certainly. Would you like rice or bread?',
          vi: 'Vâng. Quý khách dùng cơm hay bánh mì ạ?'
        }
      },
      {
        speakerId: 'brown',
        ja: 'ごはんを お{願|ねが}いします。{大|おお}きい サイズは ありますか。',
        translation: {
          en: 'Rice, please. Do you have a large size?',
          vi: 'Cho tôi cơm. Có suất lớn không ạ?'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'はい、ありますよ。お{金|かね}は おなじです。',
        translation: { en: 'Yes, we do. The price is the same.', vi: 'Dạ có ạ. Giá vẫn như vậy.' }
      },
      {
        speakerId: 'brown',
        ja: 'えっ、ほんとうですか。じゃあ、{大|おお}きいのを お{願|ねが}いします。',
        translation: {
          en: 'Oh, really? Then the large one, please.',
          vi: 'Ồ, thật ạ? Vậy cho tôi suất lớn.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'お{飲|の}み{物|もの}は いかがですか。コーヒーと こうちゃが あります。',
        translation: {
          en: 'How about a drink? We have coffee and tea.',
          vi: 'Quý khách dùng đồ uống gì ạ? Có cà phê và hồng trà.'
        }
      },
      {
        speakerId: 'brown',
        ja: 'つめたい コーヒーを ください。さとうは いりません。',
        translation: {
          en: 'An iced coffee, please. No sugar.',
          vi: 'Cho tôi cà phê đá. Tôi không cần đường.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'コーヒーは {今|いま} もって {来|き}ましょうか。',
        translation: { en: 'Shall I bring the coffee now?', vi: 'Tôi mang cà phê ra bây giờ nhé?' }
      },
      {
        speakerId: 'brown',
        ja: 'いいえ、{食|しょく}{事|じ}の あとで お{願|ねが}いします。',
        translation: {
          en: 'No, after the meal, please.',
          vi: 'Không, sau bữa ăn cô mang ra giúp tôi.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'わかりました。すこし お{待|ま}ち ください。',
        translation: {
          en: 'Certainly. Please wait a moment.',
          vi: 'Vâng ạ. Xin quý khách chờ một chút.'
        }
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
    title: { en: "At the doctor's", vi: 'Đi khám bệnh' },
    intro: {
      en: 'Lin is not feeling well and has come to see a doctor.',
      vi: 'Lin thấy không khỏe nên đến gặp bác sĩ.'
    },
    speakers: [
      { id: 'doctor', name: 'いしゃ', gender: 'male', voice: 52 },
      { id: 'lin', name: 'リン', gender: 'female', voice: 54 }
    ],
    lines: [
      {
        speakerId: 'doctor',
        ja: 'リンさん、どうぞ。きょうは どう しましたか。',
        translation: {
          en: 'Come in, Lin. What is the matter today?',
          vi: 'Mời Lin vào. Hôm nay cô bị làm sao?'
        }
      },
      {
        speakerId: 'lin',
        ja: 'きのうの よるから、あたまが いたいです。',
        translation: {
          en: 'I have had a headache since last night.',
          vi: 'Từ tối qua tôi bị đau đầu ạ.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'そうですか。ねつは ありますか。',
        translation: { en: 'I see. Do you have a fever?', vi: 'Vậy à. Cô có sốt không?' }
      },
      {
        speakerId: 'lin',
        ja: 'はい。{朝|あさ}、{三|さん}{十|じゅう}{八|はち}{度|ど} ありました。',
        translation: {
          en: 'Yes. It was thirty-eight degrees this morning.',
          vi: 'Có ạ. Sáng nay tôi sốt 38 độ.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'おなかは どうですか。いたいですか。',
        translation: {
          en: 'How about your stomach? Does it hurt?',
          vi: 'Bụng thì sao? Có đau không?'
        }
      },
      {
        speakerId: 'lin',
        ja: 'いいえ、おなかは だいじょうぶです。でも、のどが すこし いたいです。',
        translation: {
          en: 'No, my stomach is fine. But my throat hurts a little.',
          vi: 'Không, bụng tôi không sao. Nhưng họng thì hơi đau ạ.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'ちょっと {口|くち}を あけて ください。ああ、のどが {赤|あか}いですね。',
        translation: {
          en: 'Please open your mouth. Ah, your throat is red.',
          vi: 'Cô há miệng ra nhé. À, họng đỏ rồi.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'かぜですね。くすりを {出|だ}します。',
        translation: {
          en: 'It is a cold. I will give you some medicine.',
          vi: 'Cô bị cảm rồi. Tôi sẽ kê thuốc.'
        }
      },
      {
        speakerId: 'lin',
        ja: 'くすりは いつ {飲|の}みますか。',
        translation: { en: 'When do I take the medicine?', vi: 'Thuốc thì uống khi nào ạ?' }
      },
      {
        speakerId: 'doctor',
        ja: '{一|いち}{日|にち}に {二|に}{回|かい}、{朝|あさ}と よる、ごはんの あとで {飲|の}んで ください。',
        translation: {
          en: 'Twice a day, in the morning and at night, after meals.',
          vi: 'Mỗi ngày hai lần, sáng và tối, uống sau bữa ăn nhé.'
        }
      },
      {
        speakerId: 'lin',
        ja: 'はい。あのう、あした {学|がっ}{校|こう}へ {行|い}っても いいですか。',
        translation: {
          en: 'All right. Um, may I go to school tomorrow?',
          vi: 'Vâng. À, ngày mai tôi đi học được không ạ?'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'いいえ、いけませんよ。あしたは うちで ゆっくり {休|やす}んで ください。',
        translation: {
          en: 'No, you must not. Please rest at home tomorrow.',
          vi: 'Không được đâu. Ngày mai cô hãy nghỉ ngơi ở nhà.'
        }
      },
      {
        speakerId: 'lin',
        ja: 'えっ、でも、あしたは テストが あります。',
        translation: {
          en: 'Oh, but I have a test tomorrow.',
          vi: 'Ôi, nhưng ngày mai tôi có bài kiểm tra.'
        }
      },
      {
        speakerId: 'doctor',
        ja: '{先|せん}{生|せい}に {電|でん}{話|わ}を して ください。からだが いちばん たいせつですよ。',
        translation: {
          en: 'Please phone your teacher. Your health comes first.',
          vi: 'Cô gọi điện cho giáo viên đi. Sức khỏe là quan trọng nhất đấy.'
        }
      },
      {
        speakerId: 'lin',
        ja: 'わかりました。ありがとうございました。',
        translation: {
          en: 'I understand. Thank you very much.',
          vi: 'Tôi hiểu rồi. Cảm ơn bác sĩ ạ.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'おだいじに。',
        translation: { en: 'Get well soon.', vi: 'Chúc cô mau khỏe.' }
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
    id: 'lost-bag',
    kind: 'dialogue',
    title: { en: 'The lost bag', vi: 'Chiếc túi bỏ quên' },
    intro: {
      en: 'Yamamoto left her bag on the train and asks the station attendant about it.',
      vi: 'Yamamoto để quên túi trên tàu điện nên đến hỏi nhân viên nhà ga.'
    },
    speakers: [
      { id: 'yamamoto', name: '{山|やま}{本|もと}', gender: 'female', voice: 107 },
      { id: 'staff', name: '{駅|えき}の {人|ひと}', gender: 'male', voice: 21 }
    ],
    lines: [
      {
        speakerId: 'yamamoto',
        ja: 'すみません！{電|でん}{車|しゃ}に かばんを わすれました。',
        translation: {
          en: 'Excuse me! I left my bag on the train.',
          vi: 'Anh ơi! Tôi để quên túi trên tàu điện rồi.'
        }
      },
      {
        speakerId: 'staff',
        ja: 'それは たいへんですね。どの {電|でん}{車|しゃ}ですか。',
        translation: { en: 'Oh dear. Which train was it?', vi: 'Gay quá nhỉ. Chị đi chuyến nào ạ?' }
      },
      {
        speakerId: 'yamamoto',
        ja: '{三|さん}{時|じ}{十|じゅっ}{分|ぷん}に ここに {着|つ}いた {電|でん}{車|しゃ}です。',
        translation: {
          en: 'The one that got here at ten past three.',
          vi: 'Chuyến đến ga này lúc 3 giờ 10 phút ạ.'
        }
      },
      {
        speakerId: 'staff',
        ja: 'どんな かばんですか。',
        translation: { en: 'What kind of bag is it?', vi: 'Túi trông như thế nào ạ?' }
      },
      {
        speakerId: 'yamamoto',
        ja: '{黒|くろ}くて、{小|ちい}さい かばんです。',
        translation: { en: 'It is a small black bag.', vi: 'Túi màu đen, nhỏ ạ.' }
      },
      {
        speakerId: 'staff',
        ja: '{中|なか}に {何|なに}が ありますか。',
        translation: { en: 'What is inside it?', vi: 'Trong túi có những gì ạ?' }
      },
      {
        speakerId: 'yamamoto',
        ja: 'さいふと、うちの かぎと、{本|ほん}が {一|いっ}さつ あります。',
        translation: {
          en: 'My wallet, my house key and one book.',
          vi: 'Có ví, chìa khóa nhà và một quyển sách.'
        }
      },
      {
        speakerId: 'staff',
        ja: 'ケータイも かばんの {中|なか}ですか。',
        translation: {
          en: 'Is your mobile phone in the bag too?',
          vi: 'Điện thoại cũng ở trong túi ạ?'
        }
      },
      {
        speakerId: 'yamamoto',
        ja: 'いいえ、ケータイは ここに あります。',
        translation: { en: 'No, I have my phone here.', vi: 'Không, điện thoại tôi cầm đây ạ.' }
      },
      {
        speakerId: 'staff',
        ja: 'わかりました。{今|いま}、つぎの {駅|えき}に {電|でん}{話|わ}を して みます。',
        translation: {
          en: 'All right. I will call the next station now.',
          vi: 'Tôi hiểu rồi. Để tôi gọi điện thử cho ga tiếp theo.'
        }
      },
      {
        speakerId: 'staff',
        ja: 'もしもし。{黒|くろ}い かばんは ありませんか。はい、はい。えっ、ありましたか！',
        translation: {
          en: 'Hello? Do you have a black bag there? Yes, yes. Oh, you found it!',
          vi: 'A lô. Bên đó có cái túi màu đen nào không ạ? Vâng, vâng. Ồ, thấy rồi ạ!'
        }
      },
      {
        speakerId: 'staff',
        ja: '{山|やま}{本|もと}さん、ありましたよ。さくら{駅|えき}に あります。',
        translation: {
          en: 'It has been found, Ms Yamamoto. It is at Sakura Station.',
          vi: 'Tìm thấy rồi chị Yamamoto ạ. Túi đang ở ga Sakura.'
        }
      },
      {
        speakerId: 'yamamoto',
        ja: 'わあ、よかった！ありがとうございます。',
        translation: { en: 'Oh, thank goodness! Thank you.', vi: 'Ôi, may quá! Cảm ơn anh.' }
      },
      {
        speakerId: 'staff',
        ja: 'さくら{駅|えき}の じむしょへ {行|い}って ください。{八|はち}{時|じ}まで あいて います。',
        translation: {
          en: 'Please go to the office at Sakura Station. It is open until eight.',
          vi: 'Chị đến văn phòng ga Sakura nhé. Ở đó mở cửa đến 8 giờ.'
        }
      },
      {
        speakerId: 'yamamoto',
        ja: 'はい、すぐ {行|い}きます。ほんとうに ありがとうございました。',
        translation: {
          en: 'Yes, I will go right away. Thank you so much.',
          vi: 'Vâng, tôi đi ngay ạ. Thật sự cảm ơn anh.'
        }
      }
    ],
    questions: [
      {
        id: 'lost-bag-1',
        prompt: '{山|やま}{本|もと}さんの かばんは どんな かばんですか。',
        choices: [
          '{黒|くろ}くて、{大|おお}きい かばん',
          '{黒|くろ}くて、{小|ちい}さい かばん',
          '{白|しろ}くて、{大|おお}きい かばん',
          '{白|しろ}くて、{小|ちい}さい かばん'
        ],
        answer: 1
      },
      {
        id: 'lost-bag-2',
        prompt: 'かばんの {中|なか}に ない ものは {何|なん}ですか。',
        choices: ['さいふ', 'かぎ', '{本|ほん}', 'ケータイ'],
        answer: 3
      },
      {
        id: 'lost-bag-3',
        prompt: 'かばんは {今|いま} どこに ありますか。',
        choices: [
          '{電|でん}{車|しゃ}の {中|なか}',
          '{山|やま}{本|もと}さんの うち',
          'さくら{駅|えき}',
          'この {駅|えき}の じむしょ'
        ],
        answer: 2
      },
      {
        id: 'lost-bag-4',
        prompt: '{山|やま}{本|もと}さんは この あと {何|なに}を しますか。',
        choices: [
          'うちへ {帰|かえ}ります。',
          'さくら{駅|えき}へ {行|い}きます。',
          'つぎの {駅|えき}に {電|でん}{話|わ}を します。',
          '{新|あたら}しい かばんを {買|か}います。'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'birthday-present',
    kind: 'group',
    title: { en: 'A birthday present', vi: 'Quà sinh nhật' },
    intro: {
      en: 'Kimura, Lee and Mori talk about what to give Anna for her birthday.',
      vi: 'Kimura, Lee và Mori bàn xem nên tặng gì cho Anna nhân ngày sinh nhật.'
    },
    speakers: [
      { id: 'kimura', name: '{木|き}{村|むら}', gender: 'female', voice: 8 },
      { id: 'lee', name: 'リー', gender: 'male', voice: 12 },
      { id: 'mori', name: '{森|もり}', gender: 'male', voice: 13 }
    ],
    lines: [
      {
        speakerId: 'kimura',
        ja: 'ねえ、{金|きん}{曜|よう}{日|び}は アンナさんの たんじょうびですよ！',
        translation: {
          en: "Hey, Friday is Anna's birthday!",
          vi: 'Này, thứ Sáu là sinh nhật Anna đấy!'
        }
      },
      {
        speakerId: 'lee',
        ja: 'えっ、{今|こん}{週|しゅう}の {金|きん}{曜|よう}{日|び}ですか。',
        translation: { en: 'What, this Friday?', vi: 'Hả, thứ Sáu tuần này á?' }
      },
      {
        speakerId: 'kimura',
        ja: 'そうですよ。みんなで プレゼントを あげませんか。',
        translation: {
          en: 'That is right. Shall we all give her a present together?',
          vi: 'Đúng rồi. Mọi người cùng tặng quà cho cô ấy nhé?'
        }
      },
      {
        speakerId: 'mori',
        ja: 'いいですね！{何|なに}が いいでしょうか。',
        translation: { en: 'Good idea! What would be good?', vi: 'Hay đấy! Tặng gì thì được nhỉ?' }
      },
      {
        speakerId: 'lee',
        ja: '{花|はな}は どうですか。',
        translation: { en: 'How about flowers?', vi: 'Hoa thì sao?' }
      },
      {
        speakerId: 'kimura',
        ja: 'うーん、アンナさんの うちには ねこが いますから、{花|はな}は ちょっと……。',
        translation: {
          en: 'Hmm, Anna has a cat at home, so flowers are a bit...',
          vi: 'Ừm, nhà Anna có nuôi mèo nên hoa thì hơi...'
        }
      },
      {
        speakerId: 'mori',
        ja: 'じゃあ、{本|ほん}は？アンナさんは よく {本|ほん}を {読|よ}みますよ。',
        translation: {
          en: 'Then a book? Anna often reads books.',
          vi: 'Vậy sách thì sao? Anna hay đọc sách lắm.'
        }
      },
      {
        speakerId: 'lee',
        ja: 'でも、どの {本|ほん}を もう {読|よ}んだか、わかりませんね。',
        translation: {
          en: 'But we do not know which books she has already read.',
          vi: 'Nhưng mình không biết cô ấy đã đọc quyển nào rồi.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'あ、そうだ！アンナさんは {毎|まい}{日|にち} こうちゃを {飲|の}みます。カップは どうですか。',
        translation: {
          en: 'Oh, I know! Anna drinks tea every day. How about a cup?',
          vi: 'A, đúng rồi! Ngày nào Anna cũng uống hồng trà. Tặng cốc thì sao?'
        }
      },
      {
        speakerId: 'mori',
        ja: 'それは いいですね！ねこの えの カップに しましょう。',
        translation: {
          en: "That is great! Let's get a cup with a picture of a cat.",
          vi: 'Ý hay đấy! Mình chọn cốc có hình con mèo đi.'
        }
      },
      {
        speakerId: 'lee',
        ja: 'さんせいです！ひとり いくら {出|だ}しますか。',
        translation: {
          en: 'I agree! How much does each of us put in?',
          vi: 'Tán thành! Mỗi người góp bao nhiêu?'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'カップは {三|さん}{千|ぜん}{円|えん}ぐらいですから、ひとり {千|せん}{円|えん}です。',
        translation: {
          en: 'A cup is about 3,000 yen, so 1,000 yen each.',
          vi: 'Cốc khoảng 3.000 yên nên mỗi người 1.000 yên.'
        }
      },
      {
        speakerId: 'mori',
        ja: 'わかりました。だれが {買|か}いに {行|い}きますか。',
        translation: { en: 'All right. Who will go and buy it?', vi: 'Được rồi. Ai đi mua đây?' }
      },
      {
        speakerId: 'lee',
        ja: 'ぼくが {行|い}きます。あした デパートへ {行|い}きますから。',
        translation: {
          en: 'I will. I am going to the department store tomorrow.',
          vi: 'Để tôi đi cho. Mai tôi có đi trung tâm thương mại.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'ありがとう！じゃあ、わたしは ケーキを {作|つく}りますね。',
        translation: {
          en: 'Thank you! Then I will make a cake.',
          vi: 'Cảm ơn nhé! Vậy tôi sẽ làm bánh kem.'
        }
      },
      {
        speakerId: 'mori',
        ja: 'じゃあ、ぼくは カードを {書|か}きます。{楽|たの}しみですね！',
        translation: {
          en: 'Then I will write a card. I am looking forward to it!',
          vi: 'Vậy tôi sẽ viết thiệp. Háo hức quá!'
        }
      }
    ],
    questions: [
      {
        id: 'birthday-present-1',
        prompt: 'アンナさんの たんじょうびは いつですか。',
        choices: [
          'あした',
          '{今|こん}{週|しゅう}の {金|きん}{曜|よう}{日|び}',
          '{来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び}',
          '{今|こん}{週|しゅう}の {土|ど}{曜|よう}{日|び}'
        ],
        answer: 1
      },
      {
        id: 'birthday-present-2',
        prompt: 'みんなは {何|なに}を あげますか。',
        choices: ['{花|はな}', '{本|ほん}', 'カップ', 'こうちゃ'],
        answer: 2
      },
      {
        id: 'birthday-present-3',
        prompt: 'ひとり いくら {出|だ}しますか。',
        choices: [
          '{三|さん}{百|びゃく}{円|えん}',
          '{千|せん}{円|えん}',
          '{二|に}{千|せん}{円|えん}',
          '{三|さん}{千|ぜん}{円|えん}'
        ],
        answer: 1
      },
      {
        id: 'birthday-present-4',
        prompt: 'だれが プレゼントを {買|か}いに {行|い}きますか。',
        choices: [
          '{木|き}{村|むら}さん',
          'リーさん',
          '{森|もり}さん',
          '{三|さん}{人|にん}で {行|い}きます。'
        ],
        answer: 1
      },
      {
        id: 'birthday-present-5',
        prompt: '{木|き}{村|むら}さんは {何|なに}を しますか。',
        choices: [
          'カードを {書|か}きます。',
          'デパートへ {行|い}きます。',
          'ケーキを {作|つく}ります。',
          'ケーキを {買|か}います。'
        ],
        answer: 2
      }
    ]
  },
  {
    id: 'which-train',
    kind: 'directions',
    title: { en: 'Which train?', vi: 'Đi tàu nào?' },
    intro: {
      en: 'Maria wants to go to the zoo and asks a station attendant how to get there.',
      vi: 'Maria muốn đi sở thú nên hỏi đường nhân viên nhà ga.'
    },
    speakers: [
      { id: 'maria', name: 'マリア', gender: 'female', voice: 2 },
      { id: 'staff', name: '{駅|えき}の {人|ひと}', gender: 'male', voice: 51 }
    ],
    lines: [
      {
        speakerId: 'maria',
        ja: 'あのう、すみません。どうぶつえんへ {行|い}きたいんですが……。',
        translation: {
          en: 'Um, excuse me. I would like to go to the zoo...',
          vi: 'À, xin lỗi anh. Tôi muốn đi sở thú ạ...'
        }
      },
      {
        speakerId: 'staff',
        ja: 'どうぶつえんですか。どうぶつえんは みどり{駅|えき}の ちかくですよ。',
        translation: {
          en: 'The zoo? It is near Midori Station.',
          vi: 'Sở thú ạ? Sở thú ở gần ga Midori đấy.'
        }
      },
      {
        speakerId: 'maria',
        ja: 'みどり{駅|えき}まで、どの {電|でん}{車|しゃ}に のりますか。',
        translation: {
          en: 'Which train do I take to Midori Station?',
          vi: 'Đến ga Midori thì đi tàu nào ạ?'
        }
      },
      {
        speakerId: 'staff',
        ja: '{二|に}{番|ばん}せんの あおい {電|でん}{車|しゃ}に のって ください。',
        translation: {
          en: 'Please take the blue train at platform two.',
          vi: 'Chị lên tàu màu xanh ở đường ray số 2 nhé.'
        }
      },
      {
        speakerId: 'maria',
        ja: '{二|に}{番|ばん}せんですね。{赤|あか}い {電|でん}{車|しゃ}も みどり{駅|えき}に とまりますか。',
        translation: {
          en: 'Platform two. Does the red train stop at Midori Station too?',
          vi: 'Đường ray số 2 ạ. Tàu màu đỏ cũng dừng ở ga Midori chứ ạ?'
        }
      },
      {
        speakerId: 'staff',
        ja: 'いいえ、とまりません！{赤|あか}い {電|でん}{車|しゃ}は きゅうこうですから、{気|き}を つけて ください。',
        translation: {
          en: 'No, it does not! The red train is an express, so be careful.',
          vi: 'Không, không dừng đâu! Tàu màu đỏ là tàu nhanh nên chị chú ý nhé.'
        }
      },
      {
        speakerId: 'maria',
        ja: 'わかりました。みどり{駅|えき}は いくつ{目|め}ですか。',
        translation: {
          en: 'I see. How many stops is it to Midori Station?',
          vi: 'Tôi hiểu rồi. Ga Midori là ga thứ mấy ạ?'
        }
      },
      {
        speakerId: 'staff',
        ja: 'ここから {四|よっ}つ{目|め}です。{十|じゅう}{五|ご}{分|ふん}ぐらいですよ。',
        translation: {
          en: 'It is the fourth stop from here. It takes about fifteen minutes.',
          vi: 'Ga thứ tư tính từ đây. Khoảng 15 phút thôi.'
        }
      },
      {
        speakerId: 'maria',
        ja: '{駅|えき}から どうぶつえんまで、{歩|ある}いて {行|い}く ことが できますか。',
        translation: {
          en: 'Can I walk from the station to the zoo?',
          vi: 'Từ ga có đi bộ đến sở thú được không ạ?'
        }
      },
      {
        speakerId: 'staff',
        ja: 'ええ、{北|きた}{口|ぐち}を {出|で}て、{三|さん}{分|ぷん}ぐらいです。',
        translation: {
          en: 'Yes, it is about three minutes from the north exit.',
          vi: 'Được chứ, ra cửa bắc rồi đi khoảng 3 phút.'
        }
      },
      {
        speakerId: 'maria',
        ja: '{近|ちか}いですね！きっぷは いくらですか。',
        translation: {
          en: 'That is close! How much is the ticket?',
          vi: 'Gần nhỉ! Vé bao nhiêu tiền ạ?'
        }
      },
      {
        speakerId: 'staff',
        ja: '{二|に}{百|ひゃく}{四|よん}{十|じゅう}{円|えん}です。あ、つぎの {電|でん}{車|しゃ}は {五|ご}{分|ふん}あとですよ。',
        translation: {
          en: 'It is 240 yen. Oh, the next train is in five minutes.',
          vi: '240 yên ạ. À, 5 phút nữa có chuyến tiếp theo đấy.'
        }
      },
      {
        speakerId: 'maria',
        ja: 'えっ、{五|ご}{分|ふん}あと！いそぎます。ありがとうございました！',
        translation: {
          en: 'Oh, in five minutes! I will hurry. Thank you very much!',
          vi: 'Ôi, 5 phút nữa ạ! Tôi phải nhanh lên. Cảm ơn anh!'
        }
      },
      {
        speakerId: 'staff',
        ja: 'いってらっしゃい。',
        translation: { en: 'Have a good trip.', vi: 'Chị đi vui vẻ nhé.' }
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
    id: 'running-late',
    kind: 'phone',
    title: { en: 'Running late', vi: 'Đến muộn' },
    intro: {
      en: 'Kobayashi is waiting outside the concert hall when Aoki phones.',
      vi: 'Kobayashi đang đợi trước nhà hát thì Aoki gọi điện đến.'
    },
    speakers: [
      { id: 'kobayashi', name: '{小|こ}{林|ばやし}', gender: 'female', voice: 46 },
      { id: 'aoki', name: '{青|あお}{木|き}', gender: 'male', voice: 13 }
    ],
    lines: [
      {
        speakerId: 'kobayashi',
        ja: 'もしもし、{青|あお}{木|き}さん？{今|いま} どこですか。',
        translation: {
          en: 'Hello, Aoki? Where are you now?',
          vi: 'A lô, Aoki à? Cậu đang ở đâu thế?'
        }
      },
      {
        speakerId: 'aoki',
        ja: 'ごめんなさい！まだ バスの {中|なか}です。',
        translation: {
          en: 'I am sorry! I am still on the bus.',
          vi: 'Xin lỗi nhé! Tôi vẫn đang trên xe buýt.'
        }
      },
      {
        speakerId: 'kobayashi',
        ja: 'ええっ、バスですか。{電|でん}{車|しゃ}じゃ ありませんか。',
        translation: {
          en: 'What, the bus? Not the train?',
          vi: 'Hả, xe buýt á? Không phải tàu điện à?'
        }
      },
      {
        speakerId: 'aoki',
        ja: '{電|でん}{車|しゃ}が とまりましたから、バスに のりました。でも、{道|みち}が とても こんで います。',
        translation: {
          en: 'The trains stopped, so I took a bus. But the roads are very crowded.',
          vi: 'Tàu điện dừng chạy nên tôi lên xe buýt. Nhưng đường đông lắm.'
        }
      },
      {
        speakerId: 'kobayashi',
        ja: 'たいへんですね。コンサートは {六|ろく}{時|じ}{半|はん}からですよ。',
        translation: {
          en: 'That is tough. The concert starts at half past six, you know.',
          vi: 'Vất vả nhỉ. Buổi hòa nhạc bắt đầu lúc 6 giờ rưỡi đấy.'
        }
      },
      {
        speakerId: 'aoki',
        ja: '{今|いま} {何|なん}{時|じ}ですか。',
        translation: { en: 'What time is it now?', vi: 'Bây giờ là mấy giờ rồi?' }
      },
      {
        speakerId: 'kobayashi',
        ja: '{六|ろく}{時|じ}です。あと {三|さん}{十|じゅっ}{分|ぷん}ですよ。',
        translation: {
          en: 'It is six. There are thirty minutes left.',
          vi: '6 giờ rồi. Còn 30 phút nữa thôi.'
        }
      },
      {
        speakerId: 'aoki',
        ja: 'じゃあ、つぎで バスを おりて、{走|はし}って {行|い}きます！',
        translation: {
          en: 'Then I will get off at the next stop and run!',
          vi: 'Vậy đến bến tiếp theo tôi xuống xe rồi chạy bộ đến!'
        }
      },
      {
        speakerId: 'kobayashi',
        ja: 'えっ、{走|はし}りますか。だいじょうぶですか。',
        translation: { en: 'What, you will run? Are you sure?', vi: 'Hả, chạy á? Có ổn không đấy?' }
      },
      {
        speakerId: 'aoki',
        ja: 'だいじょうぶです。{十|じゅっ}{分|ぷん}ぐらいですから。',
        translation: {
          en: 'I am sure. It is only about ten minutes.',
          vi: 'Ổn mà. Chỉ khoảng 10 phút thôi.'
        }
      },
      {
        speakerId: 'kobayashi',
        ja: 'わかりました。じゃあ、わたしは {飲|の}み{物|もの}を {買|か}って、{入|い}り{口|ぐち}で まって います。',
        translation: {
          en: 'All right. Then I will buy drinks and wait at the entrance.',
          vi: 'Tôi biết rồi. Vậy tôi mua đồ uống rồi đợi ở cửa vào nhé.'
        }
      },
      {
        speakerId: 'aoki',
        ja: 'ありがとう！ぼくは つめたい お{茶|ちゃ}を お{願|ねが}いします。',
        translation: {
          en: 'Thank you! Cold green tea for me, please.',
          vi: 'Cảm ơn nhé! Mua giúp tôi trà lạnh.'
        }
      },
      {
        speakerId: 'kobayashi',
        ja: 'はい、はい。{車|くるま}に {気|き}を つけて くださいね。',
        translation: { en: 'Sure, sure. Watch out for the cars.', vi: 'Ừ, ừ. Cẩn thận xe cộ nhé.' }
      }
    ],
    questions: [
      {
        id: 'running-late-1',
        prompt: '{青|あお}{木|き}さんは どうして バスに のりましたか。',
        choices: [
          'バスが {安|やす}いから',
          '{電|でん}{車|しゃ}が とまったから',
          '{道|みち}が すいて いたから',
          '{朝|あさ} おそく おきたから'
        ],
        answer: 1
      },
      {
        id: 'running-late-2',
        prompt: 'コンサートは {何|なん}{時|じ}に はじまりますか。',
        choices: [
          '{六|ろく}{時|じ}',
          '{六|ろく}{時|じ}{十|じゅっ}{分|ぷん}',
          '{六|ろく}{時|じ}{半|はん}',
          '{七|しち}{時|じ}'
        ],
        answer: 2
      },
      {
        id: 'running-late-3',
        prompt: '{青|あお}{木|き}さんは これから どう しますか。',
        choices: [
          'バスを おりて、{走|はし}ります。',
          'バスを おりて、{電|でん}{車|しゃ}に のります。',
          'バスを おりて、タクシーに のります。',
          'うちへ {帰|かえ}ります。'
        ],
        answer: 0
      },
      {
        id: 'running-late-4',
        prompt: '{小|こ}{林|ばやし}さんは これから {何|なに}を {買|か}いますか。',
        choices: ['コンサートの きっぷ', '{食|た}べ{物|もの}', '{花|はな}', '{飲|の}み{物|もの}'],
        answer: 3
      }
    ]
  },
  {
    id: 'lost-cat-story',
    kind: 'story',
    title: { en: 'The cat that went missing', vi: 'Chú mèo đi lạc' },
    intro: {
      en: "Ken's cat Momo has disappeared. A story about looking for her.",
      vi: 'Momo, chú mèo của Ken, biến mất. Câu chuyện kể về lần Ken đi tìm Momo.'
    },
    speakers: [
      { id: 'narrator', name: 'ナレーター', gender: 'female', voice: 31 },
      { id: 'ken', name: 'けん', gender: 'male', voice: 12 },
      { id: 'grandma', name: 'おばあさん', gender: 'female', voice: 109 }
    ],
    lines: [
      {
        speakerId: 'narrator',
        ja: 'けんくんの うちには、モモと いう {白|しろ}い ねこが いました。',
        translation: {
          en: 'At his home Ken had a white cat called Momo.',
          vi: 'Nhà Ken có một chú mèo trắng tên là Momo.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'ある {日|ひ}、けんくんが {学|がっ}{校|こう}から {帰|かえ}ると、モモが いませんでした。',
        translation: {
          en: 'One day, when Ken came home from school, Momo was not there.',
          vi: 'Một hôm, khi Ken đi học về thì không thấy Momo đâu.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'モモ！モモ！どこに いるの？',
        translation: { en: 'Momo! Momo! Where are you?', vi: 'Momo! Momo! Mày ở đâu thế?' }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは へやの {中|なか}を さがしました。ベッドの {下|した}も {見|み}ました。',
        translation: {
          en: 'Ken searched the room. He looked under the bed too.',
          vi: 'Ken tìm trong phòng. Cậu nhìn cả dưới gầm giường.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'でも、モモは いませんでした。まどが すこし あいて いました。',
        translation: {
          en: 'But Momo was not there. The window was open a little.',
          vi: 'Nhưng không có Momo. Cửa sổ đang hé mở.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'あっ、まどから そとへ {出|で}たんだ！',
        translation: {
          en: 'Ah, she went out through the window!',
          vi: 'A, nó ra ngoài qua cửa sổ rồi!'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは すぐ そとへ {出|で}て、こうえんへ {行|い}きました。',
        translation: {
          en: 'Ken went straight out and headed for the park.',
          vi: 'Ken lập tức chạy ra ngoài, đến công viên.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'こうえんの いすに、おばあさんが ひとり すわって いました。',
        translation: {
          en: 'An old woman was sitting alone on a bench in the park.',
          vi: 'Trên ghế ở công viên có một bà cụ đang ngồi một mình.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'すみません、{白|しろ}い ねこを {見|み}ませんでしたか。',
        translation: {
          en: 'Excuse me, have you seen a white cat?',
          vi: 'Bà ơi, bà có thấy con mèo trắng nào không ạ?'
        }
      },
      {
        speakerId: 'grandma',
        ja: '{白|しろ}い ねこ？ああ、{見|み}ましたよ。さかなやの {前|まえ}に いましたよ。',
        translation: {
          en: 'A white cat? Ah, yes, I saw one. It was in front of the fish shop.',
          vi: 'Mèo trắng à? À, bà có thấy. Nó ở trước hàng cá đấy.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'ほんとうですか！ありがとうございます！',
        translation: { en: 'Really! Thank you very much!', vi: 'Thật ạ! Cháu cảm ơn bà!' }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは さかなやまで {走|はし}りました。',
        translation: { en: 'Ken ran to the fish shop.', vi: 'Ken chạy một mạch đến hàng cá.' }
      },
      {
        speakerId: 'narrator',
        ja: 'モモは {店|みせ}の {前|まえ}で、おいしい さかなを {食|た}べて いました。',
        translation: {
          en: 'Momo was in front of the shop, eating a tasty fish.',
          vi: 'Momo đang ngồi trước cửa hàng, ăn một con cá ngon lành.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'モモ！よかった！もう、びっくりしたよ。',
        translation: {
          en: 'Momo! Thank goodness! You gave me such a scare.',
          vi: 'Momo! May quá! Mày làm tao hết hồn đấy.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは さかなの お{金|かね}を はらって、モモと いっしょに うちへ {帰|かえ}りました。',
        translation: {
          en: 'Ken paid for the fish and went home together with Momo.',
          vi: 'Ken trả tiền cá rồi cùng Momo về nhà.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'それから、けんくんは {出|で}かける とき、いつも まどを しめます。',
        translation: {
          en: 'Ever since, Ken always closes the window when he goes out.',
          vi: 'Từ đó, mỗi khi ra khỏi nhà, Ken luôn đóng cửa sổ.'
        }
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
    title: { en: 'The weather forecast', vi: 'Dự báo thời tiết' },
    intro: {
      en: 'The radio gives the weather for tomorrow and the weekend.',
      vi: 'Đài phát thanh đưa tin thời tiết ngày mai và cuối tuần.'
    },
    speakers: [{ id: 'announcer', name: 'アナウンサー', gender: 'female', voice: 107 }],
    lines: [
      {
        speakerId: 'announcer',
        ja: 'みなさん、おはようございます。{天|てん}{気|き}の {時|じ}{間|かん}です。',
        translation: {
          en: 'Good morning, everyone. It is time for the weather.',
          vi: 'Chào buổi sáng quý vị. Đã đến giờ của bản tin thời tiết.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'きょうは {木|もく}{曜|よう}{日|び}です。{今|いま}、{東|とう}{京|きょう}は とても いい {天|てん}{気|き}ですね。',
        translation: {
          en: 'Today is Thursday. The weather in Tokyo is lovely right now.',
          vi: 'Hôm nay là thứ Năm. Hiện giờ ở Tokyo trời rất đẹp.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'でも、{午|ご}{後|ご}から くもります。よるは {雨|あめ}が {降|ふ}りますよ。',
        translation: {
          en: 'But it will cloud over from the afternoon, and it will rain at night.',
          vi: 'Nhưng từ chiều trời sẽ nhiều mây, và buổi tối sẽ có mưa.'
        }
      },
      {
        speakerId: 'announcer',
        ja: '{帰|かえ}りが おそい {人|ひと}は、かさを {持|も}って {行|い}って ください。',
        translation: {
          en: 'If you are coming home late, please take an umbrella.',
          vi: 'Những ai về muộn hãy mang theo ô.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'あしたの {金|きん}{曜|よう}{日|び}は、{一|いち}{日|にち} {雨|あめ}です。',
        translation: {
          en: 'Tomorrow, Friday, it will rain all day.',
          vi: 'Ngày mai, thứ Sáu, trời mưa cả ngày.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'かぜも つよいです。きょうより ずっと さむいですから、コートを {着|き}て ください。',
        translation: {
          en: 'The wind will be strong too. It will be much colder than today, so please wear a coat.',
          vi: 'Gió cũng mạnh. Trời lạnh hơn hôm nay nhiều nên quý vị hãy mặc áo khoác.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'では、{週|しゅう}{末|まつ}は どうでしょうか。',
        translation: { en: 'So how about the weekend?', vi: 'Vậy cuối tuần thì sao?' }
      },
      {
        speakerId: 'announcer',
        ja: '{土|ど}{曜|よう}{日|び}の {朝|あさ}、{雨|あめ}は やみます。でも、まだ くもって います。',
        translation: {
          en: 'The rain will stop on Saturday morning, but it will still be cloudy.',
          vi: 'Sáng thứ Bảy mưa sẽ tạnh, nhưng trời vẫn còn nhiều mây.'
        }
      },
      {
        speakerId: 'announcer',
        ja: '{日|にち}{曜|よう}{日|び}は {朝|あさ}から はれます！あたたかい {一|いち}{日|にち}ですよ。',
        translation: {
          en: 'On Sunday it will be sunny from the morning! It will be a warm day.',
          vi: 'Chủ Nhật trời nắng ngay từ sáng! Đó sẽ là một ngày ấm áp.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'せんたくや さんぽは、{日|にち}{曜|よう}{日|び}が いちばん いいですね。',
        translation: {
          en: 'Sunday is the best day for laundry or a walk.',
          vi: 'Giặt giũ hay đi dạo thì Chủ Nhật là hợp nhất.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'こうえんの さくらも、とても きれいですよ。',
        translation: {
          en: 'The cherry blossoms in the park are very beautiful too.',
          vi: 'Hoa anh đào trong công viên cũng rất đẹp đấy.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'では、みなさん、いってらっしゃい！',
        translation: {
          en: 'Well then, everyone, have a good day!',
          vi: 'Vậy chúc quý vị một ngày tốt lành!'
        }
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
