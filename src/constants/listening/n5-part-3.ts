import type { Bilingual } from '@/i18n/bilingual.ts';
import type { ListeningExercise } from '@/types/listening.ts';

/**
 * More N5 listening exercises (see `n5.ts`), written by hand the same way: scenes the others do not
 * have, chosen for the words and grammar of the later lessons.
 */
export const N5_LISTENING_PART_3: ListeningExercise<Bilingual>[] = [
  {
    id: 'part-time-job-message',
    kind: 'monologue',
    afterLesson: 25,
    title: {
      vi: 'Lời nhắn về việc làm thêm',
      en: 'A message about the part-time job'
    },
    intro: {
      vi: 'Hoa vừa được nhận làm thêm ở quán cà phê Sakura. Chị Kimura ở quán để lại lời nhắn thoại dặn dò trước buổi làm đầu tiên.',
      en: 'Hoa has just been taken on part-time at Café Sakura. Ms. Kimura from the café leaves her a voice message before her first shift.'
    },
    speakers: [
      {
        id: 'kimura',
        name: 'きむら',
        gender: 'female',
        voice: 10
      }
    ],
    lines: [
      {
        speakerId: 'kimura',
        ja: 'もしもし、ホアさん。カフェ・さくらの きむらです。きのうは ありがとうございました。',
        translation: {
          vi: 'A lô, Hoa ơi. Chị là Kimura ở quán cà phê Sakura. Hôm qua cảm ơn em nhé.',
          en: 'Hello, Hoa. This is Kimura from Café Sakura. Thank you for coming in yesterday.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'アルバイトの ことを {話|はな}しますから、よく {聞|き}いて ください。',
        translation: {
          vi: 'Chị nói về việc làm thêm, em nghe kỹ nhé.',
          en: 'I am going to tell you about the job, so please listen carefully.'
        }
      },
      {
        speakerId: 'kimura',
        ja: '{仕|し}{事|ごと}は {来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}からです。……あ、ちがいます。{月|げつ}{曜|よう}{日|び}は {店|みせ}が {休|やす}みですから、{火|か}{曜|よう}{日|び}からです。',
        translation: {
          vi: 'Em bắt đầu làm từ thứ hai tuần sau. ... À, không phải. Thứ hai quán nghỉ, nên là từ thứ ba.',
          en: 'You start next Monday. ... Oh, sorry, that is wrong. The café is closed on Mondays, so you start on Tuesday.'
        }
      },
      {
        speakerId: 'kimura',
        ja: '{店|みせ}は {十|じゅう}{時|じ}に {開|あ}けますから、アルバイトの {人|ひと}は いつも {九|く}{時|じ}{半|はん}に {来|き}ます。',
        translation: {
          vi: 'Quán mở cửa lúc 10 giờ, nên người làm thêm lúc nào cũng đến lúc 9 giờ rưỡi.',
          en: 'We open the café at ten, so the part-timers always come at half past nine.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'でも、{一|いち}{日|にち}{目|め}は {九|く}{時|じ}に {来|き}て ください。{店|みせ}の {中|なか}を {見|み}せてから、{仕|し}{事|ごと}を {教|おし}えます。',
        translation: {
          vi: 'Nhưng ngày đầu tiên em hãy đến lúc 9 giờ. Chị dẫn em xem bên trong quán rồi mới chỉ việc.',
          en: 'But on your first day, please come at nine. I will show you around the café and then teach you the work.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'ホアさんの {仕|し}{事|ごと}は {火|か}{曜|よう}{日|び}と {木|もく}{曜|よう}{日|び}と {土|ど}{曜|よう}{日|び}、{一|いっ}{週|しゅう}{間|かん}に {三|さん}かいです。{時|じ}{間|かん}は {九|く}{時|じ}{半|はん}から {二|に}{時|じ}までです。',
        translation: {
          vi: 'Em làm thứ ba, thứ năm và thứ bảy, một tuần 3 buổi. Giờ làm từ 9 giờ rưỡi đến 2 giờ.',
          en: 'You work on Tuesdays, Thursdays and Saturdays, three times a week, from half past nine to two.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'お{金|かね}は {一|いち}{時|じ}{間|かん} {千|せん}{円|えん}です。{土|ど}{曜|よう}{日|び}は {人|ひと}が {多|おお}いですから、{千|せん}{百|ひゃく}{円|えん}に なります。',
        translation: {
          vi: 'Tiền công là 1.000 yên một giờ. Thứ bảy đông khách nên thành 1.100 yên.',
          en: 'The pay is 1,000 yen an hour. Saturdays are busy, so it goes up to 1,100 yen.'
        }
      },
      {
        speakerId: 'kimura',
        ja: '{昼|ひる}ごはんは {店|みせ}で {食|た}べる ことが できます。いつもは {八|はっ}{百|ぴゃく}{円|えん}ですが、アルバイトの {人|ひと}は {三|さん}{百|びゃく}{円|えん}です。',
        translation: {
          vi: 'Bữa trưa em có thể ăn ở quán. Bình thường là 800 yên, nhưng người làm thêm chỉ trả 300 yên.',
          en: 'You can have lunch at the café. It is normally 800 yen, but for part-timers it is 300 yen.'
        }
      },
      {
        speakerId: 'kimura',
        ja: '{服|ふく}は {黒|くろ}い ズボンと {黒|くろ}い くつ、{黒|くろ}い ぼうしです。なかったら、{買|か}って ください。',
        translation: {
          vi: 'Trang phục là quần đen, giày đen và mũ đen. Nếu chưa có thì em mua nhé.',
          en: 'The uniform is black pants, black shoes and a black cap. If you do not have them, please buy them.'
        }
      },
      {
        speakerId: 'kimura',
        ja: '{白|しろ}い シャツと エプロンは {店|みせ}に ありますから、{買|か}わなくても いいです。',
        translation: {
          vi: 'Áo sơ mi trắng và tạp dề thì quán có sẵn, em không cần mua.',
          en: 'The white shirt and the apron are at the café, so you do not need to buy those.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'それから、{一|いち}{日|にち}{目|め}に {銀|ぎん}{行|こう}の カードを {持|も}って {来|き}て ください。お{金|かね}は {二|に}{十|じゅう}{五|ご}{日|にち}に {銀|ぎん}{行|こう}に {入|い}れます。',
        translation: {
          vi: 'Với lại, ngày đầu tiên em mang thẻ ngân hàng đến nhé. Tiền công thì ngày 25 quán chuyển vào tài khoản cho em.',
          en: 'Also, please bring your bank card on the first day. Your pay goes into your bank account on the 25th.'
        }
      },
      {
        speakerId: 'kimura',
        ja: '{店|みせ}は {駅|えき}から {歩|ある}いて {五|ご}{分|ふん}です。{自|じ}{転|てん}{車|しゃ}で {来|き}ても いいです。{店|みせ}の うしろに {止|と}めて ください。',
        translation: {
          vi: 'Quán cách ga 5 phút đi bộ. Em đi xe đạp đến cũng được, dựng xe ở phía sau quán nhé.',
          en: 'The café is a five-minute walk from the station. You may come by bicycle; please park it behind the café.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'でも、{車|くるま}は だめです。{店|みせ}の {近|ちか}くに ちゅうしゃじょうが ありませんから。',
        translation: {
          vi: 'Nhưng ô tô thì không được, vì gần quán không có bãi đỗ xe.',
          en: 'But not by car: there is no parking near the café.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'わからない ことが あったら、{店|みせ}に {電|でん}{話|わ}して ください。{店|みせ}の {電|でん}{話|わ}は {朝|あさ} {九|く}{時|じ}から {夜|よる} {八|はち}{時|じ}までです。',
        translation: {
          vi: 'Có gì chưa rõ thì em gọi điện đến quán nhé. Quán nghe điện thoại từ 9 giờ sáng đến 8 giờ tối.',
          en: 'If there is anything you do not understand, please call the café. The phone is answered from nine in the morning to eight at night.'
        }
      },
      {
        speakerId: 'kimura',
        ja: 'じゃあ、{来|らい}{週|しゅう}、{待|ま}って います。いっしょに がんばりましょう。',
        translation: {
          vi: 'Vậy nhé, tuần sau chị đợi em. Chị em mình cùng cố gắng nhé!',
          en: "See you next week, then. Let's do our best together!"
        }
      }
    ],
    questions: [
      {
        id: 'part-time-job-message-1',
        prompt: 'ホアさんは いつから アルバイトを しますか。',
        choices: [
          '{来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}',
          '{来|らい}{週|しゅう}の {火|か}{曜|よう}{日|び}',
          '{来|らい}{週|しゅう}の {木|もく}{曜|よう}{日|び}',
          '{来|らい}{週|しゅう}の {土|ど}{曜|よう}{日|び}'
        ],
        answer: 1
      },
      {
        id: 'part-time-job-message-2',
        prompt:
          'アルバイトの {一|いち}{日|にち}{目|め}、ホアさんは {何|なん}{時|じ}に {店|みせ}へ {行|い}きますか。',
        choices: [
          '{九|く}{時|じ}',
          '{九|く}{時|じ}{半|はん}',
          '{十|じゅう}{時|じ}',
          '{二|に}{時|じ}'
        ],
        answer: 0
      },
      {
        id: 'part-time-job-message-3',
        prompt: '{土|ど}{曜|よう}{日|び}は {一|いち}{時|じ}{間|かん} いくらですか。',
        choices: [
          '{三|さん}{百|びゃく}{円|えん}',
          '{八|はっ}{百|ぴゃく}{円|えん}',
          '{千|せん}{百|ひゃく}{円|えん}',
          '{千|せん}{円|えん}'
        ],
        answer: 2
      },
      {
        id: 'part-time-job-message-4',
        prompt: 'ホアさんは {何|なに}を {買|か}わなくても いいですか。',
        choices: [
          '{黒|くろ}い ズボン',
          '{黒|くろ}い くつ',
          '{黒|くろ}い ぼうし',
          '{白|しろ}い シャツ'
        ],
        answer: 3
      },
      {
        id: 'part-time-job-message-5',
        prompt: '{店|みせ}の {電|でん}{話|わ}は {何|なん}{時|じ}までですか。',
        choices: ['{二|に}{時|じ}', '{九|く}{時|じ}', '{八|はち}{時|じ}', '{十|じゅう}{時|じ}'],
        answer: 2
      }
    ]
  },
  {
    id: 'shopping',
    kind: 'dialogue',
    afterLesson: 25,
    title: {
      vi: 'Ở cửa hàng điện máy',
      en: 'At an electronics shop'
    },
    intro: {
      vi: 'Dan đi tìm mua kim từ điển để học tiếng Nhật.',
      en: 'Dan looks for an electronic dictionary to study Japanese.'
    },
    speakers: [
      {
        id: 'clerk',
        name: '{店|みせ}の {人|ひと}',
        gender: 'female',
        voice: 8
      },
      {
        id: 'dan',
        name: 'ダン',
        gender: 'male',
        voice: 13
      }
    ],
    lines: [
      {
        speakerId: 'clerk',
        ja: 'いらっしゃいませ。{何|なに}か おさがしですか。',
        translation: {
          vi: 'Kính chào quý khách. Anh đang tìm gì đó phải không ạ?',
          en: 'Welcome. Are you looking for something?'
        }
      },
      {
        speakerId: 'dan',
        ja: 'はい。でんしじしょが ほしいんですが……。',
        translation: {
          vi: 'Vâng. Tôi muốn mua một chiếc kim từ điển...',
          en: 'Yes. I want an electronic dictionary...'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'でんしじしょは こちらです。{日|に}{本|ほん}{語|ご}の べんきょうに つかいますか。',
        translation: {
          vi: 'Kim từ điển ở đằng này ạ. Anh dùng để học tiếng Nhật ạ?',
          en: 'Electronic dictionaries are over here. Will you use it to study Japanese?'
        }
      },
      {
        speakerId: 'dan',
        ja: 'ええ。かんじの {読|よ}み{方|かた}を しらべたいです。',
        translation: {
          vi: 'Vâng. Tôi muốn tra cách đọc kanji.',
          en: 'Yes. I want to look up how to read kanji.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'では、これは いかがですか。かんじを ゆびで {書|か}く ことが できます。',
        translation: {
          vi: 'Vậy cái này thì sao ạ? Anh có thể viết kanji bằng ngón tay.',
          en: 'Then how about this one? You can write kanji with your finger.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'わあ、べんりですね。でも、ちょっと おもいです。',
        translation: {
          vi: 'Ồ, tiện quá. Nhưng hơi nặng.',
          en: 'Oh, that is handy. But it is a bit heavy.'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'じゃあ、この {白|しろ}いのは どうですか。いちばん かるいですよ。',
        translation: {
          vi: 'Vậy chiếc màu trắng này thì sao ạ? Nhẹ nhất đấy ạ.',
          en: 'Then how about this white one? It is the lightest.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'ほんとうだ、かるい！{英|えい}{語|ご}の じしょも {入|はい}って いますか。',
        translation: {
          vi: 'Nhẹ thật! Có cả từ điển tiếng Anh trong này không ạ?',
          en: 'Wow, it really is light! Does it have an English dictionary too?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'はい。{英|えい}{語|ご}と フランス{語|ご}が {入|はい}って います。おとも きれいですよ。',
        translation: {
          vi: 'Có ạ. Có tiếng Anh và tiếng Pháp. Âm thanh cũng rõ lắm ạ.',
          en: 'Yes. It has English and French. The sound is clear too.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'いいですね。いくらですか。',
        translation: {
          vi: 'Hay quá. Bao nhiêu tiền vậy ạ?',
          en: 'Nice. How much is it?'
        }
      },
      {
        speakerId: 'clerk',
        ja: '{二|に}{万|まん}{円|えん}ですが、{今|こん}{週|しゅう}は {一|いち}{万|まん}{八|はっ}{千|せん}{円|えん}です。',
        translation: {
          vi: 'Giá 20.000 yên, nhưng tuần này còn 18.000 yên ạ.',
          en: 'It is 20,000 yen, but this week it is 18,000 yen.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'じゃあ、これに します。でんちも いりますか。',
        translation: {
          vi: 'Vậy tôi lấy chiếc này. Có cần mua pin không ạ?',
          en: 'Then I will take this one. Do I need batteries too?'
        }
      },
      {
        speakerId: 'clerk',
        ja: 'いいえ、でんちは もう {入|い}れました。すぐ つかう ことが できますよ。',
        translation: {
          vi: 'Không ạ, tôi đã lắp pin rồi. Anh dùng được ngay ạ.',
          en: 'No, I have already put the batteries in. You can use it right away.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'もし こしょうしたら、どう しますか。',
        translation: {
          vi: 'Nếu bị hỏng thì làm thế nào ạ?',
          en: 'What do I do if it breaks?'
        }
      },
      {
        speakerId: 'clerk',
        ja: '{店|みせ}に もって {来|き}て ください。{一|いち}{年|ねん}{間|かん}は、お{金|かね}を はらわなくても いいです。',
        translation: {
          vi: 'Anh cứ mang đến cửa hàng. Trong vòng một năm, anh không phải trả tiền ạ.',
          en: 'Please bring it to the shop. For one year, you do not have to pay.'
        }
      },
      {
        speakerId: 'dan',
        ja: 'それは いいですね。ありがとうございます！',
        translation: {
          vi: 'Vậy thì tốt quá. Cảm ơn chị!',
          en: 'That is good. Thank you!'
        }
      }
    ],
    questions: [
      {
        id: 'shopping-1',
        prompt: 'ダンさんは {何|なに}を しらべたいですか。',
        choices: [
          '{英|えい}{語|ご}の ことばの いみ',
          'かんじの {読|よ}み{方|かた}',
          'かんじの {書|か}き{方|かた}',
          '{日|に}{本|ほん}{語|ご}の ことばの いみ'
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
          '{店|みせ}の {人|ひと}が これから {入|い}れます。',
          'もう {入|はい}って います。'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'directions',
    kind: 'directions',
    afterLesson: 23,
    title: {
      vi: 'Hỏi đường',
      en: 'Asking the way'
    },
    intro: {
      vi: 'Tom hỏi chú cảnh sát đường đi.',
      en: 'Tom asks a police officer the way.'
    },
    speakers: [
      {
        id: 'tom',
        name: 'トム',
        gender: 'male',
        voice: 12
      },
      {
        id: 'police',
        name: 'おまわりさん',
        gender: 'male',
        voice: 52
      }
    ],
    lines: [
      {
        speakerId: 'tom',
        ja: 'すみませんが、しやくしょまで どうやって {行|い}きますか。',
        translation: {
          vi: 'Chú ơi cho cháu hỏi, đến tòa thị chính thì đi thế nào ạ?',
          en: 'Excuse me, how do I get to the city hall?'
        }
      },
      {
        speakerId: 'police',
        ja: 'しやくしょですね。{歩|ある}いて {行|い}きますか。',
        translation: {
          vi: 'Tòa thị chính à. Cháu đi bộ hả?',
          en: 'The city hall, right. Are you walking?'
        }
      },
      {
        speakerId: 'tom',
        ja: 'はい。ちずは ありますが、よく わかりません。',
        translation: {
          vi: 'Vâng. Cháu có bản đồ nhưng xem không hiểu lắm ạ.',
          en: 'Yes. I have a map, but I cannot really follow it.'
        }
      },
      {
        speakerId: 'police',
        ja: 'じゃあ、まず、この {道|みち}を まっすぐ {行|い}って ください。',
        translation: {
          vi: 'Vậy đầu tiên cháu đi thẳng đường này.',
          en: 'All right, first go straight along this road.'
        }
      },
      {
        speakerId: 'police',
        ja: '{大|おお}きい こうさてんが ありますから、しんごうを わたって、{左|ひだり}へ まがって ください。',
        translation: {
          vi: 'Có một ngã tư lớn, cháu qua đèn giao thông rồi rẽ trái.',
          en: 'There is a big intersection, so cross at the traffic light and turn left.'
        }
      },
      {
        speakerId: 'tom',
        ja: 'しんごうを わたって、{左|ひだり}ですね。',
        translation: {
          vi: 'Qua đèn giao thông rồi rẽ trái ạ.',
          en: 'Cross at the light, then left.'
        }
      },
      {
        speakerId: 'police',
        ja: 'ええ。{少|すこ}し {歩|ある}くと、はしが あります。はしを わたると、{右|みぎ}に ふるい じんじゃが ありますよ。',
        translation: {
          vi: 'Ừ. Đi một đoạn là đến cây cầu. Qua cầu thì bên phải có một ngôi đền cổ.',
          en: 'Yes. Walk a little and there is a bridge. When you cross the bridge, there is an old shrine on the right.'
        }
      },
      {
        speakerId: 'tom',
        ja: 'じんじゃですか。',
        translation: {
          vi: 'Ngôi đền ạ?',
          en: 'A shrine?'
        }
      },
      {
        speakerId: 'police',
        ja: 'はい。しやくしょは、じんじゃの となりの {白|しろ}い たてものです。',
        translation: {
          vi: 'Đúng rồi. Tòa thị chính là tòa nhà màu trắng bên cạnh ngôi đền.',
          en: 'Yes. The city hall is the white building next to the shrine.'
        }
      },
      {
        speakerId: 'tom',
        ja: 'どのくらい かかりますか。',
        translation: {
          vi: 'Mất khoảng bao lâu ạ?',
          en: 'How long does it take?'
        }
      },
      {
        speakerId: 'police',
        ja: '{十|じゅう}{五|ご}{分|ふん}ぐらいですね。はしの {近|ちか}くは {車|くるま}が {多|おお}くて あぶないですから、{気|き}を つけて ください。',
        translation: {
          vi: 'Khoảng 15 phút. Gần cây cầu nhiều xe, nguy hiểm lắm nên cháu cẩn thận nhé.',
          en: 'About fifteen minutes. There are many cars near the bridge and it is dangerous, so be careful.'
        }
      },
      {
        speakerId: 'tom',
        ja: 'はい。あの、しやくしょの {中|なか}に、しょくどうは ありますか。',
        translation: {
          vi: 'Vâng ạ. Chú ơi, trong tòa thị chính có nhà ăn không ạ?',
          en: 'Yes. Um, is there a canteen in the city hall?'
        }
      },
      {
        speakerId: 'police',
        ja: 'ええ、ちかに ありますよ。{安|やす}くて おいしいです！',
        translation: {
          vi: 'Có, ở tầng hầm ấy. Vừa rẻ vừa ngon!',
          en: 'Yes, in the basement. It is cheap and good!'
        }
      },
      {
        speakerId: 'tom',
        ja: 'それは いいですね！ありがとうございました。',
        translation: {
          vi: 'Hay quá! Cháu cảm ơn chú ạ.',
          en: 'That is great! Thank you very much.'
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
        choices: [
          '{大|おお}きい こうさてん',
          'ふるい たてもの',
          '{白|しろ}い じんじゃ',
          'ふるい じんじゃ'
        ],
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
    afterLesson: 25,
    title: {
      vi: 'Thông báo của cô giáo',
      en: 'A notice from the teacher'
    },
    intro: {
      vi: 'Cô giáo dặn học sinh về buổi đi bảo tàng mỹ thuật ngày mai.',
      en: "The teacher explains tomorrow's visit to the art museum."
    },
    speakers: [
      {
        id: 'teacher',
        name: '{先|せん}{生|せい}',
        gender: 'female',
        voice: 109
      }
    ],
    lines: [
      {
        speakerId: 'teacher',
        ja: 'みなさん、あしたは びじゅつかんへ {行|い}きます。たいせつな {話|はなし}ですから、よく {聞|き}いて ください。',
        translation: {
          vi: 'Các em ơi, ngày mai chúng ta đi bảo tàng mỹ thuật. Chuyện này quan trọng nên các em nghe kỹ nhé.',
          en: 'Everyone, tomorrow we are going to the art museum. This is important, so listen carefully.'
        }
      },
      {
        speakerId: 'teacher',
        ja: '{朝|あさ} {九|く}{時|じ}に、{駅|えき}の {北|きた}{口|ぐち}に {来|き}て ください。',
        translation: {
          vi: '9 giờ sáng, các em có mặt ở cửa bắc nhà ga.',
          en: 'Please come to the north exit of the station at nine in the morning.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'ちかてつで {行|い}きますから、きっぷを {買|か}わなければ なりません。',
        translation: {
          vi: 'Chúng ta đi tàu điện ngầm nên các em phải mua vé.',
          en: 'We are going by subway, so you have to buy a ticket.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'きっぷは {二|に}{百|ひゃく}{円|えん}です。こまかい お{金|かね}を もって {来|き}て ください。',
        translation: {
          vi: 'Vé tàu 200 yên. Các em nhớ mang tiền lẻ nhé.',
          en: 'The ticket is 200 yen. Please bring small change.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'びじゅつかんの チケットは、{買|か}わなくても いいです。{先|せん}{生|せい}が もう {買|か}いました。',
        translation: {
          vi: 'Vé vào bảo tàng thì các em không cần mua. Cô đã mua rồi.',
          en: 'You do not have to buy museum tickets. I have already bought them.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'びじゅつかんでは、えに さわっては いけません。しゃしんも だめです。',
        translation: {
          vi: 'Trong bảo tàng, các em không được chạm vào tranh. Cũng không được chụp ảnh.',
          en: 'In the museum, you must not touch the paintings. No photos either.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'でも、ノートに えを かいても いいですよ。',
        translation: {
          vi: 'Nhưng các em được vẽ vào vở nhé.',
          en: 'But you may draw in your notebooks.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'ボールペンは つかわないで ください。えんぴつだけです。',
        translation: {
          vi: 'Các em đừng dùng bút bi. Chỉ dùng bút chì thôi.',
          en: 'Do not use a ballpoint pen. Pencils only.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'えを {見|み}てから、にわで {昼|ひる}ごはんを {食|た}べます。おべんとうを わすれないで くださいね。',
        translation: {
          vi: 'Xem tranh xong, chúng ta ăn trưa ở ngoài vườn. Các em đừng quên cơm hộp nhé.',
          en: 'After looking at the paintings, we will have lunch in the garden. Do not forget your lunch.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'それから、{来|らい}{週|しゅう}の {月|げつ}{曜|よう}{日|び}までに、レポートを {出|だ}して ください。',
        translation: {
          vi: 'Sau đó, các em nộp bài báo cáo trước thứ hai tuần sau.',
          en: 'Also, please hand in your report by next Monday.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'いちばん {好|す}きな えに ついて {書|か}きます。みじかくても いいですよ。',
        translation: {
          vi: 'Các em viết về bức tranh mình thích nhất. Viết ngắn cũng được.',
          en: 'Write about the painting you like best. It can be short.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'ねつが ある {人|ひと}は、{学|がっ}{校|こう}に {電|でん}{話|わ}して ください。',
        translation: {
          vi: 'Bạn nào bị sốt thì gọi điện cho trường nhé.',
          en: 'If you have a fever, please call the school.'
        }
      },
      {
        speakerId: 'teacher',
        ja: 'では、また あした！',
        translation: {
          vi: 'Vậy hẹn gặp lại các em ngày mai!',
          en: 'Well then, see you tomorrow!'
        }
      }
    ],
    questions: [
      {
        id: 'class-notice-1',
        prompt: 'あした {何|なん}{時|じ}に どこに {来|き}ますか。',
        choices: [
          '{九|く}{時|じ}に {駅|えき}',
          '{九|く}{時|じ}{半|はん}に {駅|えき}',
          '{九|く}{時|じ}に {学|がっ}{校|こう}',
          '{九|く}{時|じ}{半|はん}に {学|がっ}{校|こう}'
        ],
        answer: 0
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
    afterLesson: 25,
    title: {
      vi: 'Chuẩn bị cho lễ hội trường',
      en: 'Getting ready for the festival'
    },
    intro: {
      vi: 'Mika, Leo và Yuta bàn xem sẽ làm gì ở lễ hội của trường đại học.',
      en: 'Mika, Leo and Yuta talk about what to do at the university festival.'
    },
    speakers: [
      {
        id: 'mika',
        name: 'みか',
        gender: 'female',
        voice: 16
      },
      {
        id: 'leo',
        name: 'レオ',
        gender: 'male',
        voice: 11
      },
      {
        id: 'yuta',
        name: 'ゆうた',
        gender: 'male',
        voice: 12
      }
    ],
    lines: [
      {
        speakerId: 'mika',
        ja: '{来|らい}{月|げつ}の {大|だい}{学|がく}の おまつりで、{何|なに}を しますか。みんなの いけんを {聞|き}きたいです。',
        translation: {
          vi: 'Lễ hội trường tháng sau, mình làm gì đây? Tớ muốn nghe ý kiến của mọi người.',
          en: "What shall we do at the university festival next month? I would like to hear everyone's ideas."
        }
      },
      {
        speakerId: 'leo',
        ja: '{食|た}べ{物|もの}の {店|みせ}が いいと {思|おも}います。',
        translation: {
          vi: 'Tớ nghĩ mở quầy đồ ăn thì hay đấy.',
          en: 'I think a food stall would be good.'
        }
      },
      {
        speakerId: 'yuta',
        ja: 'いいですね！てんぷらは どうですか。',
        translation: {
          vi: 'Được đấy! Tempura thì sao?',
          en: 'Good idea! How about tempura?'
        }
      },
      {
        speakerId: 'mika',
        ja: 'てんぷらは おいしいですけど、ちょっと むずかしいでしょう。',
        translation: {
          vi: 'Tempura thì ngon thật, nhưng chắc hơi khó.',
          en: 'Tempura is good, but it is probably a bit difficult.'
        }
      },
      {
        speakerId: 'leo',
        ja: 'じゃあ、ぼくの {国|くに}の おかしは どうですか。あまくて、かんたんですよ。',
        translation: {
          vi: 'Vậy món bánh ngọt của nước tớ thì sao? Vừa ngọt vừa dễ làm.',
          en: 'Then how about a sweet from my country? It is sweet and easy.'
        }
      },
      {
        speakerId: 'yuta',
        ja: 'わあ、{食|た}べたい！{子|こ}どもも {好|す}きだと {思|おも}います。',
        translation: {
          vi: 'Oa, tớ muốn ăn quá! Tớ nghĩ trẻ con cũng sẽ thích.',
          en: 'Oh, I want to eat that! I think children will like it too.'
        }
      },
      {
        speakerId: 'mika',
        ja: 'じゃあ、おかしを {作|つく}りましょう。おんがくは どうしますか。',
        translation: {
          vi: 'Vậy mình làm bánh ngọt nhé. Còn âm nhạc thì sao?',
          en: "Then let's make the sweets. What about music?"
        }
      },
      {
        speakerId: 'yuta',
        ja: 'みんなで ダンスを しませんか。ぼくは きょねん ダンスを ならいました。',
        translation: {
          vi: 'Cả nhóm mình nhảy đi? Năm ngoái tớ có học nhảy.',
          en: 'Shall we all dance? I took dance lessons last year.'
        }
      },
      {
        speakerId: 'mika',
        ja: 'えっ、わたしは ダンスが ぜんぜん できませんけど……。',
        translation: {
          vi: 'Ơ, nhưng tớ chẳng biết nhảy tí nào...',
          en: 'Oh, but I cannot dance at all...'
        }
      },
      {
        speakerId: 'yuta',
        ja: 'だいじょうぶ！{毎|まい}{週|しゅう} {水|すい}{曜|よう}{日|び}に れんしゅうしたら、だんだん じょうずに なりますよ。',
        translation: {
          vi: 'Không sao! Tập mỗi thứ tư thì sẽ dần dần giỏi lên thôi.',
          en: "Don't worry! If we practice every Wednesday, you will get better little by little."
        }
      },
      {
        speakerId: 'leo',
        ja: 'すみません、ぼくは {水|すい}{曜|よう}{日|び}に アルバイトが あります。',
        translation: {
          vi: 'Xin lỗi, thứ tư tớ phải đi làm thêm.',
          en: 'Sorry, I have a part-time job on Wednesdays.'
        }
      },
      {
        speakerId: 'yuta',
        ja: 'じゃあ、{毎|まい}{週|しゅう} {木|もく}{曜|よう}{日|び}の {五|ご}{時|じ}に しましょう。',
        translation: {
          vi: 'Vậy chốt 5 giờ thứ năm hằng tuần nhé.',
          en: "Then let's make it five o'clock every Thursday."
        }
      },
      {
        speakerId: 'mika',
        ja: 'わかりました。ポスターは わたしが かきますね。えが {好|す}きですから。',
        translation: {
          vi: 'Được rồi. Tớ sẽ vẽ áp phích nhé, vì tớ thích vẽ mà.',
          en: 'All right. I will draw the poster, since I like drawing.'
        }
      },
      {
        speakerId: 'leo',
        ja: 'ありがとう！{雨|あめ}が {降|ふ}っても、おまつりは ありますか。',
        translation: {
          vi: 'Cảm ơn cậu! Trời mưa thì lễ hội vẫn diễn ra chứ?',
          en: 'Thanks! Is the festival on even if it rains?'
        }
      },
      {
        speakerId: 'mika',
        ja: 'ええ、ありますよ。みんなで がんばりましょう！',
        translation: {
          vi: 'Ừ, vẫn diễn ra. Cả nhóm mình cùng cố gắng nhé!',
          en: "Yes, it is. Let's all do our best!"
        }
      }
    ],
    questions: [
      {
        id: 'school-festival-1',
        prompt: 'てんぷらは どうして だめですか。',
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
        choices: ['え', 'てがみ', 'ポスター', '{名|な}{前|まえ}'],
        answer: 2
      }
    ]
  },
  {
    id: 'winter-holiday',
    kind: 'dialogue',
    afterLesson: 25,
    title: {
      vi: 'Kỳ nghỉ Tết',
      en: 'The New Year holiday'
    },
    intro: {
      vi: 'Nozomi kể cho Ivan nghe về kỳ nghỉ Tết vừa rồi của mình.',
      en: 'Nozomi tells Ivan about her New Year holiday.'
    },
    speakers: [
      {
        id: 'ivan',
        name: 'イワン',
        gender: 'male',
        voice: 51
      },
      {
        id: 'nozomi',
        name: 'のぞみ',
        gender: 'female',
        voice: 20
      }
    ],
    lines: [
      {
        speakerId: 'ivan',
        ja: 'のぞみさん、お{正|しょう}{月|がつ}は どこかへ {行|い}きましたか。',
        translation: {
          vi: 'Nozomi này, Tết vừa rồi bạn có đi đâu không?',
          en: 'Nozomi, did you go anywhere for the New Year?'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'ええ、いなかへ {帰|かえ}りました。ほっかいどうです。',
        translation: {
          vi: 'Có, tôi về quê. Quê tôi ở Hokkaido.',
          en: 'Yes, I went back to my home town. It is in Hokkaido.'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'ほっかいどう！{雪|ゆき}が たくさん {降|ふ}ったでしょう？',
        translation: {
          vi: 'Hokkaido à! Chắc tuyết rơi nhiều lắm nhỉ?',
          en: 'Hokkaido! It must have snowed a lot.'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'はい、まいにち {降|ふ}りました。スキーを したり、おんせんに {入|はい}ったり しました。',
        translation: {
          vi: 'Vâng, ngày nào cũng rơi. Tôi trượt tuyết, đi tắm suối nước nóng.',
          en: 'Yes, it snowed every day. I went skiing, went to the hot springs, and so on.'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'いいですね！ぼくは スキーを した ことが ありません。むずかしいですか。',
        translation: {
          vi: 'Thích quá! Tôi chưa trượt tuyết bao giờ. Có khó không?',
          en: 'How nice! I have never skied. Is it difficult?'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'はじめは むずかしいですけど、だんだん たのしく なりますよ。',
        translation: {
          vi: 'Lúc đầu thì khó, nhưng càng về sau càng vui.',
          en: 'It is difficult at first, but it gradually becomes fun.'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'おいしい {物|もの}も {食|た}べましたか。',
        translation: {
          vi: 'Bạn có được ăn món gì ngon không?',
          en: 'Did you eat good food too?'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'はい。{母|はは}が すきやきを {作|つく}って くれました。さしみも おいしかったです。',
        translation: {
          vi: 'Có. Mẹ nấu sukiyaki cho tôi ăn. Sashimi cũng ngon lắm.',
          en: 'Yes. My mother made sukiyaki for me. The sashimi was good too.'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'イワンさんは？どこか {行|い}きましたか。',
        translation: {
          vi: 'Còn Ivan? Bạn có đi đâu không?',
          en: 'What about you, Ivan? Did you go anywhere?'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'いいえ、どこも {行|い}きませんでした。つかれて いましたから、りょうで ねて いました。',
        translation: {
          vi: 'Không, tôi chẳng đi đâu cả. Tôi mệt nên nằm ngủ ở ký túc xá.',
          en: 'No, I did not go anywhere. I was tired, so I slept in the dormitory.'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'えっ、ずっとですか。',
        translation: {
          vi: 'Ơ, suốt cả kỳ nghỉ luôn à?',
          en: 'What, the whole time?'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'はい。でも、テレビで すもうを {見|み}ました。おもしろかったです。',
        translation: {
          vi: 'Vâng. Nhưng tôi có xem sumo trên tivi. Hay lắm.',
          en: 'Yes. But I watched sumo on TV. It was interesting.'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'じゃあ、{来|らい}{年|ねん}は いっしょに ほっかいどうへ {行|い}きませんか。{家|か}{族|ぞく}に しょうかいしますよ。',
        translation: {
          vi: 'Vậy sang năm mình cùng đi Hokkaido nhé? Tôi sẽ giới thiệu bạn với gia đình.',
          en: 'Then shall we go to Hokkaido together next year? I will introduce you to my family.'
        }
      },
      {
        speakerId: 'ivan',
        ja: 'ほんとうですか！ほっかいどうへ {行|い}ったら、スキーを おしえて ください。',
        translation: {
          vi: 'Thật à! Đến Hokkaido rồi thì bạn dạy tôi trượt tuyết nhé.',
          en: 'Really! When we go to Hokkaido, please teach me to ski.'
        }
      },
      {
        speakerId: 'nozomi',
        ja: 'もちろん！やくそくですよ。',
        translation: {
          vi: 'Tất nhiên rồi! Hứa nhé.',
          en: 'Of course! It is a promise.'
        }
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
        prompt: 'スキーは どうですか。',
        choices: [
          'はじめから たのしいです。',
          'はじめは むずかしいですが、だんだん たのしく なります。',
          'はじめは たのしいですが、だんだん むずかしく なります。',
          'ずっと むずかしいです。'
        ],
        answer: 1
      },
      {
        id: 'winter-holiday-3',
        prompt: 'イワンさんは どうして どこも {行|い}きませんでしたか。',
        choices: [
          'お{金|かね}が なかったから',
          '{雪|ゆき}が たくさん {降|ふ}ったから',
          'つかれて いたから',
          'すもうを {見|み}たかったから'
        ],
        answer: 2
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
    afterLesson: 25,
    title: {
      vi: 'Chiếc đồng hồ của ông',
      en: "Grandfather's watch"
    },
    intro: {
      vi: 'Một câu chuyện ngắn: chiếc đồng hồ ông tặng bỗng ngừng chạy.',
      en: 'A short story: a watch from his grandfather suddenly stops.'
    },
    speakers: [
      {
        id: 'narrator',
        name: 'ナレーター',
        gender: 'female',
        voice: 31
      },
      {
        id: 'boy',
        name: 'なおと',
        gender: 'male',
        voice: 12
      },
      {
        id: 'grandpa',
        name: 'おじいさん',
        gender: 'male',
        voice: 53
      },
      {
        id: 'shop',
        name: 'とけいやの {人|ひと}',
        gender: 'male',
        voice: 21
      }
    ],
    lines: [
      {
        speakerId: 'narrator',
        ja: 'なおとさんは、{古|ふる}い とけいを もって います。おじいさんが くれた とけいです。',
        translation: {
          vi: 'Naoto có một chiếc đồng hồ cũ. Đó là chiếc đồng hồ ông tặng.',
          en: 'Naoto has an old watch. It is a watch his grandfather gave him.'
        }
      },
      {
        speakerId: 'narrator',
        ja: '{子|こ}どもの とき、なおとさんは {夏|なつ}{休|やす}みに いつも おじいさんの いなかへ {行|い}きました。',
        translation: {
          vi: 'Hồi nhỏ, cứ nghỉ hè là Naoto lại về quê với ông.',
          en: "As a child, Naoto always went to his grandfather's place in the country in the summer holidays."
        }
      },
      {
        speakerId: 'narrator',
        ja: '{川|かわ}で およいだり、いっしょに つりを したり しました。',
        translation: {
          vi: 'Cậu bơi ở sông, cùng ông đi câu cá.',
          en: 'He swam in the river, went fishing with his grandfather, and so on.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'ある {日|ひ}、おじいさんが {言|い}いました。',
        translation: {
          vi: 'Một hôm, ông nói với cậu.',
          en: 'One day, his grandfather said this.'
        }
      },
      {
        speakerId: 'grandpa',
        ja: 'なおと、この とけいを あげるよ。わたしが {父|ちち}に もらった とけいだ。',
        translation: {
          vi: 'Naoto à, ông cho cháu chiếc đồng hồ này. Ngày xưa bố ông tặng cho ông đấy.',
          en: 'Naoto, I am giving you this watch. It is the watch I got from my father.'
        }
      },
      {
        speakerId: 'boy',
        ja: 'えっ、いいの？ありがとう！たいせつに する！',
        translation: {
          vi: 'Ơ, cho cháu thật ạ? Cháu cảm ơn ông! Cháu sẽ giữ gìn cẩn thận!',
          en: 'What, really? Thank you! I will take good care of it!'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'それから {二|に}{十|じゅう}{年|ねん}が すぎました。なおとさんは {会|かい}{社|しゃ}いんに なりました。',
        translation: {
          vi: 'Rồi 20 năm trôi qua. Naoto đã trở thành nhân viên công ty.',
          en: 'Twenty years went by. Naoto became a company employee.'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'きのうの {朝|あさ}、とけいの おとが {聞|き}こえませんでした。',
        translation: {
          vi: 'Sáng hôm qua, anh không nghe thấy tiếng đồng hồ.',
          en: 'Yesterday morning, he could not hear the sound of the watch.'
        }
      },
      {
        speakerId: 'boy',
        ja: 'あれ？うごかない……。こしょうかな。',
        translation: {
          vi: 'Ủa? Không chạy nữa... Hay là hỏng rồi?',
          en: 'Huh? It is not moving... Is it broken?'
        }
      },
      {
        speakerId: 'narrator',
        ja: 'しごとの あとで、なおとさんは {駅|えき}の {前|まえ}の とけいやへ {行|い}きました。',
        translation: {
          vi: 'Tan làm, Naoto đến tiệm đồng hồ trước nhà ga.',
          en: 'After work, Naoto went to the watch shop in front of the station.'
        }
      },
      {
        speakerId: 'shop',
        ja: '{古|ふる}いですが、いい とけいですね。{三|みっ}{日|か} かかりますが、なおす ことが できますよ。',
        translation: {
          vi: 'Đồng hồ cũ nhưng tốt lắm. Mất 3 ngày, nhưng tôi sửa được.',
          en: 'It is old, but it is a good watch. It will take three days, but I can repair it.'
        }
      },
      {
        speakerId: 'boy',
        ja: 'ほんとうですか！よかった……。お{願|ねが}いします！',
        translation: {
          vi: 'Thật ạ! May quá... Nhờ bác ạ!',
          en: 'Really! Thank goodness... Please do!'
        }
      },
      {
        speakerId: 'narrator',
        ja: '{三|みっ}{日|か}あと、とけいは また うごきました。なおとさんは すぐ おじいさんに {電|でん}{話|わ}しました。',
        translation: {
          vi: '3 ngày sau, chiếc đồng hồ lại chạy. Naoto gọi ngay cho ông.',
          en: 'Three days later, the watch was working again. Naoto called his grandfather right away.'
        }
      },
      {
        speakerId: 'boy',
        ja: 'おじいちゃん、とけいを なおして もらったよ！',
        translation: {
          vi: 'Ông ơi, cháu nhờ người ta sửa được đồng hồ rồi!',
          en: 'Grandpa, I had the watch repaired!'
        }
      },
      {
        speakerId: 'grandpa',
        ja: 'そうか、よかった。こんど、その とけいを {見|み}せに {来|き}て。{待|ま}って いるよ。',
        translation: {
          vi: 'Thế à, tốt quá. Hôm nào cháu mang đồng hồ về cho ông xem nhé. Ông chờ đấy.',
          en: 'I see, that is good. Come and show me that watch some time. I will be waiting.'
        }
      },
      {
        speakerId: 'narrator',
        ja: '{次|つぎ}の {週|しゅう}{末|まつ}、なおとさんは ひさしぶりに いなかへ {帰|かえ}りました。',
        translation: {
          vi: 'Cuối tuần sau, Naoto về quê sau một thời gian dài.',
          en: 'The next weekend, Naoto went back to the country for the first time in a long while.'
        }
      }
    ],
    questions: [
      {
        id: 'old-watch-story-1',
        prompt: 'この とけいは、はじめ だれの とけいでしたか。',
        choices: [
          'なおとさんの お{父|とう}さんの とけい',
          'おじいさんの とけい',
          'おじいさんの お{父|とう}さんの とけい',
          'とけいやの {人|ひと}の とけい'
        ],
        answer: 2
      },
      {
        id: 'old-watch-story-2',
        prompt: 'なおとさんは いつ とけいを もらいましたか。',
        choices: [
          '{子|こ}どもの とき、おじいさんの いなかで',
          '{会|かい}{社|しゃ}{員|いん}に なった とき',
          'きのう、とけいやで',
          '{次|つぎ}の {週|しゅう}{末|まつ}、いなかで'
        ],
        answer: 0
      },
      {
        id: 'old-watch-story-3',
        prompt: 'なおとさんは いつ とけいやへ {行|い}きましたか。',
        choices: [
          '{朝|あさ}、{会|かい}{社|しゃ}へ {行|い}く {前|まえ}に',
          'しごとの あとで',
          '{三|みっ}{日|か}あと',
          '{次|つぎ}の {週|しゅう}{末|まつ}'
        ],
        answer: 1
      },
      {
        id: 'old-watch-story-4',
        prompt: 'だれが とけいを なおしましたか。',
        choices: [
          'なおとさん',
          'おじいさん',
          'おじいさんの お{父|とう}さん',
          'とけいやの {人|ひと}'
        ],
        answer: 3
      },
      {
        id: 'old-watch-story-5',
        prompt:
          'なおとさんは どうして {次|つぎ}の {週|しゅう}{末|まつ} いなかへ {帰|かえ}りましたか。',
        choices: [
          'おじいさんと つりを するから',
          '{夏|なつ}{休|やす}みだから',
          'おじいさんに とけいを {見|み}せるから',
          'とけいを なおして もらうから'
        ],
        answer: 2
      }
    ]
  },
  {
    id: 'overtime-call',
    kind: 'phone',
    afterLesson: 24,
    title: {
      vi: 'Tối nay tăng ca',
      en: 'Working late'
    },
    intro: {
      vi: 'Daisuke gọi về nhà từ công ty để báo với Aya chuyện tối nay.',
      en: 'Daisuke calls home from the office to tell Aya about the evening.'
    },
    speakers: [
      {
        id: 'daisuke',
        name: 'だいすけ',
        gender: 'male',
        voice: 13
      },
      {
        id: 'aya',
        name: 'あや',
        gender: 'female',
        voice: 8
      }
    ],
    lines: [
      {
        speakerId: 'daisuke',
        ja: 'もしもし、あや？{今|いま}、いい？',
        translation: {
          vi: 'A lô, Aya à? Em nói chuyện được không?',
          en: 'Hello, Aya? Can you talk now?'
        }
      },
      {
        speakerId: 'aya',
        ja: 'うん、だいじょうぶ。どうしたの？',
        translation: {
          vi: 'Ừ, được anh. Có chuyện gì thế?',
          en: "Yes, it's fine. What's up?"
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'ごめん、こんばんも ざんぎょうが あるんだ。',
        translation: {
          vi: 'Xin lỗi em, tối nay anh lại phải tăng ca.',
          en: 'Sorry, I have overtime tonight too.'
        }
      },
      {
        speakerId: 'aya',
        ja: 'えっ、また？{今|こん}{週|しゅう}、{三|さん}{回|かい}{目|め}だよ。',
        translation: {
          vi: 'Ơ, lại nữa à? Tuần này là lần thứ ba rồi đấy.',
          en: 'What, again? That is the third time this week.'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'うん。あしたの かいぎまでに、しりょうを {作|つく}らないと。',
        translation: {
          vi: 'Ừ. Anh phải làm xong tài liệu trước cuộc họp ngày mai.',
          en: "Yes. I have to make the documents by tomorrow's meeting."
        }
      },
      {
        speakerId: 'aya',
        ja: 'そう……。ばんごはんは？うちで {食|た}べる？',
        translation: {
          vi: 'Vậy à... Còn bữa tối? Anh có ăn ở nhà không?',
          en: 'I see... What about dinner? Will you eat at home?'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'ううん、{会|かい}{社|しゃ}の {近|ちか}くで {牛|ぎゅう}どんでも {食|た}べるよ。',
        translation: {
          vi: 'Không, anh ăn tạm cơm thịt bò gần công ty.',
          en: 'No, I will have a beef bowl or something near the office.'
        }
      },
      {
        speakerId: 'aya',
        ja: 'わかった。あ、こんばんの はいしゃは どうする？{七|しち}{時|じ}に よやくしたよね？',
        translation: {
          vi: 'Em biết rồi. À, còn hẹn nha sĩ tối nay thì sao? Anh đặt lúc 7 giờ mà?',
          en: 'Okay. Oh, what about the dentist tonight? You booked for seven, right?'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'あっ、わすれてた！わるいけど、{電|でん}{話|わ}して くれる？',
        translation: {
          vi: 'Chết, anh quên mất! Phiền em gọi điện giúp anh được không?',
          en: 'Oh, I forgot! Sorry, but could you call them for me?'
        }
      },
      {
        speakerId: 'aya',
        ja: 'いいよ。{土|ど}{曜|よう}{日|び}でも いい？',
        translation: {
          vi: 'Được. Đổi sang thứ bảy nhé?',
          en: 'Sure. Is Saturday OK instead?'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'うん、{土|ど}{曜|よう}{日|び}は ひまだから、{何|なん}{時|じ}でも いいよ。',
        translation: {
          vi: 'Ừ, thứ bảy anh rảnh nên mấy giờ cũng được.',
          en: "Yeah, I'm free on Saturday, so any time is fine."
        }
      },
      {
        speakerId: 'aya',
        ja: 'せんたくは わたしが したから、おふろの そうじは お{願|ねが}いね。',
        translation: {
          vi: 'Em giặt đồ rồi, nên anh dọn phòng tắm nhé.',
          en: 'I did the laundry, so you clean the bath, please.'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'はい、はい。{十|じゅう}{時|じ}ごろ {帰|かえ}ると {思|おも}う。',
        translation: {
          vi: 'Rồi, rồi. Chắc khoảng 10 giờ anh về.',
          en: 'Yes, yes. I think I will be home around ten.'
        }
      },
      {
        speakerId: 'aya',
        ja: 'じゃあ、くだものは れいぞうこに {入|い}れるね。',
        translation: {
          vi: 'Vậy em cất trái cây vào tủ lạnh nhé.',
          en: 'Then I will put the fruit in the fridge.'
        }
      },
      {
        speakerId: 'daisuke',
        ja: 'ありがとう。じゃあ、また あとで。',
        translation: {
          vi: 'Cảm ơn em. Lát nữa gặp nhé.',
          en: 'Thanks. See you later, then.'
        }
      }
    ],
    questions: [
      {
        id: 'overtime-call-1',
        prompt: 'だいすけさんは こんばん {会|かい}{社|しゃ}で {何|なに}を しますか。',
        choices: [
          'かいぎを します。',
          'しりょうを {作|つく}ります。',
          '{友|とも}だちと ごはんを {食|た}べます。',
          'ぎゅうどんを {食|た}べます。'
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
    afterLesson: 24,
    title: {
      vi: 'Cách dùng máy ATM',
      en: 'How to use the ATM'
    },
    intro: {
      vi: 'Mei đến ngân hàng rút tiền và nói chuyện với nhân viên.',
      en: 'Mei goes to the bank to take out money and talks to a clerk.'
    },
    speakers: [
      {
        id: 'mei',
        name: 'メイ',
        gender: 'female',
        voice: 54
      },
      {
        id: 'banker',
        name: 'ぎんこういん',
        gender: 'male',
        voice: 52
      }
    ],
    lines: [
      {
        speakerId: 'mei',
        ja: 'すみません。お{金|かね}を {出|だ}したいんですが、この きかいの つかい{方|かた}が わかりません。',
        translation: {
          vi: 'Xin lỗi anh. Tôi muốn rút tiền mà không biết dùng máy này.',
          en: 'Excuse me. I want to take out money, but I do not know how to use this machine.'
        }
      },
      {
        speakerId: 'banker',
        ja: 'はい、おてつだいします。キャッシュカードを もって いますか。',
        translation: {
          vi: 'Vâng, để tôi giúp chị. Chị có mang thẻ ngân hàng không ạ?',
          en: 'I will help you. Do you have your cash card?'
        }
      },
      {
        speakerId: 'mei',
        ja: 'はい、これです。',
        translation: {
          vi: 'Có, thẻ đây ạ.',
          en: 'Yes, here it is.'
        }
      },
      {
        speakerId: 'banker',
        ja: 'では、まず、この {大|おお}きい ボタンを おして ください。',
        translation: {
          vi: 'Vậy đầu tiên chị bấm nút lớn này.',
          en: 'Then first, press this big button.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'これですね。……はい、おしました。',
        translation: {
          vi: 'Nút này nhỉ. ... Vâng, tôi bấm rồi.',
          en: 'This one, right? ... Yes, I pressed it.'
        }
      },
      {
        speakerId: 'banker',
        ja: 'つぎに、カードを ここに {入|い}れて ください。それから、あんしょうばんごうを おします。',
        translation: {
          vi: 'Tiếp theo chị cho thẻ vào đây. Sau đó bấm mã PIN.',
          en: 'Next, put the card in here. Then enter your PIN.'
        }
      },
      {
        speakerId: 'banker',
        ja: 'あんしょうばんごうは、だれにも {言|い}わないで くださいね。',
        translation: {
          vi: 'Chị đừng nói mã PIN cho ai biết nhé.',
          en: 'Please do not tell anyone your PIN.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'はい。……できました。つぎは、{何|なん}ですか。',
        translation: {
          vi: 'Vâng. ... Xong rồi. Tiếp theo là gì ạ?',
          en: 'Yes. ... Done. What is next?'
        }
      },
      {
        speakerId: 'banker',
        ja: 'きんがくを おして ください。いくら {出|だ}しますか。',
        translation: {
          vi: 'Chị bấm số tiền. Chị rút bao nhiêu ạ?',
          en: 'Enter the amount. How much will you take out?'
        }
      },
      {
        speakerId: 'mei',
        ja: '{三|さん}{万|まん}{円|えん}です。……あっ、たいへん！{三|さん}{十|じゅう}{万|まん}{円|えん}に なりました！',
        translation: {
          vi: '30.000 yên. ... Ôi, chết rồi! Thành 300.000 yên mất rồi!',
          en: '30,000 yen. ... Oh no! It says 300,000 yen!'
        }
      },
      {
        speakerId: 'banker',
        ja: 'だいじょうぶですよ。かくにんする まえに、なおす ことが できます。',
        translation: {
          vi: 'Không sao đâu ạ. Trước khi xác nhận thì vẫn sửa lại được.',
          en: 'It is all right. You can correct it before you confirm.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'ああ、よかった。{三|さん}{万|まん}{円|えん}……。はい、かくにんしました。',
        translation: {
          vi: 'Ôi, may quá. 30.000 yên... Vâng, tôi xác nhận rồi.',
          en: 'Oh, good. 30,000 yen... Yes, I have confirmed it.'
        }
      },
      {
        speakerId: 'banker',
        ja: 'お{金|かね}が {出|で}ますよ。カードも わすれないで ください。',
        translation: {
          vi: 'Tiền sắp ra đấy ạ. Chị đừng quên lấy cả thẻ nhé.',
          en: 'Your money is coming out. Do not forget your card either.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'わあ、{出|で}ました！あの、{日|にち}{曜|よう}{日|び}も つかう ことが できますか。',
        translation: {
          vi: 'Ôi, ra rồi! Anh ơi, chủ nhật có dùng được không?',
          en: 'Oh, it came out! Um, can I use it on Sundays too?'
        }
      },
      {
        speakerId: 'banker',
        ja: 'ええ。でも、{日|にち}{曜|よう}{日|び}は {百|ひゃく}{円|えん} かかります。',
        translation: {
          vi: 'Được ạ. Nhưng chủ nhật thì mất phí 100 yên.',
          en: 'Yes. But on Sundays it costs 100 yen.'
        }
      },
      {
        speakerId: 'mei',
        ja: 'そうですか。じゃあ、また {月|げつ}{曜|よう}{日|び}に {来|き}ます。ありがとうございました！',
        translation: {
          vi: 'Vậy à. Thế thì lần sau tôi lại đến vào thứ hai. Cảm ơn anh!',
          en: "I see. Then I'll come again on a Monday. Thank you very much!"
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
        prompt: 'メイさんは どうして 「たいへん」と {言|い}いましたか。',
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
    afterLesson: 25,
    title: {
      vi: 'Ngày chuyển nhà',
      en: 'Moving day'
    },
    intro: {
      vi: 'Tony và Kinoshita đến giúp Rie chuyển sang nhà mới.',
      en: 'Tony and Kinoshita help Rie move to a new apartment.'
    },
    speakers: [
      {
        id: 'rie',
        name: 'りえ',
        gender: 'female',
        voice: 2
      },
      {
        id: 'tony',
        name: 'トニー',
        gender: 'male',
        voice: 51
      },
      {
        id: 'kinoshita',
        name: '{木|きの}{下|した}',
        gender: 'male',
        voice: 11
      }
    ],
    lines: [
      {
        speakerId: 'rie',
        ja: '{木|きの}{下|した}さん、トニーさん、おはようございます。{手|て}つだいに {来|き}て くれて、ありがとうございます！',
        translation: {
          vi: 'Chào anh Kinoshita, chào Tony. Cảm ơn hai người đã đến giúp tôi!',
          en: 'Mr. Kinoshita, Tony, good morning. Thank you for coming to help me!'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: 'いいえ。{会|かい}{社|しゃ}で ワゴン{車|しゃ}を かりて {来|き}ましたよ。',
        translation: {
          vi: 'Có gì đâu. Tôi mượn được xe van của công ty đây.',
          en: 'Not at all. I borrowed a van from work.'
        }
      },
      {
        speakerId: 'tony',
        ja: 'じゃあ、はじめましょう！{何|なに}から {出|だ}しますか。',
        translation: {
          vi: 'Vậy bắt đầu thôi! Mình chuyển thứ gì ra trước?',
          en: "Then let's start! What shall we take out first?"
        }
      },
      {
        speakerId: 'rie',
        ja: 'つくえから お{願|ねが}いします。ちょっと おもいですけど……。',
        translation: {
          vi: 'Nhờ hai người chuyển cái bàn trước. Hơi nặng một chút...',
          en: 'The desk first, please. It is a bit heavy, though...'
        }
      },
      {
        speakerId: 'tony',
        ja: 'だいじょうぶ、ぼくは {力|ちから}が つよいですから！……うわっ、おもい！',
        translation: {
          vi: 'Không sao, tôi khỏe lắm! ... Ối, nặng quá!',
          en: 'It is fine, I am strong! ... Whoa, it is heavy!'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: 'つくえの {中|なか}に {何|なに}か {入|はい}って いますね。',
        translation: {
          vi: 'Trong bàn có thứ gì đó thì phải.',
          en: 'There is something inside the desk.'
        }
      },
      {
        speakerId: 'rie',
        ja: 'あっ、ごめんなさい！ふるい ざっしが たくさん {入|はい}って います。',
        translation: {
          vi: 'A, xin lỗi! Trong đó có rất nhiều tạp chí cũ.',
          en: 'Oh, I am sorry! It is full of old magazines.'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: 'じゃあ、ざっしを {出|だ}してから もちましょう。りえさん、この ざっし、{全|ぜん}{部|ぶ} いりますか。',
        translation: {
          vi: 'Vậy lấy tạp chí ra rồi hãy khiêng. Rie này, chỗ tạp chí này cô có cần hết không?',
          en: "Then let's take the magazines out before we lift it. Rie, do you need all of these magazines?"
        }
      },
      {
        speakerId: 'rie',
        ja: 'いいえ、もう {読|よ}みませんから、すてます。',
        translation: {
          vi: 'Không, tôi không đọc nữa nên bỏ đi thôi.',
          en: 'No, I will not read them any more, so I will throw them away.'
        }
      },
      {
        speakerId: 'tony',
        ja: 'この はこは {何|なん}ですか。',
        translation: {
          vi: 'Cái hộp này là gì vậy?',
          en: 'What is this box?'
        }
      },
      {
        speakerId: 'rie',
        ja: 'おさらと コップです。あぶないですから、ゆっくり お{願|ねが}いしますね。',
        translation: {
          vi: 'Bát đĩa và cốc. Rơi vỡ thì nguy hiểm nên anh nhẹ tay giúp nhé.',
          en: 'Plates and glasses. They could break, so go slowly, please.'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: '{新|あたら}しい うちは どんな ところですか。',
        translation: {
          vi: 'Nhà mới của cô thế nào?',
          en: 'What is your new place like?'
        }
      },
      {
        speakerId: 'rie',
        ja: '{広|ひろ}い わしつが あります。まどから {海|うみ}が {見|み}えますよ。',
        translation: {
          vi: 'Có một phòng kiểu Nhật rộng rãi. Từ cửa sổ nhìn thấy biển đấy.',
          en: 'It has a spacious Japanese-style room. You can see the sea from the window.'
        }
      },
      {
        speakerId: 'tony',
        ja: 'わあ、いいですね！ぼくも すみたいです。やちんは {高|たか}いですか。',
        translation: {
          vi: 'Ôi, thích quá! Tôi cũng muốn ở đó. Tiền thuê có đắt không?',
          en: 'Oh, how nice! I would like to live there too. Is the rent high?'
        }
      },
      {
        speakerId: 'rie',
        ja: 'いいえ、{駅|えき}から {遠|とお}いですから、{安|やす}いんです。ちょっと ふべんですけど。',
        translation: {
          vi: 'Không, xa nhà ga nên rẻ. Có điều hơi bất tiện.',
          en: 'No, it is far from the station, so it is cheap. It is a bit inconvenient, though.'
        }
      },
      {
        speakerId: 'kinoshita',
        ja: 'さあ、がんばりましょう。おわったら、みんなで おすしを {食|た}べませんか。',
        translation: {
          vi: 'Nào, cố lên. Xong việc thì cả nhóm mình đi ăn sushi nhé?',
          en: "Right, let's get going. When we finish, shall we all have sushi?"
        }
      },
      {
        speakerId: 'tony',
        ja: 'さんせい！もう おなかが すきました。',
        translation: {
          vi: 'Đồng ý! Tôi đói rồi đây.',
          en: 'Agreed! I am already hungry.'
        }
      }
    ],
    questions: [
      {
        id: 'moving-day-1',
        prompt: 'ワゴン{車|しゃ}は だれの {車|くるま}ですか。',
        choices: [
          'りえさんの {車|くるま}です。',
          'トニーさんの {車|くるま}です。',
          '{木|きの}{下|した}さんの {車|くるま}です。',
          '{会|かい}{社|しゃ}の {車|くるま}です。'
        ],
        answer: 3
      },
      {
        id: 'moving-day-2',
        prompt: 'ふるい ざっしは どう しますか。',
        choices: [
          'つくえの {中|なか}に {入|い}れて、いっしょに {持|も}ちます。',
          'つくえから {出|だ}して、すてます。',
          'つくえから {出|だ}して、{新|あたら}しい うちへ {持|も}って {行|い}きます。',
          'はこに {入|い}れて、{持|も}ちます。'
        ],
        answer: 1
      },
      {
        id: 'moving-day-3',
        prompt: 'おさらと コップは どこに ありますか。',
        choices: [
          'はこの {中|なか}',
          'つくえの {中|なか}',
          'ワゴン{車|しゃ}の {中|なか}',
          '{新|あたら}しい うち'
        ],
        answer: 0
      },
      {
        id: 'moving-day-4',
        prompt: '{新|あたら}しい うちは どんな ところですか。',
        choices: [
          '{広|ひろ}くて、{駅|えき}に {近|ちか}いです。',
          '{駅|えき}に {近|ちか}いですが、やちんが {高|たか}いです。',
          '{広|ひろ}いですが、{駅|えき}から {遠|とお}いです。',
          '{駅|えき}から {遠|とお}くて、やちんが {高|たか}いです。'
        ],
        answer: 2
      },
      {
        id: 'moving-day-5',
        prompt: '{全|ぜん}{部|ぶ} おわったら、みんなは {何|なに}を しますか。',
        choices: [
          '{海|うみ}を {見|み}に {行|い}きます。',
          'おすしを {食|た}べに {行|い}きます。',
          'ワゴン{車|しゃ}を {会|かい}{社|しゃ}へ かえします。',
          'つくえと はこを {車|くるま}に {入|い}れます。'
        ],
        answer: 1
      }
    ]
  },
  {
    id: 'transfer-news',
    kind: 'dialogue',
    afterLesson: 25,
    title: {
      vi: 'Chuyển công tác',
      en: 'A transfer to Kyushu'
    },
    intro: {
      vi: 'Murata kể với đồng nghiệp Nishi chuyện sắp chuyển công tác đến Kyushu.',
      en: 'Murata tells Nishi, a colleague, about moving to Kyushu for work.'
    },
    speakers: [
      {
        id: 'nishi',
        name: '{西|にし}',
        gender: 'female',
        voice: 46
      },
      {
        id: 'murata',
        name: 'むらた',
        gender: 'male',
        voice: 52
      }
    ],
    lines: [
      {
        speakerId: 'nishi',
        ja: 'むらたさん、どう しましたか。{元|げん}{気|き}が ありませんね。',
        translation: {
          vi: 'Anh Murata, anh sao thế? Trông anh không được vui.',
          en: 'Mr. Murata, what is the matter? You do not look very cheerful.'
        }
      },
      {
        speakerId: 'murata',
        ja: 'じつは、{来|らい}{月|げつ} てんきんするんです。',
        translation: {
          vi: 'Thật ra tháng sau tôi chuyển công tác.',
          en: 'Actually, I am being transferred next month.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'えっ、てんきん！どこですか。',
        translation: {
          vi: 'Ơ, chuyển công tác ạ! Đi đâu vậy anh?',
          en: 'What, a transfer! Where to?'
        }
      },
      {
        speakerId: 'murata',
        ja: 'きゅうしゅうです。{来|らい}{月|げつ}から、きゅうしゅうの {会|かい}{社|しゃ}で はたらきます。',
        translation: {
          vi: 'Kyushu. Từ tháng sau tôi làm ở công ty tại Kyushu.',
          en: 'Kyushu. From next month I will work at the office in Kyushu.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'そうですか……。おくさんと お{子|こ}さんも いっしょに {行|い}きますか。',
        translation: {
          vi: 'Vậy à... Vợ con anh có đi cùng không?',
          en: 'I see... Are your wife and child going with you?'
        }
      },
      {
        speakerId: 'murata',
        ja: 'いいえ、{子|こ}どもの {学|がっ}{校|こう}が ありますから、つまと {子|こ}どもは とうきょうに います。',
        translation: {
          vi: 'Không, con tôi còn đi học nên vợ và con ở lại Tokyo.',
          en: 'No, my child has school, so my wife and child are staying in Tokyo.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'じゃあ、{一人|ひとり}で……。さびしく なりますね。',
        translation: {
          vi: 'Vậy là anh đi một mình... Chắc sẽ buồn lắm anh nhỉ.',
          en: 'Then you are going alone... You will be lonely.'
        }
      },
      {
        speakerId: 'murata',
        ja: 'ええ。でも、いくら いそがしくても、{毎|まい}{月|つき} {帰|かえ}りたいと {思|おも}います。',
        translation: {
          vi: 'Ừ. Nhưng dù bận đến mấy, tháng nào tôi cũng muốn về nhà.',
          en: 'Yes. But however busy I am, I want to come home every month.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'ひこうきだったら、すぐですよ。しごとは かわりますか。',
        translation: {
          vi: 'Đi máy bay thì nhanh thôi. Công việc có thay đổi không anh?',
          en: 'It is quick by plane. Will your work change?'
        }
      },
      {
        speakerId: 'murata',
        ja: 'はい、かちょうに なります。たぶん たいへんでしょうね。',
        translation: {
          vi: 'Có, tôi lên làm tổ trưởng. Chắc là sẽ vất vả.',
          en: 'Yes, I will be a section chief. It will probably be tough.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'えっ、かちょうですか！おめでとうございます！すごいですね。',
        translation: {
          vi: 'Ơ, tổ trưởng ạ! Chúc mừng anh! Giỏi quá.',
          en: 'What, a section chief! Congratulations! That is amazing.'
        }
      },
      {
        speakerId: 'murata',
        ja: 'ありがとう。むずかしくても、がんばりますよ。',
        translation: {
          vi: 'Cảm ơn cô. Khó mấy tôi cũng sẽ cố gắng.',
          en: 'Thank you. Even if it is hard, I will do my best.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'きゅうしゅうへ {行|い}ったら、おいしい {物|もの}を たくさん {食|た}べて くださいね。',
        translation: {
          vi: 'Đến Kyushu rồi thì anh nhớ ăn nhiều món ngon nhé.',
          en: 'When you go to Kyushu, eat lots of good food.'
        }
      },
      {
        speakerId: 'murata',
        ja: 'はい。{西|にし}さん、{長|なが}い {間|あいだ}、いろいろ おせわに なりました。',
        translation: {
          vi: 'Ừ. Cô Nishi, cảm ơn cô đã giúp đỡ tôi suốt thời gian qua.',
          en: 'I will. Ms. Nishi, thank you for helping me all this time.'
        }
      },
      {
        speakerId: 'nishi',
        ja: 'まだ はやいですよ！{来|らい}{週|しゅう}、みんなで パーティーを しますから。',
        translation: {
          vi: 'Còn sớm mà anh! Tuần sau mọi người còn tổ chức tiệc cho anh nữa.',
          en: 'It is still too early for that! We are having a party for you next week.'
        }
      }
    ],
    questions: [
      {
        id: 'transfer-news-1',
        prompt: 'むらたさんは いつ てんきんしますか。',
        choices: [
          '{来|らい}{週|しゅう}',
          '{今|こん}{月|げつ}',
          '{来|らい}{月|げつ}',
          '{来|らい}{年|ねん}'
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
    afterLesson: 24,
    title: {
      vi: 'Nhạc jazz và kabuki',
      en: 'Jazz and kabuki'
    },
    intro: {
      vi: 'Paul rủ Yuri đi nghe nhạc jazz, nhưng Yuri đã có hẹn.',
      en: 'Paul invites Yuri to a jazz concert, but she already has plans.'
    },
    speakers: [
      {
        id: 'paul',
        name: 'ポール',
        gender: 'male',
        voice: 13
      },
      {
        id: 'yuri',
        name: 'ユリ',
        gender: 'female',
        voice: 14
      }
    ],
    lines: [
      {
        speakerId: 'paul',
        ja: 'ユリさんは、どんな おんがくが {好|す}きですか。',
        translation: {
          vi: 'Yuri thích thể loại nhạc nào?',
          en: 'Yuri, what kind of music do you like?'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'クラシックが {好|す}きです。ジャズも ときどき {聞|き}きます。ポールさんは？',
        translation: {
          vi: 'Tôi thích nhạc cổ điển. Thỉnh thoảng tôi cũng nghe jazz. Còn anh Paul?',
          en: 'I like classical music. I sometimes listen to jazz too. How about you, Paul?'
        }
      },
      {
        speakerId: 'paul',
        ja: 'ぼくは ジャズが {大|だい}{好|す}きです。{兄|あに}に CDを もらってから、まいばん {聞|き}いて います。',
        translation: {
          vi: 'Tôi mê nhạc jazz lắm. Từ khi được anh trai tặng đĩa CD, tối nào tôi cũng nghe.',
          en: 'I love jazz. I have listened to it every night since I got a CD from my older brother.'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'じゃあ、わたしの CDも かして あげましょうか。ふるい ジャズの CDが ありますよ。',
        translation: {
          vi: 'Vậy tôi cho anh mượn cả đĩa của tôi nữa nhé? Tôi có một đĩa jazz xưa.',
          en: 'Then shall I lend you mine too? I have an old jazz CD.'
        }
      },
      {
        speakerId: 'paul',
        ja: 'えっ、いいんですか。うれしいです！',
        translation: {
          vi: 'Ơ, được à? Thích quá!',
          en: 'Oh, really? I am so happy!'
        }
      },
      {
        speakerId: 'paul',
        ja: 'そうだ。{土|ど}{曜|よう}{日|び}に ジャズの コンサートが あります。いっしょに いかがですか。',
        translation: {
          vi: 'À đúng rồi. Thứ bảy có buổi hòa nhạc jazz. Chị đi cùng tôi không?',
          en: 'Oh, that reminds me. There is a jazz concert on Saturday. Would you like to come with me?'
        }
      },
      {
        speakerId: 'yuri',
        ja: '{土|ど}{曜|よう}{日|び}ですか。ざんねんですが、その {日|ひ}は かぶきを {見|み}る やくそくが あります。',
        translation: {
          vi: 'Thứ bảy à? Tiếc quá, hôm đó tôi có hẹn đi xem kabuki rồi.',
          en: "Saturday? I'm sorry, but I have plans to see kabuki that day."
        }
      },
      {
        speakerId: 'paul',
        ja: 'かぶきですか。いいですね。ごしゅじんと {行|い}きますか。',
        translation: {
          vi: 'Kabuki à. Hay nhỉ. Chị đi với chồng à?',
          en: 'Kabuki? How nice. Are you going with your husband?'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'いいえ、わたしは けっこんして いませんよ！いもうとと {行|い}きます。',
        translation: {
          vi: 'Không, tôi đã kết hôn đâu! Tôi đi với em gái.',
          en: 'No, I am not married! I am going with my younger sister.'
        }
      },
      {
        speakerId: 'paul',
        ja: 'あ、すみません！かぶきの ことばは わかりますか。',
        translation: {
          vi: 'A, xin lỗi! Chị có hiểu lời thoại trong kabuki không?',
          en: 'Oh, sorry! Do you understand the language in kabuki?'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'うーん……ぜんぜん わかりません。でも、きものが とても きれいです。',
        translation: {
          vi: 'Ừm... tôi chẳng hiểu gì cả. Nhưng kimono thì đẹp lắm.',
          en: 'Hmm... I do not understand it at all. But the kimonos are very beautiful.'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'ポールさん、コンサートは {何|なん}{時|じ}からですか。',
        translation: {
          vi: 'Anh Paul, buổi hòa nhạc bắt đầu lúc mấy giờ?',
          en: 'Paul, what time does the concert start?'
        }
      },
      {
        speakerId: 'paul',
        ja: 'よる {七|しち}{時|じ}{半|はん}からです。',
        translation: {
          vi: '7 giờ rưỡi tối.',
          en: 'At half past seven in the evening.'
        }
      },
      {
        speakerId: 'yuri',
        ja: 'あ、だいじょうぶです！かぶきは {五|ご}{時|じ}に おわりますから、コンサートにも {行|い}く ことが できますよ。',
        translation: {
          vi: 'A, vậy thì được! Kabuki kết thúc lúc 5 giờ nên tôi vẫn kịp đi nghe hòa nhạc.',
          en: 'Oh, that works! Kabuki ends at five, so I can go to the concert too.'
        }
      },
      {
        speakerId: 'paul',
        ja: 'わあ、よかった！じゃあ、チケットを {三|さん}まい {買|か}いますね。いもうとさんも ぜひ！',
        translation: {
          vi: 'Ôi, hay quá! Vậy tôi mua 3 vé nhé. Em gái chị nhất định phải đến đấy!',
          en: 'Oh, great! Then I will buy three tickets. Your sister must come too!'
        }
      }
    ],
    questions: [
      {
        id: 'concert-ticket-1',
        prompt: 'ユリさんは ポールさんに {何|なに}を しますか。',
        choices: [
          'CDを あげます。',
          'CDを {借|か}ります。',
          'CDを {貸|か}します。',
          'チケットを {三|さん}まい {買|か}います。'
        ],
        answer: 2
      },
      {
        id: 'concert-ticket-2',
        prompt: 'ポールさんは どうして 「すみません」と {言|い}いましたか。',
        choices: [
          'ユリさんは けっこんして いないから',
          'ユリさんは かぶきの ことばが わからないから',
          '{土|ど}{曜|よう}{日|び}に ユリさんは やくそくが あるから',
          'ユリさんの CDが ふるいから'
        ],
        answer: 0
      },
      {
        id: 'concert-ticket-3',
        prompt: 'ユリさんは {何|なに}が きれいだと {言|い}いましたか。',
        choices: ['かぶきの ことば', 'かぶきの きもの', 'ジャズの おんがく', 'ふるい CD'],
        answer: 1
      },
      {
        id: 'concert-ticket-4',
        prompt: 'かぶきが おわってから、コンサートまで どのくらい {時|じ}{間|かん}が ありますか。',
        choices: [
          '{三|さん}{十|じゅっ}{分|ぷん}',
          '{二|に}{時|じ}{間|かん}',
          '{二|に}{時|じ}{間|かん}{半|はん}',
          '{五|ご}{時|じ}{間|かん}'
        ],
        answer: 2
      },
      {
        id: 'concert-ticket-5',
        prompt: '{土|ど}{曜|よう}{日|び}の よる、だれが コンサートへ {行|い}きますか。',
        choices: [
          'ポールさんと ユリさん',
          'ポールさんと お{兄|にい}さん',
          'ユリさんと いもうとさん',
          'ポールさんと ユリさんと いもうとさん'
        ],
        answer: 3
      }
    ]
  },
  {
    id: 'watching-baseball',
    kind: 'dialogue',
    afterLesson: 25,
    title: {
      vi: 'Đội nào sẽ thắng?',
      en: 'Which team will win?'
    },
    intro: {
      vi: 'Maki và Nick nói chuyện về trận bóng chày tối nay.',
      en: "Maki and Nick talk about tonight's baseball game."
    },
    speakers: [
      {
        id: 'maki',
        name: 'まき',
        gender: 'female',
        voice: 107
      },
      {
        id: 'nick',
        name: 'ニック',
        gender: 'male',
        voice: 21
      }
    ],
    lines: [
      {
        speakerId: 'maki',
        ja: 'ニックさん、こんばんの やきゅうの しあい、どちらが かつと {思|おも}いますか。',
        translation: {
          vi: 'Nick này, trận bóng chày tối nay anh nghĩ đội nào thắng?',
          en: "Nick, which team do you think will win tonight's baseball game?"
        }
      },
      {
        speakerId: 'nick',
        ja: '{東|とう}{京|きょう}が かつと {思|おも}います。さいきん、とても つよいですから。',
        translation: {
          vi: 'Tôi nghĩ Tokyo thắng. Dạo này họ mạnh lắm.',
          en: 'I think Tokyo will win. They have been very strong lately.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'そうですか。わたしは おおさかだと {思|おも}います。{先|せん}{週|しゅう}、{一|いち}{度|ど}も まけませんでしたよ。',
        translation: {
          vi: 'Vậy à. Tôi thì nghĩ là Osaka. Tuần trước họ không thua trận nào đâu.',
          en: 'Do you? I think Osaka. They did not lose once last week.'
        }
      },
      {
        speakerId: 'nick',
        ja: 'でも、けさの ニュースを {聞|き}きましたか。おおさかの いちばん いい {人|ひと}が びょうきだと {言|い}って いました。',
        translation: {
          vi: 'Nhưng chị nghe tin sáng nay chưa? Người ta nói cầu thủ giỏi nhất của Osaka bị ốm.',
          en: "But did you hear the news this morning? They said Osaka's best player is ill."
        }
      },
      {
        speakerId: 'maki',
        ja: 'えっ、ほんとうですか！じゃあ、きっと まけるでしょうね……。',
        translation: {
          vi: 'Ơ, thật à! Thế thì chắc chắn thua rồi...',
          en: 'What, really! Then they will surely lose...'
        }
      },
      {
        speakerId: 'nick',
        ja: 'まだ わかりませんよ。やきゅうは おもしろいですから。',
        translation: {
          vi: 'Chưa biết được đâu. Bóng chày thú vị ở chỗ đó mà.',
          en: 'We do not know yet. That is what makes baseball fun.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'そうですね。しごとの あとで、いっしょに {見|み}ませんか。ビールでも {飲|の}みましょう。',
        translation: {
          vi: 'Cũng phải. Tan làm mình cùng xem không? Uống bia gì đó nhé.',
          en: "That is true. Shall we watch it together after work? Let's have a beer or something."
        }
      },
      {
        speakerId: 'nick',
        ja: 'いいですね。でも、{六|ろく}{時|じ}まで かいぎが あります。',
        translation: {
          vi: 'Hay đấy. Nhưng tôi có cuộc họp đến 6 giờ.',
          en: 'Good idea. But I have a meeting until six.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'しあいは {六|ろく}{時|じ}{半|はん}からですから、だいじょうぶですよ。',
        translation: {
          vi: 'Trận đấu bắt đầu lúc 6 giờ rưỡi nên không sao đâu.',
          en: 'The game starts at half past six, so it is fine.'
        }
      },
      {
        speakerId: 'nick',
        ja: 'じゃあ、{駅|えき}の {近|ちか}くの {店|みせ}で {見|み}ませんか。{大|おお}きい テレビが ありますよ。',
        translation: {
          vi: 'Vậy mình xem ở quán gần nhà ga nhé? Ở đó có tivi to lắm.',
          en: 'Then shall we watch it at the place near the station? It has a big TV.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'いいですけど、こんばんは {人|ひと}が {多|おお}いでしょう？',
        translation: {
          vi: 'Cũng được, nhưng tối nay chắc đông người lắm nhỉ?',
          en: "That is fine, but it will be crowded tonight, won't it?"
        }
      },
      {
        speakerId: 'nick',
        ja: 'じゃあ、すぐ よやくします。もし {東|とう}{京|きょう}が かったら、ぼくが お{金|かね}を はらいますよ。',
        translation: {
          vi: 'Vậy tôi đặt chỗ ngay. Nếu Tokyo thắng thì tôi trả tiền cho.',
          en: 'Then I will book now. If Tokyo wins, I will pay.'
        }
      },
      {
        speakerId: 'maki',
        ja: 'えっ、ほんとうですか！じゃあ、わたしも {東|とう}{京|きょう}が かつと {思|おも}います！',
        translation: {
          vi: 'Ơ, thật à! Vậy tôi cũng nghĩ là Tokyo thắng!',
          en: 'What, really! Then I think Tokyo will win too!'
        }
      },
      {
        speakerId: 'nick',
        ja: 'ええっ、まきさん、おおさかは？',
        translation: {
          vi: 'Ơ kìa, chị Maki, thế còn Osaka thì sao?',
          en: 'What? Maki, what about Osaka?'
        }
      }
    ],
    questions: [
      {
        id: 'watching-baseball-1',
        prompt: 'ニックさんは けさ、ニュースで {何|なに}を {聞|き}きましたか。',
        choices: [
          '{東|とう}{京|きょう}が さいきん つよい こと',
          'おおさかの いちばん いい {人|ひと}が びょうきの こと',
          'おおさかが {先|せん}{週|しゅう} {一|いち}{度|ど}も まけなかった こと',
          '{東|とう}{京|きょう}の いちばん いい {人|ひと}が びょうきの こと'
        ],
        answer: 1
      },
      {
        id: 'watching-baseball-2',
        prompt: 'ニュースを {聞|き}いて、ふたりは どう {思|おも}いましたか。',
        choices: [
          'まきさんも ニックさんも、おおさかは まけると {思|おも}いました。',
          'まきさんも ニックさんも、まだ わからないと {思|おも}いました。',
          'まきさんは まけると {思|おも}いましたが、ニックさんは まだ わからないと {言|い}いました。',
          'ニックさんは まけると {思|おも}いましたが、まきさんは まだ わからないと {言|い}いました。'
        ],
        answer: 2
      },
      {
        id: 'watching-baseball-3',
        prompt: 'ニックさんの かいぎが おわってから、しあいまで どのくらいですか。',
        choices: [
          '{三|さん}{十|じゅっ}{分|ぷん}',
          '{一|いち}{時|じ}{間|かん}',
          '{一|いち}{時|じ}{間|かん}{半|はん}',
          '{六|ろく}{時|じ}{間|かん}'
        ],
        answer: 0
      },
      {
        id: 'watching-baseball-4',
        prompt: 'ニックさんは どうして {店|みせ}を よやくしますか。',
        choices: [
          '{大|おお}きい テレビが あるから',
          '{駅|えき}の {近|ちか}くだから',
          '{東|とう}{京|きょう}が かつから',
          'こんばんは {人|ひと}が {多|おお}いから'
        ],
        answer: 3
      },
      {
        id: 'watching-baseball-5',
        prompt:
          'さいごに、まきさんは どうして 「{東|とう}{京|きょう}が かつ」と {言|い}いましたか。',
        choices: [
          '{東|とう}{京|きょう}が かったら、ニックさんが お{金|かね}を はらうから',
          '{東|とう}{京|きょう}は さいきん とても つよいから',
          'おおさかの いちばん いい {人|ひと}が びょうきだから',
          'やきゅうは おもしろいから'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'new-office',
    kind: 'dialogue',
    afterLesson: 24,
    title: {
      vi: 'Tham quan văn phòng mới',
      en: 'Around the new office'
    },
    intro: {
      vi: 'Ngày đầu Ann đi làm, Nakamura dẫn đi xem văn phòng.',
      en: "On Ann's first day at work, Nakamura shows her around the office."
    },
    speakers: [
      {
        id: 'ann',
        name: 'アン',
        gender: 'female',
        voice: 2
      },
      {
        id: 'nakamura',
        name: '{中|なか}むら',
        gender: 'male',
        voice: 52
      }
    ],
    lines: [
      {
        speakerId: 'nakamura',
        ja: 'アンさん、おはようございます。じむしょを あんないしますね。',
        translation: {
          vi: 'Chào Ann. Để tôi dẫn cô đi xem văn phòng nhé.',
          en: 'Good morning, Ann. I will show you around the office.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'おはようございます。よろしく お{願|ねが}いします。',
        translation: {
          vi: 'Chào anh. Nhờ anh giúp ạ.',
          en: 'Good morning. Thank you.'
        }
      },
      {
        speakerId: 'nakamura',
        ja: 'アンさんの つくえは、あの まどの {近|ちか}くです。パソコンは もう ありますよ。',
        translation: {
          vi: 'Bàn của cô ở gần cửa sổ kia. Có sẵn máy tính rồi đấy.',
          en: 'Your desk is near that window. The computer is already there.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'わあ、あかるくて いいですね。この たなの {物|もの}は つかっても いいですか。',
        translation: {
          vi: 'Ôi, sáng sủa thích quá. Tôi dùng đồ trên cái kệ này được không ạ?',
          en: 'Oh, it is nice and bright. May I use the things on this shelf?'
        }
      },
      {
        speakerId: 'nakamura',
        ja: 'ええ。はさみや ホッチキス、ふうとうなどが あります。',
        translation: {
          vi: 'Được chứ. Có kéo, dập ghim, phong bì các thứ.',
          en: 'Yes. There are scissors, staplers, envelopes and so on.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'コピーは どこで しますか。',
        translation: {
          vi: 'Photocopy thì ở đâu ạ?',
          en: 'Where do I make copies?'
        }
      },
      {
        speakerId: 'nakamura',
        ja: 'かいぎしつの となりです。かいだんの {前|まえ}には じどうはんばいきも ありますよ。',
        translation: {
          vi: 'Cạnh phòng họp. Trước cầu thang còn có máy bán hàng tự động nữa.',
          en: 'Next to the meeting room. There is also a vending machine in front of the stairs.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'べんりですね。おてあらいは どちらですか。',
        translation: {
          vi: 'Tiện quá. Nhà vệ sinh ở đâu ạ?',
          en: 'That is handy. Where is the restroom?'
        }
      },
      {
        speakerId: 'nakamura',
        ja: 'エレベーターの {後|うし}ろです。',
        translation: {
          vi: 'Ở phía sau thang máy.',
          en: 'Behind the elevator.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'わかりました。しごとは {何|なん}{時|じ}までですか。',
        translation: {
          vi: 'Vâng ạ. Làm việc đến mấy giờ ạ?',
          en: 'I see. What time does work finish?'
        }
      },
      {
        speakerId: 'nakamura',
        ja: '{五|ご}{時|じ}{半|はん}までです。{帰|かえ}る まえに、パソコンと {電|でん}{気|き}を けして くださいね。',
        translation: {
          vi: 'Đến 5 giờ rưỡi. Trước khi về, cô nhớ tắt máy tính và đèn nhé.',
          en: 'Half past five. Please turn off your computer and the lights before you go home.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'はい。あの、あの かたは どなたですか。',
        translation: {
          vi: 'Vâng. Anh ơi, vị kia là ai vậy ạ?',
          en: 'Yes. Um, who is that person?'
        }
      },
      {
        speakerId: 'nakamura',
        ja: 'ああ、しゃちょうですよ。',
        translation: {
          vi: 'À, giám đốc đấy.',
          en: 'Oh, that is the president.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'えっ、しゃちょうですか！わかいですね！',
        translation: {
          vi: 'Ơ, giám đốc ạ! Trẻ quá!',
          en: 'What, the president! So young!'
        }
      },
      {
        speakerId: 'nakamura',
        ja: 'あとで しょうかいしますね。それから、これは アンさんの めいしです。',
        translation: {
          vi: 'Lát nữa tôi giới thiệu cho nhé. Còn đây là danh thiếp của cô.',
          en: 'I will introduce you later. And these are your business cards.'
        }
      },
      {
        speakerId: 'ann',
        ja: 'わあ、わたしの めいし！うれしいです。ありがとうございます！',
        translation: {
          vi: 'Ôi, danh thiếp của tôi! Vui quá. Cảm ơn anh!',
          en: 'Oh, my own business cards! I am so happy. Thank you!'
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
        prompt: 'アンさんは どこで のみものを {買|か}う ことが できますか。',
        choices: [
          'かいぎしつの となり',
          'かいだんの {前|まえ}',
          'エレベーターの {後|うし}ろ',
          'まどの {近|ちか}く'
        ],
        answer: 1
      },
      {
        id: 'new-office-4',
        prompt: '{帰|かえ}る まえに、{何|なに}を けしますか。',
        choices: [
          '{電|でん}{気|き}だけ',
          'エアコンと {電|でん}{気|き}',
          'パソコンと {電|でん}{気|き}',
          'パソコンと エアコン'
        ],
        answer: 2
      },
      {
        id: 'new-office-5',
        prompt: '{中|なか}むらさんは あとで {何|なに}を しますか。',
        choices: [
          'しゃちょうを しょうかいします。',
          'じむしょを あんないします。',
          'アンさんの めいしを つくります。',
          'コピーを します。'
        ],
        answer: 0
      }
    ]
  },
  {
    id: 'seasons-talk',
    kind: 'dialogue',
    afterLesson: 21,
    title: {
      vi: 'Bạn thích mùa nào?',
      en: 'Which season do you like?'
    },
    intro: {
      vi: 'Emily và Okada nói chuyện về bốn mùa ở Nhật Bản.',
      en: 'Emily and Okada talk about the seasons in Japan.'
    },
    speakers: [
      {
        id: 'emily',
        name: 'エミリー',
        gender: 'female',
        voice: 16
      },
      {
        id: 'okada',
        name: 'おかだ',
        gender: 'male',
        voice: 53
      }
    ],
    lines: [
      {
        speakerId: 'emily',
        ja: 'おかださんは、きせつの {中|なか}で いつが いちばん {好|す}きですか。',
        translation: {
          vi: 'Bác Okada thích mùa nào nhất ạ?',
          en: 'Mr. Okada, which season do you like best?'
        }
      },
      {
        speakerId: 'okada',
        ja: 'あきですね。すずしくて、{食|た}べ{物|もの}も おいしいですから。',
        translation: {
          vi: 'Mùa thu. Trời mát, đồ ăn cũng ngon mà.',
          en: 'Autumn. It is cool, and the food is good too.'
        }
      },
      {
        speakerId: 'emily',
        ja: 'わたしは はるが {好|す}きです。{四|し}{月|がつ}に {友|とも}だちと お{花|はな}{見|み}を しました。',
        translation: {
          vi: 'Cháu thì thích mùa xuân. Hồi tháng 4 cháu đi ngắm hoa anh đào với bạn bè.',
          en: 'I like spring. In April I went to see the cherry blossoms with friends.'
        }
      },
      {
        speakerId: 'okada',
        ja: 'いいですね。どこの こうえんですか。',
        translation: {
          vi: 'Thích nhỉ. Công viên ở đâu vậy?',
          en: 'How nice. Which park was it?'
        }
      },
      {
        speakerId: 'emily',
        ja: 'うえのの こうえんです。とても ゆうめいですね。{人|ひと}が {多|おお}くて、にぎやかでした。',
        translation: {
          vi: 'Công viên ở Ueno ạ. Nổi tiếng lắm. Đông người và nhộn nhịp ạ.',
          en: 'The park in Ueno. It is very famous. It was crowded and lively.'
        }
      },
      {
        speakerId: 'okada',
        ja: 'わたしの まちにも、さくらの きが {三|さん}{百|びゃっ}{本|ぽん}ぐらい ありますよ。{川|かわ}の {近|ちか}くです。',
        translation: {
          vi: 'Thị trấn của bác cũng có khoảng 300 cây anh đào đấy. Ở gần sông.',
          en: 'In my town there are about three hundred cherry trees too. They are near the river.'
        }
      },
      {
        speakerId: 'emily',
        ja: '{三|さん}{百|びゃっ}{本|ぽん}！{見|み}たいです！',
        translation: {
          vi: '300 cây ạ! Cháu muốn xem quá!',
          en: 'Three hundred! I want to see them!'
        }
      },
      {
        speakerId: 'okada',
        ja: 'あまり ゆうめいじゃ ありませんから、しずかで いい ところですよ。',
        translation: {
          vi: 'Chỗ đó không nổi tiếng lắm nên yên tĩnh, dễ chịu.',
          en: 'It is not very famous, so it is a nice, quiet place.'
        }
      },
      {
        speakerId: 'okada',
        ja: 'あきは もみじも きれいです。{十|じゅう}{一|いち}{月|がつ}の おわりごろが いいですね。',
        translation: {
          vi: 'Mùa thu lá phong cũng đẹp nữa. Khoảng cuối tháng 11 là đẹp đấy.',
          en: 'In autumn the maple leaves are beautiful too. Around the end of November is good.'
        }
      },
      {
        speakerId: 'emily',
        ja: 'じゃあ、あきに {行|い}っても いいですか。',
        translation: {
          vi: 'Vậy mùa thu cháu đến được không ạ?',
          en: 'Then may I come in autumn?'
        }
      },
      {
        speakerId: 'okada',
        ja: 'もちろん！でも、ゆうがたは さむいですから、うわぎを もって {来|き}て くださいね。',
        translation: {
          vi: 'Tất nhiên rồi! Nhưng chiều tối lạnh nên cháu nhớ mang áo khoác nhé.',
          en: 'Of course! But the evenings are cold, so bring a jacket.'
        }
      },
      {
        speakerId: 'emily',
        ja: 'はい。{夏|なつ}は どうですか。{海|うみ}へ {行|い}きますか。',
        translation: {
          vi: 'Vâng ạ. Còn mùa hè thì sao ạ? Bác có đi biển không?',
          en: 'I will. How about summer? Do you go to the sea?'
        }
      },
      {
        speakerId: 'okada',
        ja: 'いいえ、{夏|なつ}は あついですから、どこも {行|い}きません。うちで つめたい ビールを {飲|の}んで います！',
        translation: {
          vi: 'Không, mùa hè nóng nên bác chẳng đi đâu cả. Bác ở nhà uống bia lạnh!',
          en: 'No, summer is hot, so I do not go anywhere. I am at home drinking cold beer!'
        }
      },
      {
        speakerId: 'emily',
        ja: 'それも いいですね！',
        translation: {
          vi: 'Thế cũng thích ạ!',
          en: 'That sounds good too!'
        }
      }
    ],
    questions: [
      {
        id: 'seasons-talk-1',
        prompt: 'おかださんは いつが いちばん {好|す}きですか。',
        choices: ['はる', 'なつ', 'あき', 'ふゆ'],
        answer: 2
      },
      {
        id: 'seasons-talk-2',
        prompt: 'うえのの こうえんは どうでしたか。',
        choices: [
          'しずかで、いい ところでした。',
          '{人|ひと}が {多|おお}くて、にぎやかでした。',
          'あまり ゆうめいじゃ ありませんでした。',
          'きれいでしたが、さむかったです。'
        ],
        answer: 1
      },
      {
        id: 'seasons-talk-3',
        prompt: 'おかださんの まちの さくらは どこに ありますか。',
        choices: [
          '{川|かわ}の {近|ちか}く',
          '{駅|えき}の {前|まえ}',
          'こうえんの {中|なか}',
          '{海|うみ}の {近|ちか}く'
        ],
        answer: 0
      },
      {
        id: 'seasons-talk-4',
        prompt: 'もみじは いつごろが いいですか。',
        choices: [
          '{十|じゅう}{一|いち}{月|がつ}の はじめ',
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
    afterLesson: 25,
    title: {
      vi: 'Đặt phòng khách sạn',
      en: 'Booking a hotel'
    },
    intro: {
      vi: 'Kumar gọi điện đến một khách sạn để đặt phòng.',
      en: 'Kumar calls a hotel to book a room.'
    },
    speakers: [
      {
        id: 'front',
        name: 'ホテルの {人|ひと}',
        gender: 'female',
        voice: 107
      },
      {
        id: 'kumar',
        name: 'クマール',
        gender: 'male',
        voice: 11
      }
    ],
    lines: [
      {
        speakerId: 'front',
        ja: 'はい、みどりホテルです。',
        translation: {
          vi: 'Alo, khách sạn Midori xin nghe.',
          en: 'Hello, this is the Midori Hotel.'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'もしもし。へやを よやくしたいんですが……。',
        translation: {
          vi: 'A lô. Tôi muốn đặt phòng...',
          en: 'Hello. I would like to book a room...'
        }
      },
      {
        speakerId: 'front',
        ja: 'ありがとうございます。{何|なん}{日|にち}ですか。',
        translation: {
          vi: 'Cảm ơn quý khách. Anh đặt ngày nào ạ?',
          en: 'Thank you. For what date?'
        }
      },
      {
        speakerId: 'kumar',
        ja: '{来|らい}{月|げつ}の {四|よっ}{日|か}と {五|いつ}{日|か}です。{六|むい}{日|か}の {朝|あさ}に {帰|かえ}ります。',
        translation: {
          vi: 'Ngày 4 và ngày 5 tháng sau. Sáng ngày 6 chúng tôi về.',
          en: 'The fourth and fifth of next month. We leave on the morning of the sixth.'
        }
      },
      {
        speakerId: 'front',
        ja: 'はい。{何|なん}{人|にん}ですか。',
        translation: {
          vi: 'Vâng ạ. Anh đi mấy người ạ?',
          en: 'Yes. For how many people?'
        }
      },
      {
        speakerId: 'kumar',
        ja: '{三|さん}{人|にん}です。つまと {子|こ}どもと {行|い}きます。',
        translation: {
          vi: '3 người. Tôi đi với vợ và con.',
          en: 'Three. I am coming with my wife and child.'
        }
      },
      {
        speakerId: 'front',
        ja: 'わしつと、ベッドの へやと、どちらが いいですか。',
        translation: {
          vi: 'Anh muốn phòng kiểu Nhật hay phòng có giường ạ?',
          en: 'Would you like a Japanese-style room or a room with beds?'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'わしつを お{願|ねが}いします。{子|こ}どもは、まだ ふとんで ねた ことが ありませんから。',
        translation: {
          vi: 'Cho tôi phòng kiểu Nhật. Con tôi chưa ngủ nệm futon bao giờ.',
          en: 'A Japanese-style room, please. My child has never slept on a futon.'
        }
      },
      {
        speakerId: 'front',
        ja: 'わかりました。{一|いち}{日|にち} {一|いち}{万|まん}{六|ろく}{千|せん}{円|えん}です。{朝|あさ}ごはんも {入|はい}って います。',
        translation: {
          vi: 'Vâng ạ. Một ngày 16.000 yên. Đã gồm bữa sáng ạ.',
          en: 'All right. It is 16,000 yen a day. Breakfast is included.'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'いいですね。{駅|えき}から ホテルまで {歩|ある}く ことが できますか。',
        translation: {
          vi: 'Tốt quá. Từ nhà ga đi bộ đến khách sạn được không?',
          en: 'That is nice. Can we walk from the station to the hotel?'
        }
      },
      {
        speakerId: 'front',
        ja: 'ちょっと {遠|とお}いです。{駅|えき}に ついたら、{電|でん}{話|わ}を ください。{車|くるま}で むかえに {行|い}きますよ。',
        translation: {
          vi: 'Hơi xa ạ. Khi nào đến ga, anh gọi cho chúng tôi nhé. Chúng tôi sẽ lái xe ra đón.',
          en: 'It is a bit far. When you arrive at the station, please call us. We will come and pick you up by car.'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'えっ、いいんですか。たすかります。',
        translation: {
          vi: 'Ồ, được ạ? Thế thì đỡ quá.',
          en: 'Oh, really? That is a big help.'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'あの、ホテルの {近|ちか}くに、{子|こ}どもが あそぶ ところは ありますか。',
        translation: {
          vi: 'Chị ơi, gần khách sạn có chỗ nào cho trẻ con chơi không?',
          en: 'Um, is there a place near the hotel where children can play?'
        }
      },
      {
        speakerId: 'front',
        ja: 'ええ、ホテルの {前|まえ}は {海|うみ}です。{夏|なつ}は およぐ ことも できますよ。',
        translation: {
          vi: 'Có ạ, trước khách sạn là biển. Mùa hè còn bơi được nữa.',
          en: 'Yes, the sea is right in front of the hotel. In summer you can swim too.'
        }
      },
      {
        speakerId: 'kumar',
        ja: 'わあ、{子|こ}どもは {海|うみ}が {大|だい}{好|す}きです！あ、{名|な}{前|まえ}は クマールです。',
        translation: {
          vi: 'Ôi, con tôi thích biển lắm! À, tôi tên là Kumar.',
          en: 'Oh, my child loves the sea! Ah, my name is Kumar.'
        }
      },
      {
        speakerId: 'front',
        ja: 'クマールさまですね。では、{四|よっ}{日|か}に お{待|ま}ちして います。',
        translation: {
          vi: 'Vâng, anh Kumar. Hẹn gặp anh vào ngày 4 ạ.',
          en: 'Mr. Kumar. We look forward to seeing you on the fourth, then.'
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
          '{子|こ}どもが ベッドで ねた ことが ないから',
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
