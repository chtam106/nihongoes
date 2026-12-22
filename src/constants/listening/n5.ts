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
        ja: '{日|に}{本|ほん}に {来|き}て、まだ {三|さん}か{月|げつ}です。',
        translation: {
          en: 'I came to Japan only three months ago.',
          vi: 'Tôi mới sang Nhật được ba tháng.'
        }
      },
      {
        speakerId: 'lee',
        ja: '{国|くに}には {父|ちち}と {母|はは}と いもうとが います。',
        translation: {
          en: 'Back home I have my father, my mother and a younger sister.',
          vi: 'Ở quê nhà tôi có bố, mẹ và một em gái.'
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
        ja: 'わたしの アパートは {学|がっ}{校|こう}から {近|ちか}いですから、{毎|まい}{朝|あさ} じてんしゃで {行|い}きます。',
        translation: {
          en: 'My apartment is close to the school, so I go there by bicycle every morning.',
          vi: 'Căn hộ của tôi gần trường nên sáng nào tôi cũng đạp xe đi học.'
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
        ja: '{月|げつ}{曜|よう}{日|び}と {水|すい}{曜|よう}{日|び}は、{学|がっ}{校|こう}の あとで コンビニの アルバイトを して います。',
        translation: {
          en: 'On Mondays and Wednesdays I work part-time at a convenience store after school.',
          vi: 'Thứ Hai và thứ Tư, sau giờ học tôi làm thêm ở một cửa hàng tiện lợi.'
        }
      },
      {
        speakerId: 'lee',
        ja: 'アルバイトは {四|よ}{時|じ}から {八|はち}{時|じ}までです。すこし たいへんですが、たのしいです。',
        translation: {
          en: 'The job is from four to eight. It is a little hard, but it is fun.',
          vi: 'Giờ làm thêm từ 4 giờ đến 8 giờ. Hơi vất vả một chút nhưng vui.'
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
        ja: '{先|せん}{週|しゅう}、{友|とも}だちと すしを {作|つく}りましたが、あまり おいしくなかったです。',
        translation: {
          en: 'Last week I made sushi with friends, but it was not very good.',
          vi: 'Tuần trước tôi làm sushi với bạn bè nhưng không ngon lắm.'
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
        ja: '{大|だい}{学|がく}では コンピューターの べんきょうを したいです。',
        translation: {
          en: 'At university I want to study computers.',
          vi: 'Lên đại học tôi muốn học về máy tính.'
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
        choices: ['{九|く}{時|じ}', '{三|さん}{時|じ}', '{四|よ}{時|じ}', '{八|はち}{時|じ}'],
        answer: 1
      },
      {
        id: 'self-introduction-2',
        prompt: 'リーさんは {何|なん}で {学|がっ}{校|こう}へ {行|い}きますか。',
        choices: [
          '{歩|ある}いて {行|い}きます。',
          'バスで {行|い}きます。',
          'じてんしゃで {行|い}きます。',
          '{電|でん}{車|しゃ}で {行|い}きます。'
        ],
        answer: 2
      },
      {
        id: 'self-introduction-3',
        prompt: 'リーさんは {何|なん}{曜|よう}{日|び}に アルバイトを しますか。',
        choices: [
          '{月|げつ}{曜|よう}{日|び}と {木|もく}{曜|よう}{日|び}',
          '{火|か}{曜|よう}{日|び}と {水|すい}{曜|よう}{日|び}',
          '{土|ど}{曜|よう}{日|び}と {日|にち}{曜|よう}{日|び}',
          '{月|げつ}{曜|よう}{日|び}と {水|すい}{曜|よう}{日|び}'
        ],
        answer: 3
      },
      {
        id: 'self-introduction-4',
        prompt: 'リーさんは {土|ど}{曜|よう}{日|び}に よく {何|なに}を しますか。',
        choices: [
          '{日|に}{本|ほん}の りょうりを {作|つく}ります。',
          'コンビニで アルバイトを します。',
          '{中|ちゅう}{国|ごく}の りょうりを {作|つく}ります。',
          '{友|とも}だちと すしを {食|た}べに {行|い}きます。'
        ],
        answer: 2
      },
      {
        id: 'self-introduction-5',
        prompt: 'リーさんは らいねん {何|なに}を したいですか。',
        choices: [
          '{日|に}{本|ほん}の {大|だい}{学|がく}に {入|はい}りたいです。',
          '{中|ちゅう}{国|ごく}へ {帰|かえ}りたいです。',
          'りょうりの {学|がっ}{校|こう}に {入|はい}りたいです。',
          'コンピューターの {会|かい}{社|しゃ}で はたらきたいです。'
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
        ja: '{山|やま}の {下|した}まで バスで {一|いち}{時|じ}{間|かん}ぐらい かかります。',
        translation: {
          en: 'It takes about an hour by bus to the foot of the mountain.',
          vi: 'Đi xe buýt đến chân núi mất khoảng một tiếng.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'それから、みんなで {二|に}{時|じ}{間|かん}ぐらい {歩|ある}いて、{山|やま}の {上|うえ}まで {行|い}きます。',
        translation: {
          en: 'Then we will all walk for about two hours to the top of the mountain.',
          vi: 'Sau đó cả lớp sẽ đi bộ khoảng hai tiếng lên đến đỉnh núi.'
        }
      },
      {
        speakerId: 'teacher',
        ja: '{山|やま}の {上|うえ}で、{十|じゅう}{二|に}{時|じ}ごろ おべんとうを {食|た}べます。',
        translation: {
          en: 'We will eat our packed lunch at the top at around twelve.',
          vi: 'Khoảng 12 giờ cả lớp sẽ ăn cơm hộp trên đỉnh núi.'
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
        ja: 'おかしも すこし もって {来|き}て いいですよ。でも、ゲームは もって {来|こ}ないで ください。',
        translation: {
          en: 'You may bring a few sweets too. But please do not bring games.',
          vi: 'Các em có thể mang theo một ít bánh kẹo. Nhưng đừng mang máy chơi game.'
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
        ja: '{学|がっ}{校|こう}には {四|よ}{時|じ}ごろ {帰|かえ}ります。',
        translation: {
          en: 'We will be back at school at around four.',
          vi: 'Khoảng 4 giờ cả lớp sẽ về đến trường.'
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
        ja: '{行|い}くか どうかは、あしたの {朝|あさ} {七|しち}{時|じ}に メールで しらせます。',
        translation: {
          en: 'I will let you know by email at seven tomorrow morning whether we are going.',
          vi: 'Có đi hay không, 7 giờ sáng mai cô sẽ báo cho các em qua email.'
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
          '{七|しち}{時|じ}',
          '{八|はち}{時|じ}{半|はん}',
          '{九|く}{時|じ}',
          '{九|く}{時|じ}{半|はん}'
        ],
        answer: 1
      },
      {
        id: 'class-notice-2',
        prompt: '{山|やま}の {上|うえ}で {何|なん}{時|じ}ごろ おべんとうを {食|た}べますか。',
        choices: [
          '{十|じゅう}{時|じ}ごろ',
          '{十|じゅう}{一|いち}{時|じ}ごろ',
          '{十|じゅう}{二|に}{時|じ}ごろ',
          '{四|よ}{時|じ}ごろ'
        ],
        answer: 2
      },
      {
        id: 'class-notice-3',
        prompt: 'あした {何|なに}を もって {行|い}きますか。',
        choices: [
          'おべんとうと {水|みず}',
          'おべんとうと {水|みず}と セーター',
          '{水|みず}と セーターと ゲーム',
          'おべんとうと えいがの きっぷ'
        ],
        answer: 1
      },
      {
        id: 'class-notice-4',
        prompt: 'あした {何|なに}を もって {行|い}きませんか。',
        choices: ['おかし', 'セーター', 'ゲーム', '{水|みず}'],
        answer: 2
      },
      {
        id: 'class-notice-5',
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
        ja: 'じゃあ、あおいのを はいて みても いいですか。',
        translation: {
          en: 'Then may I try on the blue ones?',
          vi: 'Vậy tôi đi thử đôi màu xanh được không ạ?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'はい、どうぞ。サイズは いくつですか。',
        translation: {
          en: 'Of course. What size are you?',
          vi: 'Vâng, mời quý khách. Quý khách đi cỡ bao nhiêu ạ?'
        }
      },
      {
        speakerId: 'anna',
        ja: '{二|に}{十|じゅう}{四|よん}です。',
        translation: { en: 'Twenty-four.', vi: 'Cỡ 24 ạ.' }
      },
      {
        speakerId: 'anna',
        ja: 'うーん、ちょっと {小|ちい}さいですね。{二|に}{十|じゅう}{五|ご}は ありますか。',
        translation: {
          en: 'Hmm, they are a little small. Do you have a twenty-five?',
          vi: 'Ừm, hơi chật một chút. Có cỡ 25 không ạ?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'はい、ありますよ。どうぞ。',
        translation: { en: 'Yes, we do. Here you are.', vi: 'Vâng, có ạ. Mời quý khách.' }
      },
      {
        speakerId: 'anna',
        ja: 'あ、これは ちょうど いいです。これを ください。それから、この くつしたも ください。',
        translation: {
          en: 'Oh, these fit just right. I will take them. And these socks too, please.',
          vi: 'À, đôi này vừa khít. Cho tôi đôi này. Cho tôi cả đôi tất này nữa.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'くつしたは {三|さん}{百|びゃく}{円|えん}です。ぜんぶで {五|ご}{千|せん}{三|さん}{百|びゃく}{円|えん}です。',
        translation: {
          en: 'The socks are 300 yen. That is 5,300 yen altogether.',
          vi: 'Đôi tất 300 yên ạ. Tất cả là 5.300 yên.'
        }
      },
      {
        speakerId: 'anna',
        ja: 'カードで いいですか。',
        translation: { en: 'Can I pay by card?', vi: 'Tôi trả bằng thẻ được không ạ?' }
      },
      {
        speakerId: 'clerk',
        ja: 'すみません、カードは つかえません。',
        translation: {
          en: 'Sorry, we do not take cards.',
          vi: 'Xin lỗi, cửa hàng không nhận thẻ ạ.'
        }
      },
      {
        speakerId: 'anna',
        ja: 'そうですか。じゃあ、げんきんで はらいます。',
        translation: { en: 'I see. Then I will pay in cash.', vi: 'Vậy à. Thế tôi trả tiền mặt.' }
      },
      {
        speakerId: 'clerk',
        ja: 'ありがとうございます。また どうぞ。',
        translation: {
          en: 'Thank you. Please come again.',
          vi: 'Cảm ơn quý khách. Hẹn gặp lại quý khách.'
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
      },
      {
        id: 'shopping-3',
        prompt: 'アンナさんが {買|か}った くつの サイズは いくつですか。',
        choices: [
          '{二|に}{十|じゅう}{三|さん}',
          '{二|に}{十|じゅう}{四|よん}',
          '{二|に}{十|じゅう}{五|ご}',
          '{二|に}{十|じゅう}{六|ろく}'
        ],
        answer: 2
      },
      {
        id: 'shopping-4',
        prompt: 'アンナさんは ぜんぶで いくら はらいましたか。',
        choices: [
          '{五|ご}{千|せん}{円|えん}',
          '{五|ご}{千|せん}{三|さん}{百|びゃく}{円|えん}',
          '{八|はっ}{千|せん}{円|えん}',
          '{八|はっ}{千|せん}{三|さん}{百|びゃく}{円|えん}'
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
        ja: 'あ、{東|ひがし}{口|ぐち}は {今|いま} こうじを して いますから、ちょっと わかりにくいですよ。{西|にし}{口|ぐち}は どうですか。',
        translation: {
          en: 'Oh, there is construction work at the east exit now, so it is a bit hard to find each other. How about the west exit?',
          vi: 'À, cửa đông đang sửa chữa nên hơi khó tìm nhau. Cửa tây thì sao?'
        }
      },
      {
        speakerId: 'yamashita',
        ja: 'そうですか。じゃあ、{西|にし}{口|ぐち}に しましょう。',
        translation: {
          en: "I see. Then let's make it the west exit.",
          vi: 'Vậy à. Thế mình gặp ở cửa tây nhé.'
        }
      },
      {
        speakerId: 'yamashita',
        ja: 'それから、きっぷは もう {買|か}いましたか。',
        translation: {
          en: 'Also, have you bought the tickets yet?',
          vi: 'Còn nữa, cậu mua vé chưa?'
        }
      },
      {
        speakerId: 'tanaka',
        ja: 'いいえ、まだです。わたしが インターネットで ふたりの きっぷを {買|か}って おきます。',
        translation: {
          en: 'No, not yet. I will buy tickets for both of us online.',
          vi: 'Chưa, tôi chưa mua. Để tôi mua vé cho cả hai trên mạng.'
        }
      },
      {
        speakerId: 'yamashita',
        ja: 'ありがとうございます。いくらですか。',
        translation: { en: 'Thank you. How much are they?', vi: 'Cảm ơn nhé. Vé bao nhiêu tiền?' }
      },
      {
        speakerId: 'tanaka',
        ja: 'ひとり {千|せん}{八|はっ}{百|ぴゃく}{円|えん}です。',
        translation: { en: '1,800 yen each.', vi: 'Mỗi người 1.800 yên.' }
      },
      {
        speakerId: 'yamashita',
        ja: 'じゃあ、あした お{金|かね}を わたしますね。',
        translation: {
          en: 'Then I will give you the money tomorrow.',
          vi: 'Vậy mai tôi đưa tiền cho cậu nhé.'
        }
      },
      {
        speakerId: 'tanaka',
        ja: 'えいがの あとで、いっしょに ばんごはんを {食|た}べませんか。',
        translation: {
          en: 'Shall we have dinner together after the film?',
          vi: 'Xem phim xong mình đi ăn tối cùng nhau không?'
        }
      },
      {
        speakerId: 'yamashita',
        ja: 'いいですね。{駅|えき}の {近|ちか}くに おいしい ラーメンやが ありますよ。',
        translation: {
          en: 'Sounds good. There is a good ramen shop near the station.',
          vi: 'Hay đấy. Gần nhà ga có một quán mì ramen ngon lắm.'
        }
      },
      {
        speakerId: 'tanaka',
        ja: 'じゃあ、あした {一|いち}{時|じ}{半|はん}に {西|にし}{口|ぐち}で。',
        translation: {
          en: 'Then tomorrow at half past one at the west exit.',
          vi: 'Vậy 1 giờ rưỡi mai gặp ở cửa tây nhé.'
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
          'ラーメンやの {前|まえ}'
        ],
        answer: 1
      },
      {
        id: 'phone-call-3',
        prompt: '{山|やま}{下|した}さんは どうして {一|いち}{時|じ}は だめですか。',
        choices: [
          'えいがが {二|に}{時|じ}からだから',
          '{午|ご}{前|ぜん}に アルバイトが あるから',
          '{駅|えき}が こうじを して いるから',
          '{田|た}{中|なか}さんが いそがしいから'
        ],
        answer: 1
      },
      {
        id: 'phone-call-4',
        prompt: 'きっぷは だれが {買|か}いますか。',
        choices: [
          '{田|た}{中|なか}さんが {買|か}います。',
          '{山|やま}{下|した}さんが {買|か}います。',
          'ふたりで えいがかんで {買|か}います。',
          'まだ きめて いません。'
        ],
        answer: 0
      },
      {
        id: 'phone-call-5',
        prompt: 'ふたりは えいがの あとで {何|なに}を しますか。',
        choices: [
          'べつの えいがを {見|み}ます。',
          'うちで ばんごはんを {作|つく}ります。',
          'ラーメンやで ばんごはんを {食|た}べます。',
          'アルバイトに {行|い}きます。'
        ],
        answer: 2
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
        ja: '{二|ふた}つ{目|め}の かどには {花|はな}やが ありますから、すぐ わかりますよ。',
        translation: {
          en: 'There is a flower shop on the second corner, so you will spot it at once.',
          vi: 'Ở góc phố thứ hai có một tiệm hoa nên cháu sẽ nhận ra ngay.'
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
        ja: 'ゆうびんきょくは {何|なん}{時|じ}まで やって いますか。',
        translation: {
          en: 'Until what time is the post office open?',
          vi: 'Bưu điện mở cửa đến mấy giờ ạ?'
        }
      },
      {
        speakerId: 'grandpa',
        ja: '{五|ご}{時|じ}までですよ。{今|いま} {四|よ}{時|じ}{半|はん}ですから、いそいだ ほうが いいですね。',
        translation: {
          en: 'Until five. It is half past four now, so you had better hurry.',
          vi: 'Đến 5 giờ đấy. Bây giờ là 4 giờ rưỡi rồi nên cháu đi nhanh lên thì hơn.'
        }
      },
      {
        speakerId: 'john',
        ja: 'あ、それから、この {近|ちか}くに ぎんこうも ありますか。',
        translation: {
          en: 'Oh, and is there a bank near here too?',
          vi: 'À, còn nữa, gần đây có ngân hàng không ạ?'
        }
      },
      {
        speakerId: 'grandpa',
        ja: 'ぎんこうは {駅|えき}の {前|まえ}に ありますが、{三|さん}{時|じ}までですから、きょうは もう しまって いますよ。',
        translation: {
          en: 'There is a bank in front of the station, but it is open until three, so it is already closed today.',
          vi: 'Ngân hàng ở trước nhà ga, nhưng chỉ mở đến 3 giờ nên hôm nay đóng cửa rồi.'
        }
      },
      {
        speakerId: 'john',
        ja: 'そうですか。じゃあ、ぎんこうは あした {行|い}きます。',
        translation: {
          en: 'I see. Then I will go to the bank tomorrow.',
          vi: 'Vậy ạ. Thế mai cháu sẽ đi ngân hàng.'
        }
      },
      {
        speakerId: 'john',
        ja: 'どうも ありがとうございました。',
        translation: { en: 'Thank you very much.', vi: 'Cháu cảm ơn ông nhiều ạ.' }
      },
      {
        speakerId: 'grandpa',
        ja: 'いいえ。{気|き}を つけて。',
        translation: { en: 'Not at all. Take care.', vi: 'Không có gì. Đi cẩn thận nhé.' }
      }
    ],
    questions: [
      {
        id: 'directions-1',
        prompt: 'ゆうびんきょくは どこに ありますか。',
        choices: [
          '{花|はな}やの となり',
          '{駅|えき}の {前|まえ}',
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
      },
      {
        id: 'directions-4',
        prompt: 'ゆうびんきょくは {何|なん}{時|じ}まで やって いますか。',
        choices: [
          '{三|さん}{時|じ}',
          '{四|よ}{時|じ}',
          '{四|よ}{時|じ}{半|はん}',
          '{五|ご}{時|じ}'
        ],
        answer: 3
      },
      {
        id: 'directions-5',
        prompt: 'ジョンさんは いつ ぎんこうへ {行|い}きますか。',
        choices: [
          'きょう、ゆうびんきょくの あとで',
          'きょう、{三|さん}{時|じ}までに',
          'あした',
          'きょう、{五|ご}{時|じ}までに'
        ],
        answer: 2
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
        speakerId: 'kim',
        ja: 'すみません、{日|にち}{曜|よう}{日|び}の {午|ご}{前|ぜん}は テニスの れんしゅうが あります。{十|じゅう}{二|に}{時|じ}でも いいですか。',
        translation: {
          en: 'Sorry, I have tennis practice on Sunday morning. Is twelve all right?',
          vi: 'Xin lỗi, sáng Chủ nhật tôi phải tập tennis. 12 giờ có được không?'
        }
      },
      {
        speakerId: 'sato',
        ja: 'いいですよ。じゃあ、{十|じゅう}{二|に}{時|じ}に しましょう。',
        translation: {
          en: "That's fine. Let's make it twelve, then.",
          vi: 'Được thôi. Vậy mình gặp lúc 12 giờ nhé.'
        }
      },
      {
        speakerId: 'miller',
        ja: 'こうえんまで どうやって {行|い}きますか。',
        translation: {
          en: 'How do we get to the park?',
          vi: 'Đến công viên thì đi bằng gì?'
        }
      },
      {
        speakerId: 'sato',
        ja: '{駅|えき}から バスで {十|じゅっ}{分|ぷん}ぐらいです。',
        translation: {
          en: 'It is about ten minutes by bus from the station.',
          vi: 'Từ nhà ga đi xe buýt khoảng 10 phút.'
        }
      },
      {
        speakerId: 'kim',
        ja: 'ぼくは じてんしゃで {行|い}きます。',
        translation: { en: 'I will go by bicycle.', vi: 'Tôi sẽ đi xe đạp.' }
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
      },
      {
        speakerId: 'miller',
        ja: 'キムさんの うちは どこですか。',
        translation: { en: 'Where is your place, Kim?', vi: 'Nhà Kim ở đâu vậy?' }
      },
      {
        speakerId: 'kim',
        ja: '{駅|えき}の すぐ {近|ちか}くです。{雨|あめ}の ときは、{十|じゅう}{二|に}{時|じ}に {駅|えき}で {会|あ}いましょう。',
        translation: {
          en: "It is right by the station. If it rains, let's meet at the station at twelve.",
          vi: 'Ngay gần nhà ga thôi. Nếu mưa thì 12 giờ mình gặp nhau ở nhà ga nhé.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'わかりました。じゃあ、{土|ど}{曜|よう}{日|び}の よる、みんなに メールしますね。',
        translation: {
          en: 'Got it. Then I will email everyone on Saturday evening.',
          vi: 'Hiểu rồi. Vậy tối thứ Bảy tôi sẽ nhắn email cho mọi người nhé.'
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
        prompt: 'みんなは {何|なん}{時|じ}に {会|あ}いますか。',
        choices: [
          '{十|じゅう}{時|じ}',
          '{十|じゅう}{一|いち}{時|じ}',
          '{十|じゅう}{二|に}{時|じ}',
          '{一|いち}{時|じ}'
        ],
        answer: 2
      },
      {
        id: 'weekend-plans-4',
        prompt: 'キムさんは どうして {十|じゅう}{一|いち}{時|じ}は だめですか。',
        choices: [
          'アルバイトが あるから',
          'テニスの れんしゅうが あるから',
          'うちが {遠|とお}いから',
          'のみものを {買|か}うから'
        ],
        answer: 1
      },
      {
        id: 'weekend-plans-5',
        prompt: '{雨|あめ}の ときは どこへ {行|い}きますか。',
        choices: ['{佐|さ}{藤|とう}さんの うち', 'えいがかん', 'キムさんの うち', 'こうえん'],
        answer: 2
      }
    ]
  }
];
