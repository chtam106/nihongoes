import type { Lesson } from '@/constants/courses/types.ts';

/** Minna no Nihongo Shokyu II - Lesson 26 (〜んです, 〜ていただけませんか, 〜たら いいですか). */
export const n4Lesson26: Lesson = {
  id: 'lesson-26',
  number: 26,
  title: { vi: 'Sao bạn đến muộn thế?' },
  focus: {
    vi: 'Giải thích lý do với 〜んです, nhờ vả lịch sự với 〜ていただけませんか, và hỏi lời khuyên với 〜たら いいですか.'
  },
  vocab: [
    {
      word: '{見|み}ます',
      partOfSpeech: 'verb',
      meaning: { vi: 'khám (bệnh); xem giúp (xem báo cáo, máy móc có ổn không)' }
    },
    {
      word: '{探|さが}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'tìm (đồ, người, nhà)' }
    },
    {
      word: '{遅|おく}れます',
      partOfSpeech: 'verb',
      meaning: { vi: 'đến muộn, bị trễ (時間に～: trễ giờ)' }
    },
    {
      word: '{間|ま}に{合|あ}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'kịp giờ, đến kịp (会議に～: kịp cuộc họp)' }
    },
    {
      word: 'やります',
      partOfSpeech: 'verb',
      meaning: { vi: 'làm (thân mật hơn します)' }
    },
    {
      word: '{拾|ひろ}います',
      partOfSpeech: 'verb',
      meaning: { vi: 'nhặt, lượm' }
    },
    {
      word: '{連|れん}{絡|らく}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'liên lạc' }
    },
    {
      word: '{気|き}{分|ぶん}がいい',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'thấy dễ chịu trong người (cảm giác lúc này)' }
    },
    {
      word: '{気|き}{分|ぶん}が{悪|わる}い',
      partOfSpeech: 'expression',
      meaningPartOfSpeech: { vi: 'verb' },
      meaning: { vi: 'thấy khó chịu trong người, buồn nôn (cảm giác lúc này)' }
    },
    {
      word: '{運|うん}{動|どう}{会|かい}',
      partOfSpeech: 'noun',
      meaning: { vi: 'hội thao, ngày hội thể thao' }
    },
    {
      word: '{盆|ぼん}{踊|おど}り',
      partOfSpeech: 'noun',
      meaning: { vi: 'điệu múa Bon (ở lễ hội mùa hè)' }
    },
    {
      word: 'フリーマーケット',
      partOfSpeech: 'noun',
      meaning: { vi: 'flea market - chợ đồ cũ, chợ trời' }
    },
    {
      word: '{場|ば}{所|しょ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'địa điểm, vị trí (店の 場所: vị trí của cửa hàng)' }
    },
    {
      word: 'ボランティア',
      partOfSpeech: 'noun',
      meaning: {
        vi: 'volunteer - tình nguyện viên; việc tình nguyện (～を します: làm tình nguyện)'
      }
    },
    {
      word: '{財|さい}{布|ふ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái ví (đựng tiền)' }
    },
    {
      word: 'ごみ',
      partOfSpeech: 'noun',
      meaning: { vi: 'rác' }
    },
    {
      word: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'Tòa nhà Quốc hội' }
    },
    {
      word: '{平|へい}{日|じつ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'ngày thường (thứ hai đến thứ sáu)' }
    },
    {
      word: '～{弁|べん}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'giọng ~, tiếng địa phương ~ (大阪弁: giọng Osaka)' }
    },
    {
      word: '{今|こん}{度|ど}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lần tới, sắp tới (今度の 日曜日: chủ nhật tới)' }
    },
    {
      word: 'ずいぶん',
      partOfSpeech: 'adverb',
      meaning: { vi: 'khá là (hơn mình nghĩ, nói khi hơi bất ngờ)' }
    },
    {
      word: '{直|ちょく}{接|せつ}',
      partOfSpeech: 'adverb',
      meaning: { vi: 'trực tiếp (không qua người hay nơi nào khác)' }
    },
    {
      word: 'いつでも',
      partOfSpeech: 'adverb',
      meaning: { vi: 'bất cứ lúc nào, lúc nào cũng được (tùy chọn)' }
    },
    {
      word: 'どこでも',
      partOfSpeech: 'adverb',
      meaning: { vi: 'ở đâu cũng được, bất cứ đâu' }
    },
    {
      word: 'だれでも',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'ai cũng được, bất cứ ai' }
    },
    {
      word: '{何|なん}でも',
      partOfSpeech: 'pronoun',
      meaning: { vi: 'cái gì cũng được, bất cứ cái gì' }
    },
    {
      word: 'こんな～',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ như thế này (こんな 本: sách như thế này)' }
    },
    {
      word: 'そんな～',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ như thế đó (gần người nghe, hoặc điều vừa nói tới)' }
    },
    {
      word: 'あんな～',
      partOfSpeech: 'determiner',
      meaning: { vi: '~ như thế kia (xa cả người nói và người nghe)' }
    },
    {
      word: '{片|かた}づきます',
      partOfSpeech: 'verb',
      meaning: { vi: 'được dọn gọn, dọn xong (荷物が～: đồ đạc đã dọn xong)' }
    },
    {
      word: '{出|だ}します',
      partOfSpeech: 'verb',
      meaning: { vi: 'đổ (rác), đem rác ra chỗ thu gom (ごみを～: đổ rác)' }
    },
    {
      word: '{燃|も}えるごみ',
      partOfSpeech: 'noun',
      meaning: { vi: 'rác cháy được' }
    },
    {
      word: '{置|お}き{場|ば}',
      partOfSpeech: 'noun',
      meaning: { vi: 'chỗ để (đồ, rác)' }
    },
    {
      word: '{横|よこ}',
      partOfSpeech: 'noun',
      meaning: { vi: 'bên hông, cạnh bên (phía trái hoặc phải của một vật)' }
    },
    {
      word: '{瓶|びん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'cái chai, chai lọ' }
    },
    {
      word: '{缶|かん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'lon (nước, đồ hộp)' }
    },
    {
      word: 'ガス',
      partOfSpeech: 'noun',
      meaning: { vi: 'khí ga' }
    },
    {
      word: '～{会|がい}{社|しゃ}',
      partOfSpeech: 'suffix',
      meaning: { vi: 'công ty ~ (ガス会社: công ty khí ga)' }
    },
    {
      word: '{宇|う}{宙|ちゅう}',
      partOfSpeech: 'noun',
      meaning: { vi: 'vũ trụ' }
    },
    {
      word: '～{様|さま}',
      partOfSpeech: 'suffix',
      meaning: {
        vi: 'ông/bà/ngài ~ (trang trọng hơn ～さん, dùng với khách hàng, đầu thư, phong bì)'
      }
    },
    {
      word: '{宇|う}{宙|ちゅう}{船|せん}',
      partOfSpeech: 'noun',
      meaning: { vi: 'tàu vũ trụ' }
    },
    {
      word: '{怖|こわ}い',
      partOfSpeech: 'adjective',
      meaning: { vi: 'đáng sợ, sợ' }
    },
    {
      word: '{宇|う}{宙|ちゅう}ステーション',
      partOfSpeech: 'noun',
      meaning: { vi: 'trạm vũ trụ' }
    },
    {
      word: '{違|ちが}います',
      partOfSpeech: 'verb',
      meaningPartOfSpeech: { vi: 'adjective' },
      meaning: { vi: 'khác, khác nhau (A は B と～: A khác B)' }
    },
    {
      word: '{宇|う}{宙|ちゅう}{飛|ひ}{行|こう}{士|し}',
      partOfSpeech: 'noun',
      meaning: { vi: 'nhà du hành vũ trụ' }
    }
  ],
  phrases: [
    {
      word: 'どうしたんですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Anh/Chị sao vậy? (thấy người kia có vẻ khác thường, muốn nghe giải thích)' }
    },
    {
      word: 'どうしたらいいですか？',
      partOfSpeech: 'expression',
      meaning: { vi: 'Tôi phải làm thế nào? (hỏi xin lời khuyên)' }
    }
  ],
  conversation: [
    {
      id: 'conv-lesson26-wallet',
      title: { vi: 'Tôi không thấy ví đâu' },
      speakers: [
        { id: 'yamamoto', name: '山本', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'yamamoto',
          ja: 'あのう、どうしたんですか？',
          meaning: { vi: 'Xin lỗi, anh có chuyện gì vậy ạ?' }
        },
        {
          speakerId: 'miller',
          ja: '{財|さい}{布|ふ}がないんです。バスを{降|お}りたときは、ありました。',
          meaning: { vi: 'Tôi không thấy ví đâu. Lúc xuống xe buýt thì vẫn còn.' }
        },
        {
          speakerId: 'yamamoto',
          ja: 'どんな{財|さい}{布|ふ}ですか？{中|なか}にお{金|かね}がありますか？',
          meaning: { vi: 'Ví như thế nào ạ? Trong ví có tiền không ạ?' }
        },
        {
          speakerId: 'miller',
          ja: '{黒|くろ}い{財|さい}{布|ふ}です。お{金|かね}はあまりありませんが、カードがあるんです。どうしたらいいですか？',
          meaning: {
            vi: 'Ví màu đen. Tiền thì không có nhiều, nhưng trong đó có thẻ. Tôi phải làm thế nào?'
          }
        },
        {
          speakerId: 'yamamoto',
          ja: 'すぐ{銀|ぎん}{行|こう}に{連|れん}{絡|らく}したらいいですよ。',
          meaning: { vi: 'Anh nên liên lạc ngay với ngân hàng.' }
        },
        {
          speakerId: 'miller',
          ja: 'はい。{財|さい}{布|ふ}はどこで{探|さが}したらいいですか？',
          meaning: { vi: 'Vâng. Còn ví thì tôi nên tìm ở đâu ạ?' }
        },
        {
          speakerId: 'yamamoto',
          ja: 'ごみ{置|お}き{場|ば}の{横|よこ}に{事|じ}{務|む}{所|しょ}があります。{財|さい}{布|ふ}を{拾|ひろ}った{人|ひと}は、そこへ{持|も}って{行|い}きますから。',
          meaning: { vi: 'Bên cạnh chỗ để rác có văn phòng. Ai nhặt được ví cũng đem đến đó mà.' }
        },
        {
          speakerId: 'miller',
          ja: 'そうですか。この{場|ば}{所|しょ}は{初|はじ}めてなんですが、いっしょに{行|い}っていただけませんか？',
          meaning: { vi: 'Vậy ạ. Tôi mới đến đây lần đầu, chị đi cùng tôi được không ạ?' }
        },
        {
          speakerId: 'yamamoto',
          ja: 'ええ、いいですよ。{私|わたし}はこのフリーマーケットのボランティアなんです。こちらへどうぞ。',
          meaning: {
            vi: 'Vâng, được chứ. Tôi là tình nguyện viên của chợ đồ cũ này mà. Mời anh đi lối này.'
          }
        }
      ]
    },
    {
      id: 'conv-lesson26-bon-odori',
      title: { vi: 'Sao anh đến muộn thế?' },
      speakers: [
        { id: 'sato', name: '佐藤', gender: 'female' },
        { id: 'miller', name: 'ミラー', gender: 'male' }
      ],
      lines: [
        {
          speakerId: 'sato',
          ja: 'ミラーさん、ずいぶん{遅|おく}れましたね。どうしたんですか？',
          meaning: { vi: 'Anh Miller đến khá muộn nhỉ. Có chuyện gì thế?' }
        },
        {
          speakerId: 'miller',
          ja: 'すみません。バスが{来|こ}なかったんです。{盆|ぼん}{踊|おど}りは、もう{終|お}わりましたか？',
          meaning: { vi: 'Xin lỗi chị. Xe buýt không đến. Múa Bon xong rồi ạ?' }
        },
        {
          speakerId: 'sato',
          ja: 'いいえ、これからですよ。{間|ま}に{合|あ}いましたね。',
          meaning: { vi: 'Chưa, bây giờ mới bắt đầu. Anh đến kịp rồi.' }
        },
        {
          speakerId: 'miller',
          ja: 'よかったです。{盆|ぼん}{踊|おど}りは{初|はじ}めてなんですが、{教|おし}えていただけませんか？',
          meaning: { vi: 'May quá. Tôi múa Bon lần đầu, chị chỉ giúp tôi được không?' }
        },
        {
          speakerId: 'sato',
          ja: 'すみません、{盆|ぼん}{踊|おど}りは{下|へ}{手|た}なんです。{鈴|すず}{木|き}さんに{直|ちょく}{接|せつ}{聞|き}いたらいいですよ。',
          meaning: { vi: 'Xin lỗi, múa Bon thì tôi kém lắm. Anh hỏi trực tiếp anh Suzuki là được.' }
        },
        {
          speakerId: 'miller',
          ja: 'わかりました。{写|しゃ}{真|しん}はどこで{撮|と}ったらいいですか？',
          meaning: { vi: 'Vâng. Còn ảnh thì tôi nên chụp ở đâu ạ?' }
        },
        {
          speakerId: 'sato',
          ja: 'どこでもいいですよ。でも、まず、いっしょにやりましょう。',
          meaning: { vi: 'Ở đâu cũng được. Nhưng trước hết mình cùng múa đi.' }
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
          meaning: { vi: 'Bạn sao vậy? (hỏi tình huống, giọng quan tâm)' }
        },
        {
          ja: '{熱|ねつ}があるんです。',
          meaning: { vi: 'Tôi bị sốt. (giải thích lý do, trả lời câu "Bạn sao vậy?")' }
        },
        {
          ja: 'すてきな{時|と}{計|けい}ですね。どこで{買|か}ったんですか？',
          meaning: { vi: 'Đồng hồ đẹp quá. Bạn mua ở đâu thế? (thấy món đồ, muốn biết thêm)' }
        },
        {
          ja: '{日|にち}{曜|よう}{日|び}は{暇|ひま}なんです。',
          meaning: { vi: 'Chủ nhật tôi rảnh mà. (giải thích)' }
        }
      ],
      clozes: [
        {
          before: '{明日|あした}から{旅|りょ}{行|こう}に{行|い}く',
          answer: 'んです',
          after: '。',
          distractors: ['なんです', 'んですか', 'ます'],
          meaning: { vi: 'Từ mai tôi đi du lịch đấy. (giải thích)' }
        },
        {
          before: '{今日|きょう}は{休|やす}み',
          answer: 'なんです',
          after: '。',
          distractors: ['んです', 'だんです', 'のんです'],
          meaning: { vi: 'Hôm nay là ngày nghỉ mà. (giải thích)' }
        },
        {
          before: '「どうして{遅|おく}れたんですか？」「バスが',
          answer: '{来|こ}なかった',
          after: 'んです。」',
          distractors: ['{来|こ}なくて', '{来|こ}なかったです', '{来|き}ませんでした'],
          meaning: { vi: 'Sao bạn đến muộn vậy? - Vì xe buýt không đến.' }
        }
      ],
      title: { vi: 'Thể giải thích (〜んです)' },
      explanation: {
        vi: 'Dùng thể thường + んです khi muốn giải thích: nêu lý do của điều người nghe đang hỏi hay đang thấy, hoặc nói thêm lý do cho điều mình vừa nói. Khi nói dùng んです, khi viết dùng のです.\n- Động từ: thể thường ({行|い}くんです, {行|い}ったんです).\n- Tính từ い: giữ nguyên ({痛|いた}いんです).\n- Tính từ な: giữ な ({暇|ひま}なんです).\n- Danh từ: thêm な ({休|やす}みなんです).\nChỉ だ (thể thường của です) mới đổi thành な. Phủ định và quá khứ giữ nguyên ({休|やす}みじゃ ないんです, {休|やす}みだったんです).\nChỉ kể một sự thật mà không giải thích gì thì không dùng: tự giới thiệu là {私|わたし}は ミラーです, không nói ミラーなんです.\nKhác với から (bài 9): から chỉ nêu lý do, còn 〜んです cho thấy mình đang giải thích tình hình cho người nghe hiểu, nên nghe mềm hơn. Trả lời どうして thì chọn một trong hai: {時|じ}{間|かん}が ありませんから hoặc {時|じ}{間|かん}が ないんです.'
      },

      examples: [
        {
          ja: '{明日|あした}から{旅|りょ}{行|こう}に{行|い}くんです。',
          meaning: { vi: 'Từ ngày mai tôi đi du lịch. (giải thích kế hoạch)' }
        },
        {
          ja: 'ちょっと{気|き}{分|ぶん}が{悪|わる}いんです。',
          meaning: { vi: 'Tôi thấy hơi khó chịu trong người.' }
        },
        {
          ja: '{運|うん}{動|どう}{会|かい}に{行|い}きません。{用|よう}{事|じ}があるんです。',
          meaning: { vi: 'Tôi không đi hội thao. Tôi có việc bận mà. (nói thêm lý do)' }
        },
        {
          ja: '{今日|きょう}は{休|やす}みなんです。',
          meaning: { vi: 'Hôm nay tôi được nghỉ mà.' }
        }
      ],
      answers: {
        explanation: {
          vi: 'Hỏi bằng 〜んですか khi muốn người nghe giải thích điều mình vừa thấy hay nghe. Câu hỏi thân mật 〜の？ ở bài 20 cùng nghĩa với mẫu này.\n- Hỏi cho chắc: {雨|あめ}が {降|ふ}って いるんですか. Còn 〜でしょう？ (bài 21) thì dùng khi mình đã nghĩ là đúng và chờ người nghe đồng ý.\n- Hỏi thêm: どこで {買|か}ったんですか.\n- Hỏi lý do: どうして {遅|おく}れたんですか. Sau どうして, 〜んですか nghe tự nhiên hơn 〜ますか, 〜ましたか (bài 9).\n- Hỏi chuyện gì xảy ra: どう したんですか.\nKhi nêu lý do thì trả lời bằng 〜んです. Khi chỉ cho biết thông tin thì trả lời bình thường ({駅|えき}の {前|まえ}の {店|みせ}で {買|か}いました).\nKhông có gì cần giải thích mà vẫn hỏi 〜んですか thì dễ làm người nghe khó chịu.'
        },

        examples: [
          {
            ja: 'どうして{遅|おく}れたんですか？',
            meaning: { vi: 'Sao anh/chị đến muộn?' },

            dialogueGroup: 'qa-26-1-1',
            speaker: { name: '課長', gender: 'male' }
          },
          {
            ja: 'バスが{来|こ}なかったんです。',
            meaning: { vi: 'Vì xe buýt không đến.' },

            dialogueGroup: 'qa-26-1-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'すてきな{靴|くつ}ですね。どこで{買|か}ったんですか？',
            meaning: { vi: 'Đôi giày đẹp quá. Anh/chị mua ở đâu thế?' },

            dialogueGroup: 'qa-26-1-2',
            speaker: { name: 'キム', gender: 'female' }
          },
          {
            ja: '{駅|えき}の{前|まえ}の{店|みせ}で{買|か}いました。',
            meaning: { vi: 'Tôi mua ở cửa hàng trước nhà ga.' },

            dialogueGroup: 'qa-26-1-2',
            speaker: { name: 'ユキ', gender: 'female' }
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
            vi: 'Tôi không biết cách mua vé, xin chỉ cho tôi với. (nói hoàn cảnh trước khi nhờ)'
          }
        }
      ],
      clozes: [
        {
          before: 'お{湯|ゆ}が{出|で}ない',
          answer: 'んですが',
          after: '……。',
          distractors: ['なんですが', 'だんですが', 'んですか'],
          meaning: { vi: 'Nước nóng không chảy ra ạ... (mở đầu để nhờ giúp)' }
        },
        {
          before: '{頭|あたま}が',
          answer: '{痛|いた}い',
          after: 'んですが、{帰|かえ}ってもいいですか？',
          distractors: ['{痛|いた}いな', '{痛|いた}いだ', '{痛|いた}くて'],
          meaning: { vi: 'Tôi bị đau đầu, tôi về được không ạ?' }
        },
        {
          before: 'あしたは{子|こ}どもの{誕|たん}{生|じょう}{日|び}',
          answer: 'なんですが',
          after: '、{早|はや}く{帰|かえ}ってもいいですか？',
          distractors: ['んですが', 'だんですが', 'なんですか'],
          meaning: {
            vi: 'Ngày mai là sinh nhật con tôi, tôi về sớm được không ạ?'
          }
        }
      ],
      title: { vi: 'Mở đầu nhẹ nhàng (〜んですが)' },
      explanation: {
        vi: 'Dùng 〜んですが để nói hoàn cảnh của mình trước, rồi mới nhờ, mời, xin phép hoặc hỏi cách làm. Cách ghép giống 〜んです. が ở đây không có nghĩa là "nhưng" như ở bài 8, chỉ để mở lời cho nhẹ nhàng, giống が trong すみませんが (bài 14) và けど mở đầu câu nói thân mật (bài 20). Khi người nghe tự đoán được phần sau thì có thể bỏ lửng.'
      },
      examples: [
        {
          ja: 'お{湯|ゆ}が{出|で}ないんですが……。',
          meaning: { vi: 'Nước nóng không chảy ra ạ... (nhờ xem giúp)' }
        }
      ],
      answers: {
        examples: [
          {
            ja: '{頭|あたま}が{痛|いた}いんですが、{帰|かえ}ってもいいですか？',
            meaning: { vi: 'Tôi bị đau đầu, tôi về được không ạ?' },

            dialogueGroup: 'qa-26-2-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'ええ、いいですよ。お{大|だい}{事|じ}に。',
            meaning: { vi: 'Vâng, được chứ. Giữ gìn sức khỏe nhé.' },

            dialogueGroup: 'qa-26-2-1',
            speaker: { name: '課長', gender: 'male' }
          },
          {
            ja: '{来|らい}{週|しゅう}、{友|とも}{達|だち}とスキーに{行|い}くんですが、ミラーさんもいっしょに{行|い}きませんか？',
            meaning: { vi: 'Tuần sau tôi đi trượt tuyết với bạn bè, anh Miller đi cùng không?' },

            dialogueGroup: 'qa-26-2-2',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'ええ、ぜひ。',
            meaning: { vi: 'Vâng, nhất định rồi.' },
            dialogueGroup: 'qa-26-2-2',
            speaker: { name: 'ミラー', gender: 'male' }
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
            vi: 'Anh có thể chỉ cho tôi cách đọc chữ kanji này được không? (nhờ rất lịch sự)'
          }
        }
      ],
      clozes: [
        {
          before: 'レポートを{見|み}て',
          answer: 'いただけませんか',
          after: '？',
          distractors: ['いただきませんか', 'もらいませんか', 'あげませんか'],
          meaning: { vi: 'Anh/chị xem giúp tôi bản báo cáo được không ạ?' }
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
          meaning: { vi: 'Anh/chị giới thiệu giúp tôi một giáo viên giỏi được không ạ?' }
        },
        {
          before: '{日|に}{本|ほん}{語|ご}の{手|て}{紙|がみ}を',
          answer: '{直|なお}して',
          after: 'いただけませんか？',
          distractors: ['{直|なお}しって', '{直|なお}すて', '{直|なお}した'],
          meaning: { vi: 'Anh/chị sửa giúp tôi lá thư tiếng Nhật được không ạ?' }
        }
      ],
      title: { vi: 'Nhờ vả lịch sự (〜ていただけませんか)' },
      explanation: {
        vi: 'V-て いただけませんか là lời nhờ rất lịch sự, nghĩa đen là "tôi có thể được anh/chị làm V cho không?". いただきます ở đây là cách nói khiêm nhường của もらいます, nên người làm V là người nghe, giống V-て もらいます (bài 24). Có ませんか nhưng đây là lời nhờ, không phải lời rủ như V-ませんか (bài 6). Vì là hỏi chứ không phải bảo nên lịch sự hơn V-て ください (bài 14). Dùng với người trên, người lạ, hoặc khi nhờ việc lớn. Thường đi sau 〜んですが. Phải nói いただけませんか (thể khả năng, học ở bài 27), không nói いただきませんか.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Đồng ý thì nói ええ、いいですよ. Từ chối khéo thì nói すみません rồi nêu lý do bằng 〜んです.'
        },
        examples: [
          {
            ja: 'レポートを{見|み}ていただけませんか？',
            meaning: { vi: 'Anh/chị xem giúp tôi bản báo cáo được không ạ?' },

            dialogueGroup: 'qa-26-3-1',
            speaker: { name: 'ミラー', gender: 'male' }
          },
          {
            ja: 'ええ、いいですよ。',
            meaning: { vi: 'Vâng, được chứ.' },
            dialogueGroup: 'qa-26-3-1',
            speaker: { name: '佐藤', gender: 'female' }
          },
          {
            ja: 'いい{先|せん}{生|せい}を{紹|しょう}{介|かい}していただけませんか？',
            meaning: { vi: 'Anh/chị giới thiệu giúp tôi một giáo viên giỏi được không ạ?' },

            dialogueGroup: 'qa-26-3-2',
            speaker: { name: 'マリア', gender: 'female' }
          },
          {
            ja: 'すみません、{今|いま}、ちょっと{忙|いそが}しいんです。',
            meaning: { vi: 'Xin lỗi, bây giờ tôi hơi bận.' },

            dialogueGroup: 'qa-26-3-2',
            speaker: { name: '鈴木', gender: 'male' }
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
            vi: 'Tôi nên mua vé ở đâu? (xin lời khuyên, cách nói thường dùng khi trò chuyện)'
          }
        },
        {
          ja: '{駅|えき}で{買|か}ったらいいですよ。',
          meaning: { vi: 'Bạn mua ở nhà ga là được. (trả lời câu "Tôi nên mua vé ở đâu?")' }
        }
      ],

      clozes: [
        {
          before: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を{見|けん}{学|がく}したいんですが、',
          answer: 'どう',
          after: 'したらいいですか？',
          distractors: ['どこ', 'どうして', 'どの'],
          meaning: { vi: 'Tôi muốn tham quan tòa nhà Quốc hội, tôi nên làm thế nào?' }
        },
        {
          before: 'どう',
          answer: 'したら',
          after: 'いいですか？',
          distractors: ['しても', 'しては', 'した'],
          meaning: { vi: 'Tôi nên làm thế nào?' }
        },
        {
          before: '「どこで{切|きっ}{符|ぷ}を{買|か}ったらいいですか？」「あの{機|き}{械|かい}で',
          answer: '{買|か}ったら',
          after: 'いいですよ。」',
          distractors: ['{買|か}いたら', '{買|か}いったら', '{買|か}ったり'],
          meaning: { vi: 'Tôi nên mua vé ở đâu? - Bạn mua ở cái máy kia là được.' }
        }
      ],
      title: { vi: 'Hỏi lời khuyên (từ để hỏi + V-たら いいですか)' },
      explanation: {
        vi: 'Dùng từ để hỏi (どこ, いつ, {何|なに}, どう...) + V-たら いいですか khi không biết phải làm thế nào và muốn người nghe khuyên hoặc chỉ cho mình. V-たら là thể đã học ở bài 25, nên nghĩa đen của câu hỏi là "làm gì thì được?".\nĐừng nhầm với V-ても いいですか (bài 15): V-ても いいですか là xin phép làm việc mình đã định, còn từ để hỏi + V-たら いいですか là hỏi xem nên làm thế nào.\nどうやって {行|い}きますか (bài 16) chỉ hỏi cách đi, còn どうやって {行|い}ったら いいですか là nhờ người nghe khuyên nên đi cách nào.'
      },
      examples: [],
      answers: {
        explanation: {
          vi: 'Khuyên thì dùng V-たら いいですよ. Cũng có thể chỉ cần cho biết thông tin (あの {店|みせ}が {安|やす}いですよ).'
        },
        examples: [
          {
            ja: '{国|こっ}{会|かい}{議|ぎ}{事|じ}{堂|どう}を{見|けん}{学|がく}したいんですが、どうしたらいいですか？',
            meaning: { vi: 'Tôi muốn tham quan tòa nhà Quốc hội, tôi phải làm thế nào?' },

            dialogueGroup: 'qa-26-4-1',
            speaker: { name: 'トム', gender: 'male' }
          },
          {
            ja: '{直|ちょく}{接|せつ}{行|い}ったらいいですよ。{平|へい}{日|じつ}はいつでも{見|けん}{学|がく}することができます。',
            meaning: {
              vi: 'Anh/chị cứ đến thẳng đó là được. Ngày thường thì lúc nào cũng tham quan được.'
            },

            dialogueGroup: 'qa-26-4-1',
            speaker: { name: '佐藤', gender: 'female' }
          }
        ]
      }
    },
    {
      pattern: 'N は',
      flashcardSentences: [
        {
          ja: '{魚|さかな}はあまり{好|す}きじゃないんです。',
          meaning: { vi: 'Cá thì tôi không thích lắm.' }
        }
      ],
      clozes: [
        {
          before: '「よくカラオケに{行|い}きますか？」「いいえ。カラオケ',
          answer: 'は',
          after: '{好|す}きじゃないんです。」',
          distractors: ['を', 'も', 'に'],
          meaning: {
            vi: 'Bạn có hay đi karaoke không? - Không. Karaoke thì tôi không thích. (nói về điều vừa được hỏi)'
          }
        },
        {
          before: '「{財|さい}{布|ふ}にカードがありますか？」「いいえ、カード',
          answer: 'は',
          after: 'ありません。」',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Trong ví có thẻ không? - Không, thẻ thì không có. (nói về điều vừa được hỏi)'
          }
        },
        {
          before: '{運|うん}{動|どう}{会|かい}は{嫌|きら}いですが、{盆|ぼん}{踊|おど}り',
          answer: 'は',
          after: '{好|す}きです。',
          distractors: ['を', 'に', 'で'],
          meaning: {
            vi: 'Hội thao thì tôi ghét, nhưng múa Bon thì tôi thích. (so hai thứ)'
          }
        }
      ],
      title: { vi: 'Đưa N lên làm chủ đề (が→は)' },
      explanation: {
        vi: 'Danh từ đi với {好|す}きです, {嫌|きら}いです, {上|じょう}{手|ず}です, {下|へ}{手|た}です, わかります, あります thường dùng が (bài 9). Khi nói tiếp về danh từ vừa được nhắc tới, hoặc khi so hai thứ với nhau, thì đưa danh từ đó lên làm chủ đề và đổi が thành は. Tiếng Việt thường dịch bằng "thì". Bài 17 và bài 24 đã đổi を thành は theo cùng cách này.'
      },

      examples: [],
      answers: {
        examples: [
          {
            ja: 'よくカラオケに{行|い}きますか？',
            meaning: { vi: 'Anh/chị hay đi karaoke không?' },

            dialogueGroup: 'qa-26-5-1',
            speaker: { name: 'ユキ', gender: 'female' }
          },
          {
            ja: 'いいえ、あまり{行|い}きません。カラオケは{好|す}きじゃないんです。',
            meaning: { vi: 'Không, tôi ít đi. Karaoke thì tôi không thích.' },

            dialogueGroup: 'qa-26-5-1',
            speaker: { name: 'ケン', gender: 'male' }
          }
        ]
      }
    }
  ],
  reference: [
    {
      kind: 'list',
      title: { vi: 'Cách đổ rác' },
      intro: {
        vi: 'Ở Nhật rác sinh hoạt được phân loại và thu gom theo ngày. Quy định khác nhau theo khu vực.'
      },
      introTerm: {
        ja: 'ごみの{出|だ}し{方|かた}'
      },
      layout: 'stacked-2col',
      rows: [
        {
          number: '{月|げつ}・{木|もく}',

          ja: '{燃|も}えるごみ',

          meaning: { vi: 'Rác cháy được (rác tươi, giấy vụn, v.v.)' }
        },
        {
          number: '{水|すい}',

          ja: '{燃|も}えないごみ',

          meaning: { vi: 'Rác không cháy (thủy tinh, đồ sứ, dụng cụ kim loại)' }
        },
        {
          number: '{第|だい}2・{第|だい}4{火|か}',

          ja: '{資|し}{源|げん}ごみ',

          meaning: { vi: 'Rác tái chế (lon, chai, chai nhựa PET)' }
        },
        {
          number: '{要|よう}{申|もう}{込|こ}',

          ja: '{粗|そ}{大|だい}ごみ',

          meaning: { vi: 'Rác cồng kềnh (đồ nội thất, xe đạp, phải đăng ký trước)' }
        }
      ]
    }
  ]
};
