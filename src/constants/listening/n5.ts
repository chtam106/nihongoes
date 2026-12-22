import type { ListeningExercise } from '@/types/listening.ts';

/**
 * N5 listening exercises, written by hand: N5 words and grammar, N5 kanji with furigana like the
 * real paper's reading texts, and every character in one fixed voice.
 */
export const N5_LISTENING: ListeningExercise[] = [
  {
    id: 'self-introduction',
    kind: 'monologue',
    title: { en: 'Introducing yourself', vi: 'Tự giới thiệu' },
    intro: {
      en: 'Lee, a new student at a Japanese language school, introduces himself to the class.',
      vi: 'Lee, học viên mới của một trường tiếng Nhật, tự giới thiệu với cả lớp.'
    },
    speakers: [{ id: 'lee', name: 'リー', gender: 'male', voice: 12 }],
    lines: [
      {
        speakerId: 'lee',
        ja: 'はじめまして。リーです。{中|ちゅう}{国|ごく}から {来|き}ました。',
        translation: {
          en: 'Nice to meet you. I am Lee. I come from China.',
          vi: 'Rất vui được gặp mọi người. Tôi là Lee. Tôi đến từ Trung Quốc.'
        }
      },
      {
        speakerId: 'lee',
        ja: '{今|いま}、{東|とう}{京|きょう}の {日|に}{本|ほん}{語|ご}{学|がっ}{校|こう}で {日|に}{本|ほん}{語|ご}を べんきょうして います。',
        translation: {
          en: 'I am now studying Japanese at a Japanese language school in Tokyo.',
          vi: 'Bây giờ tôi đang học tiếng Nhật ở một trường tiếng Nhật tại Tokyo.'
        }
      },
      {
        speakerId: 'lee',
        ja: '{学|がっ}{校|こう}は {毎|まい}{日|にち} {九|く}{時|じ}から {三|さん}{時|じ}までです。',
        translation: {
          en: 'School is from nine to three every day.',
          vi: 'Ngày nào trường cũng học từ 9 giờ đến 3 giờ.'
        }
      },
      {
        speakerId: 'lee',
        ja: 'しゅみは りょうりです。{土|ど}{曜|よう}{日|び}は よく {友|とも}だちと {中|ちゅう}{国|ごく}の りょうりを {作|つく}ります。',
        translation: {
          en: 'My hobby is cooking. On Saturdays I often cook Chinese food with friends.',
          vi: 'Sở thích của tôi là nấu ăn. Thứ Bảy tôi hay nấu món Trung Quốc với bạn bè.'
        }
      },
      {
        speakerId: 'lee',
        ja: 'でも、{日|に}{本|ほん}の りょうりは まだ じょうずじゃ ありません。',
        translation: {
          en: 'But I am not good at Japanese food yet.',
          vi: 'Nhưng món Nhật thì tôi nấu chưa giỏi.'
        }
      },
      {
        speakerId: 'lee',
        ja: 'らいねん、{日|に}{本|ほん}の {大|だい}{学|がく}に {入|はい}りたいです。',
        translation: {
          en: 'Next year I want to enter a Japanese university.',
          vi: 'Năm sau tôi muốn vào một trường đại học ở Nhật.'
        }
      },
      {
        speakerId: 'lee',
        ja: 'どうぞ よろしく おねがいします。',
        translation: {
          en: 'I look forward to getting to know you.',
          vi: 'Rất mong được mọi người giúp đỡ.'
        }
      }
    ],
    questions: [
      {
        id: 'self-introduction-1',
        prompt: 'リーさんの {学|がっ}{校|こう}は {何|なん}{時|じ}に おわりますか。',
        choices: [
          '{九|く}{時|じ}',
          '{十|じゅう}{二|に}{時|じ}',
          '{三|さん}{時|じ}',
          '{四|よ}{時|じ}'
        ],
        answer: 2
      },
      {
        id: 'self-introduction-2',
        prompt: 'リーさんは {土|ど}{曜|よう}{日|び}に よく {何|なに}を しますか。',
        choices: [
          '{日|に}{本|ほん}の りょうりを {作|つく}ります。',
          '{大|だい}{学|がく}で べんきょうします。',
          '{友|とも}だちと {日|に}{本|ほん}{語|ご}を {話|はな}します。',
          '{中|ちゅう}{国|ごく}の りょうりを {作|つく}ります。'
        ],
        answer: 3
      },
      {
        id: 'self-introduction-3',
        prompt: 'リーさんは らいねん {何|なに}を したいですか。',
        choices: [
          '{日|に}{本|ほん}の {大|だい}{学|がく}に {入|はい}りたいです。',
          '{中|ちゅう}{国|ごく}へ {帰|かえ}りたいです。',
          'りょうりの {学|がっ}{校|こう}に {入|はい}りたいです。',
          '{日|に}{本|ほん}{語|ご}を おしえたいです。'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'class-notice',
    kind: 'announcement',
    title: { en: "The teacher's notice", vi: 'Thông báo của cô giáo' },
    intro: {
      en: "At the end of class, the teacher tells the students about tomorrow's trip.",
      vi: 'Cuối giờ học, cô giáo dặn học sinh về chuyến đi ngày mai.'
    },
    speakers: [{ id: 'teacher', name: '{先|せん}{生|せい}', gender: 'female', voice: 109 }],
    lines: [
      {
        speakerId: 'teacher',
        ja: 'みなさん、ちょっと {聞|き}いて ください。あしたは みんなで {山|やま}へ {行|い}きます。',
        translation: {
          en: 'Everyone, please listen for a moment. Tomorrow we are all going to the mountains.',
          vi: 'Các em nghe cô nói một chút nhé. Ngày mai cả lớp sẽ đi lên núi.'
        }
      },
      {
        speakerId: 'teacher',
        ja: '{朝|あさ} {八|はち}{時|じ}{半|はん}に {学|がっ}{校|こう}の {前|まえ}に {来|き}て ください。',
        translation: {
          en: 'Please come to the front of the school at half past eight in the morning.',
          vi: 'Các em có mặt trước cổng trường lúc 8 giờ rưỡi sáng.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'バスは {九|く}{時|じ}に {出|で}ます。おくれないで ください。',
        translation: {
          en: 'The bus leaves at nine. Please do not be late.',
          vi: 'Xe buýt chạy lúc 9 giờ. Các em đừng đến muộn.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'おべんとうと {水|みず}を もって {来|き}て ください。',
        translation: {
          en: 'Please bring a packed lunch and water.',
          vi: 'Các em mang theo cơm hộp và nước uống.'
        }
      },
      {
        speakerId: 'teacher',
        ja: '{山|やま}の {上|うえ}は さむいですから、セーターも わすれないで ください。',
        translation: {
          en: 'It is cold at the top of the mountain, so do not forget a sweater either.',
          vi: 'Trên đỉnh núi trời lạnh, nên các em cũng đừng quên mang áo len.'
        }
      },
      {
        speakerId: 'teacher',
        ja: '{雨|あめ}の ときは、{山|やま}へ {行|い}きません。{学|がっ}{校|こう}で えいがを {見|み}ます。',
        translation: {
          en: 'If it rains, we will not go to the mountains. We will watch a film at school.',
          vi: 'Nếu trời mưa thì không đi núi nữa. Cả lớp sẽ xem phim ở trường.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'その ときも、{八|はち}{時|じ}{半|はん}までに きょうしつに {来|き}て ください。',
        translation: {
          en: 'In that case too, please come to the classroom by half past eight.',
          vi: 'Khi đó các em cũng phải vào lớp trước 8 giờ rưỡi.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'しつもんは ありますか。じゃあ、また あした。',
        translation: {
          en: 'Any questions? Well then, see you tomorrow.',
          vi: 'Các em có câu hỏi gì không? Vậy hẹn gặp lại ngày mai.'
        }
      }
    ],
    questions: [
      {
        id: 'class-notice-1',
        prompt:
          'あした {学|がく}{生|せい}は {何|なん}{時|じ}に {学|がっ}{校|こう}に {来|き}ますか。',
        choices: [
          '{八|はち}{時|じ}',
          '{八|はち}{時|じ}{半|はん}',
          '{九|く}{時|じ}',
          '{九|く}{時|じ}{半|はん}'
        ],
        answer: 1
      },
      {
        id: 'class-notice-2',
        prompt: 'あした {何|なに}を もって {行|い}きますか。',
        choices: [
          'おべんとうと {水|みず}',
          'おべんとうと {水|みず}と セーター',
          '{水|みず}と セーター',
          'おべんとうと えいがの きっぷ'
        ],
        answer: 1
      },
      {
        id: 'class-notice-3',
        prompt: '{雨|あめ}の ときは どう しますか。',
        choices: [
          '{学|がっ}{校|こう}を {休|やす}みます。',
          '{九|く}{時|じ}{半|はん}に {山|やま}へ {行|い}きます。',
          'うちで えいがを {見|み}ます。',
          '{学|がっ}{校|こう}で えいがを {見|み}ます。'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'shopping',
    kind: 'dialogue',
    title: { en: 'Buying shoes', vi: 'Mua giày' },
    intro: {
      en: 'Anna is buying shoes in a shop and talks with the shop assistant.',
      vi: 'Anna đi mua giày và nói chuyện với nhân viên cửa hàng.'
    },
    speakers: [
      { id: 'clerk', name: '{店|みせ}の {人|ひと}', gender: 'male', voice: 52 },
      { id: 'anna', name: 'アンナ', gender: 'female', voice: 2 }
    ],
    lines: [
      {
        speakerId: 'clerk',
        ja: 'いらっしゃいませ。',
        translation: { en: 'Welcome.', vi: 'Xin mời quý khách.' }
      },
      {
        speakerId: 'anna',
        ja: 'すみません、この くつは いくらですか。',
        translation: {
          en: 'Excuse me, how much are these shoes?',
          vi: 'Xin lỗi, đôi giày này bao nhiêu tiền ạ?'
        }
      },
      {
        speakerId: 'clerk',
        ja: '{八|はっ}{千|せん}{円|えん}です。',
        translation: { en: 'They are 8,000 yen.', vi: 'Đôi này 8.000 yên ạ.' }
      },
      {
        speakerId: 'anna',
        ja: 'ちょっと {高|たか}いですね。もう すこし {安|やす}い くつは ありますか。',
        translation: {
          en: 'That is a bit expensive. Do you have cheaper shoes?',
          vi: 'Hơi đắt nhỉ. Có đôi nào rẻ hơn một chút không ạ?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'こちらは {五|ご}{千|せん}{円|えん}です。',
        translation: { en: 'These are 5,000 yen.', vi: 'Đôi này 5.000 yên ạ.' }
      },
      {
        speakerId: 'anna',
        ja: 'いいですね。{白|しろ}いのは ありますか。',
        translation: {
          en: 'Those are nice. Do you have them in white?',
          vi: 'Đôi này được đấy. Có màu trắng không ạ?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'すみません、{白|しろ}いのは ありません。{黒|くろ}いのと あおいのが あります。',
        translation: {
          en: 'Sorry, we do not have white. We have black and blue.',
          vi: 'Xin lỗi, màu trắng thì hết rồi ạ. Còn màu đen và màu xanh.'
        }
      },
      {
        speakerId: 'anna',
        ja: 'じゃあ、あおいのを ください。',
        translation: { en: 'Then the blue ones, please.', vi: 'Vậy cho tôi đôi màu xanh.' }
      },
      {
        speakerId: 'clerk',
        ja: 'はい。{五|ご}{千|せん}{円|えん}です。ありがとうございます。',
        translation: {
          en: 'Certainly. That is 5,000 yen. Thank you.',
          vi: 'Vâng. Của quý khách 5.000 yên. Cảm ơn quý khách.'
        }
      }
    ],
    questions: [
      {
        id: 'shopping-1',
        prompt: 'アンナさんは どの くつを {買|か}いましたか。',
        choices: [
          '{八|はっ}{千|せん}{円|えん}の くつ',
          '{五|ご}{千|せん}{円|えん}の {白|しろ}い くつ',
          '{五|ご}{千|せん}{円|えん}の あおい くつ',
          '{五|ご}{千|せん}{円|えん}の {黒|くろ}い くつ'
        ],
        answer: 2
      },
      {
        id: 'shopping-2',
        prompt: 'アンナさんは どうして はじめの くつを {買|か}いませんでしたか。',
        choices: [
          '{白|しろ}く なかったから',
          '{高|たか}かったから',
          '{小|ちい}さかったから',
          '{店|みせ}に なかったから'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'phone-call',
    kind: 'phone',
    title: { en: 'A phone call', vi: 'Gọi điện thoại' },
    intro: {
      en: "Yamashita phones Tanaka to arrange where and when they meet for tomorrow's film.",
      vi: 'Yamashita gọi điện cho Tanaka để hẹn giờ và chỗ gặp trước buổi xem phim ngày mai.'
    },
    speakers: [
      { id: 'tanaka', name: '{田|た}{中|なか}', gender: 'female', voice: 107 },
      { id: 'yamashita', name: '{山|やま}{下|した}', gender: 'male', voice: 11 }
    ],
    lines: [
      {
        speakerId: 'tanaka',
        ja: 'はい、{田|た}{中|なか}です。',
        translation: { en: 'Hello, Tanaka speaking.', vi: 'Vâng, Tanaka nghe đây.' }
      },
      {
        speakerId: 'yamashita',
        ja: 'もしもし、{山|やま}{下|した}です。{今|いま}、いいですか。',
        translation: {
          en: 'Hello, this is Yamashita. Is now a good time?',
          vi: 'A lô, tôi là Yamashita đây. Bây giờ nói chuyện được không?'
        }
      },
      {
        speakerId: 'tanaka',
        ja: 'ええ、どうぞ。',
        translation: { en: 'Yes, go ahead.', vi: 'Ừ, được chứ.' }
      },
      {
        speakerId: 'yamashita',
        ja: 'あしたの えいが、{何|なん}{時|じ}に {会|あ}いましょうか。',
        translation: {
          en: "For tomorrow's film, what time shall we meet?",
          vi: 'Phim ngày mai thì mấy giờ mình gặp nhau?'
        }
      },
      {
        speakerId: 'tanaka',
        ja: 'えいがは {二|に}{時|じ}からですね。じゃあ、{一|いち}{時|じ}に {駅|えき}で {会|あ}いませんか。',
        translation: {
          en: 'The film starts at two, right? Then shall we meet at the station at one?',
          vi: 'Phim bắt đầu lúc 2 giờ nhỉ. Vậy 1 giờ gặp nhau ở nhà ga nhé?'
        }
      },
      {
        speakerId: 'yamashita',
        ja: 'すみません、{午|ご}{前|ぜん}は アルバイトが ありますから、{一|いち}{時|じ}は ちょっと むずかしいです。{一|いち}{時|じ}{半|はん}は どうですか。',
        translation: {
          en: 'Sorry, I have my part-time job in the morning, so one is a bit difficult. How about half past one?',
          vi: 'Xin lỗi, buổi sáng tôi đi làm thêm nên 1 giờ thì hơi khó. 1 giờ rưỡi được không?'
        }
      },
      {
        speakerId: 'tanaka',
        ja: 'いいですよ。{駅|えき}の どこで {会|あ}いましょうか。',
        translation: {
          en: 'That is fine. Where at the station shall we meet?',
          vi: 'Được thôi. Gặp ở chỗ nào trong nhà ga?'
        }
      },
      {
        speakerId: 'yamashita',
        ja: '{東|ひがし}{口|ぐち}の {前|まえ}は どうですか。',
        translation: {
          en: 'How about in front of the east exit?',
          vi: 'Trước cửa đông thì sao?'
        }
      },
      {
        speakerId: 'tanaka',
        ja: 'わかりました。じゃあ、あした {一|いち}{時|じ}{半|はん}に {東|ひがし}{口|ぐち}で。',
        translation: {
          en: 'Got it. Then tomorrow at half past one at the east exit.',
          vi: 'Tôi hiểu rồi. Vậy 1 giờ rưỡi mai gặp ở cửa đông nhé.'
        }
      },
      {
        speakerId: 'yamashita',
        ja: 'はい。じゃあ、また あした。',
        translation: { en: 'Okay. See you tomorrow.', vi: 'Ừ. Hẹn mai gặp lại.' }
      }
    ],
    questions: [
      {
        id: 'phone-call-1',
        prompt: 'ふたりは あした {何|なん}{時|じ}に {会|あ}いますか。',
        choices: [
          '{一|いち}{時|じ}',
          '{二|に}{時|じ}',
          '{一|いち}{時|じ}{半|はん}',
          '{二|に}{時|じ}{半|はん}'
        ],
        answer: 2
      },
      {
        id: 'phone-call-2',
        prompt: 'ふたりは どこで {会|あ}いますか。',
        choices: [
          '{駅|えき}の {東|ひがし}{口|ぐち}',
          '{駅|えき}の {西|にし}{口|ぐち}',
          'えいがかんの {前|まえ}',
          'アルバイトの {店|みせ}'
        ],
        answer: 0
      },
      {
        id: 'phone-call-3',
        prompt: '{山|やま}{下|した}さんは どうして {一|いち}{時|じ}は だめですか。',
        choices: [
          'えいがが {二|に}{時|じ}からだから',
          '{午|ご}{前|ぜん}に アルバイトが あるから',
          '{駅|えき}が {遠|とお}いから',
          '{田|た}{中|なか}さんが いそがしいから'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'directions',
    kind: 'directions',
    title: { en: 'Asking the way', vi: 'Hỏi đường' },
    intro: {
      en: 'John asks an old man in the street the way to the post office.',
      vi: 'John hỏi một ông cụ trên phố đường đến bưu điện.'
    },
    speakers: [
      { id: 'john', name: 'ジョン', gender: 'male', voice: 13 },
      { id: 'grandpa', name: 'おじいさん', gender: 'male', voice: 42 }
    ],
    lines: [
      {
        speakerId: 'john',
        ja: 'すみません。この {近|ちか}くに ゆうびんきょくは ありますか。',
        translation: {
          en: 'Excuse me. Is there a post office near here?',
          vi: 'Xin lỗi ông. Gần đây có bưu điện không ạ?'
        }
      },
      {
        speakerId: 'grandpa',
        ja: 'ゆうびんきょくですか。ええ、ありますよ。この {道|みち}を まっすぐ {行|い}って ください。',
        translation: {
          en: 'The post office? Yes, there is one. Go straight along this road.',
          vi: 'Bưu điện à? Có đấy. Cháu cứ đi thẳng con đường này.'
        }
      },
      {
        speakerId: 'grandpa',
        ja: 'それから、{二|ふた}つ{目|め}の かどを {右|みぎ}に まがって ください。',
        translation: {
          en: 'Then turn right at the second corner.',
          vi: 'Sau đó rẽ phải ở góc phố thứ hai.'
        }
      },
      {
        speakerId: 'grandpa',
        ja: 'すこし {行|い}くと、{左|ひだり}に {大|おお}きい スーパーが あります。ゆうびんきょくは その となりです。',
        translation: {
          en: 'A little further on there is a big supermarket on the left. The post office is next to it.',
          vi: 'Đi thêm một chút sẽ thấy một siêu thị lớn bên tay trái. Bưu điện ở ngay cạnh đó.'
        }
      },
      {
        speakerId: 'john',
        ja: 'スーパーの となりですね。ここから {遠|とお}いですか。',
        translation: {
          en: 'Next to the supermarket. Is it far from here?',
          vi: 'Cạnh siêu thị ạ. Từ đây có xa không ạ?'
        }
      },
      {
        speakerId: 'grandpa',
        ja: 'いいえ、{歩|ある}いて {五|ご}{分|ふん}ぐらいですよ。',
        translation: {
          en: 'No, it is about five minutes on foot.',
          vi: 'Không xa đâu, đi bộ khoảng 5 phút thôi.'
        }
      },
      {
        speakerId: 'john',
        ja: 'どうも ありがとうございました。',
        translation: { en: 'Thank you very much.', vi: 'Cháu cảm ơn ông nhiều ạ.' }
      }
    ],
    questions: [
      {
        id: 'directions-1',
        prompt: 'ゆうびんきょくは どこに ありますか。',
        choices: [
          '{一|ひと}つ{目|め}の かどの {右|みぎ}',
          '{駅|えき}の となり',
          'スーパーの {前|まえ}',
          'スーパーの となり'
        ],
        answer: 3
      },
      {
        id: 'directions-2',
        prompt: 'ジョンさんは どう {行|い}きますか。',
        choices: [
          'まっすぐ {行|い}って、{二|ふた}つ{目|め}の かどを {右|みぎ}に まがります。',
          'まっすぐ {行|い}って、{二|ふた}つ{目|め}の かどを {左|ひだり}に まがります。',
          'まっすぐ {行|い}って、{一|ひと}つ{目|め}の かどを {右|みぎ}に まがります。',
          '{右|みぎ}に まがって、まっすぐ {行|い}きます。'
        ],
        answer: 0
      },
      {
        id: 'directions-3',
        prompt: 'ゆうびんきょくまで どのぐらい かかりますか。',
        choices: [
          '{歩|ある}いて {十|じゅっ}{分|ぷん}ぐらい',
          '{歩|ある}いて {五|ご}{分|ふん}ぐらい',
          'バスで {五|ご}{分|ふん}ぐらい',
          '{歩|ある}いて {十|じゅう}{五|ご}{分|ふん}ぐらい'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'weekend-plans',
    kind: 'group',
    title: { en: 'Plans for Sunday', vi: 'Kế hoạch Chủ nhật' },
    intro: {
      en: 'Three friends, Sato, Kim and Miller, decide where to go on Sunday.',
      vi: 'Ba người bạn Sato, Kim và Miller bàn xem Chủ nhật này đi đâu.'
    },
    speakers: [
      { id: 'sato', name: '{佐|さ}{藤|とう}', gender: 'female', voice: 16 },
      { id: 'kim', name: 'キム', gender: 'male', voice: 21 },
      { id: 'miller', name: 'ミラー', gender: 'female', voice: 8 }
    ],
    lines: [
      {
        speakerId: 'sato',
        ja: 'こんどの {日|にち}{曜|よう}{日|び}、みんなで どこかへ {行|い}きませんか。',
        translation: {
          en: 'Shall we all go somewhere this Sunday?',
          vi: 'Chủ nhật này cả nhóm đi đâu đó chơi không?'
        }
      },
      {
        speakerId: 'kim',
        ja: 'いいですね。うみは どうですか。',
        translation: { en: 'Sounds good. How about the sea?', vi: 'Hay đấy. Đi biển thì sao?' }
      },
      {
        speakerId: 'miller',
        ja: 'うみは ちょっと {遠|とお}いですね。{電|でん}{車|しゃ}で {三|さん}{時|じ}{間|かん}ぐらい かかりますよ。',
        translation: {
          en: 'The sea is a bit far. It takes about three hours by train.',
          vi: 'Biển thì hơi xa. Đi tàu mất khoảng 3 tiếng đấy.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'じゃあ、こうえんで ピクニックを しませんか。',
        translation: {
          en: 'Then shall we have a picnic in the park?',
          vi: 'Vậy mình đi dã ngoại ở công viên nhé?'
        }
      },
      {
        speakerId: 'miller',
        ja: 'いいですね。わたしは サンドイッチを {作|つく}ります。',
        translation: {
          en: 'Nice. I will make sandwiches.',
          vi: 'Được đấy. Tôi sẽ làm bánh sandwich.'
        }
      },
      {
        speakerId: 'kim',
        ja: 'ぼくは のみものを {買|か}って {行|い}きます。',
        translation: {
          en: 'I will buy the drinks on the way.',
          vi: 'Tôi sẽ mua đồ uống mang đến.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'じゃあ、わたしは くだものを もって {行|い}きますね。',
        translation: {
          en: 'Then I will bring some fruit.',
          vi: 'Vậy tôi sẽ mang trái cây.'
        }
      },
      {
        speakerId: 'kim',
        ja: '{何|なん}{時|じ}に {会|あ}いましょうか。',
        translation: { en: 'What time shall we meet?', vi: 'Mấy giờ mình gặp nhau?' }
      },
      {
        speakerId: 'sato',
        ja: '{十|じゅう}{一|いち}{時|じ}に こうえんの {入|い}り{口|ぐち}で {会|あ}いましょう。',
        translation: {
          en: "Let's meet at eleven at the park entrance.",
          vi: 'Mình gặp nhau ở cổng công viên lúc 11 giờ nhé.'
        }
      },
      {
        speakerId: 'miller',
        ja: 'でも、{雨|あめ}の ときは どう しますか。',
        translation: { en: 'But what if it rains?', vi: 'Nhưng nếu trời mưa thì sao?' }
      },
      {
        speakerId: 'kim',
        ja: '{雨|あめ}の ときは、ぼくの うちで えいがを {見|み}ましょう。',
        translation: {
          en: "If it rains, let's watch a film at my place.",
          vi: 'Nếu mưa thì cả nhóm đến nhà tôi xem phim.'
        }
      }
    ],
    questions: [
      {
        id: 'weekend-plans-1',
        prompt: 'ミラーさんは {何|なに}を もって {行|い}きますか。',
        choices: ['のみもの', 'くだもの', 'サンドイッチ', 'おべんとう'],
        answer: 2
      },
      {
        id: 'weekend-plans-2',
        prompt: 'みんなは どうして うみへ {行|い}きませんか。',
        choices: ['さむいから', '{遠|とお}いから', '{雨|あめ}だから', 'お{金|かね}が ないから'],
        answer: 1
      },
      {
        id: 'weekend-plans-3',
        prompt: '{雨|あめ}の ときは どこへ {行|い}きますか。',
        choices: ['{佐|さ}{藤|とう}さんの うち', 'えいがかん', 'キムさんの うち', 'こうえん'],
        answer: 2
      }
    ]
  }
];
