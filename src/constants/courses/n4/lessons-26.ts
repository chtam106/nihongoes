import type { Bilingual } from '@/i18n/bilingual.ts';
import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 26 (〜んです, 〜ていただけませんか, 〜たら いいですか). */
export const n4Lesson26: Lesson<Bilingual> = {
  id: 'lesson-26',
  number: 26,
  title: {
    vi: 'Sao bạn đến muộn thế?',
    en: 'Why were you late?'
  },
  focus: {
    vi: 'Giải thích lý do với 〜んです, nhờ vả lịch sự với 〜ていただけませんか, và xin lời khuyên với 〜たら いいですか.',
    en: 'Explain reasons with 〜んです, make polite requests with 〜ていただけませんか, and ask for advice with 〜たら いいですか.'
  },
  vocab: [
    {
      word: '{見|み}ます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'khám (bệnh); xem giúp có ổn không (báo cáo, máy móc, ...)',
        en: 'to examine (a patient); to look over, to check (a report, a machine, ...)'
      }
    },
    {
      word: '{遅|おく}れます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đến muộn, bị trễ (時間に〜: trễ giờ)',
        en: 'to be late (時間に〜: be late for a set time)'
      }
    },
    {
      word: '{間|ま}に{合|あ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'kịp giờ, đến kịp (会議に〜: kịp cuộc họp)',
        en: 'to be in time, to make it (会議に〜: be in time for a meeting)'
      }
    },
    {
      word: 'やります',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'làm (thân mật hơn します)',
        en: 'to do (more casual than します)'
      }
    },
    {
      word: '{拾|ひろ}います',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'nhặt, lượm',
        en: 'to pick up (from the ground)'
      }
    },
    {
      word: '{連|れん}{絡|らく}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'liên lạc',
        en: 'to contact, to get in touch'
      }
    },
    {
      word: '{気|き}{分|ぶん}がいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'thấy dễ chịu trong người (cảm giác lúc này)',
        en: 'to feel good, to feel well (how you feel right now)'
      }
    },
    {
      word: '{気|き}{分|ぶん}が{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: 'verb',
      meaning: {
        vi: 'thấy khó chịu trong người, buồn nôn (cảm giác lúc này)',
        en: 'to feel unwell, to feel sick (how you feel right now)'
      }
    },
    {
      word: '{運|うん}{動|どう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'hội thao, ngày hội thể thao',
        en: 'sports day, athletic meet'
      }
    },
    {
      word: '{盆|ぼん}{踊|おど}り',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'điệu múa Bon (ở lễ hội mùa hè)',
        en: 'Bon dance (at summer festivals)'
      }
    },
    {
      word: 'フリーマーケット',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'flea market - chợ đồ cũ, chợ trời',
        en: 'flea market'
      }
    },
    {
      word: '{場|ば}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'địa điểm, vị trí (店の 場所: vị trí của cửa hàng)',
        en: 'place, location (店の 場所: the location of the shop)'
      }
    },
    {
      word: 'ボランティア',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'volunteer - tình nguyện viên; việc tình nguyện (〜を します: làm tình nguyện)',
        en: 'volunteer; volunteer work (〜を します: do volunteer work)'
      }
    },
    {
      word: '{財|さい}{布|ふ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái ví (đựng tiền)',
        en: 'wallet'
      }
    },
    {
      word: 'ごみ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'rác',
        en: 'trash, garbage'
      }
    },
    {
      word: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'Tòa nhà Quốc hội',
        en: "the National Diet Building (Japan's parliament)"
      }
    },
    {
      word: '{平|へい}{日|じつ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'ngày thường (thứ hai đến thứ sáu)',
        en: 'weekday (Monday to Friday)'
      }
    },
    {
      word: '〜{弁|べん}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'giọng ~, tiếng địa phương ~ (大阪弁: giọng Osaka)',
        en: '~ accent, ~ dialect (大阪弁: Osaka dialect)'
      }
    },
    {
      word: '{今|こん}{度|ど}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'lần tới, sắp tới (今度の 日曜日: chủ nhật tới)',
        en: 'next time, soon (今度の 日曜日: this coming Sunday)'
      }
    },
    {
      word: 'ずいぶん',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'khá là (hơn mình nghĩ, nói khi hơi bất ngờ)',
        en: 'quite, pretty (more than you expected, said with a little surprise)'
      }
    },
    {
      word: '{直|ちょく}{接|せつ}',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'trực tiếp (không qua người hay nơi nào khác)',
        en: 'directly (not through another person or place)'
      }
    },
    {
      word: 'いつでも',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'bất cứ lúc nào, lúc nào cũng được (tùy chọn)',
        en: 'anytime, whenever you like'
      }
    },
    {
      word: 'どこでも',
      partOfSpeech: 'adverb',
      meaning: {
        vi: 'ở đâu cũng được, bất cứ đâu',
        en: 'anywhere, any place is fine'
      }
    },
    {
      word: 'だれでも',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'ai cũng được, bất cứ ai',
        en: 'anyone, anyone is fine'
      }
    },
    {
      word: '{何|なん}でも',
      partOfSpeech: 'pronoun',
      meaning: {
        vi: 'cái gì cũng được, bất cứ cái gì',
        en: 'anything, anything is fine'
      }
    },
    {
      word: 'こんな〜',
      partOfSpeech: 'determiner',
      meaning: {
        vi: '~ như thế này (こんな 本: sách như thế này)',
        en: '~ like this (こんな 本: a book like this)'
      }
    },
    {
      word: 'そんな〜',
      partOfSpeech: 'determiner',
      meaning: {
        vi: '~ như thế đó (gần người nghe, hoặc điều vừa nói tới)',
        en: '~ like that (near the listener, or something just mentioned)'
      }
    },
    {
      word: 'あんな〜',
      partOfSpeech: 'determiner',
      meaning: {
        vi: '~ như thế kia (xa cả người nói và người nghe)',
        en: '~ like that (far from both the speaker and the listener)'
      }
    },
    {
      word: '{片|かた}づきます',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'được dọn gọn, dọn xong (荷物が〜: đồ đạc đã dọn xong)',
        en: 'to be tidied up, to be put away (荷物が〜: the belongings are put away)'
      }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: {
        vi: 'đổ (rác), đem rác ra chỗ thu gom (ごみを〜: đổ rác)',
        en: 'to take out (the trash), to put out for collection (ごみを〜: take out the trash)'
      }
    },
    {
      word: '{燃|も}えるごみ',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'rác cháy được',
        en: 'burnable trash'
      }
    },
    {
      word: '{置|お}き{場|ば}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'chỗ để (đồ, xe đạp, rác, ...)',
        en: 'place to put things (belongings, bicycles, trash, ...)'
      }
    },
    {
      word: '{横|よこ}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'bên hông, cạnh bên (phía trái hoặc phải của một vật)',
        en: 'the side, beside (to the left or right of something)'
      }
    },
    {
      word: '{瓶|びん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái chai, chai lọ',
        en: 'bottle, jar'
      }
    },
    {
      word: '{缶|かん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'cái lon, hộp thiếc (đựng đồ uống, đồ ăn, ...)',
        en: 'can (for drinks, food, ...)'
      }
    },
    {
      word: 'ガス',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'khí ga',
        en: 'gas (for cooking and heating)'
      }
    },
    {
      word: '〜{会|がい}{社|しゃ}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'công ty ~ (ガス会社: công ty khí ga)',
        en: '~ company (ガス会社: gas company)'
      }
    },
    {
      word: '{宇|う}{宙|ちゅう}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'vũ trụ',
        en: 'the universe, outer space'
      }
    },
    {
      word: '〜{様|さま}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'ông/bà/ngài ~ (trang trọng hơn 〜さん, dùng với khách hàng, ở đầu thư, trên phong bì, ...)',
        en: 'Mr. ~, Ms. ~ (more formal than 〜さん; for customers, at the start of a letter, on envelopes, ...)'
      }
    },
    {
      word: '{宇|う}{宙|ちゅう}{船|せん}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'tàu vũ trụ',
        en: 'spaceship'
      }
    },
    {
      word: '{怖|こわ}い',
      partOfSpeech: 'adjective',
      meaning: {
        vi: 'đáng sợ, sợ',
        en: 'scary, afraid'
      }
    },
    {
      word: '{宇|う}{宙|ちゅう}ステーション',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'trạm vũ trụ',
        en: 'space station'
      }
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: 'adjective',
      meaning: {
        vi: 'khác, khác nhau (A は B と〜: A khác B)',
        en: 'to be different, to differ (A は B と〜: A is different from B)'
      }
    },
    {
      word: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'nhà du hành vũ trụ',
        en: 'astronaut'
      }
    }
  ],
  phrases: [
    {
      word: 'どうしたんですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Anh/Chị sao vậy? (thấy người kia có vẻ khác thường, muốn nghe giải thích)',
        en: "What's the matter? (the person seems different from usual and you want an explanation)"
      }
    },
    {
      word: 'どうしたらいいですか？',
      partOfSpeech: 'expression',
      meaning: {
        vi: 'Tôi phải làm thế nào? (xin lời khuyên)',
        en: 'What should I do? (asking for advice)'
      }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson26-wallet',
      title: {
        vi: 'Tôi không thấy ví đâu',
        en: "I can't find my wallet"
      },
      summary: {
        vi: 'Anh Miller bị mất ví ở chợ đồ cũ và hỏi chị Yamamoto xem phải làm thế nào.',
        en: 'Mr. Miller has lost his wallet at a flea market and asks Ms. Yamamoto what to do.'
      },
      speakers: [
        {
          id: 'yamamoto',
          name: '山本',
          gender: 'female'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'yamamoto',
          ja: 'あのう、どうしたんですか？',
          meaning: {
            vi: 'Xin lỗi, anh có chuyện gì vậy ạ?',
            en: 'Excuse me, is something the matter?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{財|さい}{布|ふ}がないんです。バスを{降|お}りたときは、ありました。',
          meaning: {
            vi: 'Tôi không thấy ví đâu. Lúc xuống xe buýt thì vẫn còn.',
            en: "I can't find my wallet. I still had it when I got off the bus."
          }
        },
        {
          speakerId: 'yamamoto',
          ja: 'どんな{財|さい}{布|ふ}ですか？{中|なか}にお{金|かね}がありますか？',
          meaning: {
            vi: 'Ví như thế nào ạ? Trong ví có tiền không ạ?',
            en: 'What kind of wallet is it? Is there money in it?'
          }
        },
        {
          speakerId: 'miller',
          ja: '{黒|くろ}い{財|さい}{布|ふ}です。お{金|かね}はあまりありませんが、カードがあるんです。どうしたらいいですか？',
          meaning: {
            vi: 'Ví màu đen. Tiền thì không có nhiều, nhưng trong đó có thẻ. Tôi phải làm thế nào?',
            en: "It's a black wallet. There isn't much money in it, but my card is in there. What should I do?"
          }
        },
        {
          speakerId: 'yamamoto',
          ja: 'すぐ{銀|ぎん}{行|こう}に{連|れん}{絡|らく}したらいいですよ。',
          meaning: {
            vi: 'Anh nên liên lạc ngay với ngân hàng.',
            en: 'You should contact the bank right away.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{財|さい}{布|ふ}はどこで{探|さが}したらいいですか？',
          meaning: {
            vi: 'Vâng. Còn ví thì tôi nên tìm ở đâu ạ?',
            en: 'OK. And where should I look for the wallet?'
          }
        },
        {
          speakerId: 'yamamoto',
          ja: 'ごみ{置|お}き{場|ば}の{横|よこ}に{事|じ}{務|む}{所|しょ}があります。{財|さい}{布|ふ}を{拾|ひろ}った{人|ひと}は、そこへ{持|も}って{行|い}きますから。',
          meaning: {
            vi: 'Bên cạnh chỗ để rác có văn phòng. Ai nhặt được ví cũng đem đến đó mà.',
            en: 'There is an office next to the trash area. People who find a wallet take it there.'
          }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。この{場|ば}{所|しょ}は{初|はじ}めてなんですが、いっしょに{行|い}っていただけませんか？',
          meaning: {
            vi: 'Vậy ạ. Tôi mới đến đây lần đầu, chị đi cùng tôi được không ạ?',
            en: 'I see. This is my first time here. Could you please come with me?'
          }
        },
        {
          speakerId: 'yamamoto',
          ja: 'ええ、いいですよ。{私|わたし}はこのフリーマーケットのボランティアなんです。こちらへどうぞ。',
          meaning: {
            vi: 'Vâng, được chứ. Tôi là tình nguyện viên của chợ đồ cũ này mà. Mời anh đi lối này.',
            en: "Yes, of course. I'm a volunteer at this flea market. This way, please."
          }
        }
      ]
    },
    {
      id: 'conv-lesson26-bon-odori',
      title: {
        vi: 'Sao anh đến muộn thế?',
        en: 'Why are you so late?'
      },
      summary: {
        vi: 'Anh Miller đến buổi múa Bon muộn và nhờ chị Sato chỉ cách múa.',
        en: 'Mr. Miller arrives late for the Bon dance and asks Ms. Sato to teach him how to dance.'
      },
      speakers: [
        {
          id: 'sato',
          name: '佐藤',
          gender: 'female'
        },
        {
          id: 'miller',
          name: 'ミラー',
          gender: 'male'
        }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'ミラーさん、ずいぶん{遅|おく}れましたね。どうしたんですか？',
          meaning: {
            vi: 'Anh Miller đến khá muộn nhỉ. Có chuyện gì thế?',
            en: "You're quite late, Mr. Miller. What happened?"
          }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。バスが{来|こ}なかったんです。{盆|ぼん}{踊|おど}りは、もう{終|お}わりましたか？',
          meaning: {
            vi: 'Xin lỗi chị. Xe buýt không đến. Múa Bon xong rồi ạ?',
            en: "I'm sorry. The bus didn't come. Is the Bon dance over already?"
          }
        },
        {
          speakerId: 'sato',
          ja: 'いいえ、これからですよ。{間|ま}に{合|あ}いましたね。',
          meaning: {
            vi: 'Chưa, bây giờ mới bắt đầu. Anh đến kịp rồi.',
            en: "No, it's just about to start. You made it in time."
          }
        },
        {
          speakerId: 'miller',
          ja: 'よかったです。{盆|ぼん}{踊|おど}りは{初|はじ}めてなんですが、{教|おし}えていただけませんか？',
          meaning: {
            vi: 'May quá. Tôi múa Bon lần đầu, chị chỉ giúp tôi được không?',
            en: "I'm glad. This is my first time doing the Bon dance. Could you please teach me?"
          }
        },
        {
          speakerId: 'sato',
          ja: 'すみません、{盆|ぼん}{踊|おど}りは{下手|へた}なんです。{鈴|すず}{木|き}さんは{上手|じょうず}ですから、{直|ちょく}{接|せつ}{聞|き}いたらいいですよ。',
          meaning: {
            vi: 'Xin lỗi, múa Bon thì tôi kém lắm. Anh Suzuki múa giỏi nên anh hỏi trực tiếp anh ấy là được.',
            en: "I'm sorry, I'm not good at the Bon dance. Mr. Suzuki is good at it, so you should ask him directly."
          }
        },
        {
          speakerId: 'miller',
          ja: 'わかりました。{写|しゃ}{真|しん}はどこで{撮|と}ったらいいですか？',
          meaning: {
            vi: 'Vâng. Còn ảnh thì tôi nên chụp ở đâu ạ?',
            en: 'I see. And where should I take photos?'
          }
        },
        {
          speakerId: 'sato',
          ja: 'どこでもいいですよ。でも、まず、{鈴|すず}{木|き}さんに{聞|き}きに{行|い}きましょう。{私|わたし}もいっしょにやりますから。',
          meaning: {
            vi: 'Ở đâu cũng được. Nhưng trước hết mình đi hỏi anh Suzuki đã. Tôi cũng múa cùng mà.',
            en: "Anywhere is fine. But first, let's go and ask Mr. Suzuki. I'll dance with you too."
          }
        }
      ]
    }
  ],
  grammar: [
    {
      pattern: 'Plain form ＋ んです',
      flashcardSentences: [
        {
          ja: 'どうしたんですか？',
          meaning: {
            vi: 'Anh/Chị sao vậy? (hỏi tình huống, giọng quan tâm)',
            en: "What's wrong? (asking about the situation, with concern)"
          }
        },
        {
          ja: '{熱|ねつ}があるんです。',
          meaning: {
            vi: 'Tôi bị sốt. (giải thích lý do, trả lời câu "Anh/Chị sao vậy?")',
            en: 'I have a fever. (explaining the reason, in answer to "What\'s wrong?")'
          }
        },
        {
          ja: 'すてきな{時計|とけい}ですね。どこで{買|か}ったんですか？',
          meaning: {
            vi: 'Đồng hồ đẹp quá. Anh/Chị mua ở đâu thế? (thấy món đồ, muốn biết thêm)',
            en: "That's a nice watch. Where did you buy it? (you see it and want to know more)"
          }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は{暇|ひま}なんです。',
          meaning: {
            vi: 'Chủ nhật tôi rảnh mà. (giải thích)',
            en: "I'm free on Sunday, you see. (explaining)"
          }
        }
      ],
      clozes: [
        {
          before: 'あしたから{旅|りょ}{行|こう}に{行|い}く',
          answer: 'んです',
          after: '。',
          distractors: ['なんです', 'んですか', 'ます'],
          meaning: {
            vi: 'Từ mai tôi đi du lịch đấy. (giải thích)',
            en: "I'm going on a trip starting tomorrow, you see. (explaining)"
          }
        },
        {
          before: '{今日|きょう}は{休|やす}み',
          answer: 'なんです',
          after: '。',
          distractors: ['んです', 'だんです', 'のんです'],
          meaning: {
            vi: 'Hôm nay tôi được nghỉ mà. (giải thích)',
            en: 'I have the day off today, you see. (explaining)'
          }
        },
        {
          before: '「どうして{遅|おく}れたんですか？」「バスが',
          answer: '{来|こ}なかった',
          after: 'んです。」',
          distractors: ['{来|こ}なくて', '{来|こ}なかったです', '{来|き}ませんでした'],
          meaning: {
            vi: 'Sao anh/chị đến muộn vậy? - Vì xe buýt không đến.',
            en: "Why were you late? - Because the bus didn't come."
          }
        }
      ],
      title: {
        vi: 'Giải thích lý do',
        en: 'Explaining a reason'
      },
      explanation: {
        vi: 'Thêm んです vào cuối câu khi mình đang giải thích cho người nghe hiểu chuyện, không chỉ báo một tin. Có hai lúc dùng:\n- Nêu lý do của điều người nghe đang hỏi hay đang thấy (バスが {来|こ}なかったんです).\n- Nói thêm lý do cho điều mình vừa nói ({用|よう}{事|じ}が あるんです).\nCách ghép là thể thường + んです:\n- Động từ: thể thường ({行|い}くんです, {行|い}ったんです).\n- Tính từ い: giữ nguyên ({痛|いた}いんです).\n- Tính từ な: giữ な ({暇|ひま}なんです).\n- Danh từ: thêm な ({休|やす}みなんです).\nLưu ý:\n- Khi nói dùng んです, khi viết dùng のです.\n- Chỉ だ (thể thường của です) mới đổi thành な. Phủ định và quá khứ giữ nguyên ({休|やす}みじゃ ないんです, {休|やす}みだったんです).\n- Chỉ kể một sự thật mà không giải thích gì thì không dùng: khi tự giới thiệu thì nói {私|わたし}は ミラーです, không nói ミラーなんです.\n- Khác với [から](n5-9: 〜から、〜): から chỉ nêu lý do, còn 〜んです cho thấy mình đang giải thích tình hình cho người nghe hiểu, nên nghe mềm hơn.',
        en: 'Add んです to the end of a sentence when you are explaining something so that the listener understands, not just giving news. It is used in two cases:\n- Giving the reason for something the listener is asking about or can see (バスが {来|こ}なかったんです).\n- Adding a reason for what you have just said ({用|よう}{事|じ}が あるんです).\nIt is made with the plain form + んです:\n- Verbs: plain form ({行|い}くんです, {行|い}ったんです).\n- い-adjectives: no change ({痛|いた}いんです).\n- な-adjectives: keep な ({暇|ひま}なんです).\n- Nouns: add な ({休|やす}みなんです).\nNote:\n- Use んです in speech and のです in writing.\n- Only だ (the plain form of です) changes to な. The negative and the past stay as they are ({休|やす}みじゃ ないんです, {休|やす}みだったんです).\n- Do not use it when you only state a fact and are not explaining anything: to introduce yourself, say {私|わたし}は ミラーです, not ミラーなんです.\n- It differs from [から](n5-9: 〜から、〜): から only gives a reason, while 〜んです shows that you are explaining the situation so that the listener understands, so it sounds softer.'
      },

      examples: [
        {
          ja: 'あしたから{旅|りょ}{行|こう}に{行|い}くんです。',
          meaning: {
            vi: 'Từ mai tôi đi du lịch đấy. (giải thích kế hoạch)',
            en: "I'm going on a trip starting tomorrow, you see. (explaining your plans)"
          }
        },
        {
          ja: 'ちょっと{気|き}{分|ぶん}が{悪|わる}いんです。',
          meaning: {
            vi: 'Tôi thấy hơi khó chịu trong người.',
            en: 'I feel a little unwell.'
          }
        },
        {
          ja: '{運|うん}{動|どう}{会|かい}に{行|い}きません。{用|よう}{事|じ}があるんです。',
          meaning: {
            vi: 'Tôi không đi hội thao. Tôi có việc bận mà. (nói thêm lý do)',
            en: "I'm not going to the sports day. I have something else to do. (adding the reason)"
          }
        },
        {
          ja: '{今日|きょう}は{休|やす}みなんです。',
          meaning: {
            vi: 'Hôm nay tôi được nghỉ mà.',
            en: 'I have the day off today, you see.'
          }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi bằng 〜んですか khi muốn người nghe giải thích điều mình vừa thấy hay nghe. Câu hỏi thân mật [〜の？](n5-20: V-ない？ / Plain form ＋ の？ / V-て (casual)) cùng nghĩa.\n- Hỏi lại điều mình thấy có đúng không: {雨|あめ}が {降|ふ}って いるんですか (trời đang mưa à?). Còn [〜でしょう？](n5-21: Plain form ＋ でしょう) dùng khi mình đã nghĩ là đúng và chỉ chờ người nghe đồng ý.\n- Hỏi thêm chi tiết: どこで {買|か}ったんですか.\n- Hỏi lý do: どうして {遅|おく}れたんですか. Sau どうして, 〜んですか nghe tự nhiên hơn 〜ますか, 〜ましたか.\n- Hỏi chuyện gì xảy ra: どう したんですか (có chuyện gì thế?).\nNêu lý do thì trả lời bằng 〜んです. Chỉ cho biết thông tin thì trả lời bình thường.\nKhông có gì cần giải thích mà vẫn hỏi 〜んですか thì dễ làm người nghe khó chịu.',
          en: "Ask with 〜んですか when you want the listener to explain something you have just seen or heard. The casual question [〜の？](n5-20: V-ない？ / Plain form ＋ の？ / V-て (casual)) means the same.\n- Checking whether what you see is true: {雨|あめ}が {降|ふ}って いるんですか (so it's raining?). [〜でしょう？](n5-21: Plain form ＋ でしょう), on the other hand, is for when you already think it is true and are only waiting for the listener to agree.\n- Asking for more details: どこで {買|か}ったんですか.\n- Asking the reason: どうして {遅|おく}れたんですか. After どうして, 〜んですか sounds more natural than 〜ますか or 〜ましたか.\n- Asking what happened: どう したんですか (what's wrong?).\nWhen you give a reason, answer with 〜んです. When you only give information, answer in the ordinary way.\nIf you ask with 〜んですか when there is nothing to explain, the listener may be annoyed."
        },

        examples: [
          {
            ja: 'どうして{遅|おく}れたんですか？',
            meaning: {
              vi: 'Sao anh đến muộn?',
              en: 'Why were you late?'
            },

            dialogueGroup: 'qa-26-1-1',
            speaker: {
              name: '課長',
              gender: 'male'
            }
          },
          {
            ja: 'バスが{来|こ}なかったんです。',
            meaning: {
              vi: 'Vì xe buýt không đến.',
              en: "Because the bus didn't come."
            },

            dialogueGroup: 'qa-26-1-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'すてきな{靴|くつ}ですね。どこで{買|か}ったんですか？',
            meaning: {
              vi: 'Đôi giày đẹp quá. Chị mua ở đâu thế?',
              en: 'Those are nice shoes. Where did you buy them?'
            },

            dialogueGroup: 'qa-26-1-2',
            speaker: {
              name: 'キム',
              gender: 'female'
            }
          },
          {
            ja: '{駅|えき}の{前|まえ}の{店|みせ}で{買|か}いました。',
            meaning: {
              vi: 'Tôi mua ở cửa hàng trước nhà ga.',
              en: 'I bought them at the shop in front of the station.'
            },

            dialogueGroup: 'qa-26-1-2',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'Plain form ＋ んですが',
      flashcardSentences: [
        {
          ja: '{切|きっ}{符|ぷ}の{買|か}い{方|かた}がわからないんですが、{教|おし}えてください。',
          meaning: {
            vi: 'Tôi không biết cách mua vé, anh/chị chỉ cho tôi với. (nói hoàn cảnh trước khi nhờ)',
            en: "I don't know how to buy a ticket. Please show me. (giving your situation before you ask)"
          }
        }
      ],
      clozes: [
        {
          before: 'お{湯|ゆ}が{出|で}ない',
          answer: 'んですが',
          after: '……。',
          distractors: ['なんですが', 'だんですが', 'んですか'],
          meaning: {
            vi: 'Nước nóng không chảy ra ạ... (mở đầu để nhờ giúp)',
            en: "The hot water isn't coming out... (leading up to a request for help)"
          }
        },
        {
          before: '{頭|あたま}が',
          answer: '{痛|いた}い',
          after: 'んですが、{帰|かえ}ってもいいですか？',
          distractors: ['{痛|いた}いな', '{痛|いた}いだ', '{痛|いた}くて'],
          meaning: {
            vi: 'Tôi bị đau đầu, tôi về được không ạ?',
            en: 'I have a headache. May I go home?'
          }
        },
        {
          before: 'あしたは{子|こ}どもの{誕|たん}{生|じょう}{日|び}',
          answer: 'なんですが',
          after: '、{早|はや}く{帰|かえ}ってもいいですか？',
          distractors: ['んですが', 'だんですが', 'なんですか'],
          meaning: {
            vi: 'Ngày mai là sinh nhật con tôi, tôi về sớm được không ạ?',
            en: "Tomorrow is my child's birthday. May I go home early?"
          }
        }
      ],
      title: {
        vi: 'Mở lời trước khi nhờ',
        en: 'Opening before a request'
      },
      explanation: {
        vi: 'Dùng để nói hoàn cảnh của mình trước khi nhờ, mời, xin phép hay hỏi cách làm. Phần hoàn cảnh kết thúc bằng 〜んですが, rồi mới đến lời nhờ, mời, xin phép. Cách ghép giống 〜んです.\nKhi người nghe tự đoán được phần sau thì có thể bỏ lửng, chỉ nói hoàn cảnh rồi dừng (お{湯|ゆ}が {出|で}ないんですが……).\nLưu ý: が ở đây không có nghĩa "nhưng" như khi [が](n5-8: A が、 B) nối hai ý trái nhau, nên không dịch ra. Nó chỉ để mở lời cho nhẹ nhàng, giống が trong [すみませんが](n5-14: すみませんが).',
        en: 'Use this to describe your situation before you make a request, invite someone, ask permission or ask how to do something. The situation part ends in 〜んですが, and the request, invitation or request for permission comes after it. It is attached in the same way as 〜んです.\nWhen the listener can guess the rest, you can leave the sentence unfinished: say only your situation and stop (お{湯|ゆ}が {出|で}ないんですが……).\nNote: が here does not mean "but", as it does when [が](n5-8: A が、 B) joins two opposite ideas, so it is not translated. It only makes the opening softer, like the が in [すみませんが](n5-14: すみませんが).'
      },
      examples: [
        {
          ja: 'お{湯|ゆ}が{出|で}ないんですが……。',
          meaning: {
            vi: 'Nước nóng không chảy ra ạ... (nhờ xem giúp)',
            en: "The hot water isn't coming out... (asking someone to take a look)"
          }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{頭|あたま}が{痛|いた}いんですが、{帰|かえ}ってもいいですか？',
            meaning: {
              vi: 'Tôi bị đau đầu, tôi về được không ạ?',
              en: 'I have a headache. May I go home?'
            },

            dialogueGroup: 'qa-26-2-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、いいですよ。お{大|だい}{事|じ}に。',
            meaning: {
              vi: 'Vâng, được chứ. Giữ gìn sức khỏe nhé.',
              en: 'Yes, of course. Take care of yourself.'
            },

            dialogueGroup: 'qa-26-2-1',
            speaker: {
              name: '課長',
              gender: 'male'
            }
          },
          {
            ja: '{来|らい}{週|しゅう}、{友|とも}{達|だち}とスキーに{行|い}くんですが、ミラーさんもいっしょに{行|い}きませんか？',
            meaning: {
              vi: 'Tuần sau tôi đi trượt tuyết với bạn bè, anh Miller đi cùng không?',
              en: "I'm going skiing with friends next week. Would you like to come with us, Mr. Miller?"
            },

            dialogueGroup: 'qa-26-2-2',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'ええ、ぜひ。',
            meaning: {
              vi: 'Vâng, nhất định rồi.',
              en: "Yes, I'd love to."
            },
            dialogueGroup: 'qa-26-2-2',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'V-て いただけませんか',
      flashcardSentences: [
        {
          ja: 'この{漢|かん}{字|じ}の{読|よ}み{方|かた}を{教|おし}えていただけませんか？',
          meaning: {
            vi: 'Anh/Chị có thể chỉ cho tôi cách đọc chữ Hán này được không? (nhờ rất lịch sự)',
            en: 'Could you please tell me how to read this kanji? (a very polite request)'
          }
        }
      ],
      clozes: [
        {
          before: 'レポートを{見|み}て',
          answer: 'いただけませんか',
          after: '？',
          distractors: ['いただきませんか', 'もらいませんか', 'あげませんか'],
          meaning: {
            vi: 'Anh/Chị xem giúp tôi bản báo cáo được không ạ?',
            en: 'Could you please look at my report?'
          }
        },
        {
          before: 'いい{先|せん}{生|せい}を',
          answer: '{紹|しょう}{介|かい}して',
          after: 'いただけませんか？',
          distractors: [
            '{紹|しょう}{介|かい}し',
            '{紹|しょう}{介|かい}する',
            '{紹|しょう}{介|かい}した'
          ],
          meaning: {
            vi: 'Anh/Chị giới thiệu giúp tôi một giáo viên giỏi được không ạ?',
            en: 'Could you please introduce me to a good teacher?'
          }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}の{手|て}{紙|がみ}を',
          answer: '{直|なお}していただけませんか',
          after: '？',
          distractors: [
            '{直|なお}していただきませんか',
            '{直|なお}しいただけませんか',
            '{直|なお}すいただけませんか'
          ],
          meaning: {
            vi: 'Anh/Chị sửa giúp tôi lá thư tiếng Nhật được không ạ?',
            en: 'Could you please correct my letter in Japanese?'
          }
        }
      ],
      title: {
        vi: 'Nhờ rất lịch sự',
        en: 'Very polite request'
      },
      explanation: {
        vi: 'Lời nhờ rất lịch sự, giống "... giúp tôi được không ạ?", dùng với người trên, người lạ, hoặc khi nhờ một việc lớn. Thường đi sau 〜んですが.\nCách ghép: động từ thể て + いただけませんか.\nLưu ý:\n- Người làm V là người nghe, giống [V-て もらいます](n5-24: V-て もらいます). いただきます là もらいます nói theo cách hạ mình để kính trọng người kia.\n- Có ませんか nhưng đây là lời nhờ, không phải lời rủ như [V-ませんか](n5-6: V ませんか).\n- Lịch sự hơn [V-て ください](n5-14: V-て ください), vì đây là hỏi người kia có giúp được không, chứ không phải bảo họ làm.\n- Nói いただけませんか, không nói いただきませんか. いただけ là dạng "có thể nhận" của いただきます ([thể khả năng](n4-27: V-potential), sẽ học ở bài sau).',
        en: 'A very polite request, like "Could you please ...?", used with people above you, with strangers, or when you ask for something big. It often comes after 〜んですが.\nHow to make it: the て form of the verb + いただけませんか.\nNote:\n- The person who does V is the listener, as with [V-て もらいます](n5-24: V-て もらいます). いただきます is the humble way to say もらいます, used to show respect to the other person.\n- It has ませんか, but it is a request, not an invitation like [V-ませんか](n5-6: V ませんか).\n- It is more polite than [V-て ください](n5-14: V-て ください), because it asks whether the other person can help rather than telling them to do it.\n- Say いただけませんか, not いただきませんか. いただけ is the "can receive" form of いただきます (the [potential form](n4-27: V-potential), which you will learn in the next lesson).'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Đồng ý thì nói ええ、いいですよ. Từ chối khéo thì nói すみません rồi nêu lý do bằng 〜んです.',
          en: 'To agree, say ええ、いいですよ. To refuse politely, say すみません and give your reason with 〜んです.'
        },
        examples: [
          {
            ja: 'レポートを{見|み}ていただけませんか？',
            meaning: {
              vi: 'Chị xem giúp tôi bản báo cáo được không ạ?',
              en: 'Could you please look at my report?'
            },

            dialogueGroup: 'qa-26-3-1',
            speaker: {
              name: 'ミラー',
              gender: 'male'
            }
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: {
              vi: 'Vâng, được chứ.',
              en: 'Yes, of course.'
            },
            dialogueGroup: 'qa-26-3-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          },
          {
            ja: 'いい{先|せん}{生|せい}を{紹|しょう}{介|かい}していただけませんか？',
            meaning: {
              vi: 'Anh giới thiệu giúp tôi một giáo viên giỏi được không ạ?',
              en: 'Could you please introduce me to a good teacher?'
            },

            dialogueGroup: 'qa-26-3-2',
            speaker: {
              name: 'マリア',
              gender: 'female'
            }
          },
          {
            ja: 'すみません、{今|いま}、ちょっと{忙|いそが}しいんです。',
            meaning: {
              vi: 'Xin lỗi, bây giờ tôi hơi bận.',
              en: "I'm sorry, I'm a little busy right now."
            },

            dialogueGroup: 'qa-26-3-2',
            speaker: {
              name: '鈴木',
              gender: 'male'
            }
          }
        ]
      }
    },
    {
      pattern: 'Question word ＋ V-たら いいですか',
      flashcardSentences: [
        {
          ja: 'どこで{切|きっ}{符|ぷ}を{買|か}ったらいいですか？',
          meaning: {
            vi: 'Tôi nên mua vé ở đâu? (xin lời khuyên, cách nói thường dùng khi trò chuyện)',
            en: 'Where should I buy a ticket? (asking for advice, the usual way in conversation)'
          }
        },
        {
          ja: '{駅|えき}で{買|か}ったらいいですよ。',
          meaning: {
            vi: 'Anh/Chị mua ở nhà ga là được. (trả lời câu "Tôi nên mua vé ở đâu?")',
            en: 'You can buy one at the station. (answer to "Where should I buy a ticket?")'
          }
        }
      ],

      clozes: [
        {
          before: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を{見|けん}{学|がく}したいんですが、',
          answer: 'どう',
          after: 'したらいいですか？',
          distractors: ['どこ', 'どうして', 'どの'],
          meaning: {
            vi: 'Tôi muốn tham quan Tòa nhà Quốc hội, tôi phải làm thế nào?',
            en: "I'd like to tour the National Diet Building. What should I do?"
          }
        },
        {
          before: 'どう',
          answer: 'したら',
          after: 'いいですか？',
          distractors: ['しても', 'しては', 'した'],
          meaning: {
            vi: 'Tôi phải làm thế nào?',
            en: 'What should I do?'
          }
        },
        {
          before: '「どこで{切|きっ}{符|ぷ}を{買|か}ったらいいですか？」「あの{機|き}{械|かい}で',
          answer: '{買|か}ったら',
          after: 'いいですよ。」',
          distractors: ['{買|か}いたら', '{買|か}いったら', '{買|か}ったり'],
          meaning: {
            vi: 'Tôi nên mua vé ở đâu? - Anh/Chị mua ở cái máy kia là được.',
            en: 'Where should I buy a ticket? - You can buy one at that machine over there.'
          }
        }
      ],
      title: {
        vi: 'Xin lời khuyên',
        en: 'Asking for advice'
      },
      explanation: {
        vi: 'Dùng từ để hỏi (どこ, いつ, {何|なに}, どう, ...) + V-たら いいですか khi không biết phải làm thế nào và muốn người nghe khuyên hoặc chỉ cho mình. Câu hỏi ghép [V-たら](n5-25: V-たら) (nếu ...) với いいですか, nên nghĩa đen là "làm gì thì được?".\nĐừng nhầm với [V-ても いいですか](n5-15: V-ても いいですか / V-ても いいです): V-ても いいですか là xin phép làm việc mình đã định, còn từ để hỏi + V-たら いいですか là hỏi xem nên làm thế nào.\nどうやって {行|い}きますか chỉ hỏi cách đi, còn どうやって {行|い}ったら いいですか là nhờ người nghe khuyên nên đi cách nào.',
        en: 'Use a question word (どこ, いつ, {何|なに}, どう, ...) + V-たら いいですか when you do not know what to do and want the listener to advise you or show you. The question joins [V-たら](n5-25: V-たら) (if ...) with いいですか, so it literally means "If I do what, will it be good?".\nDo not confuse it with [V-ても いいですか](n5-15: V-ても いいですか / V-ても いいです): V-ても いいですか asks permission for something you have already decided to do, while a question word + V-たら いいですか asks what you should do.\nどうやって {行|い}きますか only asks how to get there, while どうやって {行|い}ったら いいですか asks the listener to recommend a way to go.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Khuyên thì dùng V-たら いいですよ. Cũng có thể chỉ cần cho biết thông tin (あの {店|みせ}が {安|やす}いですよ).',
          en: 'To give advice, use V-たら いいですよ. You can also simply give the information (あの {店|みせ}が {安|やす}いですよ: that shop is cheap).'
        },
        examples: [
          {
            ja: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を{見|けん}{学|がく}したいんですが、どうしたらいいですか？',
            meaning: {
              vi: 'Tôi muốn tham quan Tòa nhà Quốc hội, tôi phải làm thế nào?',
              en: "I'd like to tour the National Diet Building. What should I do?"
            },

            dialogueGroup: 'qa-26-4-1',
            speaker: {
              name: 'トム',
              gender: 'male'
            }
          },
          {
            ja: '{直|ちょく}{接|せつ}{行|い}ったらいいですよ。{平|へい}{日|じつ}はいつでも{見|けん}{学|がく}することができます。',
            meaning: {
              vi: 'Anh cứ đến thẳng đó là được. Ngày thường thì lúc nào cũng tham quan được.',
              en: 'You can just go there directly. On weekdays you can take a tour anytime.'
            },

            dialogueGroup: 'qa-26-4-1',
            speaker: {
              name: '佐藤',
              gender: 'female'
            }
          }
        ]
      }
    },
    {
      pattern: 'N は',
      flashcardSentences: [
        {
          ja: '{魚|さかな}はあまり{好|す}きじゃないんです。',
          meaning: {
            vi: 'Cá thì tôi không thích lắm.',
            en: "I don't like fish very much."
          }
        }
      ],
      clozes: [
        {
          before: '「よくカラオケに{行|い}きますか？」「いいえ。カラオケ',
          answer: 'は',
          after: '{好|す}きじゃないんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            vi: 'Anh/Chị có hay đi karaoke không? - Không. Karaoke thì tôi không thích. (nói về điều vừa được hỏi)',
            en: "Do you often go to karaoke? - No. I don't like karaoke. (about what was just asked)"
          }
        },
        {
          before: '「{財|さい}{布|ふ}にカードがありますか？」「いいえ、カード',
          answer: 'は',
          after: 'ありません。」',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Trong ví có thẻ không? - Không, thẻ thì không có. (nói về điều vừa được hỏi)',
            en: 'Is there a card in the wallet? - No, there is no card. (about what was just asked)'
          }
        },
        {
          before: '{運|うん}{動|どう}{会|かい}は{嫌|きら}いですが、{盆|ぼん}{踊|おど}り',
          answer: 'は',
          after: '{好|す}きです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Hội thao thì tôi ghét, nhưng múa Bon thì tôi thích. (so hai thứ)',
            en: 'I dislike sports days, but I like the Bon dance. (comparing two things)'
          }
        }
      ],
      title: {
        vi: 'Đưa N lên làm chủ đề (が→は)',
        en: 'Making N the topic (が→は)'
      },
      explanation: {
        vi: 'Dùng khi nói tiếp về thứ vừa được nhắc tới, hoặc khi so hai thứ với nhau, giống "... thì ...". Lúc đó đưa danh từ ấy lên đầu câu làm chủ đề và đổi が thành は (カラオケが {好|す}きじゃ ないんです → カラオケは {好|す}きじゃ ないんです).\nDanh từ đi với {好|す}きです, {嫌|きら}いです, {上手|じょうず}です, {下手|へた}です, わかります, あります bình thường dùng [が](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です), và đều đổi được như vậy.\nLưu ý: bạn đã đổi を thành は theo cùng cách này ở [〜を → 〜は](n5-17: Topic は (を→は)) và [N1 は N2 が V](n5-24: N1 は N2 が V).',
        en: 'Use this when you go on talking about something that has just been mentioned, or when you compare two things, like "as for ...". Put that noun at the start of the sentence as the topic and change が to は (カラオケが {好|す}きじゃ ないんです → カラオケは {好|す}きじゃ ないんです).\nNouns used with {好|す}きです, {嫌|きら}いです, {上手|じょうず}です, {下手|へた}です, わかります and あります usually take [が](n5-9: N が あります / わかります / {好|す}きです / {嫌|きら}いです / {上手|じょうず}です / {下手|へた}です), and all of them can change in this way.\nNote: you have already changed を to は in the same way in [〜を → 〜は](n5-17: Topic は (を→は)) and [N1 は N2 が V](n5-24: N1 は N2 が V).'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'よくカラオケに{行|い}きますか？',
            meaning: {
              vi: 'Bạn có hay đi karaoke không?',
              en: 'Do you often go to karaoke?'
            },

            dialogueGroup: 'qa-26-5-1',
            speaker: {
              name: 'ユキ',
              gender: 'female'
            }
          },
          {
            ja: 'いいえ、あまり{行|い}きません。カラオケは{好|す}きじゃないんです。',
            meaning: {
              vi: 'Không, tôi ít đi. Karaoke thì tôi không thích.',
              en: "No, not very often. I don't like karaoke."
            },

            dialogueGroup: 'qa-26-5-1',
            speaker: {
              name: 'ケン',
              gender: 'male'
            }
          }
        ]
      }
    }
  ]
};
