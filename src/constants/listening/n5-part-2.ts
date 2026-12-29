import type { Bilingual } from '@/i18n/bilingual.ts';
import type { ListeningExercise } from '@/types/listening.ts';

/** More N5 listening exercises (see `n5.ts`), written by hand the same way. */
export const N5_LISTENING_PART_2: ListeningExercise<Bilingual>[] = [
  {
    id: 'my-day',
    kind: 'monologue',
    afterLesson: 22,
    title: {
      vi: 'Một ngày của tôi',
      en: 'My day'
    },
    intro: {
      vi: 'Yuki làm việc ở tiệm bánh mì, kể về một ngày của mình.',
      en: 'Yuki, who works at a bakery, talks about her day.'
    },
    speakers: [
      {
        id: 'yuki',
        name: 'ゆき',
        gender: 'female',
        voice: 14
      }
    ],
    lines: [
      {
        speakerId: 'yuki',
        ja: 'こんにちは。ゆきです。わたしは パンやで はたらいて います。',
        translation: {
          vi: 'Xin chào. Tôi là Yuki. Tôi làm việc ở một tiệm bánh mì.',
          en: 'Hello. I am Yuki. I work at a bakery.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'パンやの {朝|あさ}は とても はやいです。わたしは {毎|まい}{朝|あさ} {四|よ}{時|じ}に おきます。',
        translation: {
          vi: 'Buổi sáng ở tiệm bánh mì bắt đầu rất sớm. Sáng nào tôi cũng dậy lúc 4 giờ.',
          en: 'Mornings at a bakery are very early. I get up at four every morning.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{四|よ}{時|じ}ですよ。まだ そとは くらいです。',
        translation: {
          vi: 'Mới 4 giờ sáng thôi đấy. Bên ngoài trời vẫn còn tối.',
          en: 'Four! It is still dark outside.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{電|でん}{車|しゃ}は まだ ありませんから、じてんしゃで {店|みせ}へ {行|い}きます。',
        translation: {
          vi: 'Giờ đó chưa có tàu điện nên tôi đạp xe đến tiệm.',
          en: 'There are no trains yet, so I go to the shop by bicycle.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{五|ご}{時|じ}から パンを {作|つく}って、{七|しち}{時|じ}に {店|みせ}を あけます。',
        translation: {
          vi: 'Tôi làm bánh mì từ 5 giờ, rồi mở cửa tiệm lúc 7 giờ.',
          en: 'I make bread from five and open the shop at seven.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{朝|あさ}は お{客|きゃく}さんが {多|おお}いですから、とても いそがしいです。',
        translation: {
          vi: 'Buổi sáng đông khách nên tôi rất bận.',
          en: 'There are many customers in the morning, so I am very busy.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'お{客|きゃく}さんが いちばん たくさん {買|か}う パンは、カレーパンです。',
        translation: {
          vi: 'Loại bánh khách mua nhiều nhất là bánh mì cà ri.',
          en: 'The bread our customers buy most is the curry bread.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'でも、わたしは チョコレートの パンが いちばん {好|す}きです。',
        translation: {
          vi: 'Nhưng tôi thì thích bánh mì sô cô la nhất.',
          en: 'But I like the chocolate bread best.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'しごとは {午|ご}{後|ご} {二|に}{時|じ}に おわります。',
        translation: {
          vi: 'Công việc kết thúc lúc 2 giờ chiều.',
          en: 'Work finishes at two in the afternoon.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'それから、{火|か}{曜|よう}{日|び}と {木|もく}{曜|よう}{日|び}は、{英|えい}{語|ご}の きょうしつへ {行|い}きます。',
        translation: {
          vi: 'Sau đó, thứ ba và thứ năm tôi đi học lớp tiếng Anh.',
          en: 'Then, on Tuesdays and Thursdays, I go to an English class.'
        }
      },
      {
        speakerId: 'yuki',
        ja: '{来|らい}{年|ねん}、アメリカへ {行|い}って、アメリカの パンを {食|た}べたいですから。',
        translation: {
          vi: 'Vì sang năm tôi muốn đi Mỹ và ăn thử bánh mì Mỹ.',
          en: 'That is because next year I want to go to America and eat American bread.'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'よるは {九|く}{時|じ}に ねます。{九|く}{時|じ}は ちょっと はやいですか。',
        translation: {
          vi: 'Buổi tối tôi đi ngủ lúc 9 giờ. 9 giờ thì hơi sớm phải không?',
          en: 'At night I go to bed at nine. Is nine a bit early?'
        }
      },
      {
        speakerId: 'yuki',
        ja: 'でも、わたしは この しごとが {大|だい}{好|す}きです。みなさんも、パンを {買|か}いに {来|き}て くださいね。',
        translation: {
          vi: 'Nhưng tôi rất thích công việc này. Mọi người cũng đến mua bánh nhé!',
          en: 'But I love this job. Please come and buy some bread too!'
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
          'そとが まだ くらいから',
          '{朝|あさ}は いそがしいから',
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
    afterLesson: 23,
    title: {
      vi: 'Ở nhà hàng',
      en: 'At a restaurant'
    },
    intro: {
      vi: 'Brown đến nhà hàng ăn trưa và gọi món với cô phục vụ.',
      en: 'Brown has come to a restaurant for lunch and orders from the waitress.'
    },
    speakers: [
      {
        id: 'waitress',
        name: '{店|みせ}の {人|ひと}',
        gender: 'female',
        voice: 16
      },
      {
        id: 'brown',
        name: 'ブラウン',
        gender: 'male',
        voice: 11
      }
    ],
    lines: [
      {
        speakerId: 'waitress',
        ja: 'いらっしゃいませ。おひとりですか。',
        translation: {
          vi: 'Xin mời quý khách. Quý khách đi một mình ạ?',
          en: 'Welcome. Table for one?'
        }
      },
      {
        speakerId: 'brown',
        ja: 'いいえ、ふたりです。{友|とも}だちが あとで {来|き}ます。',
        translation: {
          vi: 'Không, hai người ạ. Lát nữa bạn tôi sẽ đến.',
          en: 'No, two. My friend is coming later.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'では、まどの ちかくの せきへ どうぞ。',
        translation: {
          vi: 'Vậy mời quý khách ngồi bàn gần cửa sổ.',
          en: 'Then please take the table near the window.'
        }
      },
      {
        speakerId: 'brown',
        ja: 'ありがとうございます。あの、きょうの ランチは {何|なん}ですか。',
        translation: {
          vi: 'Cảm ơn cô. À, bữa trưa hôm nay có món gì ạ?',
          en: "Thank you. Um, what is today's lunch?"
        }
      },
      {
        speakerId: 'waitress',
        ja: 'さかなの ランチと、とりにくの ランチが あります。どちらも {九|きゅう}{百|ひゃく}{円|えん}です。',
        translation: {
          vi: 'Có suất cá và suất thịt gà ạ. Suất nào cũng 900 yên.',
          en: 'There is a fish lunch and a chicken lunch. Both are 900 yen.'
        }
      },
      {
        speakerId: 'brown',
        ja: 'さかなは ちょっと……。とりにくの ランチを ください。',
        translation: {
          vi: 'Cá thì tôi hơi... Cho tôi suất thịt gà.',
          en: 'Fish is not really... The chicken lunch, please.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'はい。ごはんと パンと、どちらが いいですか。',
        translation: {
          vi: 'Vâng. Quý khách dùng cơm hay bánh mì ạ?',
          en: 'Certainly. Would you like rice or bread?'
        }
      },
      {
        speakerId: 'brown',
        ja: 'ごはんを お{願|ねが}いします。{大|おお}きい サイズは ありますか。',
        translation: {
          vi: 'Cho tôi cơm. Có suất lớn không ạ?',
          en: 'Rice, please. Do you have a large size?'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'はい、ありますよ。{大|おお}きいのも {九|きゅう}{百|ひゃく}{円|えん}です。',
        translation: {
          vi: 'Dạ có ạ. Suất lớn cũng 900 yên.',
          en: 'Yes, we do. The large one is 900 yen too.'
        }
      },
      {
        speakerId: 'brown',
        ja: 'えっ、ほんとうですか。じゃあ、{大|おお}きいのを お{願|ねが}いします。',
        translation: {
          vi: 'Ồ, thật ạ? Vậy cho tôi suất lớn.',
          en: 'Oh, really? Then the large one, please.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'お{飲|の}み{物|もの}は いかがですか。コーヒーと こうちゃが あります。',
        translation: {
          vi: 'Quý khách dùng đồ uống gì ạ? Có cà phê và trà đen.',
          en: 'How about a drink? We have coffee and tea.'
        }
      },
      {
        speakerId: 'brown',
        ja: 'つめたい コーヒーを ください。さとうは、いりません。',
        translation: {
          vi: 'Cho tôi cà phê đá. Tôi không cần đường.',
          en: 'An iced coffee, please. No sugar.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'コーヒーは {今|いま} もって {来|き}ましょうか。',
        translation: {
          vi: 'Tôi mang cà phê ra bây giờ nhé?',
          en: 'Shall I bring the coffee now?'
        }
      },
      {
        speakerId: 'brown',
        ja: 'いいえ、{食|しょく}{事|じ}の あとで お{願|ねが}いします。',
        translation: {
          vi: 'Không, sau bữa ăn cô mang ra giúp tôi.',
          en: 'No, after the meal, please.'
        }
      },
      {
        speakerId: 'waitress',
        ja: 'わかりました。すこし お{待|ま}ち ください。',
        translation: {
          vi: 'Vâng ạ. Xin quý khách chờ một chút.',
          en: 'Certainly. Please wait a moment.'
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
          '{会|かい}{社|しゃ}の {人|ひと}と {食|た}べます。'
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
          '{帰|かえ}る とき',
          '{食|しょく}{事|じ}の あと'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'at-the-doctor',
    kind: 'dialogue',
    afterLesson: 21,
    title: {
      vi: 'Đi khám bệnh',
      en: "At the doctor's"
    },
    intro: {
      vi: 'Lin thấy không khỏe nên đến gặp bác sĩ.',
      en: 'Lin is not feeling well and has come to see a doctor.'
    },
    speakers: [
      {
        id: 'doctor',
        name: 'いしゃ',
        gender: 'male',
        voice: 52
      },
      {
        id: 'lin',
        name: 'リン',
        gender: 'female',
        voice: 54
      }
    ],
    lines: [
      {
        speakerId: 'doctor',
        ja: 'リンさん、どうぞ。きょうは どう しましたか。',
        translation: {
          vi: 'Mời Lin vào. Hôm nay cô bị làm sao?',
          en: 'Come in, Lin. What is the matter today?'
        }
      },
      {
        speakerId: 'lin',
        ja: 'きのうの よるから、あたまが いたいです。',
        translation: {
          vi: 'Từ tối qua tôi bị đau đầu ạ.',
          en: 'I have had a headache since last night.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'そうですか。ねつは ありますか。',
        translation: {
          vi: 'Vậy à. Cô có sốt không?',
          en: 'I see. Do you have a fever?'
        }
      },
      {
        speakerId: 'lin',
        ja: 'はい。{朝|あさ}、{三|さん}{十|じゅう}{八|はち}{度|ど} ありました。',
        translation: {
          vi: 'Có ạ. Sáng nay tôi sốt 38 độ.',
          en: 'Yes. It was thirty-eight degrees this morning.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'おなかは どうですか。いたいですか。',
        translation: {
          vi: 'Bụng thì sao? Có đau không?',
          en: 'How about your stomach? Does it hurt?'
        }
      },
      {
        speakerId: 'lin',
        ja: 'いいえ、おなかは だいじょうぶです。でも、のどが すこし いたいです。',
        translation: {
          vi: 'Không, bụng tôi không sao. Nhưng họng thì hơi đau ạ.',
          en: 'No, my stomach is fine. But my throat hurts a little.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'ちょっと {口|くち}を あけて ください。ああ、のどが {赤|あか}いですね。',
        translation: {
          vi: 'Cô há miệng ra nhé. À, họng đỏ rồi.',
          en: 'Please open your mouth. Ah, your throat is red.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'かぜですね。くすりを {出|だ}します。',
        translation: {
          vi: 'Cô bị cảm rồi. Tôi sẽ kê thuốc.',
          en: 'You have a cold. I will give you some medicine.'
        }
      },
      {
        speakerId: 'lin',
        ja: 'くすりは いつ {飲|の}みますか。',
        translation: {
          vi: 'Thuốc thì uống khi nào ạ?',
          en: 'When do I take the medicine?'
        }
      },
      {
        speakerId: 'doctor',
        ja: '{一|いち}{日|にち}に {二|に}{回|かい}、{朝|あさ}と よる、ごはんの あとで {飲|の}んで ください。',
        translation: {
          vi: 'Mỗi ngày hai lần, sáng và tối, uống sau bữa ăn nhé.',
          en: 'Twice a day, in the morning and at night, after meals.'
        }
      },
      {
        speakerId: 'lin',
        ja: 'はい。あのう、あした {学|がっ}{校|こう}へ {行|い}っても いいですか。',
        translation: {
          vi: 'Vâng. À, ngày mai tôi đi học được không ạ?',
          en: 'All right. Um, may I go to school tomorrow?'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'いいえ、いけませんよ。あしたは うちで ゆっくり {休|やす}んで ください。',
        translation: {
          vi: 'Không được đâu. Ngày mai cô hãy nghỉ ngơi ở nhà.',
          en: 'No, you must not. Please rest at home tomorrow.'
        }
      },
      {
        speakerId: 'lin',
        ja: 'えっ、でも、あしたは テストが あります。',
        translation: {
          vi: 'Ôi, nhưng ngày mai tôi có bài kiểm tra.',
          en: 'Oh, but I have a test tomorrow.'
        }
      },
      {
        speakerId: 'doctor',
        ja: '{先|せん}{生|せい}に {電|でん}{話|わ}を して ください。からだが いちばん たいせつですよ。',
        translation: {
          vi: 'Cô gọi điện cho giáo viên đi. Sức khỏe là quan trọng nhất đấy.',
          en: 'Please phone your teacher. Your health comes first.'
        }
      },
      {
        speakerId: 'lin',
        ja: 'わかりました。ありがとうございました。',
        translation: {
          vi: 'Tôi hiểu rồi. Cảm ơn bác sĩ ạ.',
          en: 'I understand. Thank you very much.'
        }
      },
      {
        speakerId: 'doctor',
        ja: 'おだいじに。',
        translation: {
          vi: 'Chúc cô mau khỏe.',
          en: 'Get well soon.'
        }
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
        prompt: 'いしゃは リンさんに なんと {言|い}いましたか。',
        choices: [
          '{先|せん}{生|せい}に {電|でん}{話|わ}を して ください。',
          'あした {学|がっ}{校|こう}へ {来|き}て ください。',
          'くすりを {飲|の}まないで ください。',
          '{朝|あさ} びょういんへ {来|き}て ください。'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'which-train',
    kind: 'directions',
    afterLesson: 23,
    title: {
      vi: 'Đi tàu nào?',
      en: 'Which train?'
    },
    intro: {
      vi: 'Maria muốn đi sở thú nên hỏi đường nhân viên nhà ga.',
      en: 'Maria wants to go to the zoo and asks a station attendant how to get there.'
    },
    speakers: [
      {
        id: 'maria',
        name: 'マリア',
        gender: 'female',
        voice: 2
      },
      {
        id: 'staff',
        name: '{駅|えき}の {人|ひと}',
        gender: 'male',
        voice: 51
      }
    ],
    lines: [
      {
        speakerId: 'maria',
        ja: 'あのう、すみません。どうぶつえんへ {行|い}きたいんですが……。',
        translation: {
          vi: 'À, xin lỗi anh. Tôi muốn đi sở thú ạ...',
          en: 'Um, excuse me. I would like to go to the zoo...'
        }
      },
      {
        speakerId: 'staff',
        ja: 'どうぶつえんですか。どうぶつえんは みどり{駅|えき}の ちかくですよ。',
        translation: {
          vi: 'Sở thú ạ? Sở thú ở gần ga Midori đấy.',
          en: 'The zoo? It is near Midori Station.'
        }
      },
      {
        speakerId: 'maria',
        ja: 'みどり{駅|えき}まで、どの {電|でん}{車|しゃ}に のりますか。',
        translation: {
          vi: 'Đến ga Midori thì đi tàu nào ạ?',
          en: 'Which train do I take to Midori Station?'
        }
      },
      {
        speakerId: 'staff',
        ja: '{二|に}{番|ばん}せんの あおい {電|でん}{車|しゃ}に のって ください。',
        translation: {
          vi: 'Chị lên tàu màu xanh ở đường ray số 2 nhé.',
          en: 'Please take the blue train at platform two.'
        }
      },
      {
        speakerId: 'maria',
        ja: '{二|に}{番|ばん}せんですね。{赤|あか}い {電|でん}{車|しゃ}も みどり{駅|えき}に とまりますか。',
        translation: {
          vi: 'Đường ray số 2 ạ. Tàu màu đỏ cũng dừng ở ga Midori chứ ạ?',
          en: 'Platform two. Does the red train stop at Midori Station too?'
        }
      },
      {
        speakerId: 'staff',
        ja: 'いいえ、とまりません！{赤|あか}い {電|でん}{車|しゃ}は きゅうこうですから、{気|き}を つけて ください。',
        translation: {
          vi: 'Không, không dừng đâu! Tàu màu đỏ là tàu tốc hành nên chị chú ý nhé.',
          en: 'No, it does not! The red train is an express, so be careful.'
        }
      },
      {
        speakerId: 'maria',
        ja: 'わかりました。みどり{駅|えき}は いくつ{目|め}ですか。',
        translation: {
          vi: 'Tôi hiểu rồi. Ga Midori là ga thứ mấy ạ?',
          en: 'I see. How many stops is it to Midori Station?'
        }
      },
      {
        speakerId: 'staff',
        ja: 'ここから {四|よっ}つ{目|め}です。{十|じゅう}{五|ご}{分|ふん}ぐらいですよ。',
        translation: {
          vi: 'Ga thứ tư tính từ đây. Khoảng 15 phút thôi.',
          en: 'It is the fourth stop from here. It takes about fifteen minutes.'
        }
      },
      {
        speakerId: 'maria',
        ja: '{駅|えき}から どうぶつえんまで、{歩|ある}いて {行|い}く ことが できますか。',
        translation: {
          vi: 'Từ ga có đi bộ đến sở thú được không ạ?',
          en: 'Can I walk from the station to the zoo?'
        }
      },
      {
        speakerId: 'staff',
        ja: 'ええ、{北|きた}{口|ぐち}を {出|で}て、{三|さん}{分|ぷん}ぐらいです。',
        translation: {
          vi: 'Được chứ, ra cửa bắc rồi đi khoảng 3 phút.',
          en: 'Yes, it is about three minutes from the north exit.'
        }
      },
      {
        speakerId: 'maria',
        ja: '{近|ちか}いですね！きっぷは いくらですか。',
        translation: {
          vi: 'Gần nhỉ! Vé bao nhiêu tiền ạ?',
          en: 'That is close! How much is the ticket?'
        }
      },
      {
        speakerId: 'staff',
        ja: '{二|に}{百|ひゃく}{四|よん}{十|じゅう}{円|えん}です。あ、つぎの {電|でん}{車|しゃ}は {五|ご}{分|ふん}あとですよ。',
        translation: {
          vi: '240 yên ạ. À, 5 phút nữa có chuyến tiếp theo đấy.',
          en: 'It is 240 yen. Oh, the next train is in five minutes.'
        }
      },
      {
        speakerId: 'maria',
        ja: 'えっ、{五|ご}{分|ふん}あと！いそぎます。ありがとうございました！',
        translation: {
          vi: 'Ôi, 5 phút nữa ạ! Tôi phải nhanh lên. Cảm ơn anh!',
          en: 'Oh, in five minutes! I will hurry. Thank you very much!'
        }
      },
      {
        speakerId: 'staff',
        ja: 'いってらっしゃい。',
        translation: {
          vi: 'Chị đi vui vẻ nhé.',
          en: 'Have a good trip.'
        }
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
        prompt: 'きっぷは いくらですか。',
        choices: [
          '{二|に}{百|ひゃく}{十|じゅう}{円|えん}',
          '{二|に}{百|ひゃく}{四|よん}{十|じゅう}{円|えん}',
          '{二|に}{百|ひゃく}{四|よん}{円|えん}',
          '{四|よん}{百|ひゃく}{二|に}{十|じゅう}{円|えん}'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'lost-cat-story',
    kind: 'story',
    afterLesson: 23,
    title: {
      vi: 'Chú mèo đi lạc',
      en: 'The cat that went missing'
    },
    intro: {
      vi: 'Momo, chú mèo của Ken, biến mất. Câu chuyện kể về lần Ken đi tìm Momo.',
      en: "Ken's cat Momo has disappeared. A story about looking for her."
    },
    speakers: [
      {
        id: 'narrator',
        name: 'ナレーター',
        gender: 'female',
        voice: 31
      },
      {
        id: 'ken',
        name: 'けん',
        gender: 'male',
        voice: 12
      },
      {
        id: 'grandma',
        name: 'おばあさん',
        gender: 'female',
        voice: 109
      }
    ],
    lines: [
      {
        speakerId: 'narrator',
        ja: 'けんくんの うちには、モモと いう {白|しろ}い ねこが いました。',
        translation: {
          vi: 'Nhà Ken có một chú mèo trắng tên là Momo.',
          en: 'At his home Ken had a white cat called Momo.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'ある {日|ひ}、けんくんが {学|がっ}{校|こう}から {帰|かえ}ると、モモが いませんでした。',
        translation: {
          vi: 'Một hôm, khi Ken đi học về thì không thấy Momo đâu.',
          en: 'One day, when Ken came home from school, Momo was not there.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'モモ！モモ！どこに いるの？',
        translation: {
          vi: 'Momo! Momo! Mày ở đâu thế?',
          en: 'Momo! Momo! Where are you?'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは へやの {中|なか}を さがしました。ベッドの {下|した}も {見|み}ました。',
        translation: {
          vi: 'Ken tìm trong phòng. Cậu nhìn cả dưới gầm giường.',
          en: 'Ken searched the room. He looked under the bed too.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'でも、モモは いませんでした。まどが すこし あいて いました。',
        translation: {
          vi: 'Nhưng không có Momo. Cửa sổ đang hé mở.',
          en: 'But Momo was not there. The window was open a little.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'あっ、まどから そとへ {出|で}たんだ！',
        translation: {
          vi: 'A, nó ra ngoài qua cửa sổ rồi!',
          en: 'Ah, she went out through the window!'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは すぐ そとへ {出|で}て、こうえんへ {行|い}きました。',
        translation: {
          vi: 'Ken lập tức chạy ra ngoài, đến công viên.',
          en: 'Ken went straight out and headed for the park.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'こうえんの いすに、おばあさんが ひとり すわって いました。',
        translation: {
          vi: 'Trên ghế ở công viên có một bà cụ đang ngồi một mình.',
          en: 'An old woman was sitting alone on a bench in the park.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'すみません、{白|しろ}い ねこを {見|み}ませんでしたか。',
        translation: {
          vi: 'Bà ơi, bà có thấy con mèo trắng nào không ạ?',
          en: 'Excuse me, have you seen a white cat?'
        }
      },
      {
        speakerId: 'grandma',
        ja: '{白|しろ}い ねこ？ああ、{見|み}ましたよ。さかなやの {前|まえ}に いましたよ。',
        translation: {
          vi: 'Mèo trắng à? À, bà có thấy. Nó ở trước hàng cá đấy.',
          en: 'A white cat? Ah, yes, I saw one. It was in front of the fish shop.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'ほんとうですか！ありがとうございます！',
        translation: {
          vi: 'Thật ạ! Cháu cảm ơn bà!',
          en: 'Really! Thank you very much!'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは さかなやまで {走|はし}りました。',
        translation: {
          vi: 'Ken chạy một mạch đến hàng cá.',
          en: 'Ken ran to the fish shop.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'モモは {店|みせ}の {前|まえ}で、おいしい さかなを {食|た}べて いました。',
        translation: {
          vi: 'Momo đang ngồi trước cửa hàng, ăn một con cá ngon lành.',
          en: 'Momo was in front of the shop, eating a tasty fish.'
        }
      },
      {
        speakerId: 'ken',
        ja: 'モモ！よかった！もう、びっくりしたよ。',
        translation: {
          vi: 'Momo! May quá! Mày làm tao hết hồn đấy.',
          en: 'Momo! Thank goodness! You gave me such a scare.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'けんくんは さかなの お{金|かね}を はらって、モモと いっしょに うちへ {帰|かえ}りました。',
        translation: {
          vi: 'Ken trả tiền cá rồi cùng Momo về nhà.',
          en: 'Ken paid for the fish and went home together with Momo.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'それから、けんくんは {出|で}かける とき、いつも まどを しめます。',
        translation: {
          vi: 'Từ đó, mỗi khi ra khỏi nhà, Ken luôn đóng cửa sổ.',
          en: 'Ever since, Ken has always closed the window when he goes out.'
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
        prompt: 'けんくんが さかなやに {来|き}た とき、モモは {何|なに}を して いましたか。',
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
        prompt: 'けんくんは さかなやで {何|なに}を しましたか。',
        choices: [
          'さかなを {食|た}べました。',
          'モモに さかなを あげました。',
          'さかなの お{金|かね}を はらいました。',
          'おばあさんと {話|はな}しました。'
        ],
        answer: 2
      }
    ]
  },
  {
    id: 'weather-forecast',
    kind: 'announcement',
    afterLesson: 22,
    title: {
      vi: 'Dự báo thời tiết',
      en: 'The weather forecast'
    },
    intro: {
      vi: 'Đài phát thanh đưa tin thời tiết ngày mai và cuối tuần.',
      en: 'The radio gives the weather for tomorrow and the weekend.'
    },
    speakers: [
      {
        id: 'announcer',
        name: 'アナウンサー',
        gender: 'female',
        voice: 107
      }
    ],
    lines: [
      {
        speakerId: 'announcer',
        ja: 'みなさん、おはようございます。{天|てん}{気|き}の {時|じ}{間|かん}です。',
        translation: {
          vi: 'Chào buổi sáng quý vị. Đã đến giờ của bản tin thời tiết.',
          en: 'Good morning, everyone. It is time for the weather.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'きょうは {木|もく}{曜|よう}{日|び}です。{今|いま}、{東|とう}{京|きょう}は とても いい {天|てん}{気|き}ですね。',
        translation: {
          vi: 'Hôm nay là thứ năm. Hiện giờ ở Tokyo trời rất đẹp.',
          en: 'Today is Thursday. The weather in Tokyo is very nice right now.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'でも、{午|ご}{後|ご}から くもります。よるは {雨|あめ}が {降|ふ}りますよ。',
        translation: {
          vi: 'Nhưng từ chiều trời sẽ nhiều mây, và buổi tối sẽ có mưa.',
          en: 'But it will cloud over from the afternoon, and it will rain at night.'
        }
      },
      {
        speakerId: 'announcer',
        ja: '{帰|かえ}りが おそい {人|ひと}は、かさを {持|も}って {行|い}って ください。',
        translation: {
          vi: 'Những ai về muộn hãy mang theo ô.',
          en: 'If you are coming home late, please take an umbrella.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'あしたの {金|きん}{曜|よう}{日|び}は、{一|いち}{日|にち} {雨|あめ}でしょう。',
        translation: {
          vi: 'Ngày mai, thứ sáu, trời mưa cả ngày.',
          en: 'Tomorrow, Friday, it will rain all day.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'かぜも つよいです。きょうより ずっと さむいですから、コートを {着|き}て ください。',
        translation: {
          vi: 'Gió cũng mạnh. Trời lạnh hơn hôm nay nhiều nên quý vị hãy mặc áo khoác.',
          en: 'The wind will be strong too. It will be much colder than today, so please wear a coat.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'では、{週|しゅう}{末|まつ}は どうでしょうか。',
        translation: {
          vi: 'Vậy cuối tuần thì sao?',
          en: 'So how about the weekend?'
        }
      },
      {
        speakerId: 'announcer',
        ja: '{土|ど}{曜|よう}{日|び}の {朝|あさ}まで {雨|あめ}が {降|ふ}ります。でも、{土|ど}{曜|よう}{日|び}は まだ くもりでしょう。',
        translation: {
          vi: 'Mưa kéo dài đến sáng thứ bảy. Nhưng thứ bảy trời vẫn còn nhiều mây.',
          en: 'It will rain until Saturday morning. But it will still be cloudy on Saturday.'
        }
      },
      {
        speakerId: 'announcer',
        ja: '{日|にち}{曜|よう}{日|び}は {朝|あさ}から はれます！あたたかい {一|いち}{日|にち}に なるでしょう。',
        translation: {
          vi: 'Chủ nhật trời nắng ngay từ sáng! Đó sẽ là một ngày ấm áp.',
          en: 'On Sunday it will be sunny from the morning! It will be a warm day.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'せんたくや さんぽは、{日|にち}{曜|よう}{日|び}が いちばん いいですね。',
        translation: {
          vi: 'Giặt giũ hay đi dạo thì chủ nhật là hợp nhất.',
          en: 'Sunday is the best day for doing laundry or taking a walk.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'こうえんの さくらも、とても きれいですよ。',
        translation: {
          vi: 'Hoa anh đào trong công viên cũng rất đẹp đấy.',
          en: 'The cherry blossoms in the park are very beautiful too.'
        }
      },
      {
        speakerId: 'announcer',
        ja: 'では、みなさん、いってらっしゃい！',
        translation: {
          vi: 'Vậy chúc quý vị một ngày tốt lành!',
          en: 'Well then, everyone, have a good day!'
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
        prompt: 'あしたは どんな {天|てん}{気|き}ですか。',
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
        prompt: '{雨|あめ}は いつまで {降|ふ}りますか。',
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
