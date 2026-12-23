import type { ListeningExercise } from '@/types/listening.ts';

/**
 * More N5 listening exercises (see `n5.ts`), written by hand the same way: scenes the others do not
 * have, chosen for the words and grammar of the later lessons.
 */
export const N5_LISTENING_PART_3: ListeningExercise[] = [
  {
    id: 'self-introduction',
    kind: 'monologue',
    title: { en: 'Self-introduction', vi: 'Tự giới thiệu' },
    intro: {
      en: 'Park introduces himself on his first day at a new company.',
      vi: 'Park tự giới thiệu trong ngày đầu đi làm ở công ty mới.'
    },
    speakers: [{ id: 'park', name: 'パク', gender: 'male', voice: 21 }],
    lines: [
      {
        speakerId: 'park',
        ja: 'はじめまして。きょうから この {会|かい}{社|しゃ}で はたらきます、パクです。',
        translation: {
          en: 'Nice to meet you. I am Park, and I start working at this company today.',
          vi: 'Xin chào mọi người. Tôi là Park, từ hôm nay tôi làm việc ở công ty này.'
        }
      },
      {
        speakerId: 'park',
        ja: 'かんこくから {来|き}ました。エンジニアです。',
        translation: {
          en: 'I come from South Korea. I am an engineer.',
          vi: 'Tôi đến từ Hàn Quốc. Tôi là kỹ sư.'
        }
      },
      {
        speakerId: 'park',
        ja: '{日|に}{本|ほん}へは、きょねんの {四|し}{月|がつ}に {来|き}ました。',
        translation: {
          en: 'I came to Japan in April last year.',
          vi: 'Tôi đến Nhật vào tháng 4 năm ngoái.'
        }
      },
      {
        speakerId: 'park',
        ja: 'まえは {大|だい}{学|がく}の りょうに すんで いました。{今|いま}は {会|かい}{社|しゃ}の {近|ちか}くの アパートに {一人|ひとり}で すんで います。',
        translation: {
          en: 'I used to live in a university dormitory. Now I live alone in an apartment near the company.',
          vi: 'Trước đây tôi sống ở ký túc xá của trường đại học. Bây giờ tôi sống một mình trong căn hộ gần công ty.'
        }
      },
      {
        speakerId: 'park',
        ja: 'どくしんです。りょうしんと あねは、ソウルに います。',
        translation: {
          en: 'I am single. My parents and my older sister are in Seoul.',
          vi: 'Tôi còn độc thân. Bố mẹ và chị gái tôi ở Seoul.'
        }
      },
      {
        speakerId: 'park',
        ja: 'しゅみは、うたを うたう ことです。',
        translation: { en: 'My hobby is singing.', vi: 'Sở thích của tôi là hát.' }
      },
      {
        speakerId: 'park',
        ja: '{休|やす}みの {日|ひ}は、カラオケに {行|い}ったり、うちで ギターを ひいたり します。',
        translation: {
          en: 'On my days off, I go to karaoke, play the guitar at home, and so on.',
          vi: 'Ngày nghỉ, tôi thường đi hát karaoke, chơi ghi-ta ở nhà.'
        }
      },
      {
        speakerId: 'park',
        ja: '{日|に}{本|ほん}の うたも たくさん おぼえました。',
        translation: {
          en: 'I have learned a lot of Japanese songs too.',
          vi: 'Tôi cũng đã thuộc nhiều bài hát Nhật Bản.'
        }
      },
      {
        speakerId: 'park',
        ja: 'スポーツは やきゅうが {好|す}きですが、とても へたです。',
        translation: {
          en: 'As for sports, I like baseball, but I am very bad at it.',
          vi: 'Về thể thao thì tôi thích bóng chày, nhưng chơi rất dở.'
        }
      },
      {
        speakerId: 'park',
        ja: 'ひらがなと カタカナは だいじょうぶですが、かんじは まだ むずかしいです。',
        translation: {
          en: 'I am fine with hiragana and katakana, but kanji is still hard.',
          vi: 'Hiragana và katakana thì ổn, nhưng kanji vẫn còn khó với tôi.'
        }
      },
      {
        speakerId: 'park',
        ja: 'まいばん、ねる まえに、かんじを {五|いつ}つ おぼえて います。',
        translation: {
          en: 'Every night before going to bed, I learn five kanji.',
          vi: 'Mỗi tối trước khi ngủ, tôi học thuộc 5 chữ kanji.'
        }
      },
      {
        speakerId: 'park',
        ja: 'わからない ことが たくさん ありますから、いろいろ おしえて ください。',
        translation: {
          en: 'There are many things I do not know, so please teach me.',
          vi: 'Còn nhiều điều tôi chưa biết, mong mọi người chỉ bảo thêm.'
        }
      },
      {
        speakerId: 'park',
        ja: 'がんばります。どうぞ よろしく お{願|ねが}いします。',
        translation: {
          en: 'I will do my best. I look forward to working with you.',
          vi: 'Tôi sẽ cố gắng. Rất mong được mọi người giúp đỡ.'
        }
      }
    ],
    questions: [
      {
        id: 'self-introduction-1',
        prompt: 'パクさんは いつ {日|に}{本|ほん}へ {来|き}ましたか。',
        choices: [
          'きょう',
          '{先|せん}{月|げつ}',
          'ことしの {四|し}{月|がつ}',
          'きょねんの {四|し}{月|がつ}'
        ],
        answer: 3
      },
      {
        id: 'self-introduction-2',
        prompt: 'パクさんは {今|いま} どこに すんで いますか。',
        choices: [
          '{大|だい}{学|がく}の りょう',
          '{会|かい}{社|しゃ}の {近|ちか}くの アパート',
          'あねの うち',
          'ソウルの アパート'
        ],
        answer: 1
      },
      {
        id: 'self-introduction-3',
        prompt: 'パクさんの しゅみは {何|なん}ですか。',
        choices: [
          'うたを うたう こと',
          'やきゅうを する こと',
          'りょうりを する こと',
          '{本|ほん}を {読|よ}む こと'
        ],
        answer: 0
      },
      {
        id: 'self-introduction-4',
        prompt: 'やきゅうは どうですか。',
        choices: [
          'じょうずですが、きらいです。',
          '{好|す}きで、じょうずです。',
          '{好|す}きですが、へたです。',
          'した ことが ありません。'
        ],
        answer: 2
      },
      {
        id: 'self-introduction-5',
        prompt: 'パクさんは まいばん {何|なに}を しますか。',
        choices: [
          'カラオケに {行|い}きます。',
          'かんじを おぼえます。',
          'りょうしんに {電|でん}{話|わ}します。',
          'ひらがなを {書|か}きます。'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'shopping',
    kind: 'dialogue',
    title: { en: 'At an electronics shop', vi: 'Ở cửa hàng điện máy' },
    intro: {
      en: 'Dan looks for an electronic dictionary to study Japanese.',
      vi: 'Dan đi tìm mua kim từ điển để học tiếng Nhật.'
    },
    speakers: [
      { id: 'clerk', name: '{店|みせ}の {人|ひと}', gender: 'female', voice: 8 },
      { id: 'dan', name: 'ダン', gender: 'male', voice: 13 }
    ],
    lines: [
      {
        speakerId: 'clerk',
        ja: 'いらっしゃいませ。{何|なに}か おさがしですか。',
        translation: {
          en: 'Welcome. Are you looking for something?',
          vi: 'Kính chào quý khách. Anh đang tìm gì ạ?'
        }
      },
      {
        speakerId: 'dan',
        ja: 'はい。でんしじしょが ほしいんですが……。',
        translation: {
          en: 'Yes. I want an electronic dictionary...',
          vi: 'Vâng. Tôi muốn mua một chiếc kim từ điển...'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'でんしじしょは こちらです。{日|に}{本|ほん}{語|ご}の べんきょうに つかいますか。',
        translation: {
          en: 'Electronic dictionaries are over here. Will you use it to study Japanese?',
          vi: 'Kim từ điển ở đằng này ạ. Anh dùng để học tiếng Nhật ạ?'
        }
      },
      {
        speakerId: 'dan',
        ja: 'ええ。かんじの {読|よ}み{方|かた}を しらべたいです。',
        translation: {
          en: 'Yes. I want to look up how to read kanji.',
          vi: 'Vâng. Tôi muốn tra cách đọc kanji.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'では、これは いかがですか。かんじを ゆびで {書|か}く ことが できます。',
        translation: {
          en: 'Then how about this one? You can write kanji with your finger.',
          vi: 'Vậy cái này thì sao ạ? Anh có thể viết kanji bằng ngón tay.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'わあ、べんりですね。でも、ちょっと おもいです。',
        translation: {
          en: 'Oh, that is handy. But it is a bit heavy.',
          vi: 'Ồ, tiện quá. Nhưng hơi nặng.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'じゃあ、この {白|しろ}いのは どうですか。いちばん かるいですよ。',
        translation: {
          en: 'Then how about this white one? It is the lightest.',
          vi: 'Vậy chiếc màu trắng này thì sao ạ? Nhẹ nhất đấy ạ.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'ほんとうだ、かるい！{英|えい}{語|ご}の じしょも {入|はい}って いますか。',
        translation: {
          en: 'Wow, it really is light! Does it have an English dictionary too?',
          vi: 'Nhẹ thật! Có cả từ điển tiếng Anh trong này không ạ?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'はい。{英|えい}{語|ご}と フランス{語|ご}が {入|はい}って います。おとも きれいですよ。',
        translation: {
          en: 'Yes. It has English and French. The sound is good too.',
          vi: 'Có ạ. Có tiếng Anh và tiếng Pháp. Âm thanh cũng hay lắm ạ.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'いいですね。いくらですか。',
        translation: { en: 'Nice. How much is it?', vi: 'Hay quá. Bao nhiêu tiền vậy ạ?' }
      },
      {
        speakerId: 'clerk',
        ja: '{二|に}{万|まん}{円|えん}ですが、{今|こん}{週|しゅう}は {一|いち}{万|まん}{八|はっ}{千|せん}{円|えん}です。',
        translation: {
          en: 'It is 20,000 yen, but this week it is 18,000 yen.',
          vi: 'Giá 20.000 yên, nhưng tuần này còn 18.000 yên ạ.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'じゃあ、これに します。でんちも いりますか。',
        translation: {
          en: 'Then I will take this one. Do I need batteries too?',
          vi: 'Vậy tôi lấy chiếc này. Có cần mua pin không ạ?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'いいえ、でんちは もう {入|い}れました。すぐ つかう ことが できますよ。',
        translation: {
          en: 'No, I have already put the batteries in. You can use it right away.',
          vi: 'Không ạ, tôi đã lắp pin rồi. Anh dùng được ngay ạ.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'もし こしょうしたら、どう しますか。',
        translation: { en: 'What do I do if it breaks?', vi: 'Nếu bị hỏng thì làm thế nào ạ?' }
      },
      {
        speakerId: 'clerk',
        ja: '{店|みせ}に もって {来|き}て ください。{一|いち}{年|ねん}{間|かん}は、お{金|かね}を はらわなくても いいです。',
        translation: {
          en: 'Please bring it to the shop. For one year, you do not have to pay.',
          vi: 'Anh cứ mang đến cửa hàng. Trong vòng một năm, anh không phải trả tiền ạ.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'それは いいですね。ありがとうございます！',
        translation: { en: 'That is good. Thank you!', vi: 'Vậy thì tốt quá. Cảm ơn chị!' }
      }
    ],
    questions: [
      {
        id: 'shopping-1',
        prompt: 'ダンさんは {何|なに}を しらべたいですか。',
        choices: [
          '{英|えい}{語|ご}の ことば',
          'かんじの {読|よ}み{方|かた}',
          'フランス{語|ご}の うた',
          '{店|みせ}の じゅうしょ'
        ],
        answer: 1
      },
      {
        id: 'shopping-2',
        prompt: 'はじめの でんしじしょは どうして {買|か}いませんでしたか。',
        choices: [
          '{高|たか}かったから',
          '{大|おお}きかったから',
          'おもかったから',
          'こしょうして いたから'
        ],
        answer: 2
      },
      {
        id: 'shopping-3',
        prompt: '{白|しろ}い でんしじしょに {何|なに}{語|ご}の じしょが ありますか。',
        choices: [
          '{英|えい}{語|ご}と フランス{語|ご}',
          '{英|えい}{語|ご}だけ',
          'フランス{語|ご}だけ',
          '{英|えい}{語|ご}と {中|ちゅう}{国|ごく}{語|ご}'
        ],
        answer: 0
      },
      {
        id: 'shopping-4',
        prompt: 'ダンさんは いくら はらいますか。',
        choices: [
          '{八|はっ}{千|せん}{円|えん}',
          '{一|いち}{万|まん}{円|えん}',
          '{一|いち}{万|まん}{八|はっ}{千|せん}{円|えん}',
          '{二|に}{万|まん}{円|えん}'
        ],
        answer: 2
      },
      {
        id: 'shopping-5',
        prompt: 'でんちは どう しますか。',
        choices: [
          'ダンさんが {買|か}います。',
          '{来|らい}{週|しゅう} {買|か}います。',
          'いりません。',
          'もう {入|はい}って います。'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'directions',
    kind: 'directions',
    title: { en: 'Asking the way', vi: 'Hỏi đường' },
    intro: {
      en: 'Tom asks a police officer the way to the city hall.',
      vi: 'Tom hỏi chú cảnh sát đường đến tòa thị chính.'
    },
    speakers: [
      { id: 'tom', name: 'トム', gender: 'male', voice: 12 },
      { id: 'police', name: 'おまわりさん', gender: 'male', voice: 52 }
    ],
    lines: [
      {
        speakerId: 'tom',
        ja: 'すみませんが、しやくしょまで どうやって {行|い}きますか。',
        translation: {
          en: 'Excuse me, how do I get to the city hall?',
          vi: 'Chú ơi cho cháu hỏi, đến tòa thị chính thì đi thế nào ạ?'
        }
      },
      {
        speakerId: 'police',
        ja: 'しやくしょですね。{歩|ある}いて {行|い}きますか。',
        translation: {
          en: 'The city hall, right. Are you walking?',
          vi: 'Tòa thị chính à. Cháu đi bộ hả?'
        }
      },
      {
        speakerId: 'tom',
        ja: 'はい。ちずは ありますが、よく わかりません。',
        translation: {
          en: 'Yes. I have a map, but I cannot really follow it.',
          vi: 'Vâng. Cháu có bản đồ nhưng xem không hiểu lắm ạ.'
        }
      },
      {
        speakerId: 'police',
        ja: 'じゃあ、まず、この {道|みち}を まっすぐ {行|い}って ください。',
        translation: {
          en: 'All right, first go straight along this road.',
          vi: 'Vậy đầu tiên cháu đi thẳng đường này.'
        }
      },
      {
        speakerId: 'police',
        ja: '{大|おお}きい こうさてんが ありますから、しんごうを わたって、{左|ひだり}へ まがって ください。',
        translation: {
          en: 'There is a big intersection, so cross at the traffic light and turn left.',
          vi: 'Có một ngã tư lớn, cháu qua đèn giao thông rồi rẽ trái.'
        }
      },
      {
        speakerId: 'tom',
        ja: 'しんごうを わたって、{左|ひだり}ですね。',
        translation: {
          en: 'Cross at the light, then left.',
          vi: 'Qua đèn giao thông rồi rẽ trái ạ.'
        }
      },
      {
        speakerId: 'police',
        ja: 'ええ。{少|すこ}し {歩|ある}くと、はしが あります。はしを わたると、{右|みぎ}に ふるい じんじゃが ありますよ。',
        translation: {
          en: 'Yes. Walk a little and there is a bridge. When you cross the bridge, there is an old shrine on the right.',
          vi: 'Ừ. Đi một đoạn là đến cây cầu. Qua cầu thì bên phải có một ngôi đền cổ.'
        }
      },
      {
        speakerId: 'tom',
        ja: 'じんじゃですか。',
        translation: { en: 'A shrine?', vi: 'Ngôi đền ạ?' }
      },
      {
        speakerId: 'police',
        ja: 'はい。しやくしょは、じんじゃの となりの {白|しろ}い たてものです。',
        translation: {
          en: 'Yes. The city hall is the white building next to the shrine.',
          vi: 'Đúng rồi. Tòa thị chính là tòa nhà màu trắng bên cạnh ngôi đền.'
        }
      },
      {
        speakerId: 'tom',
        ja: 'どのくらい かかりますか。',
        translation: { en: 'How long does it take?', vi: 'Mất khoảng bao lâu ạ?' }
      },
      {
        speakerId: 'police',
        ja: '{十|じゅう}{五|ご}{分|ふん}ぐらいですね。はしの {近|ちか}くは {車|くるま}が {多|おお}くて あぶないですから、{気|き}を つけて ください。',
        translation: {
          en: 'About fifteen minutes. There are many cars near the bridge and it is dangerous, so be careful.',
          vi: 'Khoảng 15 phút. Gần cây cầu nhiều xe, nguy hiểm lắm nên cháu cẩn thận nhé.'
        }
      },
      {
        speakerId: 'tom',
        ja: 'はい。あの、しやくしょの {中|なか}に、しょくどうは ありますか。',
        translation: {
          en: 'Yes. Um, is there a canteen in the city hall?',
          vi: 'Vâng ạ. Chú ơi, trong tòa thị chính có nhà ăn không ạ?'
        }
      },
      {
        speakerId: 'police',
        ja: 'ええ、ちかに ありますよ。{安|やす}くて おいしいです！',
        translation: {
          en: 'Yes, in the basement. It is cheap and good!',
          vi: 'Có, ở tầng hầm ấy. Vừa rẻ vừa ngon!'
        }
      },
      {
        speakerId: 'tom',
        ja: 'それは いいですね！ありがとうございました。',
        translation: {
          en: 'That is great! Thank you very much.',
          vi: 'Hay quá! Cháu cảm ơn chú ạ.'
        }
      }
    ],
    questions: [
      {
        id: 'directions-1',
        prompt: 'トムさんは どこへ {行|い}きたいですか。',
        choices: ['じんじゃ', 'しやくしょ', '{駅|えき}', 'ぎんこう'],
        answer: 1
      },
      {
        id: 'directions-2',
        prompt: 'こうさてんで どちらへ まがりますか。',
        choices: ['{左|ひだり}', '{右|みぎ}', '{後|うし}ろ', 'まがりません。'],
        answer: 0
      },
      {
        id: 'directions-3',
        prompt: 'はしを わたると、{何|なに}が ありますか。',
        choices: ['{花|はな}や', 'ちゅうしゃじょう', '{高|たか}い ビル', 'ふるい じんじゃ'],
        answer: 3
      },
      {
        id: 'directions-4',
        prompt: 'しやくしょは どんな たてものですか。',
        choices: [
          'ふるい たてもの',
          '{赤|あか}い たてもの',
          '{白|しろ}い たてもの',
          '{小|ちい}さい たてもの'
        ],
        answer: 2
      },
      {
        id: 'directions-5',
        prompt: 'しょくどうは どこに ありますか。',
        choices: [
          'はしの {前|まえ}',
          'しやくしょの ちか',
          'じんじゃの となり',
          'しやくしょの {二|に}{階|かい}'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'class-notice',
    kind: 'announcement',
    title: { en: 'A notice from the teacher', vi: 'Thông báo của cô giáo' },
    intro: {
      en: "The teacher explains tomorrow's visit to the art museum.",
      vi: 'Cô giáo dặn học sinh về buổi đi bảo tàng mỹ thuật ngày mai.'
    },
    speakers: [{ id: 'teacher', name: '{先|せん}{生|せい}', gender: 'female', voice: 109 }],
    lines: [
      {
        speakerId: 'teacher',
        ja: 'みなさん、あしたは びじゅつかんへ {行|い}きます。たいせつな {話|はなし}ですから、よく {聞|き}いて ください。',
        translation: {
          en: 'Everyone, tomorrow we are going to the art museum. This is important, so listen carefully.',
          vi: 'Các em ơi, ngày mai chúng ta đi bảo tàng mỹ thuật. Chuyện này quan trọng nên các em nghe kỹ nhé.'
        }
      },
      {
        speakerId: 'teacher',
        ja: '{朝|あさ} {九|く}{時|じ}に、{駅|えき}の {北|きた}{口|ぐち}に {来|き}て ください。',
        translation: {
          en: 'Please come to the north exit of the station at nine in the morning.',
          vi: '9 giờ sáng, các em có mặt ở cửa bắc nhà ga.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'ちかてつで {行|い}きますから、きっぷを {買|か}わなければ なりません。',
        translation: {
          en: 'We are going by subway, so you have to buy a ticket.',
          vi: 'Chúng ta đi tàu điện ngầm nên các em phải mua vé.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'きっぷは {二|に}{百|ひゃく}{円|えん}です。こまかい お{金|かね}を もって {来|き}て ください。',
        translation: {
          en: 'The ticket is 200 yen. Please bring small change.',
          vi: 'Vé tàu 200 yên. Các em nhớ mang tiền lẻ nhé.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'びじゅつかんの チケットは、{買|か}わなくても いいです。{先|せん}{生|せい}が もう {買|か}いました。',
        translation: {
          en: 'You do not have to buy the museum ticket. I have already bought them.',
          vi: 'Vé vào bảo tàng thì các em không cần mua. Cô đã mua rồi.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'びじゅつかんでは、えに さわっては いけません。しゃしんも だめです。',
        translation: {
          en: 'In the museum, you must not touch the paintings. No photos either.',
          vi: 'Trong bảo tàng, các em không được chạm vào tranh. Cũng không được chụp ảnh.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'でも、ノートに えを かいても いいですよ。',
        translation: {
          en: 'But you may draw in your notebooks.',
          vi: 'Nhưng các em được vẽ vào vở nhé.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'ボールペンは つかわないで ください。えんぴつだけです。',
        translation: {
          en: 'Do not use a ballpoint pen. Pencils only.',
          vi: 'Các em đừng dùng bút bi. Chỉ dùng bút chì thôi.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'えを {見|み}てから、にわで {昼|ひる}ごはんを {食|た}べます。おべんとうを わすれないで くださいね。',
        translation: {
          en: 'After looking at the paintings, we will have lunch in the garden. Do not forget your lunch.',
          vi: 'Xem tranh xong, chúng ta ăn trưa ở ngoài vườn. Các em đừng quên cơm hộp nhé.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'それから、{来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}までに、レポートを {出|だ}して ください。',
        translation: {
          en: 'Then, please hand in a report by Monday next week.',
          vi: 'Sau đó, các em nộp bài báo cáo trước thứ Hai tuần sau.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'いちばん {好|す}きな えに ついて {書|か}きます。みじかくても いいですよ。',
        translation: {
          en: 'Write about the painting you like best. It may be short.',
          vi: 'Các em viết về bức tranh mình thích nhất. Viết ngắn cũng được.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'ねつが ある {人|ひと}は、{学|がっ}{校|こう}に {電|でん}{話|わ}して ください。',
        translation: {
          en: 'If you have a fever, please call the school.',
          vi: 'Bạn nào bị sốt thì gọi điện cho trường nhé.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'では、また あした！',
        translation: { en: 'Well then, see you tomorrow!', vi: 'Vậy hẹn gặp lại các em ngày mai!' }
      }
    ],
    questions: [
      {
        id: 'class-notice-1',
        prompt: 'あした {何|なに}で びじゅつかんへ {行|い}きますか。',
        choices: ['バス', 'ちかてつ', '{歩|ある}いて', '{車|くるま}'],
        answer: 1
      },
      {
        id: 'class-notice-2',
        prompt: '{学|がく}{生|せい}は {何|なに}を {買|か}わなければ なりませんか。',
        choices: ['びじゅつかんの チケット', '{昼|ひる}ごはん', 'えんぴつ', 'ちかてつの きっぷ'],
        answer: 3
      },
      {
        id: 'class-notice-3',
        prompt: 'びじゅつかんで {何|なに}を しても いいですか。',
        choices: [
          'ノートに えを かく こと',
          'しゃしんを とる こと',
          'えに さわる こと',
          'ボールペンを つかう こと'
        ],
        answer: 0
      },
      {
        id: 'class-notice-4',
        prompt: 'どこで {昼|ひる}ごはんを {食|た}べますか。',
        choices: ['{駅|えき}', '{学|がっ}{校|こう}', 'にわ', 'レストラン'],
        answer: 2
      },
      {
        id: 'class-notice-5',
        prompt: 'レポートは いつまでに {出|だ}しますか。',
        choices: [
          'あしたまで',
          '{来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}まで',
          '{今|こん}{週|しゅう}の {金|きん}{曜|よう}{日|び}まで',
          '{来|らい}{月|げつ}まで'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'school-festival',
    kind: 'group',
    title: { en: 'Getting ready for the festival', vi: 'Chuẩn bị cho lễ hội trường' },
    intro: {
      en: 'Mika, Leo and Yuta talk about what to do at the university festival.',
      vi: 'Mika, Leo và Yuta bàn xem sẽ làm gì ở lễ hội của trường đại học.'
    },
    speakers: [
      { id: 'mika', name: 'みか', gender: 'female', voice: 16 },
      { id: 'leo', name: 'レオ', gender: 'male', voice: 11 },
      { id: 'yuta', name: 'ゆうた', gender: 'male', voice: 12 }
    ],
    lines: [
      {
        speakerId: 'mika',
        ja: '{来|らい}{月|げつ}の {大|だい}{学|がく}の おまつりで、{何|なに}を しますか。みんなの いけんを {聞|き}きたいです。',
        translation: {
          en: "What shall we do at the university festival next month? I would like to hear everyone's ideas.",
          vi: 'Lễ hội trường tháng sau, mình làm gì đây? Tớ muốn nghe ý kiến của mọi người.'
        }
      },
      {
        speakerId: 'leo',
        ja: '{食|た}べ{物|もの}の {店|みせ}が いいと {思|おも}います。',
        translation: {
          en: 'I think a food stall would be good.',
          vi: 'Tớ nghĩ mở quầy đồ ăn thì hay đấy.'
        }
      },
      {
        speakerId: 'yuta',
        ja: 'いいですね！てんぷらは どうですか。',
        translation: { en: 'Good idea! How about tempura?', vi: 'Được đấy! Tempura thì sao?' }
      },
      {
        speakerId: 'mika',
        ja: 'てんぷらは おいしいですけど、ちょっと むずかしいでしょう。',
        translation: {
          en: 'Tempura is good, but it is probably a bit difficult.',
          vi: 'Tempura thì ngon thật, nhưng chắc hơi khó.'
        }
      },
      {
        speakerId: 'leo',
        ja: 'じゃあ、ぼくの {国|くに}の おかしは どうですか。あまくて、かんたんですよ。',
        translation: {
          en: 'Then how about a sweet from my country? It is sweet and easy.',
          vi: 'Vậy món bánh ngọt của nước tớ thì sao? Vừa ngọt vừa dễ làm.'
        }
      },
      {
        speakerId: 'yuta',
        ja: 'わあ、{食|た}べたい！{子|こ}どもも {好|す}きだと {思|おも}います。',
        translation: {
          en: 'Oh, I want to eat that! I think children will like it too.',
          vi: 'Oa, tớ muốn ăn quá! Tớ nghĩ trẻ con cũng sẽ thích.'
        }
      },
      {
        speakerId: 'mika',
        ja: 'じゃあ、おかしを {作|つく}りましょう。おんがくは どうしますか。',
        translation: {
          en: "Then let's make the sweets. What about music?",
          vi: 'Vậy mình làm bánh ngọt nhé. Còn âm nhạc thì sao?'
        }
      },
      {
        speakerId: 'yuta',
        ja: 'みんなで ダンスを しませんか。ぼくは きょねん ダンスを ならいました。',
        translation: {
          en: 'Shall we all dance? I took dance lessons last year.',
          vi: 'Cả nhóm mình nhảy đi? Năm ngoái tớ có học nhảy.'
        }
      },
      {
        speakerId: 'mika',
        ja: 'えっ、わたしは ダンスが ぜんぜん できませんけど……。',
        translation: {
          en: 'Oh, but I cannot dance at all...',
          vi: 'Ơ, nhưng tớ chẳng biết nhảy tí nào...'
        }
      },
      {
        speakerId: 'yuta',
        ja: 'だいじょうぶ！れんしゅうしたら、だんだん じょうずに なりますよ。',
        translation: {
          en: 'It is fine! If you practise, you will get better little by little.',
          vi: 'Không sao! Tập thì sẽ dần dần giỏi lên thôi.'
        }
      },
      {
        speakerId: 'leo',
        ja: 'れんしゅうは {水|すい}{曜|よう}{日|び}ですか。ぼくは {水|すい}{曜|よう}{日|び}に アルバイトが あります。',
        translation: {
          en: 'Is practice on Wednesdays? I have a part-time job on Wednesdays.',
          vi: 'Tập vào thứ Tư à? Thứ Tư tớ phải đi làm thêm.'
        }
      },
      {
        speakerId: 'yuta',
        ja: 'じゃあ、{毎|まい}{週|しゅう} {木|もく}{曜|よう}{日|び}の {五|ご}{時|じ}に しましょう。',
        translation: {
          en: "Then let's make it every Thursday at five.",
          vi: 'Vậy chốt 5 giờ thứ Năm hằng tuần nhé.'
        }
      },
      {
        speakerId: 'mika',
        ja: 'わかりました。ポスターは わたしが かきますね。えが {好|す}きですから。',
        translation: {
          en: 'All right. I will draw the poster, since I like drawing.',
          vi: 'Được rồi. Tớ sẽ vẽ áp phích nhé, vì tớ thích vẽ mà.'
        }
      },
      {
        speakerId: 'leo',
        ja: 'ありがとう！{雨|あめ}が {降|ふ}っても、おまつりは ありますか。',
        translation: {
          en: 'Thanks! Is the festival on even if it rains?',
          vi: 'Cảm ơn cậu! Trời mưa thì lễ hội vẫn diễn ra chứ?'
        }
      },
      {
        speakerId: 'mika',
        ja: 'ええ、ありますよ。みんなで がんばりましょう！',
        translation: {
          en: "Yes, it is. Let's all do our best!",
          vi: 'Ừ, vẫn diễn ra. Cả nhóm mình cùng cố gắng nhé!'
        }
      }
    ],
    questions: [
      {
        id: 'school-festival-1',
        prompt: 'どうして てんぷらを {作|つく}りませんか。',
        choices: [
          'おいしくないから',
          '{高|たか}いから',
          'むずかしいから',
          '{子|こ}どもが きらいだから'
        ],
        answer: 2
      },
      {
        id: 'school-festival-2',
        prompt: 'おまつりで {何|なに}を {作|つく}りますか。',
        choices: ['レオさんの {国|くに}の おかし', 'てんぷら', 'アイスクリーム', 'サンドイッチ'],
        answer: 0
      },
      {
        id: 'school-festival-3',
        prompt: 'きょねん ダンスを ならった {人|ひと}は だれですか。',
        choices: ['みかさん', 'レオさん', '{先|せん}{生|せい}', 'ゆうたさん'],
        answer: 3
      },
      {
        id: 'school-festival-4',
        prompt: 'れんしゅうは いつですか。',
        choices: [
          '{毎|まい}{週|しゅう} {水|すい}{曜|よう}{日|び}',
          '{毎|まい}{週|しゅう} {木|もく}{曜|よう}{日|び}',
          '{毎|まい}{週|しゅう} {土|ど}{曜|よう}{日|び}',
          'まいばん'
        ],
        answer: 1
      },
      {
        id: 'school-festival-5',
        prompt: 'みかさんは {何|なに}を かきますか。',
        choices: ['レポート', 'てがみ', 'ポスター', '{名|な}{前|まえ}'],
        answer: 2
      }
    ]
  },
  {
    id: 'winter-holiday',
    kind: 'dialogue',
    title: { en: 'The New Year holiday', vi: 'Kỳ nghỉ Tết' },
    intro: {
      en: 'Nozomi tells Ivan about going back to snowy Hokkaido for the New Year.',
      vi: 'Nozomi kể cho Ivan nghe về chuyến về quê ở Hokkaido đầy tuyết dịp Tết.'
    },
    speakers: [
      { id: 'ivan', name: 'イワン', gender: 'male', voice: 51 },
      { id: 'nozomi', name: 'のぞみ', gender: 'female', voice: 20 }
    ],
    lines: [
      {
        speakerId: 'ivan',
        ja: 'のぞみさん、お{正|しょう}{月|がつ}は どこかへ {行|い}きましたか。',
        translation: {
          en: 'Nozomi, did you go anywhere for the New Year?',
          vi: 'Nozomi này, Tết vừa rồi bạn có đi đâu không?'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'ええ、いなかへ {帰|かえ}りました。ほっかいどうです。',
        translation: {
          en: 'Yes, I went back to my home town. It is in Hokkaido.',
          vi: 'Có, tôi về quê. Quê tôi ở Hokkaido.'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'ほっかいどう！{雪|ゆき}が たくさん {降|ふ}ったでしょう？',
        translation: {
          en: 'Hokkaido! It must have snowed a lot.',
          vi: 'Hokkaido à! Chắc tuyết rơi nhiều lắm nhỉ?'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'はい、まいにち {降|ふ}りました。スキーを したり、おんせんに {入|はい}ったり しました。',
        translation: {
          en: 'Yes, it snowed every day. I went skiing, went to the hot springs, and so on.',
          vi: 'Vâng, ngày nào cũng rơi. Tôi trượt tuyết, đi tắm suối nước nóng.'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'いいですね！ぼくは スキーを した ことが ありません。むずかしいですか。',
        translation: {
          en: 'How nice! I have never skied. Is it difficult?',
          vi: 'Thích quá! Tôi chưa trượt tuyết bao giờ. Có khó không?'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'はじめは むずかしいですけど、だんだん たのしく なりますよ。',
        translation: {
          en: 'It is difficult at first, but it gradually becomes fun.',
          vi: 'Lúc đầu thì khó, nhưng càng về sau càng vui.'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'おいしい {物|もの}も {食|た}べましたか。',
        translation: { en: 'Did you eat good food too?', vi: 'Bạn có được ăn món gì ngon không?' }
      },
      {
        speakerId: 'nozomi',
        ja: 'はい。{母|はは}が すきやきを {作|つく}って くれました。さしみも おいしかったです。',
        translation: {
          en: 'Yes. My mother made sukiyaki for me. The sashimi was good too.',
          vi: 'Có. Mẹ nấu sukiyaki cho tôi ăn. Sashimi cũng ngon lắm.'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'イワンさんは？どこか {行|い}きましたか。',
        translation: {
          en: 'What about you, Ivan? Did you go anywhere?',
          vi: 'Còn Ivan? Bạn có đi đâu không?'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'いいえ、どこも {行|い}きませんでした。つかれて いましたから、りょうで ねて いました。',
        translation: {
          en: 'No, I did not go anywhere. I was tired, so I slept in the dormitory.',
          vi: 'Không, tôi chẳng đi đâu cả. Tôi mệt nên nằm ngủ ở ký túc xá.'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'えっ、ずっとですか。',
        translation: { en: 'What, the whole time?', vi: 'Ơ, suốt cả kỳ nghỉ luôn à?' }
      },
      {
        speakerId: 'ivan',
        ja: 'はい。でも、テレビで すもうを {見|み}ました。おもしろかったです。',
        translation: {
          en: 'Yes. But I watched sumo on TV. It was interesting.',
          vi: 'Vâng. Nhưng tôi có xem sumo trên ti vi. Hay lắm.'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'じゃあ、{来|らい}{年|ねん}は いっしょに ほっかいどうへ {行|い}きませんか。{家|か}{族|ぞく}に しょうかいしますよ。',
        translation: {
          en: 'Then shall we go to Hokkaido together next year? I will introduce you to my family.',
          vi: 'Vậy sang năm mình cùng đi Hokkaido nhé? Tôi sẽ giới thiệu bạn với gia đình.'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'ほんとうですか！ほっかいどうへ {行|い}ったら、スキーを おしえて ください。',
        translation: {
          en: 'Really! When we go to Hokkaido, please teach me to ski.',
          vi: 'Thật à! Đến Hokkaido rồi thì bạn dạy tôi trượt tuyết nhé.'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'もちろん！やくそくですよ。',
        translation: { en: 'Of course! It is a promise.', vi: 'Tất nhiên rồi! Hứa nhé.' }
      }
    ],
    questions: [
      {
        id: 'winter-holiday-1',
        prompt: 'のぞみさんは お{正|しょう}{月|がつ}に どこへ {行|い}きましたか。',
        choices: [
          'きょうと',
          '{外|がい}{国|こく}',
          'ほっかいどう',
          'どこも {行|い}きませんでした。'
        ],
        answer: 2
      },
      {
        id: 'winter-holiday-2',
        prompt: 'だれが すきやきを {作|つく}りましたか。',
        choices: [
          'のぞみさん',
          'のぞみさんの お{母|かあ}さん',
          'イワンさん',
          'のぞみさんの お{父|とう}さん'
        ],
        answer: 1
      },
      {
        id: 'winter-holiday-3',
        prompt: 'イワンさんは お{正|しょう}{月|がつ}に どこに いましたか。',
        choices: ['りょう', '{国|くに}の うち', 'おんせん', '{友|とも}だちの うち'],
        answer: 0
      },
      {
        id: 'winter-holiday-4',
        prompt: 'イワンさんは テレビで {何|なに}を {見|み}ましたか。',
        choices: ['スキー', 'アニメ', 'ニュース', 'すもう'],
        answer: 3
      },
      {
        id: 'winter-holiday-5',
        prompt: '{来|らい}{年|ねん} のぞみさんは {何|なに}を おしえますか。',
        choices: ['りょうり', 'スキー', 'すもう', '{日|に}{本|ほん}{語|ご}'],
        answer: 1
      }
    ]
  },
  {
    id: 'old-watch-story',
    kind: 'story',
    title: { en: "Grandfather's watch", vi: 'Chiếc đồng hồ của ông' },
    intro: {
      en: 'A short story: a watch from his grandfather suddenly stops.',
      vi: 'Một câu chuyện ngắn: chiếc đồng hồ ông tặng bỗng ngừng chạy.'
    },
    speakers: [
      { id: 'narrator', name: 'ナレーター', gender: 'female', voice: 31 },
      { id: 'boy', name: 'なおと', gender: 'male', voice: 12 },
      { id: 'grandpa', name: 'おじいさん', gender: 'male', voice: 53 },
      { id: 'shop', name: 'とけいやの {人|ひと}', gender: 'male', voice: 21 }
    ],
    lines: [
      {
        speakerId: 'narrator',
        ja: 'なおとさんは、{古|ふる}い とけいを もって います。おじいさんが くれた とけいです。',
        translation: {
          en: 'Naoto has an old watch. It is a watch his grandfather gave him.',
          vi: 'Naoto có một chiếc đồng hồ cũ. Đó là chiếc đồng hồ ông tặng.'
        }
      },
      {
        speakerId: 'narrator',
        ja: '{子|こ}どもの とき、なおとさんは {夏|なつ}{休|やす}みに いつも おじいさんの いなかへ {行|い}きました。',
        translation: {
          en: "As a child, Naoto always went to his grandfather's place in the country in the summer holidays.",
          vi: 'Hồi nhỏ, cứ nghỉ hè là Naoto lại về quê với ông.'
        }
      },
      {
        speakerId: 'narrator',
        ja: '{川|かわ}で およいだり、いっしょに つりを したり しました。',
        translation: {
          en: 'He swam in the river, went fishing with his grandfather, and so on.',
          vi: 'Cậu bơi ở sông, cùng ông đi câu cá.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'ある {日|ひ}、おじいさんが {言|い}いました。',
        translation: { en: 'One day, his grandfather said this.', vi: 'Một hôm, ông nói với cậu.' }
      },
      {
        speakerId: 'grandpa',
        ja: 'なおと、この とけいを あげるよ。わたしが {父|ちち}に もらった とけいだ。',
        translation: {
          en: 'Naoto, I am giving you this watch. It is the watch I got from my father.',
          vi: 'Naoto à, ông cho cháu chiếc đồng hồ này. Ngày xưa bố ông tặng cho ông đấy.'
        }
      },
      {
        speakerId: 'boy',
        ja: 'えっ、いいの？ありがとう！たいせつに する！',
        translation: {
          en: 'What, really? Thank you! I will take good care of it!',
          vi: 'Ơ, cho cháu thật ạ? Cháu cảm ơn ông! Cháu sẽ giữ gìn cẩn thận!'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'それから {二|に}{十|じゅう}{年|ねん}が すぎました。なおとさんは {会|かい}{社|しゃ}いんに なりました。',
        translation: {
          en: 'Twenty years went by. Naoto became a company employee.',
          vi: 'Rồi 20 năm trôi qua. Naoto đã trở thành nhân viên công ty.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'きのうの {朝|あさ}、とけいの おとが {聞|き}こえませんでした。',
        translation: {
          en: 'Yesterday morning, he could not hear the sound of the watch.',
          vi: 'Sáng hôm qua, anh không nghe thấy tiếng đồng hồ.'
        }
      },
      {
        speakerId: 'boy',
        ja: 'あれ？うごかない……。こしょうかな。',
        translation: {
          en: 'Huh? It is not moving... Is it broken?',
          vi: 'Ủa? Không chạy nữa... Hay là hỏng rồi?'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'しごとの あとで、なおとさんは {駅|えき}の {前|まえ}の とけいやへ {行|い}きました。',
        translation: {
          en: 'After work, Naoto went to the watch shop in front of the station.',
          vi: 'Tan làm, Naoto đến tiệm đồng hồ trước nhà ga.'
        }
      },
      {
        speakerId: 'shop',
        ja: '{古|ふる}いですが、いい とけいですね。{三|みっ}{日|か} かかりますが、なおす ことが できますよ。',
        translation: {
          en: 'It is old, but it is a good watch. It will take three days, but I can repair it.',
          vi: 'Đồng hồ cũ nhưng tốt lắm. Mất 3 ngày, nhưng tôi sửa được.'
        }
      },
      {
        speakerId: 'boy',
        ja: 'ほんとうですか！よかった……。お{願|ねが}いします！',
        translation: {
          en: 'Really! Thank goodness... Please do!',
          vi: 'Thật ạ! May quá... Nhờ bác ạ!'
        }
      },
      {
        speakerId: 'narrator',
        ja: '{三|みっ}{日|か}あと、とけいは また うごきました。なおとさんは すぐ おじいさんに {電|でん}{話|わ}しました。',
        translation: {
          en: 'Three days later, the watch was working again. Naoto called his grandfather right away.',
          vi: '3 ngày sau, chiếc đồng hồ lại chạy. Naoto gọi ngay cho ông.'
        }
      },
      {
        speakerId: 'boy',
        ja: 'おじいちゃん、とけいを なおして もらったよ！',
        translation: {
          en: 'Grandpa, I had the watch repaired!',
          vi: 'Ông ơi, cháu nhờ người ta sửa được đồng hồ rồi!'
        }
      },
      {
        speakerId: 'grandpa',
        ja: 'そうか、よかった。こんど、その とけいを {見|み}せに {来|き}て。{待|ま}って いるよ。',
        translation: {
          en: 'I see, that is good. Come and show me that watch some time. I will be waiting.',
          vi: 'Thế à, tốt quá. Hôm nào cháu mang đồng hồ về cho ông xem nhé. Ông chờ đấy.'
        }
      },
      {
        speakerId: 'narrator',
        ja: '{次|つぎ}の {週|しゅう}{末|まつ}、なおとさんは ひさしぶりに いなかへ {帰|かえ}りました。',
        translation: {
          en: 'The next weekend, Naoto went back to the country for the first time in a long while.',
          vi: 'Cuối tuần sau, Naoto về quê sau một thời gian dài.'
        }
      }
    ],
    questions: [
      {
        id: 'old-watch-story-1',
        prompt: 'とけいは だれが くれましたか。',
        choices: ['お{父|とう}さん', 'おじいさん', 'お{母|かあ}さん', 'とけいやの {人|ひと}'],
        answer: 1
      },
      {
        id: 'old-watch-story-2',
        prompt: '{子|こ}どもの とき、なおとさんは いなかで {何|なに}を しましたか。',
        choices: ['すいえいと つり', 'スキーと さんぽ', 'つりと サッカー', 'とけいの べんきょう'],
        answer: 0
      },
      {
        id: 'old-watch-story-3',
        prompt: 'きのうの {朝|あさ}、とけいは どう なりましたか。',
        choices: [
          'なくなりました。',
          '{大|おお}きい おとが しました。',
          'うごきませんでした。',
          '{新|あたら}しく なりました。'
        ],
        answer: 2
      },
      {
        id: 'old-watch-story-4',
        prompt: 'なおす {時|じ}{間|かん}は どのくらい かかりましたか。',
        choices: [
          '{一|いち}{日|にち}',
          '{二|ふつ}{日|か}',
          '{三|みっ}{日|か}',
          '{一|いっ}{週|しゅう}{間|かん}'
        ],
        answer: 2
      },
      {
        id: 'old-watch-story-5',
        prompt:
          '{次|つぎ}の {週|しゅう}{末|まつ}、なおとさんは どうして いなかへ {行|い}きましたか。',
        choices: [
          'つりを するから',
          '{夏|なつ}{休|やす}みだから',
          '{新|あたら}しい とけいを {買|か}うから',
          'とけいを {見|み}せるから'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'overtime-call',
    kind: 'phone',
    title: { en: 'Working late', vi: 'Tối nay tăng ca' },
    intro: {
      en: 'Daisuke calls home from the office to tell Aya about the evening.',
      vi: 'Daisuke gọi về nhà từ công ty để báo với Aya chuyện tối nay.'
    },
    speakers: [
      { id: 'daisuke', name: 'だいすけ', gender: 'male', voice: 13 },
      { id: 'aya', name: 'あや', gender: 'female', voice: 8 }
    ],
    lines: [
      {
        speakerId: 'daisuke',
        ja: 'もしもし、あや？{今|いま}、いい？',
        translation: {
          en: 'Hello, Aya? Can you talk now?',
          vi: 'A lô, Aya à? Em nói chuyện được không?'
        }
      },
      {
        speakerId: 'aya',
        ja: 'うん、だいじょうぶ。どうしたの？',
        translation: { en: 'Yes, it is fine. What is up?', vi: 'Ừ, được anh. Có chuyện gì thế?' }
      },
      {
        speakerId: 'daisuke',
        ja: 'ごめん、こんばんも ざんぎょうが あるんだ。',
        translation: {
          en: 'Sorry, I have overtime tonight too.',
          vi: 'Xin lỗi em, tối nay anh lại phải tăng ca.'
        }
      },
      {
        speakerId: 'aya',
        ja: 'えっ、また？{今|こん}{週|しゅう}、{三|さん}{回|かい}{目|め}だよ。',
        translation: {
          en: 'What, again? That is the third time this week.',
          vi: 'Ơ, lại nữa à? Tuần này là lần thứ ba rồi đấy.'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'うん。あしたの かいぎまでに、しりょうを {作|つく}らないと。',
        translation: {
          en: "Yes. I have to make the documents by tomorrow's meeting.",
          vi: 'Ừ. Anh phải làm xong tài liệu trước cuộc họp ngày mai.'
        }
      },
      {
        speakerId: 'aya',
        ja: 'そう……。ばんごはんは？うちで {食|た}べる？',
        translation: {
          en: 'I see... What about dinner? Will you eat at home?',
          vi: 'Vậy à... Còn bữa tối? Anh có ăn ở nhà không?'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'ううん、{会|かい}{社|しゃ}の {近|ちか}くで {牛|ぎゅう}どんでも {食|た}べるよ。',
        translation: {
          en: 'No, I will have a beef bowl or something near the office.',
          vi: 'Không, anh ăn tạm cơm thịt bò gần công ty.'
        }
      },
      {
        speakerId: 'aya',
        ja: 'わかった。あ、こんばんの はいしゃは どうする？{七|しち}{時|じ}に よやくしたよね？',
        translation: {
          en: 'Okay. Oh, what about the dentist tonight? You booked for seven, right?',
          vi: 'Em biết rồi. À, còn hẹn nha sĩ tối nay thì sao? Anh đặt lúc 7 giờ mà?'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'あっ、わすれてた！わるいけど、{電|でん}{話|わ}して くれる？',
        translation: {
          en: 'Oh, I forgot! Sorry, but could you call them for me?',
          vi: 'Chết, anh quên mất! Phiền em gọi điện giúp anh được không?'
        }
      },
      {
        speakerId: 'aya',
        ja: 'いいよ。{土|ど}{曜|よう}{日|び}でも いい？',
        translation: { en: 'Sure. Is Saturday all right?', vi: 'Được. Đổi sang thứ Bảy nhé?' }
      },
      {
        speakerId: 'daisuke',
        ja: 'うん、{土|ど}{曜|よう}{日|び}は ひまだから、{何|なん}{時|じ}でも いいよ。',
        translation: {
          en: 'Yes, I am free on Saturday, so any time is fine.',
          vi: 'Ừ, thứ Bảy anh rảnh nên mấy giờ cũng được.'
        }
      },
      {
        speakerId: 'aya',
        ja: 'せんたくは わたしが したから、おふろの そうじは お{願|ねが}いね。',
        translation: {
          en: 'I did the laundry, so you clean the bath, please.',
          vi: 'Em giặt đồ rồi, nên anh dọn phòng tắm nhé.'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'はい、はい。{十|じゅう}{時|じ}ごろ {帰|かえ}ると {思|おも}う。',
        translation: {
          en: 'Yes, yes. I think I will be home around ten.',
          vi: 'Rồi, rồi. Chắc khoảng 10 giờ anh về.'
        }
      },
      {
        speakerId: 'aya',
        ja: 'じゃあ、くだものを れいぞうこに {入|い}れて おくね。',
        translation: {
          en: 'Then I will put some fruit in the fridge for you.',
          vi: 'Vậy em để sẵn trái cây trong tủ lạnh nhé.'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'ありがとう。じゃあ、また あとで。',
        translation: { en: 'Thanks. See you later, then.', vi: 'Cảm ơn em. Lát nữa gặp nhé.' }
      }
    ],
    questions: [
      {
        id: 'overtime-call-1',
        prompt: 'だいすけさんは こんばん どうして おそく {帰|かえ}りますか。',
        choices: [
          'はいしゃに {行|い}くから',
          'ざんぎょうが あるから',
          '{友|とも}だちと {食|た}べるから',
          '{電|でん}{車|しゃ}が ないから'
        ],
        answer: 1
      },
      {
        id: 'overtime-call-2',
        prompt: 'だいすけさんは どこで ばんごはんを {食|た}べますか。',
        choices: [
          'うち',
          '{会|かい}{社|しゃ}の しょくどう',
          '{駅|えき}の {中|なか}',
          '{会|かい}{社|しゃ}の {近|ちか}く'
        ],
        answer: 3
      },
      {
        id: 'overtime-call-3',
        prompt: 'あやさんは だれに {電|でん}{話|わ}しますか。',
        choices: ['はいしゃ', '{会|かい}{社|しゃ}', 'レストラン', 'お{母|かあ}さん'],
        answer: 0
      },
      {
        id: 'overtime-call-4',
        prompt: 'だいすけさんは うちで {何|なに}を しますか。',
        choices: ['せんたく', 'りょうり', 'おふろの そうじ', '{買|か}い{物|もの}'],
        answer: 2
      },
      {
        id: 'overtime-call-5',
        prompt: 'だいすけさんは {何|なん}{時|じ}ごろ {帰|かえ}りますか。',
        choices: [
          '{七|しち}{時|じ}ごろ',
          '{八|はち}{時|じ}ごろ',
          '{九|く}{時|じ}ごろ',
          '{十|じゅう}{時|じ}ごろ'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'using-the-atm',
    kind: 'dialogue',
    title: { en: 'How to use the ATM', vi: 'Cách dùng máy ATM' },
    intro: {
      en: 'Mei withdraws money from an ATM for the first time, with help from the bank.',
      vi: 'Mei rút tiền ở máy ATM lần đầu, nhờ nhân viên ngân hàng hướng dẫn.'
    },
    speakers: [
      { id: 'mei', name: 'メイ', gender: 'female', voice: 54 },
      { id: 'banker', name: 'ぎんこういん', gender: 'male', voice: 52 }
    ],
    lines: [
      {
        speakerId: 'mei',
        ja: 'すみません。お{金|かね}を {出|だ}したいんですが、この きかいの つかい{方|かた}が わかりません。',
        translation: {
          en: 'Excuse me. I want to take out money, but I do not know how to use this machine.',
          vi: 'Xin lỗi anh. Tôi muốn rút tiền mà không biết dùng máy này.'
        }
      },
      {
        speakerId: 'banker',
        ja: 'はい、おてつだいします。キャッシュカードを もって いますか。',
        translation: {
          en: 'I will help you. Do you have your cash card?',
          vi: 'Vâng, để tôi giúp chị. Chị có mang thẻ ngân hàng không ạ?'
        }
      },
      {
        speakerId: 'mei',
        ja: 'はい、これです。',
        translation: { en: 'Yes, here it is.', vi: 'Có, thẻ đây ạ.' }
      },
      {
        speakerId: 'banker',
        ja: 'では、まず、この {大|おお}きい ボタンを おして ください。',
        translation: {
          en: 'Then first, press this big button.',
          vi: 'Vậy đầu tiên chị bấm nút lớn này.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'これですね。……はい、おしました。',
        translation: {
          en: 'This one, right? ... Yes, I pressed it.',
          vi: 'Nút này nhỉ. ... Vâng, tôi bấm rồi.'
        }
      },
      {
        speakerId: 'banker',
        ja: 'つぎに、カードを ここに {入|い}れて ください。それから、あんしょうばんごうを おします。',
        translation: {
          en: 'Next, put the card in here. Then enter your PIN.',
          vi: 'Tiếp theo chị cho thẻ vào đây. Sau đó bấm mã PIN.'
        }
      },
      {
        speakerId: 'banker',
        ja: 'あんしょうばんごうは、だれにも {言|い}わないで くださいね。',
        translation: {
          en: 'Please do not tell anyone your PIN.',
          vi: 'Chị đừng nói mã PIN cho ai biết nhé.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'はい。……できました。つぎは {何|なん}ですか。',
        translation: {
          en: 'Yes. ... Done. What is next?',
          vi: 'Vâng. ... Xong rồi. Tiếp theo là gì ạ?'
        }
      },
      {
        speakerId: 'banker',
        ja: 'きんがくを おして ください。いくら {出|だ}しますか。',
        translation: {
          en: 'Enter the amount. How much will you take out?',
          vi: 'Chị bấm số tiền. Chị rút bao nhiêu ạ?'
        }
      },
      {
        speakerId: 'mei',
        ja: '{三|さん}{万|まん}{円|えん}です。……あっ、たいへん！{三|さん}{十|じゅう}{万|まん}{円|えん}に なりました！',
        translation: {
          en: '30,000 yen. ... Oh no! It says 300,000 yen!',
          vi: '30.000 yên. ... Ôi, chết rồi! Thành 300.000 yên mất rồi!'
        }
      },
      {
        speakerId: 'banker',
        ja: 'だいじょうぶですよ。かくにんする まえに、なおす ことが できます。',
        translation: {
          en: 'It is all right. You can correct it before you confirm.',
          vi: 'Không sao đâu ạ. Trước khi xác nhận thì vẫn sửa lại được.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'ああ、よかった。{三|さん}{万|まん}{円|えん}……。はい、かくにんしました。',
        translation: {
          en: 'Oh, good. 30,000 yen... Yes, I have confirmed it.',
          vi: 'Ôi, may quá. 30.000 yên... Vâng, tôi xác nhận rồi.'
        }
      },
      {
        speakerId: 'banker',
        ja: 'お{金|かね}が {出|で}ますよ。カードも わすれないで ください。',
        translation: {
          en: 'Your money is coming out. Do not forget your card either.',
          vi: 'Tiền ra rồi đấy ạ. Chị đừng quên lấy cả thẻ nhé.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'わあ、{出|で}ました！あの、{日|にち}{曜|よう}{日|び}も つかう ことが できますか。',
        translation: {
          en: 'Oh, it came out! Um, can I use it on Sundays too?',
          vi: 'Ôi, ra rồi! Anh ơi, Chủ nhật có dùng được không?'
        }
      },
      {
        speakerId: 'banker',
        ja: 'ええ。でも、{日|にち}{曜|よう}{日|び}は {百|ひゃく}{円|えん} かかります。',
        translation: {
          en: 'Yes. But on Sundays it costs 100 yen.',
          vi: 'Được ạ. Nhưng Chủ nhật thì mất phí 100 yên.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'そうですか。じゃあ、また {月|げつ}{曜|よう}{日|び}に {来|き}ます。ありがとうございました！',
        translation: {
          en: 'I see. Then I will come on a Monday again. Thank you very much!',
          vi: 'Vậy à. Thế thì lần sau tôi lại đến vào thứ Hai. Cảm ơn anh!'
        }
      }
    ],
    questions: [
      {
        id: 'using-the-atm-1',
        prompt: 'メイさんは {何|なに}が わかりませんでしたか。',
        choices: [
          'ぎんこうの じゅうしょ',
          'カードの いろ',
          'きかいの つかい{方|かた}',
          'ぎんこうの {休|やす}み'
        ],
        answer: 2
      },
      {
        id: 'using-the-atm-2',
        prompt: 'カードを {入|い}れてから、{何|なに}を しますか。',
        choices: [
          'あんしょうばんごうを おします。',
          '{大|おお}きい ボタンを おします。',
          '{名|な}{前|まえ}を {書|か}きます。',
          'カードを {出|だ}します。'
        ],
        answer: 0
      },
      {
        id: 'using-the-atm-3',
        prompt: 'メイさんは いくら {出|だ}しましたか。',
        choices: [
          '{三|さん}{千|ぜん}{円|えん}',
          '{三|さん}{万|まん}{円|えん}',
          '{十|じゅう}{万|まん}{円|えん}',
          '{三|さん}{十|じゅう}{万|まん}{円|えん}'
        ],
        answer: 1
      },
      {
        id: 'using-the-atm-4',
        prompt: 'メイさんは どうして びっくりしましたか。',
        choices: [
          'カードが なかったから',
          'きかいが とまったから',
          'お{金|かね}が {出|で}なかったから',
          'きんがくが {大|おお}きかったから'
        ],
        answer: 3
      },
      {
        id: 'using-the-atm-5',
        prompt: '{日|にち}{曜|よう}{日|び}は どうですか。',
        choices: [
          'つかう ことが できません。',
          '{百|ひゃく}{円|えん} かかります。',
          '{午|ご}{前|ぜん}だけ つかいます。',
          'お{金|かね}は かかりません。'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'moving-day',
    kind: 'group',
    title: { en: 'Moving day', vi: 'Ngày chuyển nhà' },
    intro: {
      en: 'Tony and Kinoshita help Rie move to a new apartment.',
      vi: 'Tony và Kinoshita đến giúp Rie chuyển sang nhà mới.'
    },
    speakers: [
      { id: 'rie', name: 'りえ', gender: 'female', voice: 2 },
      { id: 'tony', name: 'トニー', gender: 'male', voice: 51 },
      { id: 'kinoshita', name: '{木|きの}{下|した}', gender: 'male', voice: 11 }
    ],
    lines: [
      {
        speakerId: 'rie',
        ja: '{木|きの}{下|した}さん、トニーさん、おはようございます。{手|て}つだいに {来|き}て くれて、ありがとうございます！',
        translation: {
          en: 'Kinoshita, Tony, good morning. Thank you for coming to help me!',
          vi: 'Chào anh Kinoshita, chào Tony. Cảm ơn hai người đã đến giúp tôi!'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: 'いいえ。{会|かい}{社|しゃ}で ワゴン{車|しゃ}を かりて {来|き}ましたよ。',
        translation: {
          en: 'Not at all. I borrowed a van from work.',
          vi: 'Có gì đâu. Tôi mượn được xe van của công ty đây.'
        }
      },
      {
        speakerId: 'tony',
        ja: 'じゃあ、はじめましょう！{何|なに}から {出|だ}しますか。',
        translation: {
          en: "Then let's start! What shall we take out first?",
          vi: 'Vậy bắt đầu thôi! Mình chuyển thứ gì ra trước?'
        }
      },
      {
        speakerId: 'rie',
        ja: 'つくえから お{願|ねが}いします。ちょっと おもいですけど……。',
        translation: {
          en: 'The desk first, please. It is a bit heavy, though...',
          vi: 'Nhờ hai người chuyển cái bàn trước. Hơi nặng một chút...'
        }
      },
      {
        speakerId: 'tony',
        ja: 'だいじょうぶ、ぼくは {力|ちから}が つよいですから！……うわっ、おもい！',
        translation: {
          en: 'It is fine, I am strong! ... Whoa, it is heavy!',
          vi: 'Không sao, tôi khỏe lắm! ... Ối, nặng quá!'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: 'つくえの {中|なか}に {何|なに}か {入|はい}って いますね。',
        translation: {
          en: 'There is something inside the desk.',
          vi: 'Trong bàn có thứ gì đó thì phải.'
        }
      },
      {
        speakerId: 'rie',
        ja: 'あっ、ごめんなさい！ふるい ざっしが たくさん {入|はい}って います。',
        translation: {
          en: 'Oh, I am sorry! It is full of old magazines.',
          vi: 'A, xin lỗi! Trong đó có rất nhiều tạp chí cũ.'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: 'じゃあ、ざっしを {出|だ}してから もちましょう。りえさん、この ざっし、{全|ぜん}{部|ぶ} いりますか。',
        translation: {
          en: "Then let's take the magazines out before we lift it. Rie, do you need all of these magazines?",
          vi: 'Vậy lấy tạp chí ra rồi hãy khiêng. Rie này, chỗ tạp chí này cô có cần hết không?'
        }
      },
      {
        speakerId: 'rie',
        ja: 'いいえ、もう {読|よ}みませんから、すてます。',
        translation: {
          en: 'No, I will not read them any more, so I will throw them away.',
          vi: 'Không, tôi không đọc nữa nên bỏ đi thôi.'
        }
      },
      {
        speakerId: 'tony',
        ja: 'この はこは {何|なん}ですか。',
        translation: { en: 'What is this box?', vi: 'Cái hộp này là gì vậy?' }
      },
      {
        speakerId: 'rie',
        ja: 'おさらと コップです。あぶないですから、ゆっくり お{願|ねが}いしますね。',
        translation: {
          en: 'Plates and glasses. Be careful, slowly please.',
          vi: 'Bát đĩa và cốc. Dễ vỡ lắm nên anh nhẹ tay giúp nhé.'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: '{新|あたら}しい うちは どんな ところですか。',
        translation: { en: 'What is your new place like?', vi: 'Nhà mới của cô thế nào?' }
      },
      {
        speakerId: 'rie',
        ja: '{広|ひろ}い わしつが あります。まどから {海|うみ}が {見|み}えますよ。',
        translation: {
          en: 'It has a spacious Japanese-style room. You can see the sea from the window.',
          vi: 'Có một phòng kiểu Nhật rộng rãi. Từ cửa sổ nhìn thấy biển đấy.'
        }
      },
      {
        speakerId: 'tony',
        ja: 'わあ、いいですね！ぼくも すみたいです。やちんは {高|たか}いですか。',
        translation: {
          en: 'Oh, how nice! I would like to live there too. Is the rent high?',
          vi: 'Ôi, thích quá! Tôi cũng muốn ở đó. Tiền thuê có đắt không?'
        }
      },
      {
        speakerId: 'rie',
        ja: 'いいえ、{駅|えき}から {遠|とお}いですから、{安|やす}いんです。ちょっと ふべんですけど。',
        translation: {
          en: 'No, it is far from the station, so it is cheap. It is a bit inconvenient, though.',
          vi: 'Không, xa nhà ga nên rẻ. Có điều hơi bất tiện.'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: 'さあ、がんばりましょう。おわったら、みんなで おすしを {食|た}べませんか。',
        translation: {
          en: "Right, let's get going. When we finish, shall we all have sushi?",
          vi: 'Nào, cố lên. Xong việc thì cả nhóm mình đi ăn sushi nhé?'
        }
      },
      {
        speakerId: 'tony',
        ja: 'さんせい！もう おなかが すきました。',
        translation: { en: 'Agreed! I am already hungry.', vi: 'Đồng ý! Tôi đói rồi đây.' }
      }
    ],
    questions: [
      {
        id: 'moving-day-1',
        prompt: '{車|くるま}は どう しましたか。',
        choices: [
          'りえさんが {買|か}いました。',
          '{木|きの}{下|した}さんが {会|かい}{社|しゃ}で かりました。',
          'トニーさんの {車|くるま}です。',
          'タクシーを よびました。'
        ],
        answer: 1
      },
      {
        id: 'moving-day-2',
        prompt: 'つくえは どうして おもかったですか。',
        choices: [
          '{大|おお}きかったから',
          'おさらが {入|はい}って いたから',
          'ふるかったから',
          'ざっしが {入|はい}って いたから'
        ],
        answer: 3
      },
      {
        id: 'moving-day-3',
        prompt: 'ざっしは どう しますか。',
        choices: [
          'すてます。',
          '{新|あたら}しい うちで {読|よ}みます。',
          'トニーさんに あげます。',
          '{会|かい}{社|しゃ}へ もって {行|い}きます。'
        ],
        answer: 0
      },
      {
        id: 'moving-day-4',
        prompt: '{新|あたら}しい うちから {何|なに}が {見|み}えますか。',
        choices: ['{山|やま}', '{駅|えき}', '{海|うみ}', '{川|かわ}'],
        answer: 2
      },
      {
        id: 'moving-day-5',
        prompt: 'やちんは どうして {安|やす}いですか。',
        choices: ['せまいから', 'ふるいから', 'くらいから', '{駅|えき}から {遠|とお}いから'],
        answer: 3
      }
    ]
  },
  {
    id: 'transfer-news',
    kind: 'dialogue',
    title: { en: 'A transfer to Kyushu', vi: 'Chuyển công tác' },
    intro: {
      en: 'Murata tells Nishi, a colleague, about moving to Kyushu for work.',
      vi: 'Murata kể với đồng nghiệp Nishi chuyện sắp chuyển công tác đến Kyushu.'
    },
    speakers: [
      { id: 'nishi', name: '{西|にし}', gender: 'female', voice: 46 },
      { id: 'murata', name: 'むらた', gender: 'male', voice: 52 }
    ],
    lines: [
      {
        speakerId: 'nishi',
        ja: 'むらたさん、どう しましたか。{元|げん}{気|き}が ありませんね。',
        translation: {
          en: 'Murata, what is the matter? You do not look very cheerful.',
          vi: 'Anh Murata, anh sao thế? Trông anh không được vui.'
        }
      },
      {
        speakerId: 'murata',
        ja: 'じつは、{来|らい}{月|げつ} てんきんするんです。',
        translation: {
          en: 'Actually, I am being transferred next month.',
          vi: 'Thật ra tháng sau tôi chuyển công tác.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'えっ、てんきん！どこですか。',
        translation: {
          en: 'What, a transfer! Where to?',
          vi: 'Ơ, chuyển công tác ạ! Đi đâu vậy anh?'
        }
      },
      {
        speakerId: 'murata',
        ja: 'きゅうしゅうです。{来|らい}{月|げつ}から、きゅうしゅうの {会|かい}{社|しゃ}で はたらきます。',
        translation: {
          en: 'Kyushu. From next month I will work at the office in Kyushu.',
          vi: 'Kyushu. Từ tháng sau tôi làm ở công ty tại Kyushu.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'そうですか……。おくさんと お{子|こ}さんも いっしょに {行|い}きますか。',
        translation: {
          en: 'I see... Are your wife and child going with you?',
          vi: 'Vậy à... Vợ con anh có đi cùng không?'
        }
      },
      {
        speakerId: 'murata',
        ja: 'いいえ、{子|こ}どもの {学|がっ}{校|こう}が ありますから、つまと {子|こ}どもは とうきょうに います。',
        translation: {
          en: 'No, my child has school, so my wife and child are staying in Tokyo.',
          vi: 'Không, con tôi còn đi học nên vợ và con ở lại Tokyo.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'じゃあ、{一人|ひとり}で……。さびしく なりますね。',
        translation: {
          en: 'Then you are going alone... You will be lonely.',
          vi: 'Vậy là anh đi một mình... Buồn nhỉ.'
        }
      },
      {
        speakerId: 'murata',
        ja: 'ええ。でも、いくら いそがしくても、{毎|まい}{月|つき} {帰|かえ}りたいと {思|おも}います。',
        translation: {
          en: 'Yes. But however busy I am, I want to come home every month.',
          vi: 'Ừ. Nhưng dù bận đến mấy, tháng nào tôi cũng muốn về nhà.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'ひこうきだったら、すぐですよ。しごとは かわりますか。',
        translation: {
          en: 'It is quick by plane. Will your work change?',
          vi: 'Đi máy bay thì nhanh thôi. Công việc có thay đổi không anh?'
        }
      },
      {
        speakerId: 'murata',
        ja: 'はい、かちょうに なります。たぶん たいへんでしょうね。',
        translation: {
          en: 'Yes, I will be a section chief. It will probably be tough.',
          vi: 'Có, tôi lên làm trưởng nhóm. Chắc là sẽ vất vả.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'えっ、かちょうですか！おめでとうございます！すごいですね。',
        translation: {
          en: 'What, a section chief! Congratulations! That is amazing.',
          vi: 'Ơ, trưởng nhóm ạ! Chúc mừng anh! Giỏi quá.'
        }
      },
      {
        speakerId: 'murata',
        ja: 'ありがとう。むずかしくても、がんばりますよ。',
        translation: {
          en: 'Thank you. Even if it is hard, I will do my best.',
          vi: 'Cảm ơn cô. Khó mấy tôi cũng sẽ cố gắng.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'きゅうしゅうへ {行|い}ったら、おいしい {物|もの}を たくさん {食|た}べて くださいね。',
        translation: {
          en: 'When you go to Kyushu, eat lots of good food.',
          vi: 'Đến Kyushu rồi thì anh nhớ ăn nhiều món ngon nhé.'
        }
      },
      {
        speakerId: 'murata',
        ja: 'はい。{西|にし}さん、{長|なが}い {間|あいだ}、いろいろ おせわに なりました。',
        translation: {
          en: 'I will. Nishi, thank you for everything all this time.',
          vi: 'Ừ. Cô Nishi, cảm ơn cô đã giúp đỡ tôi suốt thời gian qua.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'まだ はやいですよ！{来|らい}{週|しゅう}、みんなで パーティーを しますから。',
        translation: {
          en: 'It is still too early for that! We are having a party for you next week.',
          vi: 'Còn sớm mà anh! Tuần sau mọi người còn tổ chức tiệc cho anh nữa.'
        }
      }
    ],
    questions: [
      {
        id: 'transfer-news-1',
        prompt: 'むらたさんは {来|らい}{月|げつ} どう しますか。',
        choices: [
          '{会|かい}{社|しゃ}を やめます。',
          'りょこうに {行|い}きます。',
          'てんきんします。',
          'けっこんします。'
        ],
        answer: 2
      },
      {
        id: 'transfer-news-2',
        prompt: 'むらたさんの {家|か}{族|ぞく}は どう しますか。',
        choices: [
          'いっしょに きゅうしゅうへ {行|い}きます。',
          'とうきょうに います。',
          '{外|がい}{国|こく}へ {行|い}きます。',
          '{毎|まい}{月|つき} きゅうしゅうへ {行|い}きます。'
        ],
        answer: 1
      },
      {
        id: 'transfer-news-3',
        prompt: 'むらたさんは どのくらい うちへ {帰|かえ}りたいですか。',
        choices: ['{毎|まい}{月|つき}', '{毎|まい}{週|しゅう}', '{毎|まい}{年|とし}', 'まいにち'],
        answer: 0
      },
      {
        id: 'transfer-news-4',
        prompt: 'むらたさんは {何|なに}に なりますか。',
        choices: ['しゃちょう', 'ぶちょう', '{先|せん}{生|せい}', 'かちょう'],
        answer: 3
      },
      {
        id: 'transfer-news-5',
        prompt: '{来|らい}{週|しゅう} {何|なに}が ありますか。',
        choices: ['かいぎ', 'りょこう', 'パーティー', 'ひっこし'],
        answer: 2
      }
    ]
  },
  {
    id: 'concert-ticket',
    kind: 'dialogue',
    title: { en: 'Jazz and kabuki', vi: 'Nhạc jazz và kabuki' },
    intro: {
      en: 'Paul invites Yuri to a jazz concert, but she already has plans.',
      vi: 'Paul rủ Yuri đi nghe nhạc jazz, nhưng Yuri đã có hẹn.'
    },
    speakers: [
      { id: 'paul', name: 'ポール', gender: 'male', voice: 13 },
      { id: 'yuri', name: 'ユリ', gender: 'female', voice: 14 }
    ],
    lines: [
      {
        speakerId: 'paul',
        ja: 'ユリさんは、どんな おんがくが {好|す}きですか。',
        translation: {
          en: 'Yuri, what kind of music do you like?',
          vi: 'Yuri thích thể loại nhạc nào?'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'クラシックが {好|す}きです。ジャズも ときどき {聞|き}きます。ポールさんは？',
        translation: {
          en: 'I like classical music. I sometimes listen to jazz too. How about you, Paul?',
          vi: 'Tôi thích nhạc cổ điển. Thỉnh thoảng tôi cũng nghe jazz. Còn anh Paul?'
        }
      },
      {
        speakerId: 'paul',
        ja: 'ぼくは ジャズが {大|だい}{好|す}きです。{兄|あに}に CDを もらってから、まいばん {聞|き}いて います。',
        translation: {
          en: 'I love jazz. I have listened to it every night since I got a CD from my older brother.',
          vi: 'Tôi mê nhạc jazz lắm. Từ khi được anh trai tặng đĩa CD, tối nào tôi cũng nghe.'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'じゃあ、わたしの CDも かして あげましょうか。ふるい ジャズの CDが ありますよ。',
        translation: {
          en: 'Then shall I lend you mine too? I have an old jazz CD.',
          vi: 'Vậy tôi cho anh mượn đĩa của tôi nhé? Tôi có một đĩa jazz xưa.'
        }
      },
      {
        speakerId: 'paul',
        ja: 'えっ、いいんですか。うれしいです！',
        translation: { en: 'Oh, really? I am so happy!', vi: 'Ơ, được à? Thích quá!' }
      },
      {
        speakerId: 'paul',
        ja: 'そうだ。{土|ど}{曜|よう}{日|び}に ジャズの コンサートが あります。いっしょに いかがですか。',
        translation: {
          en: 'Oh, right. There is a jazz concert on Saturday. Would you like to go with me?',
          vi: 'À đúng rồi. Thứ Bảy có buổi hòa nhạc jazz. Bạn đi cùng tôi không?'
        }
      },
      {
        speakerId: 'yuri',
        ja: '{土|ど}{曜|よう}{日|び}ですか。ざんねんですが、その {日|ひ}は かぶきを {見|み}る やくそくが あります。',
        translation: {
          en: 'Saturday? I am sorry, but I have plans to see kabuki that day.',
          vi: 'Thứ Bảy à? Tiếc quá, hôm đó tôi có hẹn đi xem kabuki rồi.'
        }
      },
      {
        speakerId: 'paul',
        ja: 'かぶきですか。いいですね。ごしゅじんと {行|い}きますか。',
        translation: {
          en: 'Kabuki? How nice. Are you going with your husband?',
          vi: 'Kabuki à. Hay nhỉ. Bạn đi với chồng à?'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'いいえ、わたしは けっこんして いませんよ！いもうとと {行|い}きます。',
        translation: {
          en: 'No, I am not married! I am going with my younger sister.',
          vi: 'Không, tôi đã kết hôn đâu! Tôi đi với em gái.'
        }
      },
      {
        speakerId: 'paul',
        ja: 'あ、すみません！かぶきの ことばは わかりますか。',
        translation: {
          en: 'Oh, sorry! Do you understand the language in kabuki?',
          vi: 'A, xin lỗi! Bạn có hiểu lời thoại trong kabuki không?'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'ううん……ぜんぜん わかりません。でも、きものが とても きれいです。',
        translation: {
          en: 'Hmm... I do not understand it at all. But the kimonos are very beautiful.',
          vi: 'Ừm... tôi chẳng hiểu gì cả. Nhưng kimono thì đẹp lắm.'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'ポールさん、コンサートは {何|なん}{時|じ}からですか。',
        translation: {
          en: 'Paul, what time does the concert start?',
          vi: 'Anh Paul, buổi hòa nhạc bắt đầu lúc mấy giờ?'
        }
      },
      {
        speakerId: 'paul',
        ja: 'よる {七|しち}{時|じ}{半|はん}からです。',
        translation: { en: 'At half past seven in the evening.', vi: '7 giờ rưỡi tối.' }
      },
      {
        speakerId: 'yuri',
        ja: 'あ、だいじょうぶです！かぶきは {五|ご}{時|じ}に おわりますから、コンサートにも {行|い}く ことが できますよ。',
        translation: {
          en: 'Oh, that works! Kabuki ends at five, so I can go to the concert too.',
          vi: 'A, vậy thì được! Kabuki kết thúc lúc 5 giờ nên tôi vẫn kịp đi nghe hòa nhạc.'
        }
      },
      {
        speakerId: 'paul',
        ja: 'わあ、よかった！じゃあ、チケットを {三|さん}まい {買|か}いますね。いもうとさんも ぜひ！',
        translation: {
          en: 'Oh, great! Then I will buy three tickets. Your sister must come too!',
          vi: 'Ôi, hay quá! Vậy tôi mua 3 vé nhé. Em gái bạn nhất định phải đến đấy!'
        }
      }
    ],
    questions: [
      {
        id: 'concert-ticket-1',
        prompt: 'ポールさんは だれに CDを もらいましたか。',
        choices: ['ユリさん', 'お{兄|にい}さん', 'お{父|とう}さん', '{友|とも}だち'],
        answer: 1
      },
      {
        id: 'concert-ticket-2',
        prompt: 'ユリさんは {土|ど}{曜|よう}{日|び} だれと かぶきを {見|み}ますか。',
        choices: ['ごしゅじん', 'ポールさん', 'お{母|かあ}さん', 'いもうとさん'],
        answer: 3
      },
      {
        id: 'concert-ticket-3',
        prompt: 'ユリさんは かぶきの {何|なに}が きれいだと {言|い}いましたか。',
        choices: ['きもの', 'おんがく', 'ことば', 'たてもの'],
        answer: 0
      },
      {
        id: 'concert-ticket-4',
        prompt: 'コンサートは {何|なん}{時|じ}からですか。',
        choices: [
          '{五|ご}{時|じ}',
          '{六|ろく}{時|じ}{半|はん}',
          '{七|しち}{時|じ}{半|はん}',
          '{八|はち}{時|じ}'
        ],
        answer: 2
      },
      {
        id: 'concert-ticket-5',
        prompt: 'コンサートに {何|なん}{人|にん}で {行|い}きますか。',
        choices: ['{一人|ひとり}', '{二人|ふたり}', '{三|さん}{人|にん}', '{四|よ}{人|にん}'],
        answer: 2
      }
    ]
  },
  {
    id: 'watching-baseball',
    kind: 'dialogue',
    title: { en: 'Which team will win?', vi: 'Đội nào sẽ thắng?' },
    intro: {
      en: "Maki and Nick talk about tonight's baseball game.",
      vi: 'Maki và Nick nói chuyện về trận bóng chày tối nay.'
    },
    speakers: [
      { id: 'maki', name: 'まき', gender: 'female', voice: 107 },
      { id: 'nick', name: 'ニック', gender: 'male', voice: 21 }
    ],
    lines: [
      {
        speakerId: 'maki',
        ja: 'ニックさん、こんばんの やきゅうの しあい、どちらが かつと {思|おも}いますか。',
        translation: {
          en: "Nick, which team do you think will win tonight's baseball game?",
          vi: 'Nick này, trận bóng chày tối nay anh nghĩ đội nào thắng?'
        }
      },
      {
        speakerId: 'nick',
        ja: 'とうきょうが かつと {思|おも}います。さいきん、とても つよいですから。',
        translation: {
          en: 'I think Tokyo will win. They have been very strong lately.',
          vi: 'Tôi nghĩ Tokyo thắng. Dạo này họ mạnh lắm.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'そうですか。わたしは おおさかだと {思|おも}います。{先|せん}{週|しゅう}、{一|いち}{度|ど}も まけませんでしたよ。',
        translation: {
          en: 'Do you? I think Osaka. They did not lose once last week.',
          vi: 'Vậy à. Tôi thì nghĩ là Osaka. Tuần trước họ không thua trận nào đâu.'
        }
      },
      {
        speakerId: 'nick',
        ja: 'でも、けさの ニュースを {聞|き}きましたか。おおさかの いちばん いい {人|ひと}が びょうきだと {言|い}って いました。',
        translation: {
          en: "But did you hear the news this morning? They said Osaka's best player is ill.",
          vi: 'Nhưng bạn nghe tin sáng nay chưa? Người ta nói cầu thủ giỏi nhất của Osaka bị ốm.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'えっ、ほんとうですか！じゃあ、きっと まけるでしょうね……。',
        translation: {
          en: 'What, really! Then they will surely lose...',
          vi: 'Ơ, thật à! Thế thì chắc chắn thua rồi...'
        }
      },
      {
        speakerId: 'nick',
        ja: 'まだ わかりませんよ。やきゅうは おもしろいですから。',
        translation: {
          en: 'We do not know yet. That is what makes baseball fun.',
          vi: 'Chưa biết được đâu. Bóng chày thú vị ở chỗ đó mà.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'そうですね。しごとの あとで、いっしょに {見|み}ませんか。ビールでも {飲|の}みましょう。',
        translation: {
          en: "That is true. Shall we watch it together after work? Let's have a beer or something.",
          vi: 'Cũng phải. Tan làm mình cùng xem không? Uống bia gì đó nhé.'
        }
      },
      {
        speakerId: 'nick',
        ja: 'いいですね。でも、{六|ろく}{時|じ}まで かいぎに {出|で}なければ なりません。',
        translation: {
          en: 'Good idea. But I have to be in a meeting until six.',
          vi: 'Hay đấy. Nhưng tôi phải họp đến 6 giờ.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'しあいは {六|ろく}{時|じ}{半|はん}からですから、だいじょうぶですよ。',
        translation: {
          en: 'The game starts at half past six, so it is fine.',
          vi: 'Trận đấu bắt đầu lúc 6 giờ rưỡi nên không sao đâu.'
        }
      },
      {
        speakerId: 'nick',
        ja: 'じゃあ、{駅|えき}の {近|ちか}くの {店|みせ}に しませんか。{大|おお}きい テレビが ありますよ。',
        translation: {
          en: 'Then how about the place near the station? It has a big TV.',
          vi: 'Vậy mình đến quán gần nhà ga nhé? Ở đó có ti vi to lắm.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'いいですけど、こんばんは {人|ひと}が {多|おお}いでしょう？',
        translation: {
          en: 'That is fine, but it will be crowded tonight, will it not?',
          vi: 'Cũng được, nhưng tối nay chắc đông người lắm nhỉ?'
        }
      },
      {
        speakerId: 'nick',
        ja: 'じゃあ、すぐ よやくします。もし とうきょうが かったら、ぼくが お{金|かね}を はらいますよ。',
        translation: {
          en: 'Then I will book now. If Tokyo wins, I will pay.',
          vi: 'Vậy tôi đặt chỗ ngay. Nếu Tokyo thắng thì tôi trả tiền cho.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'えっ、ほんとうですか！じゃあ、わたしも とうきょうが かつと {思|おも}います！',
        translation: {
          en: 'What, really! Then I think Tokyo will win too!',
          vi: 'Ơ, thật à! Vậy tôi cũng nghĩ là Tokyo thắng!'
        }
      },
      {
        speakerId: 'nick',
        ja: 'ええっ、まきさん、おおさかは？',
        translation: {
          en: 'What? Maki, what about Osaka?',
          vi: 'Ơ kìa, Maki, thế còn Osaka thì sao?'
        }
      }
    ],
    questions: [
      {
        id: 'watching-baseball-1',
        prompt: 'ニックさんは どちらが かつと {思|おも}いますか。',
        choices: ['とうきょう', 'おおさか', 'どちらも つよくない', 'わからない'],
        answer: 0
      },
      {
        id: 'watching-baseball-2',
        prompt: 'ニックさんは ニュースで {何|なに}を {聞|き}きましたか。',
        choices: [
          'しあいの {時|じ}{間|かん}が かわった こと',
          'とうきょうが まけた こと',
          'いちばん いい {人|ひと}が びょうきの こと',
          '{雨|あめ}で しあいが ない こと'
        ],
        answer: 2
      },
      {
        id: 'watching-baseball-3',
        prompt: 'ニックさんは {六|ろく}{時|じ}まで {何|なに}を しますか。',
        choices: [
          'やきゅうを します。',
          'ビールを {飲|の}みます。',
          '{店|みせ}で {待|ま}ちます。',
          'かいぎに {出|で}ます。'
        ],
        answer: 3
      },
      {
        id: 'watching-baseball-4',
        prompt: 'ふたりは どこで しあいを {見|み}ますか。',
        choices: [
          '{会|かい}{社|しゃ}',
          '{駅|えき}の {近|ちか}くの {店|みせ}',
          'まきさんの うち',
          'やきゅうじょう'
        ],
        answer: 1
      },
      {
        id: 'watching-baseball-5',
        prompt: 'とうきょうが かったら、だれが お{金|かね}を はらいますか。',
        choices: ['まきさん', 'ふたり', 'ニックさん', '{会|かい}{社|しゃ}の {人|ひと}'],
        answer: 2
      }
    ]
  },
  {
    id: 'new-office',
    kind: 'dialogue',
    title: { en: 'Around the new office', vi: 'Tham quan văn phòng mới' },
    intro: {
      en: "On Ann's first day at work, Nakamura shows her around the office.",
      vi: 'Ngày đầu Ann đi làm, Nakamura dẫn đi xem văn phòng.'
    },
    speakers: [
      { id: 'ann', name: 'アン', gender: 'female', voice: 2 },
      { id: 'nakamura', name: '{中|なか}むら', gender: 'male', voice: 52 }
    ],
    lines: [
      {
        speakerId: 'nakamura',
        ja: 'アンさん、おはようございます。じむしょを あんないしますね。',
        translation: {
          en: 'Good morning, Ann. I will show you around the office.',
          vi: 'Chào Ann. Để tôi dẫn cô đi xem văn phòng nhé.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'おはようございます。よろしく お{願|ねが}いします。',
        translation: { en: 'Good morning. Thank you.', vi: 'Chào anh. Nhờ anh ạ.' }
      },
      {
        speakerId: 'nakamura',
        ja: 'アンさんの つくえは、あの まどの {近|ちか}くです。パソコンは もう ありますよ。',
        translation: {
          en: 'Your desk is near that window. The computer is already there.',
          vi: 'Bàn của cô ở gần cửa sổ kia. Có sẵn máy tính rồi đấy.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'わあ、あかるくて いいですね。この たなの {物|もの}は つかっても いいですか。',
        translation: {
          en: 'Oh, it is nice and bright. May I use the things on this shelf?',
          vi: 'Ôi, sáng sủa thích quá. Tôi dùng đồ trên cái kệ này được không ạ?'
        }
      },
      {
        speakerId: 'nakamura',
        ja: 'ええ。はさみや ホッチキス、ふうとうなどが あります。',
        translation: {
          en: 'Yes. There are scissors, staplers, envelopes and so on.',
          vi: 'Được chứ. Có kéo, dập ghim, phong bì các thứ.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'コピーは どこで しますか。',
        translation: { en: 'Where do I make copies?', vi: 'Photocopy thì ở đâu ạ?' }
      },
      {
        speakerId: 'nakamura',
        ja: 'かいぎしつの となりです。かいだんの {前|まえ}には じどうはんばいきも ありますよ。',
        translation: {
          en: 'Next to the meeting room. There is a vending machine in front of the stairs too.',
          vi: 'Cạnh phòng họp. Trước cầu thang còn có máy bán hàng tự động nữa.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'べんりですね。おてあらいは どちらですか。',
        translation: {
          en: 'That is handy. Where is the restroom?',
          vi: 'Tiện quá. Nhà vệ sinh ở đâu ạ?'
        }
      },
      {
        speakerId: 'nakamura',
        ja: 'エレベーターの {後|うし}ろです。',
        translation: { en: 'Behind the lifts.', vi: 'Ở phía sau thang máy.' }
      },
      {
        speakerId: 'ann',
        ja: 'わかりました。しごとは {何|なん}{時|じ}までですか。',
        translation: {
          en: 'I see. What time does work finish?',
          vi: 'Vâng ạ. Làm việc đến mấy giờ ạ?'
        }
      },
      {
        speakerId: 'nakamura',
        ja: '{五|ご}{時|じ}{半|はん}までです。{帰|かえ}る まえに、パソコンと {電|でん}{気|き}を けして くださいね。',
        translation: {
          en: 'Half past five. Please turn off your computer and the lights before you go home.',
          vi: 'Đến 5 giờ rưỡi. Trước khi về, cô nhớ tắt máy tính và đèn nhé.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'はい。あの、あの かたは どなたですか。',
        translation: { en: 'Yes. Um, who is that person?', vi: 'Vâng. Anh ơi, vị kia là ai vậy ạ?' }
      },
      {
        speakerId: 'nakamura',
        ja: 'ああ、しゃちょうですよ。',
        translation: { en: 'Oh, that is the president.', vi: 'À, giám đốc đấy.' }
      },
      {
        speakerId: 'ann',
        ja: 'えっ、しゃちょうですか！わかいですね！',
        translation: { en: 'What, the president! So young!', vi: 'Ơ, giám đốc ạ! Trẻ quá!' }
      },
      {
        speakerId: 'nakamura',
        ja: 'あとで しょうかいしますね。それから、これは アンさんの めいしです。',
        translation: {
          en: 'I will introduce you later. And these are your business cards.',
          vi: 'Lát nữa tôi giới thiệu cho nhé. Còn đây là danh thiếp của cô.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'わあ、わたしの めいし！うれしいです。ありがとうございます！',
        translation: {
          en: 'Oh, my own business cards! I am so happy. Thank you!',
          vi: 'Ôi, danh thiếp của tôi! Vui quá. Cảm ơn anh!'
        }
      }
    ],
    questions: [
      {
        id: 'new-office-1',
        prompt: 'アンさんの つくえは どこに ありますか。',
        choices: [
          'かいだんの {前|まえ}',
          'まどの {近|ちか}く',
          'ドアの となり',
          'かいぎしつの {中|なか}'
        ],
        answer: 1
      },
      {
        id: 'new-office-2',
        prompt: 'コピーは どこで しますか。',
        choices: [
          'かいぎしつの となり',
          'まどの {近|ちか}く',
          'エレベーターの {後|うし}ろ',
          '{二|に}{階|かい}'
        ],
        answer: 0
      },
      {
        id: 'new-office-3',
        prompt: 'エレベーターの {後|うし}ろに {何|なに}が ありますか。',
        choices: ['じどうはんばいき', 'かいぎしつ', 'たな', 'おてあらい'],
        answer: 3
      },
      {
        id: 'new-office-4',
        prompt: '{帰|かえ}る まえに、{何|なに}を しますか。',
        choices: [
          'まどを あけます。',
          'コピーを します。',
          'パソコンと {電|でん}{気|き}を けします。',
          'しゃちょうに {会|あ}います。'
        ],
        answer: 2
      },
      {
        id: 'new-office-5',
        prompt: 'しゃちょうは どんな {人|ひと}ですか。',
        choices: [
          'わかい {人|ひと}',
          'せが {高|たか}い {人|ひと}',
          'めがねの {人|ひと}',
          'こわい {人|ひと}'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'seasons-talk',
    kind: 'dialogue',
    title: { en: 'Which season do you like?', vi: 'Bạn thích mùa nào?' },
    intro: {
      en: 'Emily and Okada talk about the seasons in Japan.',
      vi: 'Emily và Okada nói chuyện về bốn mùa ở Nhật Bản.'
    },
    speakers: [
      { id: 'emily', name: 'エミリー', gender: 'female', voice: 16 },
      { id: 'okada', name: 'おかだ', gender: 'male', voice: 53 }
    ],
    lines: [
      {
        speakerId: 'emily',
        ja: 'おかださんは、きせつの {中|なか}で いつが いちばん {好|す}きですか。',
        translation: {
          en: 'Okada, which season do you like best?',
          vi: 'Bác Okada thích mùa nào nhất ạ?'
        }
      },
      {
        speakerId: 'okada',
        ja: 'あきですね。すずしくて、{食|た}べ{物|もの}も おいしいですから。',
        translation: {
          en: 'Autumn. It is cool, and the food is good too.',
          vi: 'Mùa thu. Trời mát, đồ ăn cũng ngon mà.'
        }
      },
      {
        speakerId: 'emily',
        ja: 'わたしは はるが {好|す}きです。{四|し}{月|がつ}に {友|とも}だちと お{花|はな}{見|み}を しました。',
        translation: {
          en: 'I like spring. In April I went to see the cherry blossoms with friends.',
          vi: 'Cháu thì thích mùa xuân. Hồi tháng 4 cháu đi ngắm hoa anh đào với bạn bè.'
        }
      },
      {
        speakerId: 'okada',
        ja: 'いいですね。どこの こうえんですか。',
        translation: { en: 'How nice. Which park was it?', vi: 'Thích nhỉ. Công viên ở đâu vậy?' }
      },
      {
        speakerId: 'emily',
        ja: 'うえのの こうえんです。とても ゆうめいですね。{人|ひと}が {多|おお}くて、にぎやかでした。',
        translation: {
          en: 'The park in Ueno. It is very famous. It was crowded and lively.',
          vi: 'Công viên ở Ueno ạ. Nổi tiếng lắm. Đông người và nhộn nhịp ạ.'
        }
      },
      {
        speakerId: 'okada',
        ja: 'わたしの まちにも、さくらの きが {三|さん}{百|びゃく}{本|ぼん}ぐらい ありますよ。{川|かわ}の {近|ちか}くです。',
        translation: {
          en: 'In my town there are about three hundred cherry trees too. They are near the river.',
          vi: 'Thị trấn của bác cũng có khoảng 300 cây anh đào đấy. Ở gần sông.'
        }
      },
      {
        speakerId: 'emily',
        ja: '{三|さん}{百|びゃく}{本|ぼん}！{見|み}たいです！',
        translation: {
          en: 'Three hundred! I want to see them!',
          vi: '300 cây ạ! Cháu muốn xem quá!'
        }
      },
      {
        speakerId: 'okada',
        ja: 'あまり ゆうめいじゃ ありませんから、しずかで いい ところですよ。',
        translation: {
          en: 'It is not very famous, so it is a nice, quiet place.',
          vi: 'Chỗ đó không nổi tiếng lắm nên yên tĩnh, dễ chịu.'
        }
      },
      {
        speakerId: 'okada',
        ja: 'あきは もみじも きれいです。{十|じゅう}{一|いち}{月|がつ}の おわりごろが いいですね。',
        translation: {
          en: 'In autumn the maple leaves are beautiful too. Around the end of November is good.',
          vi: 'Mùa thu lá phong cũng đẹp nữa. Khoảng cuối tháng 11 là đẹp nhất.'
        }
      },
      {
        speakerId: 'emily',
        ja: 'じゃあ、あきに {行|い}っても いいですか。',
        translation: { en: 'Then may I come in autumn?', vi: 'Vậy mùa thu cháu đến được không ạ?' }
      },
      {
        speakerId: 'okada',
        ja: 'もちろん！でも、ゆうがたは さむいですから、うわぎを もって {来|き}て くださいね。',
        translation: {
          en: 'Of course! But the evenings are cold, so bring a jacket.',
          vi: 'Tất nhiên rồi! Nhưng chiều tối lạnh nên cháu nhớ mang áo khoác nhé.'
        }
      },
      {
        speakerId: 'emily',
        ja: 'はい。{夏|なつ}は どうですか。{海|うみ}へ {行|い}きますか。',
        translation: {
          en: 'I will. How about summer? Do you go to the sea?',
          vi: 'Vâng ạ. Còn mùa hè thì sao ạ? Bác có đi biển không?'
        }
      },
      {
        speakerId: 'okada',
        ja: 'いいえ、{夏|なつ}は あついですから、どこも {行|い}きません。うちで つめたい ビールを {飲|の}んで います！',
        translation: {
          en: 'No, summer is hot, so I do not go anywhere. I am at home drinking cold beer!',
          vi: 'Không, mùa hè nóng nên bác chẳng đi đâu cả. Bác ở nhà uống bia lạnh!'
        }
      },
      {
        speakerId: 'emily',
        ja: 'それも いいですね！',
        translation: { en: 'That sounds good too!', vi: 'Thế cũng thích ạ!' }
      }
    ],
    questions: [
      {
        id: 'seasons-talk-1',
        prompt: 'おかださんは いつが いちばん {好|す}きですか。',
        choices: ['はる', '{夏|なつ}', 'あき', '{冬|ふゆ}'],
        answer: 2
      },
      {
        id: 'seasons-talk-2',
        prompt: 'エミリーさんは {四|し}{月|がつ}に {何|なに}を しましたか。',
        choices: [
          '{海|うみ}へ {行|い}きました。',
          'お{花|はな}{見|み}を しました。',
          'もみじを {見|み}ました。',
          '{山|やま}へ {行|い}きました。'
        ],
        answer: 1
      },
      {
        id: 'seasons-talk-3',
        prompt: 'おかださんの まちの さくらは どこに ありますか。',
        choices: [
          '{川|かわ}の {近|ちか}く',
          '{駅|えき}の {前|まえ}',
          '{学|がっ}{校|こう}の {中|なか}',
          '{海|うみ}の {近|ちか}く'
        ],
        answer: 0
      },
      {
        id: 'seasons-talk-4',
        prompt: 'もみじは いつごろが いいですか。',
        choices: [
          '{九|く}{月|がつ}の はじめ',
          '{十|じゅう}{月|がつ}の はじめ',
          '{十|じゅう}{月|がつ}の おわり',
          '{十|じゅう}{一|いち}{月|がつ}の おわり'
        ],
        answer: 3
      },
      {
        id: 'seasons-talk-5',
        prompt: 'おかださんは {夏|なつ}に {何|なに}を しますか。',
        choices: [
          '{海|うみ}で およぎます。',
          'りょこうに {行|い}きます。',
          'うちで ビールを {飲|の}みます。',
          'こうえんで {休|やす}みます。'
        ],
        answer: 2
      }
    ]
  },
  {
    id: 'hotel-booking',
    kind: 'phone',
    title: { en: 'Booking a hotel', vi: 'Đặt phòng khách sạn' },
    intro: {
      en: 'Kumar calls a hotel by the sea to book a room for his family.',
      vi: 'Kumar gọi điện đặt phòng cho gia đình ở một khách sạn gần biển.'
    },
    speakers: [
      { id: 'front', name: 'ホテルの {人|ひと}', gender: 'female', voice: 107 },
      { id: 'kumar', name: 'クマール', gender: 'male', voice: 11 }
    ],
    lines: [
      {
        speakerId: 'front',
        ja: 'はい、みどりホテルです。',
        translation: {
          en: 'Hello, this is the Midori Hotel.',
          vi: 'Alo, khách sạn Midori xin nghe.'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'もしもし。へやを よやくしたいんですが……。',
        translation: {
          en: 'Hello. I would like to book a room...',
          vi: 'A lô. Tôi muốn đặt phòng...'
        }
      },
      {
        speakerId: 'front',
        ja: 'ありがとうございます。{何|なん}{日|にち}ですか。',
        translation: {
          en: 'Thank you. For what date?',
          vi: 'Cảm ơn quý khách. Anh đặt ngày nào ạ?'
        }
      },
      {
        speakerId: 'kumar',
        ja: '{来|らい}{月|げつ}の {四|よっ}{日|か}と {五|いつ}{日|か}です。{六|むい}{日|か}の {朝|あさ}に {帰|かえ}ります。',
        translation: {
          en: 'The fourth and fifth of next month. We leave on the morning of the sixth.',
          vi: 'Ngày 4 và ngày 5 tháng sau. Sáng ngày 6 chúng tôi về.'
        }
      },
      {
        speakerId: 'front',
        ja: 'はい。{何|なん}{人|にん}ですか。',
        translation: { en: 'Yes. For how many people?', vi: 'Vâng ạ. Mình đi mấy người ạ?' }
      },
      {
        speakerId: 'kumar',
        ja: '{三|さん}{人|にん}です。つまと {子|こ}どもと {行|い}きます。',
        translation: {
          en: 'Three. I am coming with my wife and child.',
          vi: '3 người. Tôi đi với vợ và con.'
        }
      },
      {
        speakerId: 'front',
        ja: 'わしつと、ベッドの へやと、どちらが いいですか。',
        translation: {
          en: 'Would you like a Japanese-style room or a room with beds?',
          vi: 'Anh muốn phòng kiểu Nhật hay phòng có giường ạ?'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'わしつを お{願|ねが}いします。{子|こ}どもは、まだ ふとんで ねた ことが ありませんから。',
        translation: {
          en: 'A Japanese-style room, please. My child has never slept on a futon.',
          vi: 'Cho tôi phòng kiểu Nhật. Con tôi chưa ngủ nệm futon bao giờ.'
        }
      },
      {
        speakerId: 'front',
        ja: 'わかりました。{一|いち}{日|にち} {一|いち}{万|まん}{六|ろく}{千|せん}{円|えん}です。{朝|あさ}ごはんも {入|はい}って います。',
        translation: {
          en: 'All right. It is 16,000 yen a day. Breakfast is included.',
          vi: 'Vâng ạ. Một ngày 16.000 yên. Đã gồm bữa sáng ạ.'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'いいですね。{駅|えき}から ホテルまで {歩|ある}く ことが できますか。',
        translation: {
          en: 'That is nice. Can we walk from the station to the hotel?',
          vi: 'Tốt quá. Từ nhà ga đi bộ đến khách sạn được không?'
        }
      },
      {
        speakerId: 'front',
        ja: 'ちょっと {遠|とお}いです。{駅|えき}に ついたら、{電|でん}{話|わ}を ください。{車|くるま}で むかえに {行|い}きますよ。',
        translation: {
          en: 'It is a bit far. When you arrive at the station, please call us. We will come and pick you up by car.',
          vi: 'Hơi xa ạ. Khi nào đến ga, anh gọi cho chúng tôi nhé. Chúng tôi sẽ lái xe ra đón.'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'えっ、いいんですか。たすかります。',
        translation: { en: 'Oh, really? That is a big help.', vi: 'Ồ, được ạ? Thế thì đỡ quá.' }
      },
      {
        speakerId: 'kumar',
        ja: 'あの、ホテルの {近|ちか}くに、{子|こ}どもが あそぶ ところは ありますか。',
        translation: {
          en: 'Um, is there a place near the hotel where children can play?',
          vi: 'Chị ơi, gần khách sạn có chỗ nào cho trẻ con chơi không?'
        }
      },
      {
        speakerId: 'front',
        ja: 'ええ、ホテルの {前|まえ}は {海|うみ}です。{夏|なつ}は およぐ ことも できますよ。',
        translation: {
          en: 'Yes, the sea is right in front of the hotel. In summer you can swim too.',
          vi: 'Có ạ, trước khách sạn là biển. Mùa hè còn bơi được nữa.'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'わあ、{子|こ}どもは {海|うみ}が {大|だい}{好|す}きです！あ、{名|な}{前|まえ}は クマールです。',
        translation: {
          en: 'Oh, my child loves the sea! Ah, my name is Kumar.',
          vi: 'Ôi, con tôi thích biển lắm! À, tôi tên là Kumar.'
        }
      },
      {
        speakerId: 'front',
        ja: 'クマールさまですね。では、{四|よっ}{日|か}に お{待|ま}ちして います。',
        translation: {
          en: 'Mr. Kumar. We look forward to seeing you on the fourth, then.',
          vi: 'Vâng, anh Kumar. Hẹn gặp anh vào ngày 4 ạ.'
        }
      }
    ],
    questions: [
      {
        id: 'hotel-booking-1',
        prompt: 'クマールさんは いつ うちへ {帰|かえ}りますか。',
        choices: ['{四|よっ}{日|か}', '{五|いつ}{日|か}', '{六|むい}{日|か}', '{八|よう}{日|か}'],
        answer: 2
      },
      {
        id: 'hotel-booking-2',
        prompt: 'ホテルへ だれが {行|い}きますか。',
        choices: [
          'クマールさんだけ',
          'クマールさんと おくさんと {子|こ}ども',
          'クマールさんと {友|とも}だち',
          'クマールさんと りょうしん'
        ],
        answer: 1
      },
      {
        id: 'hotel-booking-3',
        prompt: 'クマールさんは どうして わしつが いいですか。',
        choices: [
          'ベッドの へやが ないから',
          'わしつが {安|やす}いから',
          'ひろい へやが {好|す}きだから',
          '{子|こ}どもが ふとんで ねた ことが ないから'
        ],
        answer: 3
      },
      {
        id: 'hotel-booking-4',
        prompt: '{駅|えき}から ホテルまで {何|なに}で {行|い}きますか。',
        choices: ['ホテルの {車|くるま}', 'バス', '{電|でん}{車|しゃ}', '{歩|ある}いて'],
        answer: 0
      },
      {
        id: 'hotel-booking-5',
        prompt: 'ホテルの {前|まえ}に {何|なに}が ありますか。',
        choices: ['{山|やま}', '{川|かわ}', '{海|うみ}', 'こうえん'],
        answer: 2
      }
    ]
  }
];
