import type { Bilingual } from '@/i18n/bilingual.ts';
import type { ListeningExercise } from '@/types/listening.ts';

/** More N5 listening exercises (see `n5.ts`): everyday conversations, written by hand the same way. */
export const N5_LISTENING_DAILY: ListeningExercise<Bilingual>[] = [
  {
    id: 'new-neighbor',
    kind: 'dialogue',
    afterLesson: 23,
    title: {
      vi: 'Người hàng xóm mới',
      en: 'The new neighbor'
    },
    intro: {
      vi: 'Nguyen vừa chuyển đến nên sang chào người hàng xóm Sato.',
      en: 'Nguyen has just moved in and goes to greet the neighbor, Sato.'
    },
    speakers: [
      {
        id: 'nguyen',
        name: 'グエン',
        gender: 'male',
        voice: 12
      },
      {
        id: 'sato',
        name: '{佐|さ}{藤|とう}',
        gender: 'female',
        voice: 109
      }
    ],
    lines: [
      {
        speakerId: 'nguyen',
        ja: 'はじめまして。きのう となりの へやに {来|き}ました。グエンです。',
        translation: {
          vi: 'Chào bác ạ. Cháu là Nguyen, hôm qua cháu mới chuyển đến phòng bên cạnh.',
          en: 'Nice to meet you. I am Nguyen, I moved into the room next door yesterday.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'あら、はじめまして。{佐|さ}{藤|とう}です。どうぞ よろしく。',
        translation: {
          vi: 'Ồ, chào cháu. Bác là Sato. Rất vui được làm quen.',
          en: 'Oh, nice to meet you. I am Sato. Pleased to meet you.'
        }
      },
      {
        speakerId: 'nguyen',
        ja: 'これ、{国|くに}の コーヒーです。どうぞ。',
        translation: {
          vi: 'Đây là cà phê của nước cháu. Cháu biếu bác ạ.',
          en: 'This is coffee from my country. Please have it.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'まあ、ありがとうございます！コーヒーは {大|だい}{好|す}きですよ。お{国|くに}は どちらですか。',
        translation: {
          vi: 'Ôi, cảm ơn cháu! Bác thích cà phê lắm. Cháu là người nước nào?',
          en: 'Oh, thank you! I love coffee. Which country are you from?'
        }
      },
      {
        speakerId: 'nguyen',
        ja: 'ベトナムです。{日|に}{本|ほん}へは {半|はん}{年|とし}まえに {来|き}ました。',
        translation: {
          vi: 'Cháu là người Việt Nam. Cháu đến Nhật được nửa năm rồi ạ.',
          en: 'Vietnam. I came to Japan half a year ago.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'そうですか。{日|に}{本|ほん}{語|ご}が じょうずですね。{学|がく}{生|せい}さんですか。',
        translation: {
          vi: 'Vậy à. Cháu giỏi tiếng Nhật nhỉ. Cháu là sinh viên à?',
          en: 'I see. Your Japanese is good. Are you a student?'
        }
      },
      {
        speakerId: 'nguyen',
        ja: 'いいえ、{会|かい}{社|しゃ}いんです。{駅|えき}の {近|ちか}くの {会|かい}{社|しゃ}で はたらいて います。',
        translation: {
          vi: 'Không ạ, cháu là nhân viên công ty. Cháu làm ở một công ty gần nhà ga.',
          en: 'No, I am a company employee. I work at a company near the station.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'そうですか。この アパートは ふるいですが、しずかで いいですよ。',
        translation: {
          vi: 'Vậy à. Khu nhà này cũ nhưng yên tĩnh, ở thích lắm.',
          en: 'I see. This apartment building is old, but it is nice and quiet.'
        }
      },
      {
        speakerId: 'nguyen',
        ja: 'よかったです。あの、この {近|ちか}くに {安|やす}い スーパーは ありますか。',
        translation: {
          vi: 'May quá ạ. Bác ơi, gần đây có siêu thị nào rẻ không ạ?',
          en: 'That is good. Um, is there a cheap supermarket near here?'
        }
      },
      {
        speakerId: 'sato',
        ja: 'ありますよ。こうえんの {後|うし}ろに {小|ちい}さい スーパーが あります。よる {十|じゅう}{時|じ}まで あいて います。',
        translation: {
          vi: 'Có chứ. Phía sau công viên có một siêu thị nhỏ. Mở cửa đến 10 giờ tối.',
          en: 'Yes. There is a small supermarket behind the park. It is open until ten at night.'
        }
      },
      {
        speakerId: 'nguyen',
        ja: '{十|じゅう}{時|じ}まで！それは べんりですね。',
        translation: {
          vi: 'Đến tận 10 giờ ạ! Tiện quá.',
          en: 'Until ten! That is handy.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'でも、{水|すい}{曜|よう}{日|び}は {休|やす}みですから、{気|き}を つけて くださいね。',
        translation: {
          vi: 'Nhưng thứ tư họ nghỉ nên cháu nhớ nhé.',
          en: 'But they are closed on Wednesdays, so keep that in mind.'
        }
      },
      {
        speakerId: 'nguyen',
        ja: 'わかりました。いろいろ ありがとうございます。',
        translation: {
          vi: 'Vâng ạ. Cháu cảm ơn bác nhiều.',
          en: 'I understand. Thank you for everything.'
        }
      },
      {
        speakerId: 'sato',
        ja: 'こまった ときは、いつでも {言|い}って くださいね。',
        translation: {
          vi: 'Khi nào gặp khó khăn thì cứ nói với bác nhé.',
          en: 'If you have any trouble, just tell me any time.'
        }
      }
    ],
    questions: [
      {
        id: 'new-neighbor-1',
        prompt: 'グエンさんは {佐|さ}{藤|とう}さんに {何|なに}を あげましたか。',
        choices: ['お{茶|ちゃ}', 'コーヒー', 'くだもの', '{花|はな}'],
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
          '{駅|えき}の {近|ちか}くの スーパー',
          'こうえんの {近|ちか}くの {会|かい}{社|しゃ}',
          'アパートの {近|ちか}くの スーパー'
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
        prompt: 'グエンさんは いつ スーパーで {買|か}い{物|もの}が できますか。',
        choices: [
          '{水|すい}{曜|よう}{日|び}の よる {八|はち}{時|じ}',
          '{火|か}{曜|よう}{日|び}の よる {九|く}{時|じ}',
          '{木|もく}{曜|よう}{日|び}の よる {十|じゅう}{一|いち}{時|じ}',
          '{水|すい}{曜|よう}{日|び}の よる {九|く}{時|じ}'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'garbage-day',
    kind: 'dialogue',
    afterLesson: 20,
    title: {
      vi: 'Ngày đổ rác',
      en: 'Garbage day'
    },
    intro: {
      vi: 'Lisa mang rác đi đổ thì gặp bác chủ nhà.',
      en: 'Lisa takes the garbage out and meets the landlord.'
    },
    speakers: [
      {
        id: 'lisa',
        name: 'リサ',
        gender: 'female',
        voice: 2
      },
      {
        id: 'owner',
        name: '{大|おお}やさん',
        gender: 'male',
        voice: 53
      }
    ],
    lines: [
      {
        speakerId: 'owner',
        ja: 'あ、リサさん、おはようございます。それは ごみですか。',
        translation: {
          vi: 'A, chào Lisa. Đó là rác hả cháu?',
          en: 'Oh, good morning, Lisa. Is that garbage?'
        }
      },
      {
        speakerId: 'lisa',
        ja: 'おはようございます。はい、びんと かんです。',
        translation: {
          vi: 'Cháu chào bác. Vâng, chai lọ và lon ạ.',
          en: 'Good morning. Yes, bottles and cans.'
        }
      },
      {
        speakerId: 'owner',
        ja: 'すみません、きょうは びんと かんの {日|ひ}じゃ ありませんよ。',
        translation: {
          vi: 'Cháu ơi, hôm nay không phải ngày đổ chai lọ và lon đâu.',
          en: 'I am sorry, but today is not the day for bottles and cans.'
        }
      },
      {
        speakerId: 'lisa',
        ja: 'えっ、ちがいますか。きょうは {火|か}{曜|よう}{日|び}ですよね。',
        translation: {
          vi: 'Ơ, không phải ạ? Hôm nay là thứ ba mà bác nhỉ?',
          en: "Oh, is that wrong? Today is Tuesday, isn't it?"
        }
      },
      {
        speakerId: 'owner',
        ja: 'ええ。{火|か}{曜|よう}{日|び}と {金|きん}{曜|よう}{日|び}は、もえる ごみの {日|ひ}です。びんと かんは {木|もく}{曜|よう}{日|び}です。',
        translation: {
          vi: 'Ừ. Thứ ba và thứ sáu là ngày đổ rác cháy được. Chai lọ và lon là thứ năm.',
          en: 'Yes. Tuesday and Friday are the days for burnable garbage. Bottles and cans are on Thursday.'
        }
      },
      {
        speakerId: 'lisa',
        ja: 'もえる ごみは、どんな ごみですか。',
        translation: {
          vi: 'Rác cháy được là loại rác nào ạ?',
          en: 'What kind of garbage is burnable garbage?'
        }
      },
      {
        speakerId: 'owner',
        ja: '{食|た}べ{物|もの}や かみの ごみですよ。',
        translation: {
          vi: 'Là thức ăn này, giấy này cháu ạ.',
          en: 'Things like food and paper.'
        }
      },
      {
        speakerId: 'lisa',
        ja: 'ああ、わかりました。じゃあ、びんと かんは へやに もって {帰|かえ}ります。',
        translation: {
          vi: 'À, cháu hiểu rồi. Vậy cháu mang chai lọ và lon về phòng ạ.',
          en: 'Ah, I see. Then I will take the bottles and cans back to my room.'
        }
      },
      {
        speakerId: 'owner',
        ja: 'お{願|ねが}いします。それから、ごみは {朝|あさ} {八|はち}{時|じ}までに {出|だ}して くださいね。',
        translation: {
          vi: 'Nhờ cháu nhé. Với lại, cháu nhớ đổ rác trước 8 giờ sáng nhé.',
          en: 'Please do. Also, put the garbage out by eight in the morning.'
        }
      },
      {
        speakerId: 'lisa',
        ja: '{八|はち}{時|じ}までですね。まえの {日|ひ}の よるに {出|だ}しても いいですか。',
        translation: {
          vi: 'Trước 8 giờ ạ. Cháu đổ từ tối hôm trước được không ạ?',
          en: 'By eight, right? May I put it out the night before?'
        }
      },
      {
        speakerId: 'owner',
        ja: 'いいえ、よるは だめです。ねこが {来|き}ますから。',
        translation: {
          vi: 'Không, buổi tối thì không được. Mèo hay đến lắm.',
          en: 'No, not at night. Cats come around.'
        }
      },
      {
        speakerId: 'lisa',
        ja: 'ねこですか！わかりました。{朝|あさ} {出|だ}します。',
        translation: {
          vi: 'Mèo ạ! Cháu hiểu rồi. Cháu sẽ đổ vào buổi sáng.',
          en: 'Cats! I understand. I will put it out in the morning.'
        }
      },
      {
        speakerId: 'owner',
        ja: 'あとで ごみの カレンダーを あげますね。{英|えい}{語|ご}のも ありますよ。',
        translation: {
          vi: 'Lát nữa bác đưa cháu lịch đổ rác nhé. Có cả bản tiếng Anh đấy.',
          en: 'I will give you a garbage calendar later. There is an English one too.'
        }
      },
      {
        speakerId: 'lisa',
        ja: 'わあ、うれしいです。ありがとうございます！',
        translation: {
          vi: 'Ôi, vui quá. Cháu cảm ơn bác!',
          en: 'Oh, I am so glad. Thank you!'
        }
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
          '{朝|あさ} {八|はち}{時|じ}までに',
          '{朝|あさ} {八|はち}{時|じ}から',
          '{朝|あさ} {七|しち}{時|じ}までに'
        ],
        answer: 1
      },
      {
        id: 'garbage-day-4',
        prompt: 'どうして よるに ごみを {出|だ}しては いけませんか。',
        choices: [
          'くらいから',
          '{大|おお}やさんが {来|く}るから',
          'びんと かんの {日|ひ}じゃ ないから',
          'ねこが {来|く}るから'
        ],
        answer: 3
      },
      {
        id: 'garbage-day-5',
        prompt: '{大|おお}やさんは あとで {何|なに}を あげますか。',
        choices: [
          'ねこの しゃしん',
          'カレンダー',
          '{英|えい}{語|ご}の {本|ほん}',
          '{食|た}べ{物|もの}'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'greengrocer',
    kind: 'dialogue',
    afterLesson: 19,
    title: {
      vi: 'Ở cửa hàng rau',
      en: "At the greengrocer's"
    },
    intro: {
      vi: 'Ono đi mua đồ nấu bữa tối ở cửa hàng rau.',
      en: "Ono shops for tonight's dinner at the greengrocer's."
    },
    speakers: [
      {
        id: 'ono',
        name: '{小|お}の',
        gender: 'female',
        voice: 107
      },
      {
        id: 'clerk',
        name: '{店|みせ}の {人|ひと}',
        gender: 'male',
        voice: 51
      }
    ],
    lines: [
      {
        speakerId: 'clerk',
        ja: 'いらっしゃい！きょうは トマトが {安|やす}いですよ！',
        translation: {
          vi: 'Mời chị vào! Hôm nay cà chua rẻ lắm!',
          en: 'Welcome! Tomatoes are cheap today!'
        }
      },
      {
        speakerId: 'ono',
        ja: 'わあ、{赤|あか}くて きれいですね。いくらですか。',
        translation: {
          vi: 'Ôi, đỏ đẹp quá. Bao nhiêu tiền vậy anh?',
          en: 'Oh, they are nice and red. How much are they?'
        }
      },
      {
        speakerId: 'clerk',
        ja: '{六|むっ}つで {三|さん}{百|びゃく}{円|えん}です。きのうは {四|よん}{百|ひゃく}{円|えん}でしたよ。',
        translation: {
          vi: '6 quả 300 yên. Hôm qua là 400 yên đấy.',
          en: 'Six for 300 yen. Yesterday they were 400 yen.'
        }
      },
      {
        speakerId: 'ono',
        ja: 'じゃあ、トマトを ください。それから、じゃがいもは ありますか。',
        translation: {
          vi: 'Vậy bán cho tôi cà chua nhé. Còn khoai tây có không anh?',
          en: 'Then tomatoes, please. And do you have potatoes?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'ごめんなさい、じゃがいもは もう ありません。{朝|あさ}、ぜんぶ なくなりました。',
        translation: {
          vi: 'Xin lỗi chị, khoai tây hết mất rồi. Hết sạch từ sáng nay.',
          en: "I'm sorry, there are no potatoes left. They all sold out this morning."
        }
      },
      {
        speakerId: 'ono',
        ja: 'そうですか。こまりました。こんばん、カレーを {作|つく}りたいんですが……。',
        translation: {
          vi: 'Vậy à. Gay quá. Tối nay tôi muốn nấu cà ri...',
          en: 'I see. That is a problem. I want to make curry tonight...'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'カレーですか。じゃあ、かぼちゃは どうですか。かぼちゃの カレーも おいしいですよ。',
        translation: {
          vi: 'Cà ri à. Vậy bí đỏ thì sao? Cà ri bí đỏ cũng ngon lắm.',
          en: 'Curry? Then how about a pumpkin? Pumpkin curry is good too.'
        }
      },
      {
        speakerId: 'ono',
        ja: 'かぼちゃの カレー？{食|た}べた ことが ありません。',
        translation: {
          vi: 'Cà ri bí đỏ? Tôi chưa ăn bao giờ.',
          en: 'Pumpkin curry? I have never had it.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'あまくて、{子|こ}どもも {大|だい}{好|す}きですよ。',
        translation: {
          vi: 'Vị ngọt, trẻ con cũng thích lắm.',
          en: 'It is sweet, and children love it too.'
        }
      },
      {
        speakerId: 'ono',
        ja: 'じゃあ、かぼちゃを {買|か}います。{小|ちい}さいのを {一|ひと}つ ください。',
        translation: {
          vi: 'Vậy tôi mua bí đỏ. Bán cho tôi một quả nhỏ.',
          en: 'Then I will buy a pumpkin. One small one, please.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'はい、かぼちゃは {二|に}{百|ひゃく}{円|えん}です。ぜんぶで {五|ご}{百|ひゃく}{円|えん}ですね。',
        translation: {
          vi: 'Vâng, bí đỏ 200 yên. Tất cả là 500 yên.',
          en: 'Right, the pumpkin is 200 yen. That is 500 yen in all.'
        }
      },
      {
        speakerId: 'ono',
        ja: 'はい、{千|せん}{円|えん}で お{願|ねが}いします。',
        translation: {
          vi: 'Vâng, tôi gửi 1.000 yên.',
          en: 'Here, 1,000 yen.'
        }
      },
      {
        speakerId: 'clerk',
        ja: '{五|ご}{百|ひゃく}{円|えん}の おつりです。あ、これ、バナナも {一|いっ}{本|ぽん} どうぞ！',
        translation: {
          vi: 'Trả lại chị 500 yên. À, tặng chị thêm một quả chuối này!',
          en: '500 yen is your change. Oh, and please take a banana too!'
        }
      },
      {
        speakerId: 'ono',
        ja: 'えっ、いいんですか。ありがとうございます！',
        translation: {
          vi: 'Ơ, được ạ? Cảm ơn anh!',
          en: 'Oh, really? Thank you!'
        }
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
        prompt: '{店|みせ}に {何|なに}が ありませんでしたか。',
        choices: ['トマト', 'じゃがいも', 'かぼちゃ', 'バナナ'],
        answer: 1
      },
      {
        id: 'greengrocer-3',
        prompt: '{小|お}のさんは こんばん {何|なに}を {作|つく}りますか。',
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
    afterLesson: 22,
    title: {
      vi: 'Buổi sáng vội vàng',
      en: 'A busy morning'
    },
    intro: {
      vi: 'Takeru ngủ quên, mẹ phải gọi dậy.',
      en: 'Takeru oversleeps, and his mother has to wake him.'
    },
    speakers: [
      {
        id: 'mother',
        name: 'お{母|かあ}さん',
        gender: 'female',
        voice: 14
      },
      {
        id: 'takeru',
        name: 'たける',
        gender: 'male',
        voice: 12
      }
    ],
    lines: [
      {
        speakerId: 'mother',
        ja: 'たける、もう {七|しち}{時|じ}{半|はん}ですよ！おきて ください！',
        translation: {
          vi: 'Takeru, 7 giờ rưỡi rồi đấy! Dậy đi con!',
          en: 'Takeru, it is already half past seven! Get up!'
        }
      },
      {
        speakerId: 'takeru',
        ja: 'うーん……。お{母|かあ}さん、あと {五|ご}{分|ふん}……。',
        translation: {
          vi: 'Ưm... Mẹ ơi, 5 phút nữa thôi...',
          en: 'Mmm... Mom, five more minutes...'
        }
      },
      {
        speakerId: 'mother',
        ja: 'だめです！きょうは サッカーの しあいですよ。',
        translation: {
          vi: 'Không được! Hôm nay có trận bóng đá đấy.',
          en: 'No! Today is the soccer match.'
        }
      },
      {
        speakerId: 'takeru',
        ja: 'あっ、そうだ！しあいだ！{八|はち}{時|じ}の バスに のります！',
        translation: {
          vi: 'A, đúng rồi! Trận đấu! Con đi chuyến xe buýt 8 giờ!',
          en: "Oh, right! The match! I am taking the eight o'clock bus!"
        }
      },
      {
        speakerId: 'mother',
        ja: 'はやく かおを あらって、{朝|あさ}ごはんを {食|た}べて ください。',
        translation: {
          vi: 'Mau rửa mặt rồi ăn sáng đi con.',
          en: 'Quick, wash your face and eat breakfast.'
        }
      },
      {
        speakerId: 'takeru',
        ja: '{朝|あさ}ごはんは いらない！{時|じ}{間|かん}が ないよ。',
        translation: {
          vi: 'Con không ăn sáng đâu! Không có thời gian.',
          en: "I don't need breakfast! There is no time."
        }
      },
      {
        speakerId: 'mother',
        ja: '{何|なに}も {食|た}べないで、サッカーを しますか。パンを もって {行|い}って ください。',
        translation: {
          vi: 'Không ăn gì mà đi đá bóng à? Cầm bánh mì theo đi.',
          en: 'You are going to play soccer without eating? Take some bread with you.'
        }
      },
      {
        speakerId: 'takeru',
        ja: 'じゃあ、バスの {中|なか}で {食|た}べる。お{母|かあ}さん、ぼくの くつは どこ？',
        translation: {
          vi: 'Vậy con ăn trên xe buýt. Mẹ ơi, giày của con đâu?',
          en: 'Then I will eat it on the bus. Mom, where are my shoes?'
        }
      },
      {
        speakerId: 'mother',
        ja: 'げんかんに ありますよ。きのう、お{父|とう}さんが あらいました。',
        translation: {
          vi: 'Ở cửa ra vào ấy. Hôm qua bố giặt cho con rồi.',
          en: 'They are at the front door. Your father washed them yesterday.'
        }
      },
      {
        speakerId: 'takeru',
        ja: 'えっ、お{父|とう}さんが？わあ、きれい！',
        translation: {
          vi: 'Ơ, bố giặt ạ? Oa, sạch quá!',
          en: 'What, Dad did? Wow, they are clean!'
        }
      },
      {
        speakerId: 'mother',
        ja: 'しあいは {何|なん}{時|じ}に おわりますか。',
        translation: {
          vi: 'Trận đấu mấy giờ xong hả con?',
          en: 'What time does the match finish?'
        }
      },
      {
        speakerId: 'takeru',
        ja: '{十|じゅう}{二|に}{時|じ}。{昼|ひる}ごはんは {友|とも}だちと ハンバーガーを {食|た}べる！',
        translation: {
          vi: '12 giờ ạ. Bữa trưa con ăn hamburger với bạn!',
          en: 'At twelve. For lunch I am having hamburgers with my friends!'
        }
      },
      {
        speakerId: 'mother',
        ja: 'わかりました。{五|ご}{時|じ}までに {帰|かえ}って くださいね。',
        translation: {
          vi: 'Được rồi. Con về trước 5 giờ nhé.',
          en: 'All right. Be home by five.'
        }
      },
      {
        speakerId: 'takeru',
        ja: 'はーい！いってきます！',
        translation: {
          vi: 'Vâng ạ! Con đi đây!',
          en: 'Okay! Bye!'
        }
      }
    ],
    questions: [
      {
        id: 'busy-morning-1',
        prompt: 'たけるくんは きょう {何|なに}を しますか。',
        choices: [
          'サッカーの れんしゅう',
          'サッカーの しあい',
          'やきゅうの れんしゅう',
          'やきゅうの しあい'
        ],
        answer: 1
      },
      {
        id: 'busy-morning-2',
        prompt: 'たけるくんは どこで {朝|あさ}ごはんを {食|た}べますか。',
        choices: ['うち', '{学|がっ}{校|こう}', 'バスの のりば', 'バスの {中|なか}'],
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
    id: 'bicycle-rental',
    kind: 'dialogue',
    afterLesson: 25,
    title: {
      vi: 'Thuê xe đạp',
      en: 'Renting a bicycle'
    },
    intro: {
      vi: 'Julia đến cửa hàng cho thuê xe đạp trước nhà ga để đi thăm thị trấn.',
      en: 'Julia goes to the bicycle rental shop in front of the station before looking around town.'
    },
    speakers: [
      {
        id: 'julia',
        name: 'ジュリア',
        gender: 'female',
        voice: 46
      },
      {
        id: 'clerk',
        name: '{店|みせ}の {人|ひと}',
        gender: 'male',
        voice: 13
      }
    ],
    lines: [
      {
        speakerId: 'julia',
        ja: 'すみません。{自|じ}{転|てん}{車|しゃ}を {借|か}りたいです。いくらですか。',
        translation: {
          vi: 'Xin lỗi, tôi muốn thuê xe đạp. Giá bao nhiêu vậy anh?',
          en: 'Excuse me, I would like to rent a bicycle. How much is it?'
        }
      },
      {
        speakerId: 'clerk',
        ja: '{一|いち}{時|じ}{間|かん} {三|さん}{百|びゃく}{円|えん}、{三|さん}{時|じ}{間|かん}まで {六|ろっ}{百|ぴゃく}{円|えん}、{一|いち}{日|にち} {千|せん}{円|えん}です。どこへ {行|い}きますか。',
        translation: {
          vi: 'Một tiếng 300 yên, tối đa 3 tiếng là 600 yên, cả ngày 1.000 yên. Chị định đi đâu ạ?',
          en: 'It is 300 yen for an hour, 600 yen for up to three hours, and 1,000 yen for the day. Where are you going?'
        }
      },
      {
        speakerId: 'julia',
        ja: 'おしろと こうえんへ {行|い}きたいです。とおいですか。',
        translation: {
          vi: 'Tôi muốn đi lâu đài và công viên. Có xa không anh?',
          en: 'I want to go to the castle and the park. Are they far?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'おしろは {近|ちか}いですよ。ここから {自|じ}{転|てん}{車|しゃ}で {十|じゅっ}{分|ぷん}です。こうえんは おしろから {二|に}{十|じゅっ}{分|ぷん}、ここから {三|さん}{十|じゅっ}{分|ぷん}ぐらい かかります。{歩|ある}いたら、{一|いち}{時|じ}{間|かん}ですね。',
        translation: {
          vi: 'Lâu đài thì gần. Từ đây đi xe đạp 10 phút. Công viên thì từ lâu đài đi thêm 20 phút, từ đây mất khoảng 30 phút. Đi bộ thì mất một tiếng đấy.',
          en: 'The castle is close: ten minutes by bicycle from here. The park is twenty minutes from the castle, about thirty minutes from here. On foot it would take an hour.'
        }
      },
      {
        speakerId: 'julia',
        ja: 'じゃあ、{一|いち}{日|にち} {借|か}ります。{小|ちい}さい {自|じ}{転|てん}{車|しゃ}は ありますか。わたしは せが ひくいですから。',
        translation: {
          vi: 'Vậy tôi thuê cả ngày. Có xe đạp nhỏ không anh? Vì tôi thấp người.',
          en: 'Then I will rent one for the day. Do you have a small bicycle? I am short.'
        }
      },
      {
        speakerId: 'clerk',
        ja: '{小|ちい}さいのは {赤|あか}いのと {青|あお}いのが あります。どちらが いいですか。',
        translation: {
          vi: 'Xe nhỏ có chiếc đỏ và chiếc xanh. Chị chọn chiếc nào ạ?',
          en: 'The small ones come in red and blue. Which would you like?'
        }
      },
      {
        speakerId: 'julia',
        ja: '{青|あお}いのを お{願|ねが}いします。……あ、ちょっと {待|ま}って ください。こうえんまで {三|さん}{十|じゅっ}{分|ぷん}ですね。{小|ちい}さい {自|じ}{転|てん}{車|しゃ}で {三|さん}{十|じゅっ}{分|ぷん}は たいへんですか。',
        translation: {
          vi: 'Cho tôi chiếc xanh. ... À, khoan đã. Đến công viên mất 30 phút nhỉ. Đi xe nhỏ 30 phút có vất vả không anh?',
          en: 'The blue one, please. ... Oh, wait a moment. The park is thirty minutes away, right? Is thirty minutes hard on a small bicycle?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'そうですね。とおい ところへ {行|い}く {時|とき}は、{大|おお}きい ほうが はやくて、つかれませんよ。',
        translation: {
          vi: 'Vâng, đúng thế ạ. Đi xa thì xe lớn nhanh hơn và đỡ mệt hơn.',
          en: 'Well, yes. When you go somewhere far, a big one is faster and less tiring.'
        }
      },
      {
        speakerId: 'julia',
        ja: 'じゃあ、{大|おお}きいのを {借|か}ります。{大|おお}きいのも {青|あお}いのが ありますか。',
        translation: {
          vi: 'Vậy tôi thuê xe lớn. Xe lớn có chiếc xanh không anh?',
          en: 'Then I will take a big one. Do the big ones come in blue too?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'すみません。{大|おお}きい {青|あお}いのは、{今|いま} ほかの {人|ひと}が {使|つか}って います。{大|おお}きいのは {白|しろ}いのと {黒|くろ}いのだけです。',
        translation: {
          vi: 'Xin lỗi chị. Chiếc xanh cỡ lớn đang có người khác thuê. Xe lớn chỉ còn chiếc trắng và chiếc đen.',
          en: 'I am sorry, someone else is using the big blue one right now. For big ones there are only white and black.'
        }
      },
      {
        speakerId: 'julia',
        ja: 'きょうは あついですから、{黒|くろ}いのは ちょっと……。{白|しろ}いのを お{願|ねが}いします。',
        translation: {
          vi: 'Hôm nay nóng nên chiếc đen thì hơi... Cho tôi chiếc trắng vậy.',
          en: 'It is hot today, so black is not ideal... The white one, please.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'はい、{大|おお}きい {白|しろ}いのですね。かぎは これです。なくしたら {二|に}{千|せん}{円|えん}ですから、{気|き}を つけて ください。',
        translation: {
          vi: 'Vâng, chiếc trắng cỡ lớn. Chìa khóa đây ạ. Làm mất thì phải đền 2.000 yên, chị cẩn thận nhé.',
          en: 'Right, the big white one. Here is the key. If you lose it, there is a 2,000 yen charge, so please be careful.'
        }
      },
      {
        speakerId: 'julia',
        ja: 'はい。{何|なん}{時|じ}までに かえしますか。',
        translation: {
          vi: 'Vâng. Tôi phải trả xe trước mấy giờ ạ?',
          en: 'Yes. What time do I need to return it by?'
        }
      },
      {
        speakerId: 'clerk',
        ja: '{五|ご}{時|じ}までです。{店|みせ}の {前|まえ}に {止|と}めて、かぎを わたしに ください。おそく なったら、{電|でん}{話|わ}して くださいね。',
        translation: {
          vi: 'Trước 5 giờ ạ. Chị dựng xe trước cửa hàng rồi đưa chìa khóa cho tôi. Nếu về muộn thì gọi điện cho tôi nhé.',
          en: 'By five. Park it in front of the shop and give me the key. If you are going to be late, please call.'
        }
      },
      {
        speakerId: 'julia',
        ja: 'わかりました。あのう、おしろの {前|まえ}に {自|じ}{転|てん}{車|しゃ}を {止|と}めても いいですか。',
        translation: {
          vi: 'Tôi hiểu rồi. À, tôi dựng xe trước lâu đài có được không?',
          en: 'Got it. Um, may I park the bicycle in front of the castle?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'おしろの {前|まえ}は だめです。おしろの うしろに ちゅうしゃじょうが ありますから、そこに {止|と}めて ください。こうえんの {中|なか}は どこに {止|と}めても いいですよ。',
        translation: {
          vi: 'Trước lâu đài thì không được. Phía sau lâu đài có bãi đỗ xe, chị dựng ở đó nhé. Còn trong công viên thì dựng đâu cũng được.',
          en: 'Not in front of the castle. There is a parking area behind the castle, so please leave it there. In the park you can park anywhere.'
        }
      }
    ],
    questions: [
      {
        id: 'bicycle-rental-1',
        prompt: 'ジュリアさんは どの {自|じ}{転|てん}{車|しゃ}を {借|か}りますか。',
        choices: [
          '{小|ちい}さい {赤|あか}い {自|じ}{転|てん}{車|しゃ}',
          '{小|ちい}さい {青|あお}い {自|じ}{転|てん}{車|しゃ}',
          '{大|おお}きい {青|あお}い {自|じ}{転|てん}{車|しゃ}',
          '{大|おお}きい {白|しろ}い {自|じ}{転|てん}{車|しゃ}'
        ],
        answer: 3
      },
      {
        id: 'bicycle-rental-2',
        prompt: 'ジュリアさんは いくら はらいますか。',
        choices: [
          '{三|さん}{百|びゃく}{円|えん}',
          '{六|ろっ}{百|ぴゃく}{円|えん}',
          '{千|せん}{円|えん}',
          '{二|に}{千|せん}{円|えん}'
        ],
        answer: 2
      },
      {
        id: 'bicycle-rental-3',
        prompt: '{店|みせ}から こうえんまで {自|じ}{転|てん}{車|しゃ}で どのくらい かかりますか。',
        choices: [
          '{十|じゅっ}{分|ぷん}',
          '{二|に}{十|じゅっ}{分|ぷん}',
          '{三|さん}{十|じゅっ}{分|ぷん}',
          '{一|いち}{時|じ}{間|かん}'
        ],
        answer: 2
      },
      {
        id: 'bicycle-rental-4',
        prompt:
          'ジュリアさんは {自|じ}{転|てん}{車|しゃ}を かえす {時|とき}、{何|なに}を しますか。',
        choices: [
          'かぎを {店|みせ}の {人|ひと}に かえします。',
          '{店|みせ}に {電|でん}{話|わ}します。',
          '{二|に}{千|せん}{円|えん} はらいます。',
          '{店|みせ}の うしろに {止|と}めます。'
        ],
        answer: 0
      },
      {
        id: 'bicycle-rental-5',
        prompt: 'おしろで、ジュリアさんは どこに {自|じ}{転|てん}{車|しゃ}を {止|と}めますか。',
        choices: [
          'おしろの {前|まえ}',
          '{店|みせ}の {前|まえ}',
          'おしろの うしろ',
          'こうえんの {中|なか}'
        ],
        answer: 2
      }
    ]
  },
  {
    id: 'post-office',
    kind: 'dialogue',
    afterLesson: 15,
    title: {
      vi: 'Ở bưu điện',
      en: 'At the post office'
    },
    intro: {
      vi: 'Ali đến bưu điện gửi một bưu kiện về Indonesia.',
      en: 'Ali is at the post office sending a parcel to Indonesia.'
    },
    speakers: [
      {
        id: 'ali',
        name: 'アリ',
        gender: 'male',
        voice: 11
      },
      {
        id: 'clerk',
        name: 'ゆうびんきょくの {人|ひと}',
        gender: 'female',
        voice: 54
      }
    ],
    lines: [
      {
        speakerId: 'clerk',
        ja: 'つぎの かた、どうぞ。',
        translation: {
          vi: 'Mời người tiếp theo ạ.',
          en: 'Next, please.'
        }
      },
      {
        speakerId: 'ali',
        ja: 'この にもつを インドネシアへ おくりたいです。',
        translation: {
          vi: 'Tôi muốn gửi bưu kiện này đi Indonesia.',
          en: 'I would like to send this parcel to Indonesia.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'はい。{中|なか}に {何|なに}が ありますか。',
        translation: {
          vi: 'Vâng. Bên trong có gì ạ?',
          en: 'Yes. What is inside?'
        }
      },
      {
        speakerId: 'ali',
        ja: 'ふくと お{茶|ちゃ}です。{母|はは}の たんじょうびの プレゼントです。',
        translation: {
          vi: 'Quần áo và trà. Quà sinh nhật cho mẹ tôi.',
          en: 'Clothes and tea. It is a birthday present for my mother.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'そうですか。ふなびんと こうくうびんと、どちらが いいですか。',
        translation: {
          vi: 'Vậy ạ. Anh muốn gửi đường biển hay đường hàng không?',
          en: 'I see. Which would you like, by ship or by plane?'
        }
      },
      {
        speakerId: 'ali',
        ja: 'ふなびんは どのくらい かかりますか。',
        translation: {
          vi: 'Đường biển thì mất bao lâu?',
          en: 'How long does it take by ship?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'ふなびんは {一|いっ}か{月|げつ}ぐらい、こうくうびんは {一|いっ}{週|しゅう}{間|かん}ぐらいです。',
        translation: {
          vi: 'Đường biển khoảng một tháng, đường hàng không khoảng một tuần.',
          en: 'About a month by ship, and about a week by plane.'
        }
      },
      {
        speakerId: 'ali',
        ja: '{母|はは}の たんじょうびは らいしゅうですから、こうくうびんで お{願|ねが}いします。',
        translation: {
          vi: 'Sinh nhật mẹ tôi là tuần sau nên cho tôi gửi đường hàng không.',
          en: "My mother's birthday is next week, so by plane, please."
        }
      },
      {
        speakerId: 'clerk',
        ja: 'わかりました。こうくうびんは {三|さん}{千|ぜん}{五|ご}{百|ひゃく}{円|えん}です。',
        translation: {
          vi: 'Vâng ạ. Đường hàng không là 3.500 yên.',
          en: 'All right. By plane it is 3,500 yen.'
        }
      },
      {
        speakerId: 'ali',
        ja: 'はい。あ、それから、きってを {五|ご}まい ください。',
        translation: {
          vi: 'Vâng. À, cho tôi thêm 5 con tem nữa.',
          en: 'Okay. Oh, and five stamps, please.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'きってですね。かわいい {花|はな}の きってが ありますよ。',
        translation: {
          vi: 'Tem ạ. Có loại tem hình hoa xinh lắm.',
          en: 'Stamps, right? We have pretty flower stamps.'
        }
      },
      {
        speakerId: 'ali',
        ja: 'わあ、いいですね。それを お{願|ねが}いします。',
        translation: {
          vi: 'Ồ, đẹp nhỉ. Cho tôi loại đó.',
          en: 'Oh, those are nice. Those, please.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'では、この かみに {名|な}{前|まえ}と じゅうしょを {書|か}いて ください。',
        translation: {
          vi: 'Vậy anh viết tên và địa chỉ vào tờ giấy này giúp nhé.',
          en: 'Then please write the name and address on this form.'
        }
      },
      {
        speakerId: 'ali',
        ja: 'はい。{英|えい}{語|ご}で {書|か}いても いいですか。',
        translation: {
          vi: 'Vâng. Tôi viết bằng tiếng Anh được không?',
          en: 'Yes. May I write in English?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'ええ、いいですよ。すてきな プレゼントですね！',
        translation: {
          vi: 'Vâng, được ạ. Món quà dễ thương quá!',
          en: 'Yes, that is fine. What a lovely present!'
        }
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
          'ふくと お{茶|ちゃ}',
          '{本|ほん}と お{茶|ちゃ}',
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
          'たんじょうびが らいしゅうだから'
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
    afterLesson: 21,
    title: {
      vi: 'Cùng nhau nấu ăn',
      en: 'Cooking together'
    },
    intro: {
      vi: 'Nana dạy Carlos làm okonomiyaki, món bánh xèo kiểu Nhật.',
      en: 'Nana teaches Carlos to make okonomiyaki, a savory Japanese pancake.'
    },
    speakers: [
      {
        id: 'nana',
        name: 'ナナ',
        gender: 'female',
        voice: 20
      },
      {
        id: 'carlos',
        name: 'カルロス',
        gender: 'male',
        voice: 52
      }
    ],
    lines: [
      {
        speakerId: 'carlos',
        ja: 'ナナさん、きょうは おこのみやきを おしえて ください！',
        translation: {
          vi: 'Nana ơi, hôm nay dạy tôi làm okonomiyaki nhé!',
          en: 'Nana, please teach me okonomiyaki today!'
        }
      },
      {
        speakerId: 'nana',
        ja: 'いいですよ。かんたんですから、いっしょに {作|つく}りましょう。',
        translation: {
          vi: 'Được chứ. Dễ lắm, mình cùng làm nhé.',
          en: "Sure. It is easy, so let's make it together."
        }
      },
      {
        speakerId: 'carlos',
        ja: 'まず {何|なに}を しますか。',
        translation: {
          vi: 'Đầu tiên mình làm gì?',
          en: 'What do we do first?'
        }
      },
      {
        speakerId: 'nana',
        ja: 'まず {手|て}を あらいましょう。それから、キャベツを きります。',
        translation: {
          vi: 'Đầu tiên mình rửa tay đã. Sau đó cắt bắp cải.',
          en: "First, let's wash our hands. Then we cut the cabbage."
        }
      },
      {
        speakerId: 'carlos',
        ja: 'はい。……このぐらいで いいですか。',
        translation: {
          vi: 'Vâng. ... Cỡ này được chưa?',
          en: 'Okay. ... Is this about right?'
        }
      },
      {
        speakerId: 'nana',
        ja: 'もう すこし {小|ちい}さく お{願|ねが}いします。……わあ、はやい！じょうずですね！',
        translation: {
          vi: 'Nhỏ hơn một chút nữa nhé. ... Oa, nhanh quá! Anh khéo tay thật!',
          en: 'A little smaller, please. ... Wow, so fast! You are good!'
        }
      },
      {
        speakerId: 'carlos',
        ja: '{国|くに}では レストランで はたらいて いましたから。',
        translation: {
          vi: 'Hồi ở nước tôi, tôi làm ở nhà hàng mà.',
          en: 'I used to work at a restaurant in my country.'
        }
      },
      {
        speakerId: 'nana',
        ja: 'えっ、ほんとうですか！しりませんでした。',
        translation: {
          vi: 'Ơ, thật à! Tôi không biết đấy.',
          en: "What, really? I didn't know."
        }
      },
      {
        speakerId: 'carlos',
        ja: 'でも、{日|に}{本|ほん}の りょうりは はじめてです。{肉|にく}も {入|い}れますか。',
        translation: {
          vi: 'Nhưng món Nhật thì đây là lần đầu. Mình có cho cả thịt vào không?',
          en: 'But this is my first time making Japanese food. Do we put meat in too?'
        }
      },
      {
        speakerId: 'nana',
        ja: 'わたしは {肉|にく}を {食|た}べませんから、えびを {入|い}れます。えびは だいじょうぶですか。',
        translation: {
          vi: 'Tôi không ăn thịt nên sẽ cho tôm. Anh ăn tôm được không?',
          en: "I don't eat meat, so I will put in shrimp. Is shrimp all right?"
        }
      },
      {
        speakerId: 'carlos',
        ja: 'はい、{大|だい}{好|す}きです！……わあ、いい においですね。',
        translation: {
          vi: 'Được, tôi thích lắm! ... Oa, thơm quá.',
          en: 'Yes, I love it! ... Oh, it smells good.'
        }
      },
      {
        speakerId: 'nana',
        ja: 'はい、できました！あついですから、{気|き}を つけて くださいね。',
        translation: {
          vi: 'Rồi, xong rồi! Nóng đấy nên anh cẩn thận nhé.',
          en: 'There, it is ready! It is hot, so be careful.'
        }
      },
      {
        speakerId: 'carlos',
        ja: 'うーん、おいしい！ナナさん、{来|らい}{週|しゅう}は わたしが {国|くに}の りょうりを {作|つく}りますね。',
        translation: {
          vi: 'Ưm, ngon quá! Nana này, tuần sau tôi sẽ nấu món của nước tôi nhé.',
          en: 'Mmm, delicious! Nana, next week I will cook a dish from my country.'
        }
      },
      {
        speakerId: 'nana',
        ja: 'わあ、たのしみです！',
        translation: {
          vi: 'Oa, háo hức quá!',
          en: 'Oh, I look forward to it!'
        }
      }
    ],
    questions: [
      {
        id: 'cooking-together-1',
        prompt: 'ふたりは まず {何|なに}を しましたか。',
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
        prompt: 'ナナさんは キャベツを {見|み}て、なんと {言|い}いましたか。',
        choices: [
          'もう すこし はやく きって ください。',
          'もう すこし {小|ちい}さく きって ください。',
          'もう すこし {大|おお}きく きって ください。',
          'もう すこし たくさん きって ください。'
        ],
        answer: 1
      },
      {
        id: 'cooking-together-3',
        prompt: 'カルロスさんは どうして りょうりが じょうずですか。',
        choices: [
          'お{母|かあ}さんに ならったから',
          '{国|くに}で りょうりの {学|がっ}{校|こう}へ {行|い}ったから',
          'レストランで はたらいて いたから',
          '{日|に}{本|ほん}の りょうりを べんきょうしたから'
        ],
        answer: 2
      },
      {
        id: 'cooking-together-4',
        prompt: 'どうして {肉|にく}を {入|い}れませんでしたか。',
        choices: [
          '{肉|にく}が {高|たか}いから',
          'カルロスさんが きらいだから',
          'えびの ほうが おいしいから',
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
    afterLesson: 23,
    title: {
      vi: 'Tìm nhà thuê',
      en: 'Looking for an apartment'
    },
    intro: {
      vi: 'Sophia đi tìm phòng để thuê từ mùa xuân.',
      en: 'Sophia looks for an apartment to live in from spring.'
    },
    speakers: [
      {
        id: 'sophia',
        name: 'ソフィア',
        gender: 'female',
        voice: 46
      },
      {
        id: 'agent',
        name: '{店|みせ}の {人|ひと}',
        gender: 'male',
        voice: 21
      }
    ],
    lines: [
      {
        speakerId: 'agent',
        ja: 'いらっしゃいませ。どんな へやが いいですか。',
        translation: {
          vi: 'Kính chào quý khách. Chị muốn tìm phòng thế nào ạ?',
          en: 'Welcome. What kind of apartment would you like?'
        }
      },
      {
        speakerId: 'sophia',
        ja: '{大|だい}{学|がく}の {近|ちか}くで、{安|やす}い へやが いいです。',
        translation: {
          vi: 'Tôi muốn phòng rẻ, gần trường đại học.',
          en: 'A cheap one near the university.'
        }
      },
      {
        speakerId: 'agent',
        ja: 'この へやは どうですか。{大|だい}{学|がく}まで {歩|ある}いて {五|ご}{分|ふん}です。',
        translation: {
          vi: 'Phòng này thì sao ạ? Đi bộ đến trường mất 5 phút.',
          en: 'How about this one? It is a five-minute walk to the university.'
        }
      },
      {
        speakerId: 'sophia',
        ja: '{近|ちか}いですね！{一|いっ}か{月|げつ} いくらですか。',
        translation: {
          vi: 'Gần nhỉ! Một tháng bao nhiêu tiền ạ?',
          en: 'That is close! How much is it a month?'
        }
      },
      {
        speakerId: 'agent',
        ja: '{七|なな}{万|まん}{円|えん}です。',
        translation: {
          vi: '70.000 yên ạ.',
          en: '70,000 yen.'
        }
      },
      {
        speakerId: 'sophia',
        ja: '{七|なな}{万|まん}{円|えん}は ちょっと {高|たか}いです。{五|ご}{万|まん}{円|えん}ぐらいの へやは ありませんか。',
        translation: {
          vi: '70.000 yên thì hơi đắt. Có phòng nào khoảng 50.000 yên không ạ?',
          en: "70,000 is a bit expensive. Isn't there one for about 50,000?"
        }
      },
      {
        speakerId: 'agent',
        ja: 'では、こちらは どうですか。{五|ご}{万|まん}{円|えん}です。でも、{大|だい}{学|がく}まで じてんしゃで {十|じゅう}{五|ご}{分|ふん} かかります。',
        translation: {
          vi: 'Vậy phòng này thì sao ạ? 50.000 yên. Nhưng đi xe đạp đến trường mất 15 phút.',
          en: 'Then how about this? It is 50,000 yen. But it takes 15 minutes by bicycle to the university.'
        }
      },
      {
        speakerId: 'sophia',
        ja: 'じてんしゃが ありますから、だいじょうぶです。おふろは ありますか。',
        translation: {
          vi: 'Tôi có xe đạp nên không sao. Có bồn tắm không ạ?',
          en: 'I have a bicycle, so that is fine. Is there a bath?'
        }
      },
      {
        speakerId: 'agent',
        ja: 'ええ、ありますよ。エアコンも あります。でも、れいぞうこは ありません。',
        translation: {
          vi: 'Có chứ ạ. Có cả điều hòa nữa. Nhưng không có tủ lạnh.',
          en: 'Yes, there is. There is an air conditioner too. But there is no fridge.'
        }
      },
      {
        speakerId: 'sophia',
        ja: 'れいぞうこは {友|とも}だちに もらいますから、いいです。{何|なん}{階|がい}ですか。',
        translation: {
          vi: 'Tủ lạnh thì bạn tôi cho nên không cần đâu ạ. Phòng ở tầng mấy ạ?',
          en: 'I am getting a fridge from a friend, so that is fine. Which floor is it?'
        }
      },
      {
        speakerId: 'agent',
        ja: '{三|さん}{階|がい}です。まどが {大|おお}きくて、とても あかるいですよ。',
        translation: {
          vi: 'Tầng 3 ạ. Cửa sổ to nên sáng lắm.',
          en: 'The third floor. The windows are big and it is very bright.'
        }
      },
      {
        speakerId: 'sophia',
        ja: 'いいですね！へやを {見|み}ても いいですか。',
        translation: {
          vi: 'Hay quá! Tôi xem phòng được không ạ?',
          en: 'Nice! May I see it?'
        }
      },
      {
        speakerId: 'agent',
        ja: 'はい。{今|いま}から いっしょに {行|い}きましょう。',
        translation: {
          vi: 'Vâng. Mình đi xem luôn bây giờ nhé.',
          en: "Yes. Let's go together now."
        }
      },
      {
        speakerId: 'sophia',
        ja: 'わあ、ありがとうございます。お{願|ねが}いします！',
        translation: {
          vi: 'Ôi, cảm ơn anh. Nhờ anh nhé!',
          en: 'Oh, thank you. Please!'
        }
      }
    ],
    questions: [
      {
        id: 'apartment-hunting-1',
        prompt: 'ソフィアさんは どんな へやが いいですか。',
        choices: [
          '{大|だい}{学|がく}の {近|ちか}くの {新|あたら}しい へや',
          '{大|だい}{学|がく}の {近|ちか}くの {安|やす}い へや',
          '{駅|えき}の {近|ちか}くの {安|やす}い へや',
          '{大|だい}{学|がく}の {近|ちか}くの {広|ひろ}い へや'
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
        prompt: 'へやは {何|なん}{階|がい}ですか。',
        choices: [
          '{二|に}{階|かい}',
          '{三|さん}{階|がい}',
          '{四|よん}{階|かい}',
          '{五|ご}{階|かい}'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'taxi-ride',
    kind: 'dialogue',
    afterLesson: 20,
    title: {
      vi: 'Trên taxi',
      en: 'In a taxi'
    },
    intro: {
      vi: 'Emma đi taxi ra sân bay để về nước.',
      en: 'Emma takes a taxi to the airport to fly home.'
    },
    speakers: [
      {
        id: 'emma',
        name: 'エマ',
        gender: 'female',
        voice: 16
      },
      {
        id: 'driver',
        name: 'うんてんしゅ',
        gender: 'male',
        voice: 53
      }
    ],
    lines: [
      {
        speakerId: 'driver',
        ja: 'こんにちは。どちらまで {行|い}きますか。',
        translation: {
          vi: 'Xin chào. Cháu đi đâu?',
          en: 'Hello. Where to?'
        }
      },
      {
        speakerId: 'emma',
        ja: 'くうこうまで お{願|ねが}いします。',
        translation: {
          vi: 'Bác cho cháu ra sân bay ạ.',
          en: 'To the airport, please.'
        }
      },
      {
        speakerId: 'driver',
        ja: 'はい、くうこうですね。ひこうきは {何|なん}{時|じ}ですか。',
        translation: {
          vi: 'Ừ, sân bay nhé. Chuyến bay mấy giờ vậy cháu?',
          en: 'The airport, right. What time is your flight?'
        }
      },
      {
        speakerId: 'emma',
        ja: '{四|よ}{時|じ}です。{二|に}{時|じ}{半|はん}までに くうこうへ {行|い}きたいです。',
        translation: {
          vi: '4 giờ ạ. Cháu muốn đến sân bay trước 2 giờ rưỡi.',
          en: 'At four. I want to be at the airport by half past two.'
        }
      },
      {
        speakerId: 'driver',
        ja: '{今|いま} {一|いち}{時|じ}{半|はん}ですから、だいじょうぶですよ。{四|よん}{十|じゅっ}{分|ぷん}ぐらいです。',
        translation: {
          vi: 'Bây giờ là 1 giờ rưỡi nên kịp thôi. Mất khoảng 40 phút.',
          en: 'It is half past one now, so you will be fine. It takes about forty minutes.'
        }
      },
      {
        speakerId: 'emma',
        ja: 'よかったです。にもつが {三|みっ}つ ありますから、{電|でん}{車|しゃ}は たいへんです。',
        translation: {
          vi: 'May quá. Cháu có 3 kiện hành lý nên đi tàu vất vả lắm.',
          en: 'Good. I have three bags, so taking the train is hard.'
        }
      },
      {
        speakerId: 'driver',
        ja: '{大|おお}きい にもつですね。りょこうですか。',
        translation: {
          vi: 'Hành lý to nhỉ. Cháu đi du lịch à?',
          en: 'They are big bags. Are you traveling?'
        }
      },
      {
        speakerId: 'emma',
        ja: 'いいえ、{国|くに}へ {帰|かえ}ります。{日|に}{本|ほん}の {大|だい}{学|がく}で {四|よ}{年|ねん} べんきょうしました。',
        translation: {
          vi: 'Không ạ, cháu về nước. Cháu học đại học ở Nhật 4 năm rồi.',
          en: 'No, I am going home. I studied at a Japanese university for four years.'
        }
      },
      {
        speakerId: 'driver',
        ja: '{四|よ}{年|ねん}ですか！{長|なが}いですね。{日|に}{本|ほん}は どうでしたか。',
        translation: {
          vi: '4 năm cơ à! Lâu nhỉ. Cháu thấy Nhật Bản thế nào?',
          en: 'Four years! That is long. How was Japan?'
        }
      },
      {
        speakerId: 'emma',
        ja: 'たのしかったです！でも、ふゆは とても さむかったです。わたしの {国|くに}は いつも あたたかいですから。',
        translation: {
          vi: 'Vui lắm ạ! Nhưng mùa đông lạnh ghê. Nước cháu lúc nào cũng ấm mà.',
          en: 'It was fun! But winter was very cold. My country is always warm.'
        }
      },
      {
        speakerId: 'driver',
        ja: 'そうですか。{国|くに}へ {帰|かえ}って、{何|なに}を しますか。',
        translation: {
          vi: 'Vậy à. Về nước rồi cháu làm gì?',
          en: 'I see. What will you do when you go home?'
        }
      },
      {
        speakerId: 'emma',
        ja: '{日|に}{本|ほん}{語|ご}の {先|せん}{生|せい}に なりたいです。',
        translation: {
          vi: 'Cháu muốn làm giáo viên tiếng Nhật.',
          en: 'I want to become a Japanese language teacher.'
        }
      },
      {
        speakerId: 'driver',
        ja: 'それは いいですね！……はい、くうこうですよ。{七|なな}{千|せん}{二|に}{百|ひゃく}{円|えん}です。',
        translation: {
          vi: 'Hay quá! ... Rồi, đến sân bay rồi đây. Của cháu 7.200 yên.',
          en: 'That is great! ... Here we are, the airport. That is 7,200 yen.'
        }
      },
      {
        speakerId: 'emma',
        ja: 'ありがとうございました。さようなら！',
        translation: {
          vi: 'Cháu cảm ơn bác. Tạm biệt bác!',
          en: 'Thank you very much. Goodbye!'
        }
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
    afterLesson: 23,
    title: {
      vi: 'Dắt chó đi dạo',
      en: 'Walking the dog'
    },
    intro: {
      vi: 'Hayashi và Ishikawa gặp nhau ở công viên khi dắt chó đi dạo.',
      en: 'Hayashi and Ishikawa meet in the park while walking their dogs.'
    },
    speakers: [
      {
        id: 'hayashi',
        name: '{林|はやし}',
        gender: 'female',
        voice: 14
      },
      {
        id: 'ishikawa',
        name: '{石|いし}{川|かわ}',
        gender: 'male',
        voice: 11
      }
    ],
    lines: [
      {
        speakerId: 'hayashi',
        ja: 'こんにちは。かわいい {犬|いぬ}ですね！{名|な}{前|まえ}は {何|なん}ですか。',
        translation: {
          vi: 'Xin chào. Chú chó dễ thương quá! Tên là gì vậy?',
          en: 'Hello. What a cute dog! What is its name?'
        }
      },
      {
        speakerId: 'ishikawa',
        ja: 'こんにちは。モカです。',
        translation: {
          vi: 'Xin chào. Tên là Mocha.',
          en: 'Hello. This is Mocha.'
        }
      },
      {
        speakerId: 'hayashi',
        ja: 'モカちゃん、こんにちは！{何|なん}さいですか。',
        translation: {
          vi: 'Chào Mocha nhé! Bé mấy tuổi rồi?',
          en: 'Hello, Mocha! How old are you?'
        }
      },
      {
        speakerId: 'ishikawa',
        ja: 'まだ {一|いっ}さいです。とても {元|げん}{気|き}ですよ。',
        translation: {
          vi: 'Mới 1 tuổi thôi. Hiếu động lắm.',
          en: 'Only one. Very lively.'
        }
      },
      {
        speakerId: 'hayashi',
        ja: 'うちの {犬|いぬ}は クロです。もう {十|じゅっ}さいですから、あまり {走|はし}りません。',
        translation: {
          vi: 'Chó nhà tôi tên là Kuro. Nó 10 tuổi rồi nên ít chạy lắm.',
          en: 'My dog is Kuro. He is already ten, so he does not run much.'
        }
      },
      {
        speakerId: 'ishikawa',
        ja: 'でも、とても やさしい {犬|いぬ}ですね。よく この こうえんに {来|き}ますか。',
        translation: {
          vi: 'Nhưng nó hiền thật đấy. Chị có hay đến công viên này không?',
          en: 'But he is a very gentle dog. Do you often come to this park?'
        }
      },
      {
        speakerId: 'hayashi',
        ja: 'ええ、{毎|まい}{日|にち} {来|き}ます。いつもは {朝|あさ}ですが、きょうは しごとが {休|やす}みですから、{午|ご}{後|ご}に {来|き}ました。',
        translation: {
          vi: 'Có, ngày nào tôi cũng đến. Mọi khi là buổi sáng, nhưng hôm nay được nghỉ làm nên tôi đến buổi chiều.',
          en: 'Yes, every day. Usually in the morning, but today is my day off, so I came in the afternoon.'
        }
      },
      {
        speakerId: 'ishikawa',
        ja: 'ぼくは {先|せん}{週|しゅう} ひっこしました。この こうえんは はじめてです。',
        translation: {
          vi: 'Tôi mới chuyển nhà tuần trước. Đây là lần đầu tôi đến công viên này.',
          en: 'I moved here last week. This is my first time in this park.'
        }
      },
      {
        speakerId: 'hayashi',
        ja: 'そうですか。{川|かわ}の むこうに、もっと {大|おお}きい こうえんが ありますよ。',
        translation: {
          vi: 'Vậy à. Bên kia sông có một công viên to hơn đấy.',
          en: 'I see. There is a bigger park on the other side of the river.'
        }
      },
      {
        speakerId: 'ishikawa',
        ja: 'えっ、{犬|いぬ}も いっしょに {入|はい}る ことが できますか。',
        translation: {
          vi: 'Ồ, chó cũng vào cùng được à?',
          en: 'Oh, can dogs go in too?'
        }
      },
      {
        speakerId: 'hayashi',
        ja: 'はい。{犬|いぬ}の プールも ありますよ！',
        translation: {
          vi: 'Được. Còn có cả bể bơi cho chó nữa!',
          en: 'Yes. There is even a pool for dogs!'
        }
      },
      {
        speakerId: 'ishikawa',
        ja: '{犬|いぬ}の プール？それは いいですね！モカは {水|みず}が {大|だい}{好|す}きです。',
        translation: {
          vi: 'Bể bơi cho chó? Hay quá! Mocha thích nước lắm.',
          en: 'A pool for dogs? That is great! Mocha loves water.'
        }
      },
      {
        speakerId: 'hayashi',
        ja: 'じゃあ、{日|にち}{曜|よう}{日|び}に いっしょに {行|い}きませんか。',
        translation: {
          vi: 'Vậy chủ nhật mình đi cùng nhau không?',
          en: 'Then would you like to go together on Sunday?'
        }
      },
      {
        speakerId: 'ishikawa',
        ja: 'はい、{行|い}きましょう！モカ、よかったね！',
        translation: {
          vi: 'Vâng, đi chứ! Thích nhé, Mocha!',
          en: "Yes, let's! Isn't that great, Mocha!"
        }
      }
    ],
    questions: [
      {
        id: 'dog-walk-1',
        prompt: 'モカは {何|なん}さいですか。',
        choices: ['{一|いっ}さい', '{二|に}さい', '{八|はっ}さい', '{十|じゅっ}さい'],
        answer: 0
      },
      {
        id: 'dog-walk-2',
        prompt: 'クロは どんな {犬|いぬ}ですか。',
        choices: [
          '{小|ちい}さくて、よく {走|はし}る {犬|いぬ}',
          '{水|みず}が {好|す}きな {犬|いぬ}',
          'やさしくて、あまり {走|はし}らない {犬|いぬ}',
          '{元|げん}{気|き}で、かわいい {犬|いぬ}'
        ],
        answer: 2
      },
      {
        id: 'dog-walk-3',
        prompt: '{林|はやし}さんは きょう どうして {午|ご}{後|ご}に {来|き}ましたか。',
        choices: [
          '{朝|あさ} しごとが あったから',
          'しごとが {休|やす}みだから',
          '{先|せん}{週|しゅう} ひっこしたから',
          '{犬|いぬ}が あまり {走|はし}らないから'
        ],
        answer: 1
      },
      {
        id: 'dog-walk-4',
        prompt: '{石|いし}{川|かわ}さんは よく この こうえんに {来|き}ますか。',
        choices: [
          'はい、{毎|まい}{日|にち} {来|き}ます。',
          'はい、いつも {朝|あさ} {来|き}ます。',
          'いいえ、{日|にち}{曜|よう}{日|び}だけ {来|き}ます。',
          'いいえ、きょうが はじめてです。'
        ],
        answer: 3
      },
      {
        id: 'dog-walk-5',
        prompt: 'ふたりは {日|にち}{曜|よう}{日|び}に どこへ {行|い}きますか。',
        choices: [
          '{川|かわ}の むこうの こうえん',
          '{林|はやし}さんが {毎|まい}{日|にち} {行|い}く こうえん',
          '{石|いし}{川|かわ}さんの うち',
          '{駅|えき}の {前|まえ}の プール'
        ],
        answer: 0
      }
    ]
  }
];
