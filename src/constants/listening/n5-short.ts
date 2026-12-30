import type { Bilingual } from '@/i18n/bilingual.ts';
import type { ListeningExercise } from '@/types/listening.ts';

/**
 * Six short N5 listening exercises for the first half of the course (kind `short`, one scene of a
 * real test each: 6-8 lines, 1-2 speakers, 2-3 questions). `afterLesson` is the N5 lesson to
 * finish before the exercise: it uses only the words and patterns taught up to that lesson.
 */
export const N5_LISTENING_SHORT: ListeningExercise<Bilingual>[] = [
  {
    id: 'tokyo-weekend',
    kind: 'short',
    afterLesson: 5,
    title: {
      vi: 'Cuối tuần đi Tokyo',
      en: 'A weekend in Tokyo'
    },
    intro: {
      vi: 'Trong lớp, trước giờ học, Lin hỏi Mike về kế hoạch cuối tuần.',
      en: 'In the classroom before class, Lin asks Mike about his weekend plans.'
    },
    speakers: [
      {
        id: 'lin',
        name: 'リン',
        gender: 'female',
        voice: 14
      },
      {
        id: 'mike',
        name: 'マイク',
        gender: 'male',
        voice: 12
      }
    ],
    lines: [
      {
        speakerId: 'lin',
        ja: 'マイクさん、きょうは {金|きん}{曜|よう}{日|び}ですね。あしたは どこへ {行|い}きますか。',
        translation: {
          vi: 'Mike ơi, hôm nay là thứ sáu nhỉ. Mai bạn đi đâu?',
          en: "Mike, it's Friday today. Where are you going tomorrow?"
        }
      },
      {
        speakerId: 'mike',
        ja: 'あしたは どこも {行|い}きません。{日|にち}{曜|よう}{日|び}に {友|とも}{達|だち}と {東|とう}{京|きょう}へ {行|い}きます。',
        translation: {
          vi: 'Mai mình không đi đâu cả. Chủ nhật mình đi Tokyo với một người bạn.',
          en: "I'm not going anywhere tomorrow. On Sunday I'm going to Tokyo with a friend."
        }
      },
      {
        speakerId: 'lin',
        ja: '{東|とう}{京|きょう}ですか。{何|なん}で {行|い}きますか。',
        translation: {
          vi: 'Tokyo à. Bạn đi bằng gì?',
          en: 'Tokyo? How are you getting there?'
        }
      },
      {
        speakerId: 'mike',
        ja: 'しんかんせんで {行|い}きます。{八|はち}{時|じ}{半|はん}の しんかんせんです。',
        translation: {
          vi: 'Mình đi bằng Shinkansen. Chuyến Shinkansen 8 giờ rưỡi.',
          en: 'By Shinkansen. The eight-thirty Shinkansen.'
        }
      },
      {
        speakerId: 'lin',
        ja: '{駅|えき}まで バスで {行|い}きますか、タクシーで {行|い}きますか。',
        translation: {
          vi: 'Ra ga bạn đi xe buýt hay taxi?',
          en: 'Are you going to the station by bus or by taxi?'
        }
      },
      {
        speakerId: 'mike',
        ja: '{自|じ}{転|てん}{車|しゃ}で {行|い}きます。{日|にち}{曜|よう}{日|び}の {朝|あさ}、{七|しち}{時|じ}に {駅|えき}へ {行|い}きます。',
        translation: {
          vi: 'Mình đi xe đạp. Sáng chủ nhật, 7 giờ mình ra ga.',
          en: "I'm going by bicycle. I'm going to the station at seven on Sunday morning."
        }
      },
      {
        speakerId: 'lin',
        ja: 'そうですか。いつ {帰|かえ}りますか。',
        translation: {
          vi: 'Vậy à. Bao giờ bạn về?',
          en: 'I see. When are you coming back?'
        }
      },
      {
        speakerId: 'mike',
        ja: '{月|げつ}{曜|よう}{日|び}の {晩|ばん}に {帰|かえ}ります。',
        translation: {
          vi: 'Tối thứ hai mình về.',
          en: "I'm coming back on Monday evening."
        }
      }
    ],
    questions: [
      {
        id: 'tokyo-weekend-1',
        prompt: 'マイクさんは いつ {東|とう}{京|きょう}へ {行|い}きますか。',
        choices: [
          '{金|きん}{曜|よう}{日|び}',
          '{土|ど}{曜|よう}{日|び}',
          '{日|にち}{曜|よう}{日|び}',
          '{月|げつ}{曜|よう}{日|び}'
        ],
        answer: 2
      },
      {
        id: 'tokyo-weekend-2',
        prompt: 'マイクさんは {駅|えき}まで {何|なん}で {行|い}きますか。',
        choices: ['しんかんせん', 'バス', 'タクシー', '{自|じ}{転|てん}{車|しゃ}'],
        answer: 3
      },
      {
        id: 'tokyo-weekend-3',
        prompt: 'マイクさんは いつ {帰|かえ}りますか。',
        choices: [
          '{月|げつ}{曜|よう}{日|び}の {晩|ばん}',
          '{日|にち}{曜|よう}{日|び}の {朝|あさ}',
          '{日|にち}{曜|よう}{日|び}の {晩|ばん}',
          '{月|げつ}{曜|よう}{日|び}の {朝|あさ}'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'package-from-home',
    kind: 'short',
    afterLesson: 7,
    title: {
      vi: 'Gói quà từ quê nhà',
      en: 'A package from home'
    },
    intro: {
      vi: 'Giờ nghỉ trưa ở căng tin, Tom cho Anna xem gói đồ mẹ gửi.',
      en: 'At lunch in the cafeteria, Tom shows Anna the package his mother sent.'
    },
    speakers: [
      {
        id: 'anna',
        name: 'アンナ',
        gender: 'female',
        voice: 16
      },
      {
        id: 'tom',
        name: 'トム',
        gender: 'male',
        voice: 11
      }
    ],
    lines: [
      {
        speakerId: 'anna',
        ja: 'トムさん、その にもつは {何|なん}ですか。',
        translation: {
          vi: 'Tom ơi, gói đồ đó là gì vậy?',
          en: "Tom, what's that package?"
        }
      },
      {
        speakerId: 'tom',
        ja: 'きのう {母|はは}に もらいました。チョコレートと {手|て}{紙|がみ}です。',
        translation: {
          vi: 'Hôm qua mình nhận được của mẹ. Sô cô la và một lá thư.',
          en: 'I got it from my mother yesterday. Chocolate and a letter.'
        }
      },
      {
        speakerId: 'anna',
        ja: 'いいですね。お{母|かあ}さんに もう {電|でん}{話|わ}を かけましたか。',
        translation: {
          vi: 'Thích thế. Bạn gọi điện cho mẹ chưa?',
          en: 'How nice. Have you called your mother yet?'
        }
      },
      {
        speakerId: 'tom',
        ja: 'いいえ、まだです。{今|こん}{晩|ばん}、メールを {送|おく}ります。',
        translation: {
          vi: 'Chưa. Tối nay mình sẽ gửi email.',
          en: "Not yet. I'll send her an email tonight."
        }
      },
      {
        speakerId: 'anna',
        ja: 'パソコンで {送|おく}りますか。',
        translation: {
          vi: 'Bạn gửi bằng máy tính à?',
          en: 'Will you send it from your computer?'
        }
      },
      {
        speakerId: 'tom',
        ja: 'いいえ、ケータイで {送|おく}ります。あ、アンナさん、この チョコレートを どうぞ。',
        translation: {
          vi: 'Không, mình gửi bằng điện thoại. À, Anna, bạn ăn sô cô la này đi.',
          en: 'No, from my phone. Oh, Anna, please have some of this chocolate.'
        }
      },
      {
        speakerId: 'anna',
        ja: 'ありがとうございます。あしたは {日|に}{本|ほん}{語|ご}の しけんですね。じゃ、わたしは この じしょを {貸|か}しますよ。',
        translation: {
          vi: 'Cảm ơn bạn. Mai thi tiếng Nhật nhỉ. Vậy mình cho bạn mượn cuốn từ điển này nhé.',
          en: "Thank you. Tomorrow is the Japanese test, right? Then I'll lend you this dictionary."
        }
      },
      {
        speakerId: 'tom',
        ja: 'ありがとうございます。{来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び}まで {借|か}ります。',
        translation: {
          vi: 'Cảm ơn bạn. Mình mượn đến thứ sáu tuần sau nhé.',
          en: "Thanks. I'll borrow it until Friday of next week."
        }
      }
    ],
    questions: [
      {
        id: 'package-from-home-1',
        prompt: 'トムさんは {今|こん}{晩|ばん} {何|なに}を しますか。',
        choices: [
          'お{母|かあ}さんに {電|でん}{話|わ}を かけます。',
          'お{母|かあ}さんに メールを {送|おく}ります。',
          'お{母|かあ}さんに {手|て}{紙|がみ}を {書|か}きます。',
          'お{母|かあ}さんに チョコレートを {送|おく}ります。'
        ],
        answer: 1
      },
      {
        id: 'package-from-home-2',
        prompt: 'アンナさんは トムさんに {何|なに}を {貸|か}しますか。',
        choices: ['チョコレート', 'パソコン', 'じしょ', 'ケータイ'],
        answer: 2
      },
      {
        id: 'package-from-home-3',
        prompt: 'トムさんは いつまで {借|か}りますか。',
        choices: [
          'あした',
          '{今|こん}{週|しゅう}の {金|きん}{曜|よう}{日|び}',
          '{来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}',
          '{来|らい}{週|しゅう}の {金|きん}{曜|よう}{日|び}'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'karaoke-plan',
    kind: 'short',
    afterLesson: 9,
    title: {
      vi: 'Rủ đi chơi chủ nhật',
      en: 'Making Sunday plans'
    },
    intro: {
      vi: 'Trong thư viện, Nguyen và Yamamoto nói nhỏ về sách và chuyện đi chơi chủ nhật.',
      en: 'In the library, Nguyen and Yamamoto whisper about books and what to do on Sunday.'
    },
    speakers: [
      {
        id: 'nguyen',
        name: 'グエン',
        gender: 'male',
        voice: 12
      },
      {
        id: 'yamamoto',
        name: '{山|やま}{本|もと}',
        gender: 'female',
        voice: 107
      }
    ],
    lines: [
      {
        speakerId: 'yamamoto',
        ja: 'グエンさん、どんな {本|ほん}が {好|す}きですか。',
        translation: {
          vi: 'Nguyen ơi, bạn thích loại sách nào?',
          en: 'Nguyen, what kind of books do you like?'
        }
      },
      {
        speakerId: 'nguyen',
        ja: '{旅|りょ}{行|こう}の {本|ほん}が {好|す}きですが、{漢|かん}{字|じ}が あまり わかりません。',
        translation: {
          vi: 'Mình thích sách du lịch, nhưng mình không hiểu chữ Hán lắm.',
          en: "I like travel books, but I don't understand kanji very well."
        }
      },
      {
        speakerId: 'yamamoto',
        ja: 'わたしは {漢|かん}{字|じ}が {好|す}きですよ。グエンさん、{日|にち}{曜|よう}{日|び}、いっしょに {日|に}{本|ほん}の {映|えい}{画|が}を {見|み}ませんか。',
        translation: {
          vi: 'Mình thì thích chữ Hán đấy. Nguyen này, chủ nhật đi xem phim Nhật với mình không?',
          en: 'I like kanji. Nguyen, shall we watch a Japanese film together on Sunday?'
        }
      },
      {
        speakerId: 'nguyen',
        ja: '{映|えい}{画|が}は {好|す}きですが、{日|に}{本|ほん}{語|ご}が あまり わかりませんから、ちょっと……。',
        translation: {
          vi: 'Mình thích phim, nhưng mình không hiểu tiếng Nhật lắm nên... hơi khó.',
          en: "I like films, but I don't understand Japanese very well, so... I'm not sure."
        }
      },
      {
        speakerId: 'yamamoto',
        ja: 'じゃ、カラオケは どうですか。',
        translation: {
          vi: 'Vậy karaoke thì sao?',
          en: 'Then how about karaoke?'
        }
      },
      {
        speakerId: 'nguyen',
        ja: 'いいですね。{歌|うた}は {下|へ}{手|た}ですが、カラオケは {好|す}きです。',
        translation: {
          vi: 'Hay đấy. Mình hát dở, nhưng mình thích karaoke.',
          en: "Sounds good. I'm bad at singing, but I like karaoke."
        }
      },
      {
        speakerId: 'yamamoto',
        ja: 'じゃ、{日|にち}{曜|よう}{日|び}の {午|ご}{後|ご}、{駅|えき}で {会|あ}いましょう。{午|ご}{前|ぜん}は アルバイトが ありますから。',
        translation: {
          vi: 'Vậy chiều chủ nhật gặp nhau ở ga nhé. Buổi sáng mình có việc làm thêm.',
          en: "Then let's meet at the station on Sunday afternoon. I have my part-time job in the morning."
        }
      },
      {
        speakerId: 'nguyen',
        ja: 'わかりました。じゃ、{日|にち}{曜|よう}{日|び}に。',
        translation: {
          vi: 'Được. Vậy hẹn chủ nhật nhé.',
          en: 'Got it. See you on Sunday, then.'
        }
      }
    ],
    questions: [
      {
        id: 'karaoke-plan-1',
        prompt: 'グエンさんは どうして {映|えい}{画|が}を {見|み}ませんか。',
        choices: [
          '{映|えい}{画|が}が {好|す}きじゃ ありませんから',
          '{日|に}{本|ほん}{語|ご}が あまり わかりませんから',
          '{漢|かん}{字|じ}が あまり わかりませんから',
          '{午|ご}{前|ぜん}、アルバイトが ありますから'
        ],
        answer: 1
      },
      {
        id: 'karaoke-plan-2',
        prompt:
          'グエンさんと {山|やま}{本|もと}さんは {日|にち}{曜|よう}{日|び}に {何|なに}を しますか。',
        choices: [
          '{日|に}{本|ほん}の {映|えい}{画|が}を {見|み}ます。',
          '{旅|りょ}{行|こう}を します。',
          '{本|ほん}を {読|よ}みます。',
          'カラオケを します。'
        ],
        answer: 3
      },
      {
        id: 'karaoke-plan-3',
        prompt:
          '{山|やま}{本|もと}さんは {日|にち}{曜|よう}{日|び}の {午|ご}{前|ぜん}、{何|なに}を しますか。',
        choices: [
          'アルバイトを します。',
          '{映|えい}{画|が}を {見|み}ます。',
          '{本|ほん}を {読|よ}みます。',
          'グエンさんに {会|あ}います。'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'family-photo',
    kind: 'short',
    afterLesson: 10,
    title: {
      vi: 'Tấm ảnh gia đình',
      en: 'The family photo'
    },
    intro: {
      vi: 'Ogawa đến chơi phòng ký túc xá của Minh và hỏi về tấm ảnh trên kệ.',
      en: "Ogawa visits Minh's dorm room and asks about the photo on the shelf."
    },
    speakers: [
      {
        id: 'ogawa',
        name: '{小|お}{川|がわ}',
        gender: 'female',
        voice: 2
      },
      {
        id: 'minh',
        name: 'ミン',
        gender: 'male',
        voice: 21
      }
    ],
    lines: [
      {
        speakerId: 'ogawa',
        ja: 'ミンさん、たなの {上|うえ}の {写|しゃ}{真|しん}は {家|か}{族|ぞく}の {写|しゃ}{真|しん}ですか。',
        translation: {
          vi: 'Minh ơi, tấm ảnh trên kệ là ảnh gia đình bạn à?',
          en: 'Minh, is the photo on the shelf a family photo?'
        }
      },
      {
        speakerId: 'minh',
        ja: 'はい。この {男|おとこ}の {人|ひと}は {父|ちち}です。{父|ちち}の {右|みぎ}に {母|はは}が います。{左|ひだり}に {姉|あね}が います。',
        translation: {
          vi: 'Ừ. Người đàn ông này là bố mình. Bên phải bố là mẹ mình. Bên trái là chị gái mình.',
          en: 'Yes. This man is my father. My mother is on his right. My older sister is on his left.'
        }
      },
      {
        speakerId: 'ogawa',
        ja: '{前|まえ}の {男|おとこ}の {子|こ}は ミンさんですか。',
        translation: {
          vi: 'Cậu bé đứng trước là bạn à?',
          en: 'Is the boy in front you?'
        }
      },
      {
        speakerId: 'minh',
        ja: 'はい、わたしです。{古|ふる}い {写|しゃ}{真|しん}ですよ。',
        translation: {
          vi: 'Ừ, mình đấy. Ảnh cũ rồi.',
          en: "Yes, that's me. It's an old photo."
        }
      },
      {
        speakerId: 'ogawa',
        ja: 'お{兄|にい}さんも いますか。',
        translation: {
          vi: 'Bạn có anh trai nữa không?',
          en: 'Do you have an older brother too?'
        }
      },
      {
        speakerId: 'minh',
        ja: 'はい、います。{兄|あに}は {写|しゃ}{真|しん}の {中|なか}に いません。{兄|あに}が この {写|しゃ}{真|しん}を とりましたから。',
        translation: {
          vi: 'Có. Anh mình không có trong ảnh. Vì anh ấy là người chụp tấm ảnh này.',
          en: "Yes, I do. He isn't in the photo, because he took it."
        }
      },
      {
        speakerId: 'ogawa',
        ja: 'ああ、そうですか。あ、ねこも いますね。',
        translation: {
          vi: 'À, ra vậy. Ơ, có cả mèo nữa này.',
          en: "Oh, I see. Oh, there's a cat too."
        }
      },
      {
        speakerId: 'minh',
        ja: 'ええ。ねこは {母|はは}の いすの {下|した}に います。',
        translation: {
          vi: 'Ừ. Con mèo ở dưới ghế của mẹ mình.',
          en: "Yes. The cat is under my mother's chair."
        }
      }
    ],
    questions: [
      {
        id: 'family-photo-1',
        prompt: 'ミンさんの お{母|かあ}さんは どこに いますか。',
        choices: [
          'お{父|とう}さんの {前|まえ}',
          'お{父|とう}さんの うしろ',
          'お{父|とう}さんの {左|ひだり}',
          'お{父|とう}さんの {右|みぎ}'
        ],
        answer: 3
      },
      {
        id: 'family-photo-2',
        prompt: 'だれが この {写|しゃ}{真|しん}を とりましたか。',
        choices: [
          'ミンさんの お{父|とう}さん',
          'ミンさんの お{母|かあ}さん',
          'ミンさんの お{兄|にい}さん',
          'ミンさんの お{姉|ねえ}さん'
        ],
        answer: 2
      },
      {
        id: 'family-photo-3',
        prompt: 'ねこは どこに いますか。',
        choices: [
          'いすの {下|した}',
          'ミンさんの {前|まえ}',
          'たなの {上|うえ}',
          'お{母|かあ}さんの {左|ひだり}'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'bus-stop-chat',
    kind: 'short',
    afterLesson: 11,
    title: {
      vi: 'Ở bến xe buýt',
      en: 'At the bus stop'
    },
    intro: {
      vi: 'Buổi sáng ở bến xe buýt, Nam gặp bác hàng xóm Nakagawa.',
      en: 'One morning at the bus stop, Nam runs into his neighbor Ms. Nakagawa.'
    },
    speakers: [
      {
        id: 'nam',
        name: 'ナム',
        gender: 'male',
        voice: 51
      },
      {
        id: 'nakagawa',
        name: '{中|なか}{川|がわ}',
        gender: 'female',
        voice: 109
      }
    ],
    lines: [
      {
        speakerId: 'nam',
        ja: '{中|なか}{川|がわ}さん、いい お{天|てん}{気|き}ですね。お{出|で}かけですか。',
        translation: {
          vi: 'Bác Nakagawa, trời đẹp quá nhỉ. Bác đi đâu đấy ạ?',
          en: "Ms. Nakagawa, nice weather, isn't it? Are you going out?"
        }
      },
      {
        speakerId: 'nakagawa',
        ja: 'ええ、ちょっと {駅|えき}の {前|まえ}の {銀|ぎん}{行|こう}まで。ナムさんは {学|がっ}{校|こう}ですか。',
        translation: {
          vi: 'Ừ, bác ra ngân hàng trước ga một lát. Cháu đi học à?',
          en: 'Yes, just to the bank in front of the station. Are you off to school?'
        }
      },
      {
        speakerId: 'nam',
        ja: 'はい。バスで {駅|えき}まで どのくらい かかりますか。',
        translation: {
          vi: 'Vâng. Đi xe buýt ra ga mất bao lâu ạ?',
          en: 'Yes. How long does the bus take to the station?'
        }
      },
      {
        speakerId: 'nakagawa',
        ja: '{十|じゅっ}{分|ぷん}ぐらいです。{歩|ある}いて {三|さん}{十|じゅっ}{分|ぷん}ぐらい かかりますから、いつも バスで {行|い}きます。タクシーは {高|たか}いですから。',
        translation: {
          vi: 'Khoảng 10 phút. Đi bộ mất khoảng 30 phút nên bác lúc nào cũng đi xe buýt. Taxi thì đắt.',
          en: 'About ten minutes. Walking takes about thirty minutes, so I always take the bus. Taxis are expensive.'
        }
      },
      {
        speakerId: 'nam',
        ja: 'わたしは いつも {自|じ}{転|てん}{車|しゃ}で {行|い}きます。{二|に}{十|じゅっ}{分|ぷん}ぐらいです。きょうは {友|とも}だちに {自|じ}{転|てん}{車|しゃ}を {貸|か}しましたから、バスで {行|い}きます。',
        translation: {
          vi: 'Cháu thì lúc nào cũng đi xe đạp. Khoảng 20 phút ạ. Hôm nay cháu cho bạn mượn xe đạp rồi nên đi xe buýt.',
          en: "I always go by bicycle. It takes about twenty minutes. Today I lent my bicycle to a friend, so I'm taking the bus."
        }
      },
      {
        speakerId: 'nakagawa',
        ja: 'そうですか。ナムさんは {一|いっ}{週|しゅう}{間|かん}に {何|なん}かい {学|がっ}{校|こう}へ {行|い}きますか。',
        translation: {
          vi: 'Vậy à. Một tuần cháu đi học mấy buổi?',
          en: 'I see. How many times a week do you go to school?'
        }
      },
      {
        speakerId: 'nam',
        ja: '{三|さん}かいです。{一|いっ}かい {二|に}{時|じ}{間|かん}ぐらいです。クラスに {学|がく}{生|せい}が {十|じゅう}{人|にん} いますが、ベトナム{人|じん}は わたし {一人|ひとり}だけです。',
        translation: {
          vi: 'Ba buổi ạ. Mỗi buổi khoảng 2 tiếng. Lớp cháu có 10 học viên, nhưng người Việt chỉ có mình cháu.',
          en: "Three times. Each time is about two hours. There are ten students in my class, but I'm the only Vietnamese student."
        }
      },
      {
        speakerId: 'nakagawa',
        ja: 'そうですか。あ、バスが {来|き}ましたよ。',
        translation: {
          vi: 'Vậy à. A, xe buýt đến rồi kìa.',
          en: 'I see. Oh, here comes the bus.'
        }
      }
    ],
    questions: [
      {
        id: 'bus-stop-chat-1',
        prompt: 'バスで {駅|えき}まで どのくらい かかりますか。',
        choices: [
          '{二|に}{十|じゅっ}{分|ぷん}ぐらい',
          '{十|じゅっ}{分|ぷん}ぐらい',
          '{三|さん}{十|じゅっ}{分|ぷん}ぐらい',
          '{二|に}{時|じ}{間|かん}ぐらい'
        ],
        answer: 1
      },
      {
        id: 'bus-stop-chat-2',
        prompt: 'ナムさんは いつも {何|なん}で {学|がっ}{校|こう}へ {行|い}きますか。',
        choices: ['バス', 'タクシー', '{自|じ}{転|てん}{車|しゃ}', '{歩|ある}いて'],
        answer: 2
      },
      {
        id: 'bus-stop-chat-3',
        prompt: 'クラスに {学|がく}{生|せい}が {何|なん}{人|にん} いますか。',
        choices: [
          '{十|じゅう}{人|にん}',
          '{一人|ひとり}',
          '{三|さん}{人|にん}',
          '{二|に}{十|じゅう}{人|にん}'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'summer-plans',
    kind: 'short',
    afterLesson: 13,
    title: {
      vi: 'Nghỉ hè đi đâu?',
      en: 'Where to go this summer?'
    },
    intro: {
      vi: 'Sau giờ học, Han và Kaneko ngồi ở sân trường bàn chuyện nghỉ hè.',
      en: 'After class, Han and Kaneko sit in the schoolyard and talk about summer vacation.'
    },
    speakers: [
      {
        id: 'han',
        name: 'ハン',
        gender: 'female',
        voice: 20
      },
      {
        id: 'kaneko',
        name: '{金|かね}{子|こ}',
        gender: 'male',
        voice: 52
      }
    ],
    lines: [
      {
        speakerId: 'han',
        ja: '{金|かね}{子|こ}さん、きのうの しけんは どうでしたか。',
        translation: {
          vi: 'Kaneko ơi, bài thi hôm qua thế nào?',
          en: "Kaneko, how was yesterday's test?"
        }
      },
      {
        speakerId: 'kaneko',
        ja: '{漢|かん}{字|じ}は やさしかったですが、カタカナは むずかしかったです。',
        translation: {
          vi: 'Chữ Hán thì dễ, nhưng katakana thì khó.',
          en: 'The kanji was easy, but the katakana was hard.'
        }
      },
      {
        speakerId: 'han',
        ja: 'そうですか。あしたから {夏|なつ}{休|やす}みですね。{金|かね}{子|こ}さんは どこかへ {行|い}きたいですか。',
        translation: {
          vi: 'Vậy à. Mai là nghỉ hè rồi nhỉ. Bạn có muốn đi đâu không?',
          en: 'I see. Summer vacation starts tomorrow. Do you want to go anywhere?'
        }
      },
      {
        speakerId: 'kaneko',
        ja: '{海|うみ}へ およぎに {行|い}きたいです。ハンさんも いっしょに {行|い}きませんか。',
        translation: {
          vi: 'Mình muốn đi biển bơi. Han đi cùng không?',
          en: "I want to go to the sea to swim. Won't you come along, Han?"
        }
      },
      {
        speakerId: 'han',
        ja: '{海|うみ}ですか……。{去|きょ}{年|ねん}の {夏|なつ}、{海|うみ}へ {行|い}きましたが、{人|ひと}が とても {多|おお}かったです。プールも {人|ひと}が {多|おお}いですから、{川|かわ}で およぎませんか。',
        translation: {
          vi: 'Biển à... Hè năm ngoái mình đi biển, đông người lắm. Bể bơi cũng đông nên bơi ở sông không?',
          en: 'The sea... Last summer I went to the sea, and it was really crowded. The pool is crowded too, so how about swimming in the river?'
        }
      },
      {
        speakerId: 'kaneko',
        ja: '{川|かわ}は ちょっと……。{山|やま}は どうですか。{山|やま}は すずしいですから、さんぽを したいです。',
        translation: {
          vi: 'Sông thì... hơi khó. Lên núi thì sao? Trên núi mát nên mình muốn đi dạo.',
          en: "The river is... not really my thing. How about the mountains? It's cool there, so I'd like to take a walk."
        }
      },
      {
        speakerId: 'han',
        ja: 'いいですね。そうしましょう。',
        translation: {
          vi: 'Hay đấy. Vậy đi.',
          en: "Sounds good. Let's do that."
        }
      }
    ],
    questions: [
      {
        id: 'summer-plans-1',
        prompt: 'きのうの しけんは どうでしたか。',
        choices: [
          '{漢|かん}{字|じ}も カタカナも やさしかったです。',
          '{漢|かん}{字|じ}は やさしかったですが、カタカナは むずかしかったです。',
          '{漢|かん}{字|じ}は むずかしかったですが、カタカナは やさしかったです。',
          '{漢|かん}{字|じ}も カタカナも むずかしかったです。'
        ],
        answer: 1
      },
      {
        id: 'summer-plans-2',
        prompt: 'ハンさんは どうして {海|うみ}へ {行|い}きませんか。',
        choices: [
          '{人|ひと}が {多|おお}かったですから',
          '{川|かわ}で およぎたいですから',
          '{去|きょ}{年|ねん} {行|い}きましたから',
          'プールが {好|す}きですから'
        ],
        answer: 0
      },
      {
        id: 'summer-plans-3',
        prompt: 'ふたりは {夏|なつ}{休|やす}みに どこへ {行|い}きますか。',
        choices: ['{海|うみ}', 'プール', '{川|かわ}', '{山|やま}'],
        answer: 3
      }
    ]
  }
];
